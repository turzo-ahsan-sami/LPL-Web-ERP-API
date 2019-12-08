import { Component,OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";

//Service
import { UserService } from '../../../services/user.service';
import { DashboardService } from '../../../services/dashboard.service';
import { MISService } from '../../../services/mis.service';
import { InventoryService } from "../../../services/inventory.service";
import { ChallanService } from "../../../services/challan.service";
import { ProductionPlanningService } from "../../../services/productionPlanning.service";



//Guard
import { AuthGuard } from '../../../authGuard.guard';

declare var $ : any;
declare var moment : any;

@Component({
	templateUrl: 'DashboardDistribution.html'
})
export class DashboardDistribution implements OnInit {

	message: string = "";
	errors: string = "";
	user: any;

	locationCode: string = '0';

	challansRequested: any[] = [];

	challanApprovalRemarks: string = "";
	isRequestedChallans: boolean = false;
	selectedChallanDetails: any[] = [];
	SelectedChallan: any = null;

	isDistributionManager: boolean = false;

	isChildInitialized: boolean = false;

	constructor(
		private fb: FormBuilder, private authGuard: AuthGuard, private userService: UserService, private dashboardService: DashboardService, 
		private misService: MISService, private inventoryService: InventoryService, private planningService: ProductionPlanningService, private challanService: ChallanService
	) 
	{ 

	}

	ngOnInit() {

		this.message = this.errors = "";
		this.user = this.userService.getLoggedUser(); 
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		this.locationCode = this.user.locationcode;
		if(this.locationCode == 'HO') 
		{
			if(this.user['employeeid']=="LPL02917") this.isDistributionManager = true;
			this.locationCode = '0';
		}

		this.challansRequested = [];

		this.loadRequestedChllans();

		setTimeout("initJS()",100);
	}


	initializeDatepicker(e: boolean){
		
		this.isChildInitialized = e;

		if(this.isChildInitialized) this.loadRequestedChllans();
	}


	loadRequestedChllans(){
		if(this.isDistributionManager == false ) return;

		this.challansRequested = [];

		this.challanService.getRequestedChallan(this.locationCode)
		.subscribe(
			data => this.challansRequested = data,
			error => AlertMessage.Error = error
		);
	}



	approveChallans(){
		

		
		this.challanService.approveChallans(this.SelectedChallan.ChallanID, this.challanApprovalRemarks, this.user['userid'], this.SelectedChallan.LocationID)
		.subscribe(
			response => this.setSaveSuccess(response),
			error => AlertMessage.Error = error
		);
		
	}

	setSaveSuccess(res){

		AlertMessage.Message="Successfully approved";


		setTimeout(() => {

			this.isRequestedChallans = false;
			this.loadRequestedChllans();
		}, 1000);		
	}


	getChallanDetails(Challan: any){
		this.SelectedChallan = null;
		setTimeout(() => {
			this.SelectedChallan = Challan;
		}, 500);
	}


	IsNewData(ApprovedOn: string){
		return Library.isNewData(ApprovedOn);
	}

	sortChallansRequested(filedName:string){
		this.challansRequested = Library.sortArray(this.challansRequested, filedName);	
	}
}