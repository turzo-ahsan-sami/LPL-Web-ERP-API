import { Component, OnInit, AfterViewInit } from '@angular/core';

declare var $: any;
declare var moment: any;

import { Config } from "../../../../config";
import { Library } from "../../../../library/library";
import { Common } from "../../../../library/common";
import { AlertMessage } from "../../../../library/AlertMessage";
import { AuthorizedUser } from "../../../../library/AuthorizedUser";

//Service
import { UserService } from '../../../../services/user.service';
import { FourPService } from '../../../../services/fourP.service';
import { SalesService } from '../../../../services/Sales.service';

//Guard
import { AuthGuard } from '../../../../authGuard.guard';

// classes
import { FourP } from '.././../../../classes/FourP.class';

@Component({
    selector: 'DoctorWiseShare',
    templateUrl: 'DoctorWiseShare.html'
})


export class DoctorWiseShare implements OnInit, AfterViewInit {

    user: any;

	IsManagingDirector: boolean = false;
	IsPMDManager: boolean = false;
	IsSalesManager: boolean = false;
    
    years: any[];
    months: any[];
	cycles: any[];
    
    selectedCycle: any;
	selectedMonth: any;
    selectedYear: any;
    
    territoryList: Territory[] = [];
    
    selectedTerritory: any;
    selectedTerritoryData: any;
	
    isLabaid: boolean = false;
    
    doctorWiseShareData: any[] = [];
    allDoctorWiseShareData: any[] = [];
    doctorWiseShareTotal: FourP = new FourP();
    
    selectedDoctor: any;    
    doctorProductData: any[] = [];
    DoctorProductCount: any;

    searchtextDoctor: string = "";
    searchtextDegree: string = "";
    searchtextSpecialization: string = "";

    LPLValueShare: number = 0.00;

    

    constructor(private userService: UserService, private authGuard: AuthGuard, private fourPService: FourPService, private saleService: SalesService) {
		AlertMessage.init();
		this.user = this.userService.getLoggedUser();
		this.authGuard.hasUserThisMenuPrivilege(this.user);
	}

	ngOnInit() {
		AlertMessage.clear();	

		this.IsManagingDirector = AuthorizedUser.isManagingDirector(this.user);
		this.IsPMDManager = AuthorizedUser.isPMDManager(this.user) || AuthorizedUser.isPMDAssistantManager(this.user);
		this.IsSalesManager = AuthorizedUser.isSalesGeneralManager(this.user) || AuthorizedUser.isSalesDeputyManager(this.user);       
        
        this.loadReport();
    }
    
    ngAfterViewInit(){
        this.loadReport();
    }

    loadReport(){
        this.clear();
        this.getFourPCycleDates();
    }

    getFourPCycleDates(){
		AlertMessage.clear();
		this.fourPService.getFourPCycleDates()
        .subscribe(
            data => this.setFourPCycleDates(data),
            error => AlertMessage.Error = error
        );
	}
	
	setFourPCycleDates(data){
        this.months = data['Months'];
        this.years = data['Years'];

		this.selectedMonth = this.months[this.months.length - 1]['MonthNo'];
        this.selectedYear = this.years[this.years.length - 1];		
        
        this.getFourPCycles();
	}

    selectMonth(monthno){
        this.selectedMonth = monthno;
        this.clear();
        this.getFourPCycles();
    }

    selectYear(yearno){
        this.selectedYear = yearno;
        this.clear();
        this.getFourPCycles();
    }
    
    selectCycle(cycleid){
        this.selectedCycle = cycleid;
        this.clear();
        this.getFourPTerritoryList();
    }

    getFourPCycles(){
        AlertMessage.clear();
        
		this.fourPService.getFourPCycles(this.selectedYear, this.selectedMonth)
        .subscribe(
            data => this.setFourPCycles(data),
            error => AlertMessage.Error = error
        );
    }

    setFourPCycles(data){
        if(Library.getLength(data) == 0) return;
        this.cycles = (data);
        this.selectedCycle = this.cycles[this.cycles.length - 1]['CycleID'];        
        this.getFourPTerritoryList();
    }


