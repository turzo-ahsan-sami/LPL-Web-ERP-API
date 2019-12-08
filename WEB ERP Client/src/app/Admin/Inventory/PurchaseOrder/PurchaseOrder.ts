import { Component, OnInit, DoCheck} from '@angular/core';

import { Config } from "../../../config";
import { Common } from "../../../library/common";
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
import { CommonDataEntryClass } from "../../../classes/CommonDataEntry.class";

import { CompanyConstants } from '../../../classes/CompanyConstants.class';

//Service
import { UserService } from '../../../services/user.service';
import { ComparativeStudyService } from "../../../services/comparativeStudy.service";
import { SupplierService } from "../../../services/supplier.service";


//Guard
import { AuthGuard } from '../../../authGuard.guard';
import { AuthorizedUser } from '../../../library/AuthorizedUser';


declare var $: any;
declare var moment: any;


@Component({
	templateUrl: 'PurchaseOrder.html'
})


export class PurchaseOrder implements OnInit, DoCheck {

	user: any;
	PrintDate: string = "";

	selectedTab: number = 0;
	isCreatingNewPO : boolean = false;

	// New Purchase Order

	SuppliersForPO: any[] = [];
	
	NewPurchaseOrder: any[] = [];

	selectedSupplierforPO: any = null;
	selectedMaterialforPO: any = null;
	PO_Supplier: any = null;

	PO_VAT: number = 15.00;
	PO_Discount: number = 0.00;
	PO_Subject: string = "Purchase Order for ";
	PO_DeliveryDate: string = moment().add(7,'days').format('L');
	PO_ModeOfPayment: string = "Cheque";
	PO_CountryOfOrigin: string = "Bangladesh";
	PO_TermsConditions: string = "";
	PO_Remarks: string = "";


	// Purchased Orders

	dateFrom: string = "";
	dateTo: string = "";
	currentMonth: string = moment().format('MMMM');
	ReportDateRangeType: string = 'currentMonth';
	PurchasedOrderList: any[] = [];

	selectedPurchasedOrderItem: any = null;

	POSupplierDetails: any[] = [];
	PurchasedOrderDetails: any[] = [];


	// PO for verification
	POForVerification: any[] = [];


	// Closed Purchase Orders
	selectedSupplierPOMaterialList: any = null;
	PurchasedOrdersForClosing: any[] = [];
	SupplierPOList: any[] = [];
	selectedPurchasedOrdersForClosing: any = null;
	closingPurchaseOrderItemDetails: any[] = [];

	// Shared Components

	ProfileSupplier: any = null;
	subReportName: string = "";
	ProfileMaterial: any = null;



	// Forcefully Close

	isForcefullyClosePO: boolean = false;

	forcefullyCloseEntry: CommonDataEntryClass = {
		ID : 0,
		Code : "",
		Data: [],
		EmployeeCode : "",
		Remarks : "",
		TypeID : 0
	}

	isCommercialManager: boolean = false;
	
	// Closed PO
	ClosedPurchasedOrders: any[] = [];

	selectedSupplierCode: string = "";


	companyConstants = new CompanyConstants();

	userPermission: any;

	constructor(private authGuard: AuthGuard, private userService: UserService, private comparativeStudy: ComparativeStudyService, private supplierService: SupplierService) 
	{ 
		this.user = this.userService.getLoggedUser();
		this.authGuard.hasUserThisMenuPrivilege(this.user);
	}

	ngOnInit() {
		AlertMessage.init();
		
		// this.user = this.userService.getLoggedUser();
		// this.authGuard.hasUserThisMenuPrivilege(this.user);

		this.isCommercialManager= AuthorizedUser.isCommercialManager(this.user) || AuthorizedUser.isItLogin(this.user);
		
		this.clear();
		this.getSuppliersForPO();
	}


