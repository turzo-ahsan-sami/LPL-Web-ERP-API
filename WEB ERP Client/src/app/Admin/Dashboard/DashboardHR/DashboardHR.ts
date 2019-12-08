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



//Guard
import { AuthGuard } from '../../../authGuard.guard';

declare var $ : any;
declare var moment : any;

@Component({
	templateUrl: 'DashboardHR.html'
})
export class DashboardHR implements OnInit {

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

	constructor(
		private fb: FormBuilder, private authGuard: AuthGuard, private userService: UserService, private dashboardService: DashboardService, 
		private misService: MISService, private inventoryService: InventoryService, private planningService: ProductionPlanningService
	) 
	{ 

	}

	ngOnInit() {

		setTimeout("showLoader()", 100);
		
		this.message = this.errors = "";
		this.user = this.userService.getLoggedUser();		
		this.authGuard.hasUserThisMenuPrivilege(this.user);




		setTimeout("hideLoader()", 2000);
		setTimeout("initJS()", 100);
	}


}