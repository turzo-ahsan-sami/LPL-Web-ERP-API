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

//Guard
import { AuthGuard } from '../../../../authGuard.guard';

// classes
import { FourP } from '.././../../../classes/FourP.class';

@Component({
    selector: 'GenericWiseShare',
	templateUrl: 'GenericWiseShare.html'
})


export class GenericWiseShare implements OnInit, AfterViewInit {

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
	
	genericWiseShareData: any[] = [];
	filtergenericWiseShareData: any[] = [];
	companyWiseShareData: any[] = [];
	filtercompanyWiseShareData: any[] = [];
	skuWiseShareData: any[] = [];
	filterskuWiseShareData: any[] = [];
	formulationWiseShareData: any[] = [];
	filterformulationWiseShareData: any[] = [];	

	genericTotal: FourP = new FourP();
	companyTotal: FourP = new FourP();
	skuTotal: FourP = new FourP();
	formulationTotal: FourP = new FourP();

	selectedGeneric: any;
	selectedCompany: any;

	searchByGeneric: string = "";
	searchByCompany: string = "";
	searchBySKU: string = "";
	searchByFormulation: string = "";

	isLabaid: boolean = false;


	fourPAllCompanyShare: any[] = [];


    constructor(private userService: UserService, private authGuard: AuthGuard, private fourPService: FourPService) {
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
        this.getFourPCycles();
    }

    selectYear(yearno){
        this.selectedYear = yearno;
        this.getFourPCycles();
    }
    
    selectCycle(cycleid){
        this.selectedCycle = cycleid;
        this.getFourPGenericWiseShare();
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
        this.getFourPGenericWiseShare();
    }


	// generic

	getFourPGenericWiseShare(){
		this.clear();
		
		this.genericWiseShareData = [];
		this.selectedGeneric = null;
		this.fourPService.getFourPGenericWiseShare(this.selectedYear, this.selectedMonth, this.selectedCycle)
			.subscribe(
				data => this.setFourPGenericWiseShare(data),
				error => AlertMessage.Error = error
			);
	}

	setFourPGenericWiseShare(data){
		if(Library.getLength(data) == 0) return;
		this.genericWiseShareData = (data);	
		this.filtergenericWiseShareData = (data);	
		this.selectedGeneric = 	this.genericWiseShareData[0];

		setTimeout("calculateTableTotal('tblGenericWiseShare')",200);

		this.getFourPCompanyWiseShare();
		this.getFourPSKUWiseShare();
		// this.getFourPFormulationWiseShare();
	
		this.filterData();
	}
	
	selectGeneric(item: any){
		this.selectedGeneric = item;
		this.getFourPCompanyWiseShare();
		this.getFourPSKUWiseShare();
		// this.getFourPFormulationWiseShare();
	}
	
	
	// Company 

	getFourPCompanyWiseShare(){
		AlertMessage.clear();
		this.selectedCompany = null;
		this.fourPService.getFourPCompanyWiseShare(this.selectedYear, this.selectedMonth, this.selectedCycle, this.selectedGeneric.GenericID)
			.subscribe(
				data => this.setFourPCompanyWiseShare(data),
				error => AlertMessage.Error = error
			);
	}

	setFourPCompanyWiseShare(data){
		if(Library.getLength(data) == 0) return;
		this.companyWiseShareData =(data);		
		this.filtercompanyWiseShareData = (data);	

		setTimeout("calculateTableTotal('tblCompanyWiseShare')",200);		

		this.filterData();
	}
	
	selectCompany(item: any){	
		if(!Library.isNullOrEmpty(this.selectedCompany) && this.selectedCompany.CompanyID == item.CompanyID) this.selectedCompany = null;
		else this.selectedCompany = item;
		
		this.filterData();
	}


	// SKU 

	getFourPSKUWiseShare(){
		AlertMessage.clear();
		this.fourPService.getFourPSKUWiseShare(this.selectedYear, this.selectedMonth, this.selectedCycle, this.selectedGeneric.GenericID)
			.subscribe(
				data => this.setFourPSKUWiseShare(data),
				error => AlertMessage.Error = error
			);
	}

	setFourPSKUWiseShare(data){
		if(Library.getLength(data) == 0) return;
		this.skuWiseShareData = (data);	
		this.filterskuWiseShareData = (data);	

		setTimeout("calculateTableTotal('tblSKUWiseShare')",200);

		this.filterData();
	}
	

	// Formulation 

	getFourPFormulationWiseShare(){
		AlertMessage.clear();
		this.fourPService.getFourPFormulationWiseShare(this.selectedYear, this.selectedMonth, this.selectedCycle, this.selectedGeneric.GenericID)
			.subscribe(
				data => this.setFourPFormulationWiseShare(data),
				error => AlertMessage.Error = error
			);
	}

	setFourPFormulationWiseShare(data){
		if(Library.getLength(data) == 0) return;
		this.formulationWiseShareData = Config.log(data);	
		this.filterformulationWiseShareData = Config.log(data);	

		setTimeout("calculateTableTotal('tblFormulationWiseShare')",200);

		this.filterData();
	}
	



	// Filter Operations


