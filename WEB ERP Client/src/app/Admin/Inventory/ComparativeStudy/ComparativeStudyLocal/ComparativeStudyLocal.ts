import { Component, OnInit, Input } from '@angular/core';

import { Library } from "../../../../library/library";
import { AlertMessage } from "../../../../library/AlertMessage";
import { Common } from "../../../../library/common";
import { Config } from "../../../../config";
import { AuthorizedUser } from "../../../../library/AuthorizedUser";

// Class
import { QuotationReceiveStatus, DepartmentCode } from "../../../../classes/Quotation.class";
import { CSReviewedStatus } from "../../../../classes/Quotation.class";
import { CommonDataEntryClass } from "../../../../classes/CommonDataEntry.class";


//Service
import { UserService } from '../../../../services/user.service';
import { InventoryService } from "../../../../services/inventory.service";
import { ComparativeStudyService } from "../../../../services/comparativeStudy.service";
import { MaterialService } from "../../../../services/material.service";
import { SharedComponentServiceService } from "../../../../services/sharedComponentService.service";


//Guard
import { AuthGuard } from '../../../../authGuard.guard';


declare var $: any;
declare var moment: any;

@Component({
	selector: 'ComparativeStudyLocal',
	templateUrl: 'ComparativeStudyLocal.html'
})

export class ComparativeStudyLocal implements OnInit {

	message: string = "";
	errors: string = "";
	user: any;

	SourceType: string = "local";

	tabCode: string = "NCS";

	Quotations: any[] = [];

	isAllSelected: boolean = false;
	IsCSReviewedTab: boolean = false;
	selectedQuotationIDs: string = "";

	
	Materials: any[] = [];
	QuotationMaterials: any[] = [];
	
	CSPending: any[] = [];
	selectedCS: any;
	MaterialCSDetails: any[] = [];
	QuotationSuppliers: any[] = [];
	CSSelectedSuppliers: any[] = [];

	CSDetailsLocal: any = null;
	CSWaitingReviewDetails: any[] = [];

	MaterialRemarks: string = "";
	CSDetailsRemarks: string = "";

	MaterialPurchaseHistory: any[] = [];
	
	SelectedQuotation: any = [];
	SelectedMaterial: any = [];
	SelectedSupplier: any = [];

	NewComparativeStudy : {
		MaterialCode: string, 
		MaterialName: string, 
		SupplierCode: string, 
		SupplierName: string, 
		Quantity: number, 
		Price: number 
		RequisitionCode: string,
		Total: number,
		MaterialRemarks: string
	}[] = [];

	tempNewComparativeStudy: any[] = [];

	TotalQuantityPrice: number = 0;
	showMore: boolean = true;


	CSReviewed: any[] = [];

	// CS Status Report
	CSStatusReport: any[] = [];
	tempdata: any[] = [];
	csStatus: string = "";

	isTagHistory: boolean = false;
	TagHistory: any[] = [];

	
	NewInternalApprovalMaterials: any[] = [];
	ApprovalCSSupplier: any[] = [];
	CSselectedMaterial: any;

	CSReviewRemarks: string = "";


	// Cancel CS
	hasCancelAuth: boolean = false;
	IsCancelCS: boolean = false;
	ReasonToCancel: string = "";

	cancelCSentry: CommonDataEntryClass = {
		ID : 0,
		Code : "",
		Data: [],
		EmployeeCode : "",
		Remarks:"", TypeID : 0
	}
	

	canCreate: boolean = true;

	purchaseHistory: any = [];

	hasReviewAuth: boolean = false;

	userPermission: any;

	constructor(private authGuard: AuthGuard, private userService: UserService,  private inventoryService: InventoryService, private materialService: MaterialService,private comparativeStudy: ComparativeStudyService, private sharedService: SharedComponentServiceService) 
	{
		this.user = this.userService.getLoggedUser();
		// this.authGuard.hasUserThisMenuPrivilege(this.user);
		// this.userPermission = Config.getPermission();
	}