	ngDoCheck(){
		this.userPermission = Config.getPermission();
		if(this.userPermission.HasFullAccess){
            this.userPermission  = {
                HasView       : this.userPermission.HasFullAccess,
                HasInsert     : this.userPermission.HasFullAccess,
                HasUpdate     : this.userPermission.HasFullAccess,
                HasDelete     : this.userPermission.HasFullAccess,
                HasPrint      : this.userPermission.HasFullAccess,
                HasFullAccess : this.userPermission.HasFullAccess
            }
        }
	}
	


	getDatePickerValues(e: string, status: number){		
		(status == 1) ? this.dateFrom = e : this.dateTo = e;
				
		if(Library.isNullOrEmpty(this.dateFrom) || Library.isNullOrEmpty(this.dateTo)) return;

		this.loadReportByDate();
	}



	clear(){
		
		this.SuppliersForPO = [];
		this.PurchasedOrderList = [];
		this.NewPurchaseOrder = [];
		
		this.selectedSupplierforPO = null;
		this.selectedMaterialforPO = null;
		this.PO_Supplier = null;

		this.PurchasedOrderList = [];

		this.selectedPurchasedOrderItem = null;
		
		this.POSupplierDetails = [];
		this.PurchasedOrderDetails = [];

		this.SupplierPOList = [];

		this.isForcefullyClosePO = false;
	}


	// ---------------------------- New Purchase Order ---------------------- //

