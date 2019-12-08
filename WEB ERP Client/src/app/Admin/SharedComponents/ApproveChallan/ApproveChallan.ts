import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';

import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
import { Common } from "../../../library/common";


import { InventoryService } from "../../../services/inventory.service";
import { ChallanService } from "../../../services/challan.service";
import { UserService } from '../../../services/user.service';


//Guard
import { AuthGuard } from '../../../authGuard.guard';


@Component({
	selector: 'ApproveChallan',
	templateUrl: 'ApproveChallan.html'
})
export class ApproveChallan implements OnInit {

	
	@Input() Challan: any;
	@Input() ShowApproval: boolean;

	@Output() initialized: EventEmitter<boolean> = new EventEmitter<boolean>();

	ChallanDetails: any[] = [];

	user: any;


	challanApprovalRemarks: string = "";

	constructor(
		private authGuard: AuthGuard, private userService: UserService, private inventoryService: InventoryService, private challanService: ChallanService
	) { }

	ngOnInit() {
		this.user = this.userService.getLoggedUser();

		this.getChallanDetails();
	}

	
	getChallanDetails(){

		this.ChallanDetails = [];


		this.challanService.getChallanDetails(this.Challan.ChallanID)
		.subscribe(
			data => this.ChallanDetails = data,
			error => AlertMessage.Error = error
		);
	}

	
	approveChallans(){
				
		this.challanService.approveChallans(this.Challan.ChallanID, this.challanApprovalRemarks, this.user['userid'], this.Challan.LocationID)
		.subscribe(
			response => this.challanApproveSuccess(response),
			error => AlertMessage.Error = error
		);
		
	}

	challanApproveSuccess(res: any){
		AlertMessage.setApproveSuccess(res);
		
		setTimeout(() => {
			this.initialized.emit(true);
			this.ChallanDetails = [];		
			AlertMessage.clear();
		}, 1000);
	}

}