	ngOnInit() {

		AlertMessage.init();
		this.canCreate = true;
		// this.user = this.userService.getLoggedUser();
		// this.authGuard.hasUserThisMenuPrivilege(this.user);

		// this.hasReviewAuth = this.hasCancelAuth = AuthorizedUser.isItLogin(this.user) || AuthorizedUser.isCommercialManager(this.user);
		
		//  console.log('cs auth local : ', this.userPermission);

		this.getQuotations();
		$('#datepicker').val(moment().format('L'));		
	}

	ngDoCheck(){
		this.userPermission = Config.getPermission();
		// console.log('cs auth local : ', this.userPermission);
	}
	
	// CS Item LIST

	getQuotations() {
		this.Quotations = [];
		this.MaterialCSDetails = [];

		this.inventoryService.getQuotationList(this.SourceType, QuotationReceiveStatus.Received)
		.subscribe(
			data => this.setQuotations(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setQuotations(data) {
		this.Quotations = (data);
	}


	selectQuotations(item: any) {
		this.canCreate = true;
		this.QuotationSuppliers = [];
		this.MaterialCSDetails = [];
		this.SelectedQuotation = item;
		this.getSelectedQuotationMaterials();
	}

	clearQuotationSelection(){

		for(var x=0;x<this.Quotations.length;x++) this.Quotations[x]['IsSelected'] = false;
		this.QuotationMaterials=[];
		this.tempNewComparativeStudy = [];
		this.QuotationSuppliers = [];
		this.NewComparativeStudy = [];
		this.MaterialPurchaseHistory = [] ;
	}


	getSelectedQuotationMaterials() {

		this.Materials = [];
		this.selectedQuotationIDs = "";

		// Selected quotation ids
		for(var x=0;x<this.Quotations.length;x++) 
		{
			if(this.Quotations[x]['IsSelected']==true) this.selectedQuotationIDs += this.Quotations[x]['QuotationID'] + ",";
		}

		if (this.selectedQuotationIDs.length > 0) {		

			this.comparativeStudy.getQuotationMaterialsForCS(this.selectedQuotationIDs)
			.subscribe(
				data => this.setQuotationMaterials(data),
				error => AlertMessage.setErrorMessage(error)
			);		
		}
	}

	setQuotationMaterials(data){
		this.QuotationMaterials = Config.log(data);
		this.getSelectedMaterialSupplier(this.QuotationMaterials[0]);
		this.QuotationMaterials[0].IsSelected = true;
	}



	// SAVE NEW COMPARATIVE STUDY

	saveCSDetails() {
		AlertMessage.clear();
		this.canCreate = true;
		var log: {
			MaterialCode: string,
			SupplierCode: string,
			Quantity: number,
			Price: number,
			RequisitionCode: string,
			Remarks: string,
		}[] = [];

		for (var x = 0; x < this.NewComparativeStudy.length; x++) {
			var item = {
				MaterialCode: this.NewComparativeStudy[x]['MaterialCode'],
				SupplierCode: this.NewComparativeStudy[x]['SupplierCode'],
				Quantity: this.NewComparativeStudy[x]['Quantity'],
				Price: this.NewComparativeStudy[x]['Price'],
				RequisitionCode: this.NewComparativeStudy[x]['RequisitionCode'],
				Remarks: this.NewComparativeStudy[x]['MaterialRemarks']
			};
			log.push(item);			
		}

		// Validation for new CS
		if(log==null || log.length==0)
		{
			AlertMessage.Warning = "Please finalize a material to create new comparative study";
			// setTimeout("scrollFromCurrent('',200)", 100);
			setTimeout("scrollAt('', 500)",500);
			return;
		}
		
		var data = Library.encode(log);
				
		this.canCreate = false;
		this.comparativeStudy.saveCSDetails(data, this.user['employeeid'], this.CSDetailsRemarks)
		.subscribe(
			response => this.setCSDetailsSaveSuccess(),
			error => { AlertMessage.setErrorMessage(error); this.canCreate = true; }
		);
	}

	setCSDetailsSaveSuccess() {
		AlertMessage.setSuccessMessage();

		setTimeout(() => {
			AlertMessage.clear();
			this.canCreate = true;
			this.clearQuotationSelection();
			this.getQuotations();
		}, 2000);

		
	}







	addMaterialToCS(){

		var flag = 0;
		
		for(var x=0; x<this.QuotationSuppliers.length; x++)
		{
			if(this.QuotationSuppliers[x].IsSelected) 
			{
				flag = 1;
				// removing the previous selected supplier
				for(var y=0; y<this.tempNewComparativeStudy.length; y++)
				{
					if(this.QuotationSuppliers[x].SupplierCode == this.tempNewComparativeStudy[y].SupplierCode && this.QuotationSuppliers[x].MaterialCode == this.NewComparativeStudy[y].MaterialCode)
					{
						this.tempNewComparativeStudy.splice(y, 1);
					}
				}
				// adding new supplier for material
				this.tempNewComparativeStudy.push({
					MaterialCode : this.SelectedMaterial.MaterialCode,
					MaterialName : this.SelectedMaterial.MaterialName,
					SupplierCode : this.QuotationSuppliers[x].SupplierCode,
					SupplierName : this.QuotationSuppliers[x].SupplierName,
					Quantity : this.QuotationSuppliers[x].ReceivedQuantity,
					Price : this.QuotationSuppliers[x].ReceivedPrice,
					RequisitionCode : this.QuotationSuppliers[x].RequisitionCode,
					Total: Library.valueDouble(this.QuotationSuppliers[x].ReceivedQuantity) * Library.valueDouble(this.QuotationSuppliers[x].ReceivedPrice),
					MaterialRemarks: this.MaterialRemarks
				});				
			}
		}

		this.SelectedMaterial['IsAddedToCS'] = true;

		this.NewComparativeStudy = JSON.parse(JSON.stringify(this.tempNewComparativeStudy));
		if(flag == 0) this.errors = 'Please Select a Supplier';

		setTimeout("scrollFromCurrent('',300)", 100);

		this.groupNewCS();
	}

	removeFromCS(indx: number, status: number){

		if(status == 0)	this.tempNewComparativeStudy.splice(indx, 1);
		else if(status == 1) this.tempNewComparativeStudy = [];

		this.NewComparativeStudy = JSON.parse(JSON.stringify(this.tempNewComparativeStudy));

		this.SelectedMaterial['IsAddedToCS'] = false;

		this.groupNewCS();
	}


	groupNewCS(){

		Common.FindCommonElement(this.QuotationMaterials, this.NewComparativeStudy, 'MaterialCode');
		this.TotalQuantityPrice = Common.setGroupRowReturnTotal(this.NewComparativeStudy, "MaterialName", "Total");
	}







	// Pending CS Item LIST


	getPendingCS() {

		this.IsCSReviewedTab = false;
		this.CSSelectedSuppliers  =  this.QuotationMaterials = [];

		this.comparativeStudy.getCSLocalWaitingforApproval(DepartmentCode.Commercial)
		.subscribe(
			data => this.setPendingCS(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}


	setPendingCS(data) {
		this.CSPending = data;
	}


	deletePendingCS(selectedCS: any) {

		this.comparativeStudy.deletePendingCS(selectedCS)
		.subscribe(
			response => this.setDeleteMessage(),
			error => AlertMessage.setErrorMessage(error)
		);

	}
	
	
	setDeleteMessage(){
		AlertMessage.setSuccessMessage();
		setTimeout(() => {
			AlertMessage.clear();
			this.getPendingCS();
		}, 2000);
	}


	// CS Waiting For Review Details
	loadCSWaitingReviewReport(cscode: string) {
		AlertMessage.clear();
		this.CSDetailsLocal = null;
		this.IsCancelCS = false;
		this.CSWaitingReviewDetails = [];
		this.sharedService.getCSReport(cscode)
		.subscribe(
			data => this.setCSWaitingReviewReport(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setCSWaitingReviewReport(data){
		this.CSDetailsLocal = data['CS'];
		this.CSWaitingReviewDetails = data['Materials'];

		for (let material of this.CSWaitingReviewDetails) {
			for (let quotation of material.QuotationDetails) {
				quotation['IsSelected'] = false;
				if (quotation.SupplierCode == material.SupplierCode) quotation['IsSelected'] = true;				
			}

		}

		this.materialService.getMaterialProfile(data['Materials'][0]['MaterialCode'])
		.subscribe(
			data => this.purchaseHistory = data['purchaseHistory'],
			error => AlertMessage.Error = error
		);

		this.calculateTotalAmount();
	}

	calculateTotalAmount(){

		this.CSDetailsLocal['CSAmount'] = 0;
		for (let material of this.CSWaitingReviewDetails) {
			material['TotalOfferedAmount'] = 0;
			for (let quotation of material.QuotationDetails) {
				if (quotation.IsSelected) {
					quotation['OfferedAmount'] = Library.valueDouble(quotation['OfferedQuantity']) * Library.valueDouble(quotation['OfferedRate']);
					material['TotalOfferedAmount'] += Library.valueDouble(quotation['OfferedAmount']);
				}
			}
			this.CSDetailsLocal['CSAmount'] += Library.valueDouble(material['TotalOfferedAmount']);
		}
	}


	saveReviewCSDetails(){
		AlertMessage.clear();
		this.canCreate = true;
		var SelectedCSItem: {		
			CSID: number,	
			RequisitionCode : string, 
			MaterialCode : string, 
			SupplierCode : string, 
			InvitedQuantity : number, 
			Quantity : number, 
			Price : number 
		}[] = [];

		var CSID = this.CSDetailsLocal['ID'];

		for (let material of this.CSWaitingReviewDetails) {
			// console.log(material);
			
			for (let quotation of material.QuotationDetails) {
				if(quotation.IsSelected){

					
					
					if(Library.isNullOrEmptyInput(quotation.OfferedQuantity)) { AlertMessage.Error = "Invalid Quantity"; return; }

					var csitem = {						
						CSID : CSID,
						RequisitionCode : material['RequisitionCode'],
						MaterialCode : material['MaterialCode'],
						SupplierCode : quotation['SupplierCode'],
						InvitedQuantity : quotation['InvitedQuantity'],
						Quantity : quotation['OfferedQuantity'],
						Price : quotation['OfferedRate']						
					}
					SelectedCSItem.push(csitem);
				}
			}
		}

		// console.log(SelectedCSItem);

		var encodedData = Library.encode(SelectedCSItem);

		if(Library.isNullOrEmpty(encodedData)) return;

		this.canCreate = false;
		this.comparativeStudy.saveReviewCSDetailsLocal(this.CSDetailsLocal.ID, encodedData, this.CSReviewRemarks, this.user.employeeid)
		.subscribe(
			response => {
				AlertMessage.setSuccessMessage();
				setTimeout(() => {
					AlertMessage.init();
					this.CSReviewRemarks = "";
					this.CSDetailsLocal = null;
					this.CSWaitingReviewDetails = [];
					this.getPendingCS();
					this.canCreate = true;
				}, 1000);
			},
			error => { AlertMessage.setErrorMessage(error); this.canCreate = true; }
		);
	}



	// Reviewed CS Item LIST

	getReviewedCS() {

		this.IsCSReviewedTab = true;
		this.SelectedSupplier = [];
		this.CSSelectedSuppliers = [];

		this.comparativeStudy.getComparativeStudyList(CSReviewedStatus.Received)
		.subscribe(
			data => this.setReviewedCS(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setReviewedCS(data) {
		this.CSReviewed = data;
	}


	// CSStatusReport
	getCSStatusReport(){
		AlertMessage.clear();
		this.csStatus = "";
		this.CSStatusReport = [];
		this.tempdata = [];
		this.comparativeStudy.getCSLocalWaitingforApproval(DepartmentCode.All)
		.subscribe(
			data => this.setCSStatusReport(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}


	setCSStatusReport(data){	
		data.forEach(item => {
			if(Library.isNullOrEmpty(item.IsPOComplete)) item.IsPOComplete = false;
			if(Library.isNullOrEmpty(item.IsGRNComplete)) item.IsGRNComplete = false;
			if(Library.isNullOrZero(item.POQuantity)) item.POQuantity = 0;
		});	
		
		this.CSStatusReport = JSON.parse(JSON.stringify(data));
		this.tempdata = JSON.parse(JSON.stringify(data));
	}


	filterCSStatusReport(status: string){
		AlertMessage.clear();
		this.csStatus = status;
		this.CSStatusReport = JSON.parse(JSON.stringify(this.tempdata));

		console.log(this.CSStatusReport);

		if(Library.isNullOrEmpty(this.csStatus)) return;

		if(this.csStatus == 'PO'){
			this.CSStatusReport = this.CSStatusReport.filter(item => item.IsPOComplete == true && item.IsGRNComplete == false);
		}
		else if(this.csStatus == 'GRN'){
			this.CSStatusReport = this.CSStatusReport.filter(item => item.IsGRNComplete == true);
		}
		else if(this.csStatus == 'Partial'){
			this.CSStatusReport = this.CSStatusReport.filter(item => Library.valueDouble(item.POQuantity) > 0 && item.IsGRNComplete==false && item.IsPOComplete == false);
		}
		else if(this.csStatus == 'Pending'){
			this.CSStatusReport = this.CSStatusReport.filter(item => (Library.isNullOrZero(item.POQuantity) && Library.isNullOrZero(item.LCQuantity)));
		}

	}




	loadPendingCSDetails(selectedCS: any){

		this.selectedCS = selectedCS;
		this.MaterialCSDetails = [];
		this.QuotationSuppliers = [];
		this.QuotationSuppliers = [];
		this.SelectedSupplier = [];
		

		this.comparativeStudy.loadMaterialCSDetails(this.selectedCS)
		.subscribe(
			data => this.setCSDetails(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}


	setCSDetails(data){

		this.MaterialCSDetails = data;

		this.getSelectedMaterialSupplier(data[0]);
		this.getComparativeStudyMaterialSupplier(data[0]);
		data[0].IsSelected = true;
	}

	deleteMaterialCS(selectedMaterialCS: any){
		
		this.comparativeStudy.deleteMaterialCS(this.selectedCS.ID, selectedMaterialCS)
		.subscribe(
			response => this.setdeleteMaterialMessage(),
			error => AlertMessage.setErrorMessage(error)
		);		
	}


	setdeleteMaterialMessage(){
		AlertMessage.setSuccessMessage();
		setTimeout(() => {
			AlertMessage.clear();
			this.loadPendingCSDetails(this.selectedCS);
		}, 2000);
	}


	getNewInternalApprovalMaterials(){
		this.comparativeStudy.getmaterialsForNewInternalApproval()
		.subscribe(
			data => this.setAccountsCSlist(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setAccountsCSlist(data){

		this.NewInternalApprovalMaterials = data;

		for(let item of this.NewInternalApprovalMaterials){
			item['Amount'] = Library.valueDouble(item['Quantity']) * Library.valueDouble(item['Price']);
		}

		this.NewInternalApprovalMaterials['TotalAmount'] = Common.calculateTotal(this.NewInternalApprovalMaterials, 'Amount');
	}


	setSelected(item: any){		
		item['IsSelected'] = !item['IsSelected'];		
	}

	getSuppliersForApproval(item){

		this.CSselectedMaterial = item;
		
		this.materialService.getMaterialPurchaseHistory(this.CSselectedMaterial.MaterialCode)
			.subscribe(
				data => this.setMaterialPurchaseHistory(data),
				error => AlertMessage.setErrorMessage(error)
			);

		this.comparativeStudy.getComparativeStudyMaterialSupplier(this.CSselectedMaterial.CSID, this.CSselectedMaterial.MaterialCode)
			.subscribe(
				data => this.ApprovalCSSupplier = (data),
				error => AlertMessage.setErrorMessage(error)
			);

		this.comparativeStudy.getQuotationMaterialSupplier(this.CSselectedMaterial.RequisitionCode, this.CSselectedMaterial.MaterialCode)
			.subscribe(
				data => this.setQuotationSuppliers(data),
				error => AlertMessage.setErrorMessage(error)
			);

	}


	// MATERIAL SUPPLIER

	

	getSelectedMaterialSupplier(item: any) {
		// console.log(item);
		AlertMessage.clear();
		this.QuotationSuppliers = [];
		this.SelectedMaterial = item;


		for (var x = 0; x < this.QuotationMaterials.length; x++) this.QuotationMaterials[x].IsSelected = false;

		// if (item.CSMaterialCode != null) {
		if(!Library.isNullOrEmpty(item.CSMaterialCode)) {
			AlertMessage.Warning = "Already created CS using this material ( " + item.MaterialCode + " : " + item.MaterialName + ")" ;
			return;
		}

		this.comparativeStudy.getQuotationMaterialSupplier(this.SelectedMaterial.RequisitionCode, this.SelectedMaterial.MaterialCode)
		.subscribe(
			data => this.setQuotationSuppliers(data),
			error => AlertMessage.setErrorMessage(error)
		);


		// this.materialService.getMaterialPurchaseHistory(this.SelectedMaterial.MaterialCode)
		// .subscribe(
		// 	data => this.setMaterialPurchaseHistory(data),
		// 	error => AlertMessage.setErrorMessage(error)
		// );
	}

	setQuotationSuppliers(data) {
		this.QuotationSuppliers = data;

		Common.setHideShow(this.QuotationSuppliers, "ReceivedPrice", "ShowRow", this.showMore);
		
		this.QuotationSuppliers[0]['IsSelected'] = true;

		
		this.materialService.getMaterialPurchaseHistory(this.SelectedMaterial.MaterialCode)
		.subscribe(
			data => this.setMaterialPurchaseHistory(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}


	setMaterialPurchaseHistory(data){
		this.MaterialPurchaseHistory = data;
	}


	// CS SELECTED SUPPLIER

	getComparativeStudyMaterialSupplier(item: any) {

		this.CSSelectedSuppliers = [];
		this.SelectedMaterial = item;

		this.comparativeStudy.getComparativeStudyMaterialSupplier(this.selectedCS.ID, this.SelectedMaterial.MaterialCode)
			.subscribe(
				data => this.setComparativeStudyMaterialSupplier(data),
				error => AlertMessage.setErrorMessage(error)
			);
	}

	setComparativeStudyMaterialSupplier(data) {
		this.CSSelectedSuppliers = (data);		
	}

	deleteQuotationSuppliers(SelectedSupplier: any){

		this.comparativeStudy.deleteSelectedSuppliersFromCS(this.selectedCS.ID, this.SelectedMaterial.MaterialCode, SelectedSupplier.SupplierCode).subscribe(
			res => AlertMessage.setSuccessMessage("Successfully deleted"),
			error => AlertMessage.setErrorMessage(error)
		);

		setTimeout(() => {
			AlertMessage.clear();
			this.getComparativeStudyMaterialSupplier(this.SelectedMaterial);
			this.getSelectedMaterialSupplier(this.SelectedMaterial);
		}, 3000);

	}

	updateCSDetails(){
		var MaterialCode = this.SelectedMaterial.MaterialCode;
		
		var log: {
			SupplierCode: string,
			Quantity: number,
			Price: number,
			RequisitionCode: string,
			MaterialCode: string
		}[] = [];

		this.QuotationSuppliers.forEach(function (item) {
			if (item.IsSelected) {
				log.push({
					SupplierCode: item.SupplierCode,
					Quantity: item.ReceivedQuantity,
					Price: item.ReceivedPrice,
					RequisitionCode: item.RequisitionCode,
					MaterialCode: MaterialCode
				});
			}
		});

		
		var data = Library.encode(log);

		this.comparativeStudy.updateCSDetails(data, this.user['employeeid'], this.selectedCS.ID)
			.subscribe(
				response => AlertMessage.setSuccessMessage( "Updated Successfully"),
				error => AlertMessage.setErrorMessage(error)
			);

		setTimeout(() => {
			AlertMessage.clear();
			this.loadPendingCSDetails(this.selectedCS);
		}, 2000);

		setTimeout("initJS()", 100);
	}




	// CANCEL CS
	openCancelCSPanel(){
		AlertMessage.clear();
		this.cancelCSentry = {	ID : this.CSDetailsLocal.ID,	Code : this.CSDetailsLocal.CSCode,	Data: [],	EmployeeCode : this.user.employeeid,	Remarks : "", TypeID : 0 };
		setTimeout("scrollAt('', 0)",500);
	}


	cancelCS(){
		AlertMessage.clear();
		if(Library.isNullOrEmpty(this.cancelCSentry.Remarks)) { AlertMessage.setCustomErrorMessage('Please provide reason to cancel.'); return;}				
		this.comparativeStudy.cancelComparativeStudyLocal(this.cancelCSentry.ID, this.cancelCSentry.EmployeeCode, this.cancelCSentry.Remarks)
		.subscribe(
			response => this.setCancelSucces(),
			error => AlertMessage.setErrorMessage(error)
		)				
	}

	
	setCancelSucces(){
		AlertMessage.setSuccessMessage();
		setTimeout(() => {
			AlertMessage.clear();	
			this.cancelCSentry = { ID : 0, Code : "", Data: [], EmployeeCode : "", Remarks : "" , TypeID : 0};
			this.tabCode='WCS'; 
			this.getPendingCS();
			this.CSDetailsLocal = null;
			this.setReferenceModule('', this.CSDetailsLocal.CSCode);
		}, 1000);
	}





	sortData(Data: any[], fieldName: string){
		Data = Library.sortArray(Data, fieldName);
	}
	
	
	// Others
	IsNewData(ApprovedOn: string) {
		return Library.isNewData(ApprovedOn);
	}


	ShowMore(ParameterName: string){
		this.showMore = ! this.showMore;
		Common.setHideShow(this.QuotationSuppliers, ParameterName, "ShowRow", this.showMore);
	}


	//version
	getVersionNo(VersionNo: string) {
		if (!Library.isNullOrEmpty(VersionNo)) return " Version: " + VersionNo;
	}

	



	loadLatestSearches(){

		this.isTagHistory = true;
		
		this.TagHistory = JSON.parse(localStorage.getItem('TagHistory')) || [];
		
		Array.prototype.reverse.call(this.TagHistory);
		this.TagHistory = Common.removeDuplicates(this.TagHistory, 'KeyValue');

		var ColumnValue = "";
        var dataLength = Library.getLength(this.TagHistory);
		for(var x=0; x<dataLength; x++) this.TagHistory[x]['GroupName'] != ColumnValue ? ColumnValue = this.TagHistory[x]['GroupName'] : this.TagHistory[x]['GroupName'] = "";
	}


	calculateAge(fromdate){
		if(Library.isNullOrZero(fromdate)) return '';
		return Common.daysDifference(fromdate) + ' days';
	}
	
	

	// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}


	getMaterialSpecs(material: any){
		return Common.getMaterialSpecs(material);
	}

	

}
// end of ComparativeStudy class