import { Component, OnInit, Input } from '@angular/core';

import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
import { Common } from "../../../library/common";
import { AuthorizedUser } from "../../../library/AuthorizedUser";


//Service
import { UserService } from '../../../services/user.service';
import { InventoryService } from "../../../services/inventory.service";
import { ComparativeStudyService } from "../../../services/comparativeStudy.service";
import { MaterialService } from "../../../services/material.service";
import { RequisitionService } from "../../../services/requisition.service";

//Guard
import { AuthGuard } from '../../../authGuard.guard';

import { CommonDataEntryClass } from "../../../classes/CommonDataEntry.class";

declare var $: any;
declare var moment: any;

@Component({
	selector: 'RequisitionReport',
	templateUrl: 'RequisitionReport.html'
})


export class RequisitionReport implements OnInit {

	constructor(private authGuard: AuthGuard, private inventoryService: InventoryService, private userService: UserService, private comparativeStudy: ComparativeStudyService,  private materialService: MaterialService, private requisitionService: RequisitionService) { }

	@Input() RequisitionCode: string;

	user: any;

	RequisitionDetails: any[] = [];
	RequisitionDetailsReport: any = null;
	isImport: boolean = false;

	PODetails: any[] = [];
	LCDetails: any[] = [];
	GRN: any[] = [];
	GRNDetails: any[] = [];

	requisitions: any[] = [];

	MaterialQuotations: any[] = [];

	totalPOQuantity : number = 0;
	totalLCQuantity : number = 0;
	totalReceiveQuantity : number = 0;
	totalRequisitionQuantity : number = 0;
	totalRemainingQuantity : number = 0;
	totalPORemainingQuantity: number =0 ;
	totalLCRemainingQuantity: number =0 ;

	materialCode: string = "";

	isRequisitionCompleted: boolean = false;

	isIncorrectGRN : boolean = false;

	HasEditAuth: boolean = false;
	IsEditEnabled: boolean = false;
	IsCancelRequisition: boolean = false;
	ReasonToCancel: string = "";

	isSCMEmployee: boolean = false;



	// Rollback 
	IsRollBack: boolean = false;
	
	rollbackEntry: CommonDataEntryClass = {
		ID : 0,
		Code : "",
		Data: [],
		EmployeeCode : "",
		Remarks : "",
		TypeID : 0,
	}


	selectedTabCode: string = 'RD';
	referenceCode: string = "";

	ngOnInit() {

		AlertMessage.init();

		this.user = this.userService.getLoggedUser();
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		if(AuthorizedUser.isPPICManager(this.user) || AuthorizedUser.isItLogin(this.user) || this.user['employeeid']=="LPL03791") this.HasEditAuth = true;

		this.isSCMEmployee = AuthorizedUser.isCommercialDepartment(this.user) || AuthorizedUser.isItLogin(this.user);

		this.getRequisitionDetails();
	}


