import { Component, OnInit, Input } from '@angular/core';

import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";
import { Library } from "../../../library/library";


//Service
import { UserService } from '../../../services/user.service';
import { MaterialService } from '../../../services/material.service';


//Guard
import { AuthGuard } from '../../../authGuard.guard';


declare var $: any;
declare var moment: any;


// This report is called from Material Analysis and Requisition/Material Report -> Requisition Quantity

@Component({
	selector: 'RequisitionDetails',
	templateUrl: 'RequisitionDetails.html'
})

export class RequisitionDetails implements OnInit {

	@Input() MaterialCode: string;
	
	user: any;

	MaterialName: string = "";

	RequisitionDetails: any[] = [];
	POLCDetails: any[] = [];
	POLCRemainingDetails: any[] = [];
	GRNHistory: any[] = [];


	constructor(private authGuard: AuthGuard, private userService: UserService, private materialService: MaterialService) { }


	ngOnInit() {

		AlertMessage.init();

		this.user = this.userService.getLoggedUser();
		this.authGuard.hasUserThisMenuPrivilege(this.user);
		
		this.materialService.getMaterialList(this.MaterialCode)
		.subscribe(
			data => { this.MaterialName = data[0]['MaterialName']; this.getMaterialRequisitionQuantityStatus(); }
		)		

	}


	
	

	getMaterialRequisitionQuantityStatus(){
		
		this.RequisitionDetails = [];
		this.POLCDetails = [];
		this.POLCRemainingDetails = [];
		
		this.materialService.getMaterialRequisitionQuantityStatus(this.MaterialCode)
		.subscribe(
			data => this.setMaterialRequisitionQuantityStatus(data),
			error => AlertMessage.Error = error
		);
	}

	setMaterialRequisitionQuantityStatus(data){

		this.RequisitionDetails = data['Requisition'];
		this.POLCDetails = data['PurchaseOrder'];
		this.POLCRemainingDetails = data['PurchaseOrderRemaining'];
		this.GRNHistory = data['GRNHistory'];



		this.POLCRemainingDetails.forEach(item => item['RemainingQuantity'] = this.getPORemainingQuantity(item));

		setTimeout("calculateTableTotal('divRequisitionDetails')",100);
		setTimeout("calculateTableTotal('divPOLCRemaining')",100);
		setTimeout("calculateTableTotal('divPOLCDetails')",100);
		setTimeout("calculateTableTotal('divGRNHistory')",100);
	}




	// PO Remaining Qty
	getPORemainingQuantity(item: any){
		var PORemainingQty;
		PORemainingQty = Library.valueDouble(item['RequisitionQuantity']) - Library.valueDouble(item['Quantity']);
		return PORemainingQty;
	}

	
	
	/// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}

	closePanel(){
		AlertMessage.ClosePanelCode = "RD"; 
	}

}