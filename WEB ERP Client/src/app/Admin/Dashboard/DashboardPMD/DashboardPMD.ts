import { Component,OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { Config } from "../../../config";
import { Library } from "../../../library/library";import { AlertMessage } from "../../../library/AlertMessage";

//Service
import { UserService } from '../../../services/user.service';
import { DashboardService } from '../../../services/dashboard.service';
import { MISService } from '../../../services/mis.service';
import { InventoryService } from "../../../services/inventory.service";
import { ProductionPlanningService } from "../../../services/productionPlanning.service";

import { Departments } from '../../../classes/Departments.class';


//Guard
import { AuthGuard } from '../../../authGuard.guard';



declare var $ : any;
declare var moment : any;

@Component({
	templateUrl: 'DashboardPMD.html'
})
export class DashboardPMD implements OnInit {


	
	message: string="";
	errors: string="";
	user: any;


	isMDRightPanel: boolean = false;

	MDPendingCSItems: any[];
	MDPendingCSCode: string;
	MDPendingCSItemDetails: any[];
	Remarks: string = "";

	isSupplierPanel: boolean = false;
	supplierHistory: any[];
	SupplierID: string;
	suppliername: string;
	suppliers: any[];

	isMaterialPanel: boolean = false;
	materialPurchaseHistory: any[];
	MaterialName: any;

	departments = new Departments();

	constructor(
		private fb: FormBuilder, private authGuard: AuthGuard, private userService: UserService, private dashboardService: DashboardService, 
		private misService: MISService, private inventoryService: InventoryService, private planningService: ProductionPlanningService, private router: Router
	) 
	{ 

	}

	ngOnInit() {

		setTimeout("showLoader()", 100);
		
		this.message = this.errors = "";
		this.user = this.userService.getLoggedUser();		
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		if(this.user.department== this.departments.Information_Technology || this.user.department == this.departments.PMD) {
			this.router.navigate(['pmd/dashboard']);
		}		
		else if(this.user.department == this.departments.Admin) this.router.navigate(['admin/dashboard']);
		else if(this.user.department == this.departments.Sales) this.router.navigate(['sales/dashboard']);
		else if(this.user.department == this.departments.Commercial) this.router.navigate(['commercial/dashboard']);
		else if(this.user.department == this.departments.Distribution) this.router.navigate(['distribution/dashboard']);
		else if(this.user.department ==this.departments.Human_Resource) this.router.navigate(['hr/dashboard']);
		else if(this.user.department == this.departments.Supply_Chain_Management) this.router.navigate(['commercial/dashboard']);
		else this.router.navigate(['hrms/addressbook']);
		


		setTimeout("hideLoader()", 2000);
		setTimeout("initJS()", 100);
	}


}