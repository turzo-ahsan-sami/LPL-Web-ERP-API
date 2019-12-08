import { Component, OnInit} from '@angular/core';

import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
import { Common } from "../../../library/common";

//Service
import { UserService } from '../../../services/user.service';
import { SupplierService } from "../../../services/supplier.service";
import { InventoryService } from "../../../services/inventory.service";
import { ComparativeStudyService } from "../../../services/comparativeStudy.service";
import { MaterialService } from "../../../services/material.service";

//Guard
import { AuthGuard } from '../../../authGuard.guard';
import { AuthorizedUser } from '../../../library/AuthorizedUser';

declare var $: any;
declare var moment: any;

@Component({
	templateUrl: 'VendorDesignSubmit.html'
})
export class VendorDesignSubmit implements OnInit {

	user: any;

	printDate: string = moment().format('L');
	todayDate: string = moment().format('L');

	waitingDesigns: any[] = [];	
	waitingDesignsFilter: any[] = [];	
	submittedDesigns: any[] = [];
	submittedDesignsFilter: any[] = [];

	selectedVendor: any = null;
	submissionRemarks: string = "";
	submissionMessage: string = "";
	messageDate: string = moment().add(1,'day').format('L');
	isSendEmail: boolean = true;

	ProfileSupplier: any = null;
	subReportName: string = "";
	ProfileMaterial: any = null;

	searchText: string = "";
	
	hasSendAuth: boolean = false;

	selectedItemforStatusReport: any = null;
	statusReportRemarks: string = "";
	norificationmessage: string = "";
	selectedDepartment: string = "";
	departmentEmployees: any[] = [];
	selectedEmployee: any = null;


	selectedTabCode: string = "";

	// Purchased Orders

	dateFrom: string = "";
	dateTo: string = "";
	currentMonth: string = moment().format('MMMM');
	ReportDateRangeType: string = 'currentMonth';
	PurchasedOrderList: any[] = [];

	selectedPurchasedOrderItem: any = null;

	POSupplierDetails: any[] = [];
	PurchasedOrderDetails: any[] = [];
	selectedSupplierPOMaterialList: any = null;


	constructor(private authGuard: AuthGuard,  private userService: UserService, private supplierService: SupplierService, private inventoryService: InventoryService, private materialService: MaterialService, private comparativeStudy: ComparativeStudyService) { }

	ngOnInit() {


		AlertMessage.init();

		this.user = this.userService.getLoggedUser();
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		this.hasSendAuth = false || AuthorizedUser.isCreativeDepartment(this.user) || AuthorizedUser.isItLogin(this.user);

		this.loadWaitingDesigns();

		
	}



	// waiting to submit designs

	loadWaitingDesigns(){
		
		this.clearData();
		this.getWaitingDesigns(0);
	}
	
	getWaitingDesigns(submitStatus: number){
		this.selectedTabCode = 'WS';
		this.supplierService.getVendorDesignSubmitList(submitStatus)
		.subscribe(
			data => this.setWaitingDesigns(data),
			error => AlertMessage.setErrorMessage(error)
		)
	}
	
	setWaitingDesigns(data){

		this.waitingDesigns = data;
		// this.waitingDesigns = Library.sortArray(this.waitingDesigns, 'SupplierCode');
		this.waitingDesignsFilter = JSON.parse(JSON.stringify(this.waitingDesigns));		
		// Common.setGroupRow(this.waitingDesigns, 'SupplierName');
	}


	// submitted designs

	loadSubmittedDesigns(){
		this.clearData();
		this.getSubmittedDesigns(1);
	}
	
	getSubmittedDesigns(submitStatus: number){
		this.selectedTabCode = 'SD';
		this.supplierService.getVendorDesignSubmitList(submitStatus)
		.subscribe(
			data => this.setSubmittedDesigns(data),
			error => AlertMessage.setErrorMessage(error)
		)
	}
	
	setSubmittedDesigns(data){

		this.submittedDesigns = data;
		// this.submittedDesigns = Library.sortArray(this.submittedDesigns, 'SupplierCode');
		this.submittedDesignsFilter = JSON.parse(JSON.stringify(this.submittedDesigns));		
		// Common.setGroupRow(this.submittedDesigns, 'SupplierName');
	}


	


	// submit	

	selectVendorDesignForSubmission(item){
		
		AlertMessage.clear();

		this.selectedVendor = null;
		this.submissionRemarks = "";
		
		this.isSendEmail = true;
		this.submissionMessage = "Please be informed that you have been selected for the work from Labaid Pharmaceuticals Ltd. Item given below.\nPlease collect the design from creative department by " + this.messageDate+"\n\nContact Person:\nAmirul Islam (Sr. Executive) Cell No: 01766663467\nAmir Sohel Utpol (Executive) Cell No: 01766663466";
		// this.submissionMessage = "Please be informed that you have been selected for the work from Labaid Pharmaceuticals Ltd. Item given below. <br/> Please collect the design from creative department by " + this.messageDate+" <br/><br/>Contact Person:<br/>Amirul Islam (Sr. Executive) Cell No: 01766663467<br/>Amir Sohel Utpol (Executive) Cell No: 01766663466";
		
		setTimeout(() => {
			this.selectedVendor = item;		
		}, 100); 
	}