	filterData(){
		this.genericWiseShareData = JSON.parse(JSON.stringify(this.filtergenericWiseShareData));
		this.companyWiseShareData = JSON.parse(JSON.stringify(this.filtercompanyWiseShareData));
		this.skuWiseShareData = JSON.parse(JSON.stringify(this.filterskuWiseShareData));
		this.formulationWiseShareData = JSON.parse(JSON.stringify(this.filterformulationWiseShareData));

		if(this.isLabaid){
			this.selectedCompany = null;

			this.genericWiseShareData = this.genericWiseShareData.filter(r => r.IsLabaid);
			this.companyWiseShareData = this.companyWiseShareData.filter(r => r.IsLabaid);
			this.skuWiseShareData = this.skuWiseShareData.filter(r => r.IsLabaid);
			this.formulationWiseShareData = this.formulationWiseShareData.filter(r => r.IsLabaid);
		}

		if(!Library.isNullOrEmpty(this.selectedCompany)){
			this.skuWiseShareData = this.skuWiseShareData.filter(r => r.CompanyID == this.selectedCompany.CompanyID);
		}

		this.calculateTotal();
	}


	calculateTotal(){

		// generic
		this.genericTotal['totalPValue'] = 0;
		this.genericTotal['totalPresUnit'] = 0;
		this.genericTotal['totalPresValueShare'] = 0;
		this.genericTotal['totalPresUnitShare'] = 0;	
		this.genericTotal['totalLPLValueShare'] = 0;
		this.genericTotal['totalLPLUnitShare'] = 0;	

		this.genericWiseShareData.forEach(item =>{
			this.genericTotal['totalPValue'] += Library.valueDouble(item['PValue']);
			this.genericTotal['totalPresUnit'] += Library.valueDouble(item['PresUnit']);
			this.genericTotal['totalPresValueShare'] += Library.valueDouble(item['PresValueShare']);
			this.genericTotal['totalPresUnitShare'] += Library.valueDouble(item['PresUnitShare']);
			this.genericTotal['totalLPLValueShare'] += Library.valueDouble(item['LPLValueShare']);
			this.genericTotal['totalLPLUnitShare'] += Library.valueDouble(item['LPLUnitShare']);
		});

		// company
		this.companyTotal['totalPValue'] = 0;
		this.companyTotal['totalPresUnit'] = 0;
		this.companyTotal['totalPresValueShare'] = 0;
		this.companyTotal['totalPresUnitShare'] = 0;		
		this.companyTotal['totalValueSharePercentage'] = 0;
		this.companyTotal['totalUnitSharePercentage'] = 0;		
		
		this.companyWiseShareData.forEach(item =>{
			this.companyTotal['totalPValue'] += Library.valueDouble(item['PValue']);
			this.companyTotal['totalPresUnit'] += Library.valueDouble(item['PresUnit']);
			this.companyTotal['totalPresValueShare'] += Library.valueDouble(item['PresValueShare']);
			this.companyTotal['totalPresUnitShare'] += Library.valueDouble(item['PresUnitShare']);
			this.companyTotal['totalValueSharePercentage'] += Library.valueDouble(item['ValueSharePercentage']);
			this.companyTotal['totalUnitSharePercentage'] += Library.valueDouble(item['UnitSharePercentage']);
		});
		
		// sku
		this.skuTotal['totalPValue'] = 0;
		this.skuTotal['totalPresValueShare'] = 0;
		this.skuTotal['totalPresUnit'] = 0;
		this.skuTotal['totalPresUnitShare'] = 0;		
		
		this.skuWiseShareData.forEach(item =>{
			this.skuTotal['totalPValue'] += Library.valueDouble(item['PValue']);
			this.skuTotal['totalPresValueShare'] += Library.valueDouble(item['PresValueShare']);
			this.skuTotal['totalPresUnit'] += Library.valueDouble(item['PresUnit']);
			this.skuTotal['totalPresUnitShare'] += Library.valueDouble(item['PresUnitShare']);
		});

		// formulation
		this.formulationTotal['totalPValue'] = 0;
		this.formulationTotal['totalPresValueShare'] = 0;
		this.formulationTotal['totalPresUnit'] = 0;
		this.formulationTotal['totalPresUnitShare'] = 0;		
		
		this.formulationWiseShareData.forEach(item =>{
			this.formulationTotal['totalPValue'] += Library.valueDouble(item['PValue']);
			this.formulationTotal['totalPresValueShare'] += Library.valueDouble(item['PresValueShare']);
			this.formulationTotal['totalPresUnit'] += Library.valueDouble(item['PresUnit']);
			this.formulationTotal['totalPresUnitShare'] += Library.valueDouble(item['PresUnitShare']);
		});

	}




	getFourPAllCompanyShare(){
		AlertMessage.clear();
		this.fourPAllCompanyShare = [];
		this.fourPService.getFourPAllCompanyShare(this.selectedYear, this.selectedMonth, this.selectedCycle)
			.subscribe(
				data => this.setFourPAllCompanyShare(data),
				error => AlertMessage.Error = error
			);
	}


	setFourPAllCompanyShare(data){
		this.fourPAllCompanyShare = data;
		setTimeout("calculateTableTotal('tblfourPAllCompanyShare')",200);
	}



	clear(){
		AlertMessage.clear();
		this.genericWiseShareData = [];
		this.filtergenericWiseShareData = [];
		this.companyWiseShareData = [];
		this.filtercompanyWiseShareData = [];
		this.skuWiseShareData = [];
		this.filterskuWiseShareData = [];
		this.formulationWiseShareData = [];
		this.filterformulationWiseShareData = [];	
	}


	// Others

	SortData(Data: any[], fieldName: string){
		Data = Library.sortArray(Data, fieldName);
	}

} // END of MAIN CLASS