	getRequisitionDetails(){
		this.RequisitionDetails = [];
		this.RequisitionDetailsReport = null;
		this.requisitions = [];
		this.isRequisitionCompleted = false;

		this.IsEditEnabled = false;
		this.IsCancelRequisition = false;
		this.ReasonToCancel = "";

		this.materialService.getRequisitionReport(this.RequisitionCode)
		.subscribe(
			data => this.setRequisitionDetails(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}
	
	
	setRequisitionDetails(data){			
		this.RequisitionDetails = data['Details'];
		this.RequisitionDetailsReport = data['Requisition'];
		this.requisitions = data['LatestRequisition'];

		this.PODetails = data['PODetails'];
		this.LCDetails = data['LCDetails'];
		this.GRN = data['GRN'];
		this.GRNDetails = data['GRNDetails'];

		this.MaterialQuotations = data['MaterialQuotations'];

		this.isIncorrectGRN = false;

		//this.IsCancelRequisition = this.RequisitionDetailsReport.IsCanceled;

		if(this.RequisitionDetails.length > 0) this.materialCode = this.RequisitionDetails[0].MaterialCode;

		if(this.LCDetails.length>0 && this.PODetails.length == 0) this.isImport = true;
		else this.isImport = false;

		this.totalRequisitionQuantity = Library.getTotalValue(this.RequisitionDetails, "Qty");

		if(this.isImport)
		{
			this.totalLCQuantity = Library.getTotalValue(this.LCDetails, "Quantity");
			this.totalLCRemainingQuantity = this.totalRequisitionQuantity - this.totalLCQuantity;
		}
		else{
			this.totalPOQuantity = Library.getTotalValue(this.PODetails, "Quantity");
			this.totalPORemainingQuantity = this.totalRequisitionQuantity - this.totalPOQuantity;
		}

		var details = this.GRNDetails.filter(g=> g.MaterialCode == this.materialCode);

		this.totalReceiveQuantity = Library.getTotalValue(details, "ReceiveQuantity");

		this.totalRemainingQuantity = this.totalRequisitionQuantity - this.totalReceiveQuantity;

		if(this.totalReceiveQuantity >= this.totalRequisitionQuantity) this.isRequisitionCompleted = true;
		if( this.GRNDetails.length> 0 && (details==null || details.length==0)) this.isIncorrectGRN = true;

	}





	// EDIT

	updateRequisition(){
		
		if(Library.getLength(this.RequisitionDetails) == 0) return;

		var requisition = JSON.parse(JSON.stringify(this.RequisitionDetails));

		requisition.forEach(function(v){	
			
			v['Quantity'] = v.Qty;
			
			delete v.Qty;

			delete v.MaterialName;
			delete v.UOM;
			delete v.Source;
			delete v.Remarks;
			delete v.ShortSpec;	
		});

		var encodeData = Library.encode(requisition);

		this.requisitionService.updateRequisition(this.RequisitionCode, this.RequisitionDetailsReport.Remarks, encodeData, this.user['employeeid'])
		.subscribe(
			response => this.setUpdateSuccess(),
			error => AlertMessage.setErrorMessage(error)
		);
	}



	cancelRequisition(){
		if(Library.isNullOrEmpty(this.ReasonToCancel)){
			AlertMessage.setCustomErrorMessage("Reason can not be empty!");
			return;
		}

		this.requisitionService.cancelRequisition(this.RequisitionCode, this.ReasonToCancel, this.user['employeeid'])
		.subscribe(
			response => this.setCancelSuccess(),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setUpdateSuccess(){
		AlertMessage.setUpdateSuccess();
		setTimeout(() => {
			AlertMessage.init();
			this.getRequisitionDetails();	
		}, 1000);
	}

	setCancelSuccess(){
		AlertMessage.setDeleteSuccess();
		setTimeout(() => {
			AlertMessage.init();
			this.getRequisitionDetails();	
		}, 1000);
	}


	// ROLL BACK

	RollBackToPendingRequisitionsPanel(){
		AlertMessage.clear();
		this.IsRollBack = true;
		this.rollbackEntry = {
			ID : 0,
			Code : this.RequisitionCode,
			Data: [],
			EmployeeCode : this.user.employeeid,
			Remarks : "",
			TypeID : 0,
		}

		if(!Library.isNullOrEmpty(this.RequisitionDetails[0].Source) && this.RequisitionDetails[0].Source == 'Local') this.rollbackEntry.TypeID = 0;
		else if(!Library.isNullOrEmpty(this.RequisitionDetails[0].Source) && this.RequisitionDetails[0].Source == 'Import') this.rollbackEntry.TypeID = 1;

		setTimeout("scrollAt('', 0)",500);	
	}


	RollBackRequisition(){
		AlertMessage.clear();

		// if(Library.isNullOrZero(this.rollbackEntry.TypeID)) { AlertMessage.setCustomErrorMessage('Please select source type.'); return;}		

		if(Library.isNullOrEmpty(this.rollbackEntry.Remarks)) { AlertMessage.setCustomErrorMessage('Please provide reason to roll back.'); return;}		
		
		this.requisitionService.RollBackRequisition(this.rollbackEntry.Code, this.rollbackEntry.TypeID, this.rollbackEntry.EmployeeCode, this.rollbackEntry.Remarks)
		.subscribe(
			response => this.setRollbackSuccess(),
			error => { this.IsRollBack = false; AlertMessage.setErrorMessage(error) }
		)		
		
	}

	
	setRollbackSuccess(){
		AlertMessage.setSuccessMessage("Roll back to pending requisitions successful");

		setTimeout(() => {
			AlertMessage.clear();	

			this.IsRollBack = false;

			this.rollbackEntry = {
				ID : 0,
				Code : "",
				Data: [],
				EmployeeCode : "",
				Remarks : "",
				TypeID: 0,
			}
			

			this.setReferenceModule('', this.RequisitionCode);
			
		}, 1000);
	}



	getMaterialSpecs(material: any){
		return Common.getMaterialSpecs(material);
	}




	loadCSReport(){
		this.referenceCode = "";
		this.selectedTabCode = 'CS';
		if(Library.getLength(this.PODetails) == 0) return;
		this.referenceCode = this.PODetails[0]['CSCode'];
	}


	loadPOReport(){
		this.referenceCode = "";
		this.selectedTabCode = 'PO';
		if(Library.getLength(this.PODetails) == 0) return;
		this.referenceCode = this.PODetails[0]['POID'];
	}


	loadGRNReport(){
		this.referenceCode = "";
		this.selectedTabCode = 'GRN';
		
	}


	loadBillReport(){
		this.referenceCode = "";
		this.selectedTabCode = 'Bill';
		
	}






	// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}

	closePanel(){
		AlertMessage.ClosePanelCode = "PR"; 
	}

}