	getSuppliersForPO() {

		this.selectedTab = 1;

		this.clear();
		this.clearNewPO();

		this.comparativeStudy.getPurchaseOrder()
		.subscribe(
			data => this.setPurchaseOrder(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}


	setPurchaseOrder(data) {

		if(Library.getLength(data) == 0) { setTimeout("hideLoader()", 100); return;}

		this.SuppliersForPO = data;

		for (let item of this.SuppliersForPO) {
			item.IsOpen = true;

			for (let material of item.SupplierMaterials) {
				material.DaysLeft = Common.DaysFromDate(material.DeliveryDate, false);
			}
		}

	}


	getVersionNo(VersionNo: string) {
		if (!Library.isNullOrEmpty(VersionNo)) return " Version: " + VersionNo;
	}




	// NEW PURCHASE ORDER

	loadNewPurchaseOrder(supplier: any, material: any) {		
		
		AlertMessage.clear();
		
		this.isForcefullyClosePO = false;

		this.selectedSupplierforPO = supplier;

		if (this.PO_Supplier == null) this.PO_Supplier = this.selectedSupplierforPO;

		if (supplier.SupplierCode != this.PO_Supplier.SupplierCode) {
			AlertMessage.Warning = "Please select material for " + this.PO_Supplier.SupplierName;
			return;
		}

		this.selectedMaterialforPO = material;

		this.getInventoryTermsConditions();

	}

	// Terms and conditions

	getInventoryTermsConditions() {
		this.comparativeStudy.getInventoryTermsConditions()
		.subscribe(
			data => this.setInventoryTermsConditions(data),
			error => AlertMessage.setErrorMessage(error)
		)
	}

	setInventoryTermsConditions(data){
		if(Library.getLength(data) == 0) { setTimeout("hideLoader()", 100); return;}

		this.PO_TermsConditions = (data);
	}



	clearNewPO() {

		this.NewPurchaseOrder = [];
		this.PO_Supplier = null;
		for (let supplier of this.SuppliersForPO) {
			for (let material of supplier.SupplierMaterials) {
				material.IsSelected = false;
			}
		}
	}

	addToPO() {
		this.getInventoryTermsConditions();
		
		this.PO_VAT = 15.00;
		this.PO_Discount = 0.00;
		this.PO_Subject = "Purchase Order for ";
		this.PO_DeliveryDate = moment().add(7,'days').format('L');
		this.PO_ModeOfPayment = "Cheque";
		this.PO_CountryOfOrigin = "Bangladesh";
		//this.PO_TermsConditions = "";
		this.PO_Remarks = "";

		this.selectedMaterialforPO.IsSelected = true;
		setTimeout("setJQueryDatePicker()",1500);
		
		var POItems = JSON.parse(JSON.stringify(this.selectedMaterialforPO));
		// console.log(POItems);

		var NewPOLength = Library.getLength(this.NewPurchaseOrder);

		if (NewPOLength == 0) this.NewPurchaseOrder.push(POItems);
		else {
			// this.NewPurchaseOrder = this.NewPurchaseOrder.filter(r => r.MaterialCode != POItems.MaterialCode);
			this.NewPurchaseOrder = this.NewPurchaseOrder.filter(r => r.RequisitionCode != POItems.RequisitionCode);
			this.NewPurchaseOrder.push(POItems);
		}

		this.calculatePO_TotalAmount();
		this.generatePO_Subject(POItems);
		setTimeout("scrollFromCurrent('',200)",500);
	}

	calculatePO_TotalAmount() {	

		this.NewPurchaseOrder['TotalAmount'] = 0;
		this.NewPurchaseOrder['VatAmount'] = 0;
		this.NewPurchaseOrder['GrandTotal'] = 0;
		for (let item of this.NewPurchaseOrder) {
			item['Amount'] = Library.valueDouble(item['Price']) * Library.valueDouble(item['RemainingQuantity']);
			this.NewPurchaseOrder['TotalAmount'] += item['Amount'];
		}

		this.NewPurchaseOrder['VatAmount'] = ((Library.valueDouble(this.PO_VAT) * Library.valueDouble(this.NewPurchaseOrder['TotalAmount'])) / 100);
		
		this.NewPurchaseOrder['DiscountAmount'] = Library.valueDouble(this.PO_Discount);
		
		this.calculateNewPurchaseOrderGrandTotal();
	}

	calculateNewPurchaseOrderGrandTotal(){
		this.NewPurchaseOrder['GrandTotal'] = Library.valueDouble(this.NewPurchaseOrder['TotalAmount']) + Library.valueDouble(this.NewPurchaseOrder['VatAmount']) - Library.valueDouble(this.NewPurchaseOrder['DiscountAmount']);

	}

	generatePO_Subject(POItems: any) {

		this.PO_Subject = "Purchase Order for ";
		var subject = POItems.MaterialName;
		subject = subject.split(" ");
		for (var x = 0; x < subject.length; x++) {
			if (subject[1].toLowerCase() == 'for') { this.PO_Subject += subject[0]; break; }
			else if (subject[x][0] >= 'A' && subject[x][0] <= 'Z' && x < 3) { this.PO_Subject += subject[x] + " "; }
		}
	}

	deletePO(index: number) {

		for (let supplier of this.SuppliersForPO) {
			for (let material of supplier.SupplierMaterials) {
				if (material.MaterialCode == this.NewPurchaseOrder[index].MaterialCode) material.IsSelected = false;
			}
		}

		this.NewPurchaseOrder.splice(index, 1);

		this.NewPurchaseOrder['TotalAmount'] = 0;
		for (let item of this.NewPurchaseOrder) {
			this.NewPurchaseOrder['TotalAmount'] += item['Amount'];
		}
	}


	createNewPurchaseOrder() {

		AlertMessage.clear();

		this.isForcefullyClosePO = false;

		var NewPOLength = Library.getLength(this.NewPurchaseOrder);
		this.PO_DeliveryDate = Library.getDatePart($('#datepicker').val(), 0);


		if (Library.isNullOrEmpty(this.PO_DeliveryDate)) {
			AlertMessage.Warning = "Please select a delivery date";
			return;
		}

		if (NewPOLength == 0) {
			AlertMessage.Warning = 'No Material Selected for PO';
			return;
		}

		if (this.PO_VAT.toString() == '') this.PO_VAT = 0;
		if (this.PO_Discount.toString() == '') this.PO_Discount = 0;


		var newOrder: {
			InternalApprovalCode: string,
			MaterialCode: string,
			Quantity: number,
			Price: number,
			RequisitionCode: string,
			VersionNo: string,
			UOM: string
		}[] = [];

		this.NewPurchaseOrder.forEach(function (item) {
			newOrder.push({
				InternalApprovalCode: item.InternalApprovalCode,
				MaterialCode: item.MaterialCode,
				Quantity: item.RemainingQuantity,
				Price: item.Price,
				RequisitionCode: item.RequisitionCode,
				VersionNo: item.VersionNo,
				UOM: item.UOM,
			});
		});
		// console.log(newOrder);
		var data = Library.encode(newOrder);

		this.isCreatingNewPO =  true;
		this.comparativeStudy.createNewPurchaseOrder(
			this.PO_Supplier.SupplierCode,
			data,
			this.PO_Subject,
			this.PO_DeliveryDate,
			this.PO_ModeOfPayment,
			this.PO_CountryOfOrigin,
			this.PO_VAT,
			this.PO_Discount,
			this.PO_TermsConditions,
			this.PO_Remarks,
			this.user['employeeid']
		)
		.subscribe(
			response => this.setPOSuccess(response),
			error => AlertMessage.setErrorMessage(error)
		)

	}

	setPOSuccess(response) {

		AlertMessage.setSuccessMessage("Successfully created purchase order");
		this.isCreatingNewPO = false;

		setTimeout(() => {
			AlertMessage.clear();
			this.PO_Remarks = "";
			this.getSuppliersForPO();
			this.setReferenceModule('', response);
		}, 1000);
	}



	stringToDouble(status: string){
		if(status == 'Quantity') this.selectedMaterialforPO.Quantity = Library.valueDouble(this.selectedMaterialforPO.Quantity);
	}
	

	


	loadReportByDate(){
		if(this.selectedTab == 2) this.loadPurchasedOrders();
		else if(this.selectedTab == 3) this.loadPurchasedOrdersForClosing();
		else if(this.selectedTab == 4) this.getClosedPurchasedOrders();
	}


	// ------------ Purchased Orders For Verification ----------------------- //

	getPurchaseOrderForVerification(){
		AlertMessage.clear();
		this.POForVerification = [];
		this.comparativeStudy.getPurchaseOrderForVerification()
		.subscribe(
			data => this.setPurchaseOrderForVerification(data),
			error => AlertMessage.setErrorMessage(error)
		)
	}

	setPurchaseOrderForVerification(data){
		this.POForVerification = data;
		console.log(data);
	}

	// ------------ Purchased Orders  ----------------------- //

	getPurchasedOrders(){
		AlertMessage.clear();		
		this.selectedSupplierPOMaterialList = null;
		this.selectedTab = 2;		
		this.clear();
		
		setTimeout(() => { 
			this.loadPurchasedOrders();
		}, 500);		
	}

	loadPurchasedOrders(){
		AlertMessage.clear();		
		this.isForcefullyClosePO = false;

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
		this.isForcefullyClosePO = false;

		this.selectedSupplierPOMaterialList = null;
		if(Library.isNullOrEmpty(suppliercode)) return;	
		let data = JSON.parse(JSON.stringify(this.PurchasedOrderList));
		this.selectedSupplierPOMaterialList = data.filter(p=> p.SupplierCode == suppliercode);
	}


	loadPurchasedOrderDetails(item: any){	
		
		AlertMessage.clear();		
		this.isForcefullyClosePO = false;

		this.selectedPurchasedOrderItem = null;
		this.POSupplierDetails = [];
		this.PurchasedOrderDetails = [];

		this.selectedPurchasedOrderItem = item;

		var match = /\d{1,2}[)]/g;
		var replace = '\n$&';
		this.selectedPurchasedOrderItem.TermsConditions = this.selectedPurchasedOrderItem.TermsConditions.replace(match, replace).toString();

		this.getPOSupplierDetails();
		this.getPurchasedOrderDetails();		
	}

	getPOSupplierDetails(){

		this.supplierService.getSupplierDetails(this.selectedPurchasedOrderItem.SupplierCode)
		.subscribe(
			data => this.setPOSupplierDetails(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setPOSupplierDetails(data){		
		this.POSupplierDetails = (data);
	}


	getPurchasedOrderDetails(){
		this.comparativeStudy.getPurchasedOrderDetails(this.selectedPurchasedOrderItem.POID)
		.subscribe(
			data => this.setPurchasedOrderDetails(data),
			error => AlertMessage.setErrorMessage(error)
		)
	}


	setPurchasedOrderDetails(data){

		if(Library.getLength(data) == 0) { setTimeout("hideLoader()", 100); return;}

		this.PurchasedOrderDetails = data;

		this.PurchasedOrderDetails['TotalAmount'] = Common.calculateTotal(this.PurchasedOrderDetails, 'TotalValue');

		this.PurchasedOrderDetails['TotalVAT'] = Common.calculateTotal(this.PurchasedOrderDetails, 'Vat');
		this.PurchasedOrderDetails['TotalDiscount'] = Common.calculateTotal(this.PurchasedOrderDetails, 'Discount');
		
		this.PurchasedOrderDetails['InWords'] = Common.PriceInWords(this.selectedPurchasedOrderItem.POAmount);

	}


	deletePurchaseOrder(POID){

		this.comparativeStudy.deletePurchaseOrder(POID)
		.subscribe(
			res => this.setDeleteSuccess(),
			error => AlertMessage.setErrorMessage(error)
		)
	}

	setDeleteSuccess(){

		AlertMessage.setDeleteSuccess("Successfully deleted the purchase order");

		setTimeout(() => {
			AlertMessage.clear();
			this.selectedPurchasedOrderItem = null;
			this.getPurchasedOrders();
		}, 1000);
	}



	// closed purchased orders
	
	getPurchasedOrdersForClosing(){
		AlertMessage.clear();		
		this.isForcefullyClosePO = false;

		this.selectedSupplierPOMaterialList = null;
		this.selectedTab = 3;		
		this.clear();
		
		setTimeout(() => { 
			this.loadPurchasedOrdersForClosing();
		}, 500);	
	}	

	loadPurchasedOrdersForClosing(){
				
		this.comparativeStudy.getPurchaseOrderSuppliersForClose()
		.subscribe(
			data => this.setPurchaseOrderSuppliersForClose(data),
			error => AlertMessage.setErrorMessage(error)
		)
	}

	setPurchaseOrderSuppliersForClose(data){

		this.PurchasedOrdersForClosing = data;

		this.PurchasedOrdersForClosing['TotalPOAmount'] = 0;
		for(let item of this.PurchasedOrdersForClosing){
			item.IsOpen = false;
			this.PurchasedOrdersForClosing['TotalPOAmount'] += item['TotalPOAmount'];
		}			
	}


	loadSupplierPOList(suppliercode: string){
		AlertMessage.clear();		
		this.isForcefullyClosePO = false;
		this.selectedSupplierCode = suppliercode;

		this.selectedSupplierPOMaterialList = null;
		this.SupplierPOList = [];
		if(Library.isNullOrEmpty(suppliercode)) return;	
		let data = JSON.parse(JSON.stringify(this.PurchasedOrdersForClosing));
		this.selectedSupplierPOMaterialList = data.filter(p=> p.SupplierCode == suppliercode);
		this.getSupplierPOList(suppliercode);
	}

	// loadSupplierPOList(supplier: any, indx: number){
	// 	this.selectedPurchasedOrdersForClosing = null;
	// 	for(let item of this.PurchasedOrdersForClosing) {
	// 		if(item['SupplierCode'] == supplier['SupplierCode']) item['IsOpen'] = !item['IsOpen'];
	// 		else item['IsOpen'] = false;
	// 	}
	// 	if(this.PurchasedOrdersForClosing[indx]['IsOpen']) this.getSupplierPOList(supplier.SupplierCode);
	// }

	getSupplierPOList(suppliercode: string){
		this.comparativeStudy.getPurchaseOrderForCloseList(suppliercode)
		.subscribe(
			data => this.setSupplierPOList(data),
			error => AlertMessage.setErrorMessage(error)
		)
	}

	setSupplierPOList(data){
		this.SupplierPOList = data;
		// console.log(data);
	}


	loadPurchasedOrdersForClosingDetails(item: any){
		AlertMessage.clear();		
		this.isForcefullyClosePO = false;

		this.selectedPurchasedOrdersForClosing = item;	
		this.selectedPurchasedOrdersForClosing['TotalGRNQuantity'] = 0	
		this.selectedPurchasedOrdersForClosing['TotalQCQuantity'] = 0	

		for(let item of this.selectedPurchasedOrdersForClosing.GRNDetails){
			this.selectedPurchasedOrdersForClosing['TotalGRNQuantity'] += Library.valueDouble(item['GRNQuantity']);
			this.selectedPurchasedOrdersForClosing['TotalQCQuantity']  += Library.valueDouble(item['QCPassedQty']);
		}
	}

	

	closePurchaseOrder(){
		this.comparativeStudy.closePurchaseOrder(this.selectedPurchasedOrdersForClosing.POID, this.user.employeeid)
		.subscribe(
			response => this.setCloseSuccess(),
			error => AlertMessage.setErrorMessage(error)
		)
	}

	setCloseSuccess(){
		AlertMessage.setSuccessMessage("Close Successful!");
		setTimeout(() => {
			AlertMessage.clear();
			this.selectedPurchasedOrdersForClosing = null;
			this.getPurchasedOrdersForClosing();
		}, 1500);
	}


	// FORCEFULLY CLOSE PO

	forcefullyClosePOPanel(){
		AlertMessage.clear();		
		this.isForcefullyClosePO = true;
		this.forcefullyCloseEntry = {
			ID : 0,
			Code: this.selectedPurchasedOrdersForClosing.POID,
			Data: [],
			EmployeeCode : this.user.employeeid,
			Remarks : "",
			TypeID : 0
		}
		setTimeout("scrollAt('', 0)",500);
	}


	forceClosePurchaseOrder(){
		if(Library.isNullOrEmpty(this.forcefullyCloseEntry.Remarks)) { AlertMessage.Warning = "Please provide reason"; return; }	
		this.comparativeStudy.forceClosePurchaseOrder(this.forcefullyCloseEntry.Code, this.forcefullyCloseEntry.EmployeeCode, this.forcefullyCloseEntry.Remarks)
		.subscribe(
			response => this.setForcefullycloseSuccess(),
			error => AlertMessage.setErrorMessage(error)
		)
	}

	setForcefullycloseSuccess(){
		AlertMessage.setSuccessMessage("Request Successful.");
		this.isForcefullyClosePO = false;
		setTimeout(() => {
			AlertMessage.clear();
			this.forcefullyCloseEntry = {
				ID : 0,
				Code: "",
				Data : [],
				EmployeeCode : "",
				Remarks : "",
				TypeID : 0
			}
			this.selectedPurchasedOrdersForClosing = null;
			// this.getPurchasedOrdersForClosing();
			this.loadSupplierPOList(this.selectedSupplierCode);			
		}, 500);
	}



	// CLOSED Purchased Orders
	getClosedPurchasedOrders(){
		AlertMessage.clear();
		this.selectedTab = 4;
		var suppliercode = '0';
		if(Library.isNullOrEmpty(this.dateFrom) || Library.isNullOrEmpty(this.dateTo)) return;

		this.comparativeStudy.getClosedPurchasedOrders(suppliercode, this.dateFrom, this.dateTo)
		.subscribe(
			data => this.setClosedPurchasedOrders(data),
			error => AlertMessage.setErrorMessage(error)
		)
	}	
	
	setClosedPurchasedOrders(data){
		this.ClosedPurchasedOrders = data;
	}



	getMaterialSpecs(material: any){
		return Common.getMaterialSpecs(material);
	}


	// SORT 
	sortPurchasedOrders(filedName:string){
		this.PurchasedOrderList = Library.sortArray(this.PurchasedOrderList, filedName);	
	}
	
	sortData(Data:any[], filedName:string){
		Data = Library.sortArray(Data, filedName);	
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
// NED OF MAIN CLASS