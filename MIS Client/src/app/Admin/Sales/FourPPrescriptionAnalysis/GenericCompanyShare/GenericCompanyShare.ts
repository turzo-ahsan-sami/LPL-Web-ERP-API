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
    selector: 'GenericCompanyShare',
	templateUrl: 'GenericCompanyShare.html'
})


export class GenericCompanyShare implements OnInit, AfterViewInit {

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
	
	genericCompanyShareHeader: any[] = [];
	genericCompanyShare: any[] = [];
	filtergenericCompanyShare: any[] = [];
			
	isLabaid: boolean = false;

	constructor(private userService: UserService, private authGuard: AuthGuard, private fourPService: FourPService) 
	{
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
        this.getGenericCompanyShare();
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
        this.getGenericCompanyShare();
    }


	// generic

	getGenericCompanyShare(){
		AlertMessage.clear();		
		this.genericCompanyShare = [];
		this.fourPService.getGenericCompanyShare(this.selectedYear, this.selectedMonth, this.selectedCycle)
			.subscribe(
				data => this.setGenericCompanyShare(data),
				error => AlertMessage.Error = error
			);
	}

	setGenericCompanyShare(data){
		this.genericCompanyShareHeader = data['Header'];
		this.genericCompanyShare = data['report'];
	}
	
	

	// Others

	SortData(Data: any[], fieldName: string){Data = Library.sortArray(Data, fieldName)}

} 