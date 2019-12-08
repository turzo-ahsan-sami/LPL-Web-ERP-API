import { Component, OnInit, Input } from '@angular/core';

import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
import { Common } from "../../../library/common";
import { AuthorizedUser } from "../../../library/AuthorizedUser";


//Service
import { UserService } from '../../../services/user.service';
import { LCService } from '../../../services/lc.service';
import { SharedComponentServiceService } from "../../../services/sharedComponentService.service";
import { InventoryService } from "../../../services/inventory.service";
import { ComparativeStudyService } from "../../../services/comparativeStudy.service";
import { MaterialService } from "../../../services/material.service";

//Guard
import { AuthGuard } from '../../../authGuard.guard';

import { CommonDataEntryClass } from "../../../classes/CommonDataEntry.class";

declare var $: any;
declare var moment: any;


@Component({
	selector: 'LCReport',
	templateUrl: 'LCReport.html'
})


export class LCReport implements OnInit {

	@Input() LCCode: string;
	@Input() DisplayContentOnly: boolean = false;
	
	user: any;

	LC: any = null;
	LCDetails: any[] = [];
	GRNDetails: any[] = [];

	totalAmount: number = 0;


	// Cancel LC
	hasCancelAuth: boolean = false;
	IsCancelLC: boolean = false;

	cancelEntry: CommonDataEntryClass = {
		ID : 0,
		Code : "",
		Data: [],
		EmployeeCode : "",
		Remarks:"", TypeID : 0
	}
	
	// Close LC
	IsCloseLC: boolean = false;

	closeEntry: CommonDataEntryClass = {
		ID : 0,
		Code : "",
		Data: [],
		EmployeeCode : "",
		Remarks:"", TypeID : 0
	}

	constructor( private authGuard: AuthGuard, private userService: UserService, private sharedService: SharedComponentServiceService, private lcService: LCService, private comparativeStudy: ComparativeStudyService,) { }

	ngOnInit() {

		setTimeout("showLoader()",100);

		this.user = this.userService.getLoggedUser(); 
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		this.hasCancelAuth = AuthorizedUser.isItLogin(this.user) || AuthorizedUser.isCommercialManager(this.user);

		this.getLCReport();

		setTimeout("initJS()",100);
	}

	getLCReport(){
		this.lcService.getLCReport(this.LCCode)
		.subscribe(
			data => this.setLCReport(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setLCReport(data){

		this.LC = data['LC'];
		this.LCDetails = data['LCDetails'];
		this.GRNDetails = data['GRNDetails'];

		this.calculateAmount();
	}

	calculateAmount(){
		this.totalAmount = 0;
		for(let item of this.LCDetails){ 
			item['Amount'] = Library.valueDouble(item['Quantity']) * Library.valueDouble(item['Rate']); 
			this.totalAmount += Library.valueDouble(item['Amount']);
		}
	}

	// Cancel LC

	openCancelLCPanel(){
		AlertMessage.clear();
		this.IsCancelLC = true;
		this.cancelEntry = {
			ID : 0,
			Code : this.LCCode,
			Data: [],
			EmployeeCode : this.user.employeeid,
			Remarks:"", TypeID : 0
		}
		setTimeout("scrollAt('', 0)",500);
	}


	cancelLC(){
		AlertMessage.clear();

		if(Library.isNullOrEmpty(this.cancelEntry.Remarks)) { AlertMessage.setCustomErrorMessage('Please provide reason to cancel.'); return;}		
		
		this.comparativeStudy.cancelLC(this.cancelEntry.Code, this.cancelEntry.EmployeeCode, this.cancelEntry.Remarks)
		.subscribe(
			response => this.setCancelSucces(),
			error => AlertMessage.setErrorMessage(error)
		)		
	}

	
	setCancelSucces(){
		AlertMessage.setSuccessMessage("Successfully Canceled LC");

		setTimeout(() => {
			AlertMessage.clear();	
			this.cancelEntry = {
				ID : 0,
				Code : "",
				Data: [],
				EmployeeCode : "",
				Remarks:"", TypeID : 0
			}
			
			this.setReferenceModule('', this.LCCode);
			
		}, 1000);
	}
	
	// Close LC
	openCloseLCPanel(){
		AlertMessage.clear();
		this.IsCloseLC = true;
		this.closeEntry = {
			ID : 0,
			Code : this.LCCode,
			Data: [],
			EmployeeCode : this.user.employeeid,
			Remarks:"", TypeID : 0
		}
		setTimeout("scrollAt('', 0)",500);
	}


	closeLC(){
		AlertMessage.clear();

		if(Library.isNullOrEmpty(this.closeEntry.Remarks)) { AlertMessage.setCustomErrorMessage('Please provide LC closing remarks.'); return;}		
		
		this.comparativeStudy.closeLC(this.closeEntry.Code, this.closeEntry.EmployeeCode, this.closeEntry.Remarks)
		.subscribe(
			response => this.setCloseSucces(),
			error => AlertMessage.setErrorMessage(error)
		)		
	}

	
	setCloseSucces(){
		AlertMessage.setSuccessMessage("Successfully Closed LC");

		setTimeout(() => {
			AlertMessage.clear();	
			this.closeEntry = {
				ID : 0,
				Code : "",
				Data: [],
				EmployeeCode : "",
				Remarks:"", TypeID : 0
			}
			
			this.setReferenceModule('', this.LCCode);
			
		}, 1000);
	}


	// Unlock LC 
	UnlockLC(){
		this.comparativeStudy.unlockLC(this.LCCode, this.user.employeeid)
		.subscribe(
			response => this.setUnlockSucces(),
			error => AlertMessage.setErrorMessage(error)
		)
	}
	setUnlockSucces(){
		AlertMessage.setSuccessMessage('Successfully unlocked');
		setTimeout(() => {
			AlertMessage.clear();				
			this.setReferenceModule('', this.LCCode);
		}, 1000);
	}
	
	

	/// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}

	closePanel(){
		AlertMessage.ClosePanelCode = "LC"; 
	}

	
}