	sendEmail(){
		this.isSendEmail = !this.isSendEmail;
	}

	sendVendorDesign(){

		var SendEmail = 0;
		if(this.isSendEmail) SendEmail = 1;

		var match = /\n/g;
		var replace = '<br/>';
		var message = this.submissionMessage.replace(match, replace).toString();

		this.supplierService.submitVendorDesigns(this.selectedVendor.RequisitionCode, this.selectedVendor.SupplierCode, this.selectedVendor.MaterialCode, this.submissionRemarks, message, SendEmail, this.user.employeeid)
		.subscribe(
			response => this.setSubmissionSuccess(),
			error => AlertMessage.setErrorMessage(error)
		)
	}


	setSubmissionSuccess(){
		AlertMessage.setSuccessMessage();
		setTimeout(() => {
			AlertMessage.Message = "";
			this.loadWaitingDesigns();
		}, 2000);
	}




	// clear
	clearData(){
		
		AlertMessage.init();

		this.searchText = '';
		this.selectedVendor = null;
		this.submissionRemarks = "";
		
		this.submissionMessage = "Please be informed that you have been selected for the work from Labaid Pharmaceuticals Ltd. Item given below. <br/> Please collect the design from creative department by " + this.messageDate+" <br/><br/>Contact Person:<br/>Amirul Islam (Sr. Executive) Cell No: 01766663467<br/>Amir Sohel Utpol (Executive) Cell No: 01766663466";
	}


	// search

	setSearch(searchtext: string){

		this.searchText = searchtext;
		
		if(this.selectedTabCode == 'WS'){
			this.waitingDesigns = JSON.parse(JSON.stringify(this.waitingDesignsFilter));
			if(this.searchText != ''){			
				this.waitingDesigns = Common.SearchFilter(this.waitingDesigns, this.searchText);				
			}
			// Common.setGroupRow(this.waitingDesigns, 'SupplierName');
		}

		else if(this.selectedTabCode == 'SD'){
			this.submittedDesigns = JSON.parse(JSON.stringify(this.submittedDesignsFilter));
			if(this.searchText != ''){			
				this.submittedDesigns = Common.SearchFilter(this.submittedDesigns, this.searchText);				
			}
			// Common.setGroupRow(this.submittedDesigns, 'SupplierName');
		}
		
	}






	// New Status Report

	addNewStatusReport(item: any){
		this.departmentEmployees = [];
		this.selectedDepartment = "";
		this.selectedEmployee = null;
		this.selectedItemforStatusReport = item;
	}




	loadDepartmentEmployees(selectedDepartment: string){
		this.selectedDepartment = selectedDepartment;

		this.userService.searchEmployee(this.selectedDepartment)
		.subscribe(
			data => this.departmentEmployees = (data),
			error => AlertMessage.setErrorMessage(error)
		);
	}



	selectEmployee(item: any){
		this.selectedEmployee = item;
	}



	// ------------ Purchased Orders  ----------------------- //

	getDatePickerValues(e: string, status: number){		
		(status == 1) ? this.dateFrom = e : this.dateTo = e;
	}

	getPurchasedOrders(){
		AlertMessage.clear();

		this.selectedSupplierPOMaterialList = null;
		this.selectedTabCode = 'PO';		
						
		if(Library.isNullOrEmpty(this.dateFrom) || Library.isNullOrEmpty(this.dateTo)) return;
		
		this.comparativeStudy.getPurchasedOrderList(this.dateFrom, this.dateTo)
		.subscribe(
			data => this.setPurchasedOrders(data),
			error => AlertMessage.setErrorMessage(error)
		)
	}

	setPurchasedOrders(data){

		if(Library.getLength(data) == 0) { setTimeout("hideLoader()", 100); return;}

		this.PurchasedOrderList = data;
		
		this.PurchasedOrderList['TotalPOAmount'] = 0;
		for(let item of this.PurchasedOrderList){
			item.IsOpen = false;
			this.PurchasedOrderList['TotalPOAmount'] += item['TotalPOAmount'];
		}		
	}


	getSupplierPOMaterials(suppliercode: string){
		AlertMessage.clear();

		this.selectedSupplierPOMaterialList = null;

		if(Library.isNullOrEmpty(suppliercode)) return;	

		let data = JSON.parse(JSON.stringify(this.PurchasedOrderList));

		this.selectedSupplierPOMaterialList = data.filter(p => p.SupplierCode == suppliercode);
	}


	


	// Get Version
	getVersionNo(VersionNo: string) {		if (!Library.isNullOrEmpty(VersionNo)) return " Version: " + VersionNo;	}

	// New Data
	IsNewData(ApprovedOn: string) {		return Library.isNewData(ApprovedOn);	}

	// Sort Data
	sortData(Data: any[], fieldName: string){		Data = Library.sortArray(Data, fieldName);	}

	// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {		Common.setReferenceModule(ModuleName, RefCode);	}

}