    getFourPTerritoryList(){
        AlertMessage.clear();
        this.clear();
        this.territoryList = [];
        this.selectedTerritoryData = null;

        this.fourPService.getFourPTerritoryList(this.selectedYear, this.selectedMonth, this.selectedCycle)
        .subscribe(
            data => this.setFourPTerritoryList(data),
            error => AlertMessage.setErrorMessage(error)
        )
    }

    setFourPTerritoryList(data){        
        this.territoryList = data;        
    }

    customSearchFn(term: any, item: Territory) {
        if(Library.isNullOrEmpty(term)) return;
        term = term.toLowerCase();
        return item.TerritoryName.toLowerCase().indexOf(term) > -1 
                || item.TerritoryID.toLowerCase().indexOf(term) > -1 
                || item.TerritoryUnit.toString().indexOf(term) > -1 
                || item.BaseUnit.toString().indexOf(term) > -1 
                || item.TerritoryUnit == term || item.BaseUnit == term
                || item.TerritoryValue.toString().indexOf(term) > -1 
                || item.BaseValue.toString().indexOf(term) > -1 
                || item.TerritoryValue == term || item.BaseValue == term;
    }

    

    selectTerritory(territorycode: string){
        this.selectedTerritory = territorycode;
        this.getFourPDoctorWiseShare();
    }


    filterData(){
        this.doctorWiseShareData = JSON.parse(JSON.stringify(this.allDoctorWiseShareData));
        if(this.isLabaid){
            this.doctorWiseShareData = this.doctorWiseShareData.filter(r => r.IsLabaid == true);
        } 

        this.calculateDoctorWiseShare();   
        this.getFourPDoctorProduct(this.doctorWiseShareData[0]);
    }


	getFourPDoctorWiseShare(){
        AlertMessage.clear();
        
        if(Library.isNullOrEmpty(this.selectedYear)) return;
        if(Library.isNullOrEmpty(this.selectedMonth)) return;
        if(Library.isNullOrEmpty(this.selectedCycle)) return;       
        if(Library.isNullOrEmpty(this.selectedTerritory)) return;

        this.selectedTerritoryData = this.territoryList.find(r => r.TerritoryID == this.selectedTerritory);

        this.fourPService.getFourPDoctorWiseShare(this.selectedYear, this.selectedMonth, this.selectedCycle, this.selectedTerritory)
        .subscribe(
            data => this.setFourPDoctorWiseShare(data),
            error => AlertMessage.setErrorMessage(error)
        )
    }

    setFourPDoctorWiseShare(data){        
        if(Library.getLength(data) == 0) return;

        data.forEach(item => item['IsLabaid'] = Library.isNullOrZero(item.LPLUnitShare) ? false : true);

        this.doctorWiseShareData = data;
        this.allDoctorWiseShareData = data;

        // this.calculateDoctorWiseShare();   
        // this.getFourPDoctorProduct(this.doctorWiseShareData[0]);
        
        this.filterData();

    }

    calculateDoctorWiseShare(){

        if(Library.getLength(this.doctorWiseShareData) == 0) return;

        this.doctorWiseShareTotal.totalPValue = 0;
        this.doctorWiseShareTotal.totalValueSharePercentage = 0;
        this.doctorWiseShareTotal.totalLPLValueShare = 0;
        this.doctorWiseShareTotal.totalPresUnit = 0;
        this.doctorWiseShareTotal.totalUnitSharePercentage = 0;
        this.doctorWiseShareTotal.totalLPLUnitShare = 0;
        this.doctorWiseShareTotal.totalLPLValuePercentage = 0;
        this.doctorWiseShareTotal.totalLPLUnitPercentage = 0;

        this.doctorWiseShareData.forEach(item => {
            this.doctorWiseShareTotal.totalPValue += Library.valueDouble(item['PValue']);
            this.doctorWiseShareTotal.totalValueSharePercentage += Library.valueDouble(item['ValueSharePercentage']);
            this.doctorWiseShareTotal.totalLPLValueShare += Library.valueDouble(item['LPLValueShare']);
            this.doctorWiseShareTotal.totalPresUnit += Library.valueDouble(item['PresUnit']);
            this.doctorWiseShareTotal.totalUnitSharePercentage += Library.valueDouble(item['UnitSharePercentage']);
            this.doctorWiseShareTotal.totalLPLUnitShare += Library.valueDouble(item['LPLUnitShare']);
            this.doctorWiseShareTotal.totalLPLValuePercentage += Library.valueDouble(item['LPLValuePercentage']);
            this.doctorWiseShareTotal.totalLPLUnitPercentage += Library.valueDouble(item['LPLUnitPercentage']);

            item['IsLabaid'] = Library.isNullOrZero(item.LPLUnitShare) ? false : true;
        });
    }

