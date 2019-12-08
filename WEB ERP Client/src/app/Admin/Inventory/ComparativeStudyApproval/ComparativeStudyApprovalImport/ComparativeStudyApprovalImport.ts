import { Component, OnInit, DoCheck } from '@angular/core';
import { Router } from '@angular/router';

// library
import { Library } from "../../../../library/library";
import { AlertMessage } from "../../../../library/AlertMessage";
import { Common } from "../../../../library/common";
import { Config } from "../../../../config";
import { AuthorizedUser } from "../../../../library/AuthorizedUser";

// Service
import { UserService } from "../../../../services/user.service";
import { InventoryService } from "../../../../services/inventory.service";
import { ProductionPlanningService } from "../../../../services/productionPlanning.service";
import { ComparativeStudyService } from "../../../../services/comparativeStudy.service";
import { SharedComponentServiceService } from "../../../../services/sharedComponentService.service";
import { MaterialService } from "../../../../services/material.service";
import { BillService } from "../../../../services/bill.service";

// Guard
import { AuthGuard } from "../../../../authGuard.guard";

// Class
import { QuotationReceiveStatus, DepartmentCode } from "../../../../classes/Quotation.class";
import { CSReviewedStatus } from "../../../../classes/Quotation.class";
import { CommonDataEntryClass } from "../../../../classes/CommonDataEntry.class";

declare var $: any;
declare var moment: any;


@Component({
	selector: 'ComparativeStudyApprovalImport',
	templateUrl: 'ComparativeStudyApprovalImport.html'
})


export class ComparativeStudyApprovalImport implements OnInit, DoCheck {


	user: any;

	SourceType: string = "import";
	CSWaitingforReview: any[] = [];
	CSWaitingforApproval: any[] = [];
	CSWaitingforVerification: any[] = [];
	CSWaitingforManagementApproval: any[] = [];


	IsIT: boolean = false;
	hasFullAccessSCM: boolean = false;
	hasFullAccessAccounts: boolean = false;
	IsMarketingGM: boolean = false;
	IsManagingDirector: boolean = false;


	// CS Report
	selectedCSCode: string = "";
	selectedCSID: number = 0;
	selectedCSIDs: string = "";

	CurrencyList: any[] = [];
	
	CSDetailsLocal: any = null;
	CSDetails: any[] = [];
	MaterialDetails: any[] = [];

	ReviewRemarks: string = "";


	// Request for correction

	requestForCorrectionEntry: CommonDataEntryClass = {
		ID : 0,
		Code : "",
		Data: [],
		EmployeeCode : "",
		Remarks:"", TypeID : 0
	}

	userPermission: any;

	userPermissionfetched: number = 0;
	
	constructor( private authGuard: AuthGuard, private userService: UserService, private inventoryService: InventoryService, private materialService: MaterialService, private planningService: ProductionPlanningService, private comparativeStudy: ComparativeStudyService, private billService: BillService ) 
	{
		this.user = this.userService.getLoggedUser();
		// this.authGuard.hasUserThisMenuPrivilege(this.user);
		// this.userPermission = Config.getPermission();
	}

	

	
	ngDoCheck(){
		this.userPermission = Config.getPermission();
		
		if(!Library.isNullOrEmpty(this.userPermission)){
			if(this.userPermission.HasFullAccess) this.userPermissionfetched++;
		}
		
		if(this.userPermissionfetched == 1){
			// Commercial Manager
			if(this.hasFullAccessSCM = AuthorizedUser.isCommercialDepartment(this.user)) this.getCSWaitingforReview();

			// Accounts Manager
			else if(this.hasFullAccessAccounts = AuthorizedUser.isAccountsDepartment(this.user)) this.getCSWaitingforApproval();
			
			// GM Markteting
			else if(this.IsMarketingGM = AuthorizedUser.isMarketingGeneralManager(this.user)) this.getCSWaitingforVerification();

			// Managing Director
			else if(this.IsManagingDirector = AuthorizedUser.isManagingDirector(this.user)) this.getCSWaitingforManagementApproval();
		}
	} 

	

	ngOnInit() {
		AlertMessage.init();		
	}


	


	// Review
			
