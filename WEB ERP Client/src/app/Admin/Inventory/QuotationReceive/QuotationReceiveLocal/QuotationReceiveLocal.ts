import { Component,OnInit} from '@angular/core';

import { Library } from "../../../../library/library";
import { AlertMessage } from "../../../../library/AlertMessage";
import { AuthorizedUser } from "../../../../library/AuthorizedUser";
import { Config } from "../../../../config";
import { Common } from "../../../../library/common";

//Service
import { UserService } from '../../../../services/user.service';
import { InventoryService } from "../../../../services/inventory.service";
import { ComparativeStudyService } from "../../../../services/comparativeStudy.service";
import { QuotationService } from "../../../../services/quotation.service";
import { MaterialService } from "../../../../services/material.service";


//Guard
import { AuthGuard } from '../../../../authGuard.guard';

// Classes
import { CommonDataEntryClass } from "../../../../classes/CommonDataEntry.class";

declare var $: any;
declare var moment: any;

@Component({
	selector: 'QuotationReceiveLocal',
	templateUrl: 'QuotationReceiveLocal.html'
})

export class QuotationReceiveLocal implements OnInit {

	user: any;

	SourceType: string = "local";

	quotationPendingList: any[];
	quotationReceivedList: any[];
	quotationPendingListFilter: any[];
	quotationReceivedListFilter: any[];
	requisitionPendingEmailSent: any[];
	requisitionMaterials: any[];
	QuotationMaterials: any[];

	// For Filter
	QuotationDetails: any[];
	FilterQuotationDetails: any[];


	selectedQuotation: any;
	quotationRemarks: string;
	quotationReceivedDate: string;

	todayDate: string;
	dateFrom : string = "";

	isPending: boolean = true;
	selectedTabCode: string = "PQ";

	showPrint: boolean = false;

	receiveStatus: number = 0;

	selectedRequisitionMaterial: any = null;

	subReportName: string = "";
	ProfileMaterial: any = null;
	
	ProfileSupplier: any = null;

	isPrint: boolean = false;

	searchText: string = "";

	// Cancel CS
	hasCancelAuth: boolean = false;
	IsCancel: boolean = false;
	
	cancelEntry: CommonDataEntryClass = {
		ID : 0,
		Code : "",
		Data: [],
		EmployeeCode : "",
		Remarks:"", TypeID : 0
	}


	IsReceiveCompleteSection: boolean = false;
	IsReceiveComplete: boolean = false;

	hasSavePermission: boolean = true;



	MaterialPurchaseHistory: any[] = [];

	constructor(private authGuard: AuthGuard, private inventoryService: InventoryService, private comparativeStudy: ComparativeStudyService, private userService: UserService, private quotationService: QuotationService,  private materialService: MaterialService) { }


	ngOnInit() {

		AlertMessage.init();

		this.user = this.userService.getLoggedUser(); 
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		this.hasCancelAuth = AuthorizedUser.isItLogin(this.user) || AuthorizedUser.isCommercialManager(this.user);

		this.todayDate = Library.getTodayDate();
		
		$('#datepicker').val(moment().format('L'));
		$('#datepicker2').val(moment().format('L'));

		this.quotationReceivedDate = moment().format('L');

		this.dateFrom = Library.getDatePart($('#datepicker2').val(), 0);

		this.getQuotationPending('0');
	}