    getFourPDoctorProduct(selectedDoctor: any){
        AlertMessage.clear();
        this.selectedDoctor = selectedDoctor;

        this.doctorProductData = [];

        if(Library.isNullOrEmpty(this.selectedTerritory)) return;
        if(Library.isNullOrEmpty(this.selectedDoctor)) return;        

        this.fourPService.getFourPDoctorProduct(this.selectedYear, this.selectedMonth, this.selectedCycle, this.selectedTerritory, this.selectedDoctor.DoctorID)
        .subscribe(
            data => this.setFourPDoctorProduct(data),
            error => AlertMessage.setErrorMessage(error)
        )

    }
    
    setFourPDoctorProduct(data){
        this.doctorProductData = data['DoctorProduct'];
        this.DoctorProductCount = data['DoctorProductCount'];

        this.doctorProductData.forEach(item => item['IsLabaid'] = item.CompanyPrefix.toLowerCase() == 'lpl' ? true : false )
        setTimeout("calculateTableTotal('tblDoctorProduct')",200);
    }


    


    searchDoctor(){
        this.doctorWiseShareData = JSON.parse(JSON.stringify(this.allDoctorWiseShareData));

        if(!Library.isNullOrEmpty(this.searchtextDoctor)) {
            this.doctorWiseShareData = Common.PropertySearchFilter(this.doctorWiseShareData, 'DoctorName', this.searchtextDoctor);
        } 
        if(!Library.isNullOrEmpty(this.searchtextDegree)) {
            this.doctorWiseShareData = Common.PropertySearchFilter(this.doctorWiseShareData, 'DegreeName', this.searchtextDegree);
        } 
        if(!Library.isNullOrEmpty(this.searchtextSpecialization)) {
            this.doctorWiseShareData = Common.PropertySearchFilter(this.doctorWiseShareData, 'SpecializationName', this.searchtextSpecialization);
        } 

        
        this.calculateDoctorWiseShare();  

        if(Library.getLength(this.doctorWiseShareData) == 0) return;
        
    }


    checkNull(){
        if(Library.isNullOrEmpty(this.selectedTerritory)) return;
        if(Library.isNullOrEmpty(this.selectedDoctor)) return;    
    }


    clear(){
        AlertMessage.clear();
        this.doctorWiseShareData = [];
        this.allDoctorWiseShareData = [];
        this.doctorProductData = [];
        
        this.doctorWiseShareTotal.totalPValue = 0;
        this.doctorWiseShareTotal.totalValueSharePercentage = 0;
        this.doctorWiseShareTotal.totalLPLValueShare = 0;
        this.doctorWiseShareTotal.totalPresUnit = 0;
        this.doctorWiseShareTotal.totalUnitSharePercentage = 0;
        this.doctorWiseShareTotal.totalLPLUnitShare = 0;

        this.searchtextDoctor = "";
        this.searchtextDegree = "";
        this.searchtextSpecialization = "";

        this.territoryList = [];
        this.selectedTerritoryData = null;
        this.selectedTerritory = "";
        
        this.selectedDoctor = null;
    }

	// Others

	SortData(Data: any[], fieldName: string){
		Data = Library.sortArray(Data, fieldName);
	}

} // END of MAIN CLASS


class Territory{
    TerritoryID: string;
    TerritoryName: string;
    TerritoryUnit: number;
    BaseUnit: number;
    TerritoryValue: number;
    BaseValue: number;
}