	getCSWaitingforReview(){
	
		AlertMessage.init();
		this.ReviewRemarks = "";	
		this.CSWaitingforReview = [];
	
		this.comparativeStudy.getCSImportWaitingforApproval(DepartmentCode.Commercial)
		.subscribe(
			data => this.setCSWaitingforReview(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setCSWaitingforReview(data){

		this.CSWaitingforReview = data;

		for(let item of this.CSWaitingforReview){
			item['IsSelected'] = false;
		}
	}


	// Approval

	getCSWaitingforApproval(){

		AlertMessage.init();
		this.CSWaitingforApproval = [];

		this.comparativeStudy.getCSImportWaitingforApproval(DepartmentCode.Accounts)
		.subscribe(
			data => this.setCSWaitingforApproval(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}


	setCSWaitingforApproval(data){
		
		this.CSWaitingforApproval = data;

		for(let item of this.CSWaitingforApproval){
			item['IsSelected'] = false;
			item['Remarks'] = "";
		}
	}

	

	saveAccountApprovedCSImport(){

		AlertMessage.clear();
		
		var data: {
			CSID: number,
			MaterialCode: string,
			RequisitionCode: string,
			Remarks: string
		}[] = [];
		
		for(let item of this.CSWaitingforApproval){
			if(item['IsSelected']){
				var csitem = {
					CSID: item.ID,
					MaterialCode: item.MaterialCode,
					RequisitionCode: item.RequisitionCode,	
					Remarks: item.Remarks,	
				};
				data.push(csitem);
			}
		}

		if(Library.getLength(data) == 0){
			AlertMessage.Warning = "Please select CS for approval";
			return;
		}

		var encodedData = Library.encode(data);

		this.comparativeStudy.saveAccountApprovedCSImport(encodedData, this.user.employeeid)
		.subscribe(
			response => this.setSaveSuccess(),
			error => AlertMessage.setErrorMessage(error)
		)
	}


	// Verification

	getCSWaitingforVerification(){

		AlertMessage.init();
		this.CSWaitingforVerification = [];

		this.comparativeStudy.getCSImportWaitingforApproval(DepartmentCode.Marketing)
		.subscribe(
			data => this.setCSWaitingforVerification(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setCSWaitingforVerification(data){
		
		this.CSWaitingforVerification = data;

		for(let item of this.CSWaitingforVerification){
			item['IsSelected'] = false;
			item['Remarks'] = "";
		}
	}

	saveMarketingVerifiedCSImport(){

		AlertMessage.clear();

		var data: {
			CSID: number,
			MaterialCode: string,
			RequisitionCode: string,
			Remarks: string
		}[] = [];
		
		
		for(let item of this.CSWaitingforVerification){
			if(item['IsSelected']){
				var csitem = {
					CSID: item.ID,
					MaterialCode: item.MaterialCode,
					RequisitionCode: item.RequisitionCode,	
					Remarks: item.Remarks,	
				};
				data.push(csitem);
			}
		}


		if(Library.getLength(data) == 0){
			AlertMessage.Warning = "Please select CS for approval";
			return;
		}


		var encodedData = Library.encode(data);

		this.comparativeStudy.saveMarketingVerifiedCSImport(encodedData, this.user.employeeid)
		.subscribe(
			response => this.setSaveSuccess(),
			error => AlertMessage.setErrorMessage(error)
		)
	}


	// Management Approval

	getCSWaitingforManagementApproval(){
		AlertMessage.init();
		this.CSWaitingforVerification = [];

		this.comparativeStudy.getCSImportWaitingforApproval(DepartmentCode.Management)
		.subscribe(
			data => this.setCSWaitingforManagementApproval(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setCSWaitingforManagementApproval(data){

		this.CSWaitingforManagementApproval = data;

		for(let item of this.CSWaitingforManagementApproval){
			item['IsSelected'] = false;
			item['Remarks'] = "";
		}
	}

	saveManagementApprovalCSImport(){

		AlertMessage.clear();

		var data: {
			CSID: number,
			MaterialCode: string,
			RequisitionCode: string,
			Remarks: string
		}[] = [];
		
		
		for(let item of this.CSWaitingforManagementApproval){
			if(item['IsSelected']){
				var csitem = {
					CSID: item.ID,
					MaterialCode: item.MaterialCode,
					RequisitionCode: item.RequisitionCode,	
					Remarks: item.Remarks,	
				};
				data.push(csitem);
			}
		}


		if(Library.getLength(data) == 0){
			AlertMessage.Warning = "Please select CS for approval";
			return;
		}


		var encodedData = Library.encode(data);

		this.comparativeStudy.saveManagementApprovalCSImport(encodedData, this.user.employeeid)
		.subscribe(
			response => this.setSaveSuccess(),
			error => AlertMessage.setErrorMessage(error)
		)
	}




	IsSelected(Data:any[], index: number) {
		Data[index].IsSelected = !Data[index].IsSelected;
	}

	SelectAll(Data: any[]){
		Data.forEach(item => item['IsSelected'] = !item['IsSelected']);
	}



	// CS REPORT 

	loadCSReport(CSCode: string, ID: number){
		
		this.selectedCSCode = CSCode;
		this.selectedCSID = ID;
		this.ReviewRemarks = "";

		this.getCurrencyList();
		this.getImportCSReport();
	}

	getImportCSReport(){

		this.CSDetails = [];
		this.MaterialDetails = [];

		this.comparativeStudy.getComparativeStudyImportReport(this.selectedCSCode)
		.subscribe(
			data => this.setImportCSReport(data),
			error => AlertMessage.setErrorMessage(error)
		)
	}


	setImportCSReport(data){
		this.CSDetails = data['CS'];
		this.MaterialDetails = data['Materials'];
		
		// set currency name
		for(let material of this.MaterialDetails){
			for(let quotation of material.QuotationDetails){
				var currency = this.CurrencyList.filter(c => c.ID == quotation.OfferedCurrencyID);
				quotation['OfferedCurrencyName'] = currency[0]['CurrencyName'];
			}
		}

		this.calculateTotalAmount();
	}

	calculateTotalAmount(){
				
		console.log("Hellooo");
		this.CSDetails[0]['CSAmount'] = 0;
		
		for(let material of this.MaterialDetails)
		{
			material['TotalAmountInBDT'] = 0;
			for(let quotation of material.QuotationDetails)
			{
				// if(quotation.IndentorName == material.IndentorName)

				//quotation['IsSelected'] = false;

				console.log(quotation, material);

				if (quotation['IsSelected']== true) 
				{
					quotation['OfferedAmount'] = Library.valueDouble(material['Quantity']) * Library.valueDouble(material['Rate']);
					quotation['AmountInBDT'] = Library.valueDouble(quotation['OfferedAmount']) * Library.valueDouble(material['CurrencyConversionRate']);
					material['TotalAmountInBDT'] += Library.valueDouble(quotation['AmountInBDT']);
				}
			}

			this.CSDetails[0]['CSAmount'] += Library.valueDouble(material['TotalAmountInBDT']);
		}		

	}


	// REVIEW

	saveCSImportReview(){

		AlertMessage.clear();

		for (let material of this.MaterialDetails) {
			for (let quotation of material.QuotationDetails) {
				if (quotation.IndentorName == material.IndentorName) {
					if (Library.isNullOrEmpty(material['Rate']) || material['Rate'] == 0) {
						AlertMessage.Warning = "Invalid Rate";
						return;
					}
				}
			}
		}

		this.comparativeStudy.saveReviewedCSImport(this.selectedCSID, this.user.employeeid, this.ReviewRemarks)
		.subscribe(
			response => this.setSaveSuccess(),
			error => AlertMessage.setErrorMessage(error)
		)

	}


	




	setSaveSuccess(){
		AlertMessage.setSuccessMessage("Successfully Saved");

		setTimeout(() => {
			AlertMessage.clear();
			this.selectedCSCode = "";
			this.selectedCSIDs = "";
			this.ReviewRemarks = "";
			
			if(this.hasFullAccessSCM = AuthorizedUser.isCommercialManager(this.user)) this.getCSWaitingforReview();
			if(this.hasFullAccessAccounts = AuthorizedUser.isAccountsManager(this.user)) this.getCSWaitingforApproval();
			if(this.IsMarketingGM = AuthorizedUser.isMarketingGeneralManager(this.user)) this.getCSWaitingforVerification();
			if(this.IsManagingDirector = AuthorizedUser.isManagingDirector(this.user)) this.getCSWaitingforManagementApproval();

		}, 1000);
	}



	loadRequestForCorrectionPanel(){
		AlertMessage.clear();		
		this.requestForCorrectionEntry = {
			ID : 0,
			Code: "",
			Data: [],
			EmployeeCode : "",
			Remarks:"", TypeID : 0
		}
		this.CSWaitingforApproval.forEach(item => {
			if(item['IsSelected']) this.requestForCorrectionEntry.Code += item['ID'] + ";";
		});
		
		if(Library.isNullOrEmpty(this.requestForCorrectionEntry.Code)) AlertMessage.Warning = "Please select CS to request for correction";
	}

	RequestForCorrection(){
		if(Library.isNullOrEmpty(this.requestForCorrectionEntry.Remarks)) { AlertMessage.Warning = "Please provide reason"; return; }		
		this.requestForCorrectionEntry.EmployeeCode = this.user.employeeid;
		this.comparativeStudy.requestForCorrectionLocal(this.requestForCorrectionEntry.Code, this.requestForCorrectionEntry.EmployeeCode, this.requestForCorrectionEntry.Remarks)
		.subscribe(
			response => this.setRequestForCorrectionSuccess(),
			error => AlertMessage.setErrorMessage(error)
		)		
	}

	setRequestForCorrectionSuccess(){
		AlertMessage.setSuccessMessage("Request Successful.");
		setTimeout(() => {
			AlertMessage.clear();
			this.requestForCorrectionEntry = {
				ID : 0,
				Code: "",
				Data : [],
				EmployeeCode : "",
				Remarks:"", TypeID : 0
			}
			this.getCSWaitingforApproval();
		}, 500);
	}


	// Currency List
	getCurrencyList(){
		this.billService.getCurrencyList()
		.subscribe(
			data => this.CurrencyList = (data),
			error => AlertMessage.setErrorMessage(error)
		);
	}


	// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}


	getMaterialSpecs(material: any){
		return Common.getMaterialSpecs(material);
	}

	

}