	getQuotationPending(receiveStatus){
		
		this.isPending = true;
		this.selectedTabCode = "PQ";
		this.quotationPendingList = [];		
		this.quotationPendingListFilter = [];		
		this.quotationRemarks = "";

		this.inventoryService.getQuotationList(this.SourceType,receiveStatus)
		.subscribe(
			data => this.setQuotationPending(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setQuotationPending(data){
		
		this.quotationPendingList = JSON.parse(JSON.stringify(data));
		this.quotationPendingListFilter = JSON.parse(JSON.stringify(data));

		console.log(this.quotationPendingList);
		this.filterquotationPendingList();
	}
	

	getQuotationReceived(){

		this.isPending = false;
		this.selectedTabCode = "RQ";
		this.quotationReceivedList = [];		
		this.quotationReceivedListFilter = [];		
		this.QuotationDetails = [];

		this.inventoryService.getQuotationList(this.SourceType, 1)
		.subscribe(
			data => this.setQuotationReceived(data),
			error => AlertMessage.setErrorMessage(error)
		);		
	}

	setQuotationReceived(data){		
		this.quotationReceivedList = JSON.parse(JSON.stringify(data));
		this.quotationReceivedListFilter = JSON.parse(JSON.stringify(data));
		
		console.log(this.quotationReceivedList);
		this.filterquotationReceivedList();
	}


	setSearch(searchtext: string){
		this.searchText = searchtext;	
		if(this.selectedTabCode == "PQ") this.filterquotationPendingList();	
		else if(this.selectedTabCode == "RQ") this.filterquotationReceivedList();
	}


	filterquotationPendingList(){
		this.quotationPendingList = JSON.parse(JSON.stringify(this.quotationPendingListFilter));

		if(this.searchText != ''){
			this.quotationPendingList = Common.SearchFilter(this.quotationPendingList, this.searchText);			
			// for(let item of this.quotationPendingList){
			// 	item.MaterialList = Common.SearchFilter(item.MaterialList, this.searchText);
			// }

			// this.quotationPendingList = this.quotationPendingList.filter(v => Library.getLength(v.MaterialList) > 0 );
		}
	}
	
	filterquotationReceivedList(){
		this.quotationReceivedList = JSON.parse(JSON.stringify(this.quotationReceivedListFilter));

		if(this.searchText != ''){
			this.quotationReceivedList = Common.SearchFilter(this.quotationReceivedList, this.searchText);			
			// for(let item of this.quotationReceivedList){
			// 	item.MaterialList = Common.SearchFilter(item.MaterialList, this.searchText);
			// }

			// this.quotationReceivedList = this.quotationReceivedList.filter(v => Library.getLength(v.MaterialList) > 0 );
		}
	}


	

	getQuotationDetails(item, ReceiveStatus: number) {
		AlertMessage.clear();
		
		this.IsCancel = false;
		this.IsReceiveCompleteSection = false;
		this.IsReceiveComplete = false;

		this.selectedRequisitionMaterial = null;

		this.selectedQuotation = item;
		this.receiveStatus = ReceiveStatus;

		this.QuotationDetails = this.FilterQuotationDetails = [];

		this.comparativeStudy.getQuotationMaterialList(item.QuotationID)
		.subscribe(
			data => this.setQuotationMaterials(data, ReceiveStatus),
			error => AlertMessage.setErrorMessage(error)
		);
	}


	setQuotationMaterials(data, ReceiveStatus: number){
		this.QuotationMaterials = data;
		this.QuotationMaterials[0].IsSelected = true;
		this.selectedRequisitionMaterial = this.QuotationMaterials[0];

		this.inventoryService.getQuotationDetails(this.selectedQuotation.QuotationID, ReceiveStatus)
		.subscribe(
			data => this.setQuotationDetails(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}


	setQuotationDetails(data){
		this.FilterQuotationDetails =  JSON.parse(JSON.stringify(data));
		this.QuotationDetails = Library.setDataFilter(this.FilterQuotationDetails, "MaterialCode", this.QuotationMaterials[0].MaterialCode);	
		
		this.getMaterialPurchaseHistory();
	}


	getMaterialPurchaseHistory(){
		this.MaterialPurchaseHistory = [];
		this.materialService.getMaterialPurchaseHistory(this.QuotationMaterials[0].MaterialCode)
		.subscribe(
			data => this.setMaterialPurchaseHistory(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}
	
	
	setMaterialPurchaseHistory(data){
		this.MaterialPurchaseHistory = data;
	}


	filterbyMaterial(material){
		this.selectedRequisitionMaterial = material; 
		this.QuotationDetails = [];
		for(var x=0;x< this.QuotationMaterials.length;x++){ this.QuotationMaterials[x]['IsSelected']=false; }
		material.IsSelected = true;		
		this.QuotationDetails = Library.setDataFilter(this.FilterQuotationDetails, "MaterialCode", material['MaterialCode']);
	}




	saveQuotationDetails() {

		this.hasSavePermission = true;
	
		this.quotationReceivedDate = Library.getDatePart($('#datepicker').val(), 0);
		
		var log: {
			RequisitionCode: string;
			MaterialCode: string,
			SupplierCode: string,
			ReceivedQty: number,
			ReceivedPrice: number;
		}[] = [];
	
		for(var x=0; x<this.QuotationDetails.length; x++) {
			
				var item = {
					RequisitionCode: this.QuotationDetails[x].RequisitionCode,
					MaterialCode: this.QuotationDetails[x].MaterialCode,
					SupplierCode: this.QuotationDetails[x].SupplierCode,
					ReceivedQty: this.QuotationDetails[x].Qty,
					ReceivedPrice: this.QuotationDetails[x].ReceivedPrice
				};
				log.push(item);
		}
		
		var data = Library.encode(log);
	
		if(this.quotationRemarks == null) this.quotationRemarks = "Received";
		
		this.hasSavePermission = false;

		this.quotationService.saveQuotationLocalReceive(this.selectedQuotation.QuotationID, data, this.quotationRemarks, this.quotationReceivedDate, this.user['employeeid'], this.IsReceiveComplete)
		.subscribe(		
			response => this.setSaveSuccess(response),
			error => { this.hasSavePermission = true; AlertMessage.setErrorMessage(error) }
		);
	}

	
	setSaveSuccess(response: any) {

		AlertMessage.setSuccessMessage(response);
		
		setTimeout(() => {
			AlertMessage.clear();
			this.hasSavePermission = true;
			this.getQuotationPending('0');
			this.getQuotationDetails(this.selectedQuotation, this.receiveStatus);
			// this.setReferenceModule('', this.selectedQuotation.QuotationCode);
		}, 1000); 
		
		this.IsReceiveCompleteSection = false;
		this.IsReceiveComplete = false;
		this.IsCancel = false;
	}


	setPrint(){
		this.showPrint = true;
		setTimeout("printReportById('tblQuotationDetails', 'Quotation Receive')",100);
	}
	

	sortData(Data: any[], fieldName: string){
		Data = Library.sortArray(Data, fieldName);
	}


	deleteQuotation(){
		AlertMessage.clear();
		this.hasSavePermission = false;

		this.comparativeStudy.deleteQuotation(this.selectedQuotation['QuotationID'])
		.subscribe(
			response => this.setDeleteSuccess(response),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setDeleteSuccess(response: any){
		
		AlertMessage.setSuccessMessage(response);
		
		setTimeout(() => {
			AlertMessage.clear();
			this.hasSavePermission = true;
			this.QuotationDetails = [];
			this.getQuotationPending('0');
		}, 1000);
	}



	RollBackReceivedQuotation(item: any){
		// console.log(item);
		this.comparativeStudy.rollBackReceivedQuotation(item.QuotationID)
		.subscribe(
			response => this.setRollBackSuccess(response),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setRollBackSuccess(response: any){

		AlertMessage.setSuccessMessage(response);
		
		setTimeout(() => {
			AlertMessage.clear();
			this.quotationReceivedList = [];
			this.getQuotationReceived();
		}, 1000);
	}



	// Complete Receive

	openCompleteReceivePanel(){
		this.IsReceiveCompleteSection = false;
		this.IsReceiveComplete = false;
		this.IsCancel = false;
		
		AlertMessage.clear();

		this.IsReceiveCompleteSection = true;
		
		setTimeout("scrollAt('', 0)",500);
	}


	// Cancel Quotation

	openCancelQuotationPanel(){
		AlertMessage.clear();
		this.IsCancel = true;
		this.cancelEntry = {
			ID : 0,
			Code : this.selectedQuotation.QuotationCode,
			Data: [],
			EmployeeCode : this.user.employeeid,
			Remarks:"", TypeID : 0
		}
		setTimeout("scrollAt('', 0)",500);
	}


	cancelQuotation(){
		AlertMessage.clear();

		if(Library.isNullOrEmpty(this.cancelEntry.Remarks)) { AlertMessage.setCustomErrorMessage('Please provide reason to cancel.'); return;}				
		
		this.comparativeStudy.cancelQuotationLocal(this.cancelEntry.Code, this.cancelEntry.EmployeeCode, this.cancelEntry.Remarks)
		.subscribe(
			response => this.setCancelSucces(),
			error => AlertMessage.setErrorMessage(error)
		)			
	}

	
	setCancelSucces(){
		AlertMessage.setSuccessMessage();

		setTimeout(() => {
			AlertMessage.clear();	
			this.cancelEntry = {
				ID : 0,
				Code : "",
				Data: [],
				EmployeeCode : "",
				Remarks:"", TypeID : 0
			}
			this.QuotationDetails = [];
			this.setReferenceModule('', this.selectedQuotation.QuotationCode);
			
		}, 1000);
	}




	getMaterialSpecs(material: any){
		return Common.getMaterialSpecs(material);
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