import { Component,OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";
import { AuthorizedUser } from "../../../library/AuthorizedUser";

//Service
import { UserService } from '../../../services/user.service';
import { DashboardService } from '../../../services/dashboard.service';
import { MISService } from '../../../services/mis.service';
import { InventoryService } from "../../../services/inventory.service";
import { SupplyChainService } from "../../../services/supplychain.service";
import { ProductionPlanningService } from "../../../services/productionPlanning.service";

import { Departments } from '../../../classes/Departments.class';


//Guard
import { AuthGuard } from '../../../authGuard.guard';

declare var $ : any;
declare var moment : any;


@Component({
	templateUrl: 'DashboardCommercial.html'
})
export class DashboardCommercial implements OnInit {

	message: string="";
	errors: string="";
	user: any;

	
	isSCMEmployee: boolean = false;

	departments = new Departments();

	purchaseorderQCreport: any[] = [];

	TotalPO: number = 0;
	TotalPOClosable: number = 0;

	constructor(
		private authGuard: AuthGuard, private userService: UserService, private dashboardService: DashboardService, private scmService: SupplyChainService,
		private misService: MISService, private inventoryService: InventoryService, private planningService: ProductionPlanningService, private router: Router
	) 
	{ 

	}

	ngOnInit() {

		AlertMessage.init();
		
		this.message = this.errors = "";
		this.user = this.userService.getLoggedUser();		
		this.authGuard.hasUserThisMenuPrivilege(this.user);



		if(AuthorizedUser.isSupplyChainEmployee(this.user) || AuthorizedUser.isItLogin(this.user)) 
		{
			this.getPurchaseOrderQCReport();
		}		
		else if(this.user.department == this.departments.PMD) this.router.navigate(['pmd/dashboard']);
		else if(this.user.department == this.departments.Admin) this.router.navigate(['admin/dashboard']);
		else if(this.user.department == this.departments.Sales) this.router.navigate(['sales/dashboard']);
		else if(this.user.department == this.departments.Distribution) this.router.navigate(['distribution/dashboard']);
		else if(this.user.department ==this.departments.Human_Resource) this.router.navigate(['hr/dashboard']);
		else if(this.user.department == this.departments.Supply_Chain_Management) this.router.navigate(['commercial/dashboard']);
		else this.router.navigate(['hrms/addressbook']);

	}


	getPurchaseOrderQCReport(){
		
		this.purchaseorderQCreport = [];
		this.TotalPO = 0;
		this.TotalPOClosable = 0;

		this.scmService.getPurchaseOrderQCReport()
		.subscribe(
			data => this.setPurchaseOrderQCReport(data),
			error => AlertMessage.setErrorMessage(error)
		)
	}


	setPurchaseOrderQCReport(data){
		this.purchaseorderQCreport = data;

		this.TotalPO = Common.calculateTotal(this.purchaseorderQCreport, 'TotalPO');
		this.TotalPOClosable = Common.calculateTotal(this.purchaseorderQCreport, 'TotalPOClosable');
	}




	// Sort 
	sortData(Data: any[], fieldName: string){
		Data = Library.sortArray(Data, fieldName);
	}


	// NEW DATA
	IsNewData(Date: string){
		return Library.isNewData(Date);
	}

	
	
	// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}


}