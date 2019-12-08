import { Component, OnInit, Input } from '@angular/core';

import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
import { Common } from "../../../library/common";
import { AuthorizedUser } from "../../../library/AuthorizedUser";


//Service
import { UserService } from '../../../services/user.service';
import { SharedComponentServiceService } from "../../../services/sharedComponentService.service";
import { InventoryService } from "../../../services/inventory.service";
import { ComparativeStudyService } from "../../../services/comparativeStudy.service";
import { MaterialService } from "../../../services/material.service";
import { BillService } from "../../../services/bill.service";

//Guard
import { AuthGuard } from '../../../authGuard.guard';

// Classes
import { CommonDataEntryClass } from "../../../classes/CommonDataEntry.class";

declare var $: any;
declare var moment: any;


@Component({
	selector: 'CSReview',
	templateUrl: 'CSReview.html'
})


export class CSReview implements OnInit {

	@Input() CSCode: string;
	
	user: any;

	SourceType: string = "";
	
	// Local
	CSDetailsLocal: any = null;
	CSWaitingReviewDetails: any[] = [];
	
	// Import
	CSDetails: any[] = [];
	
	canCreate: boolean = true;
	purchaseHistory: any = [];
	CSReviewRemarks: string = "";

	CurrencyList: any[] = [];
	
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

	userPermission: any;

	constructor( private authGuard: AuthGuard, private userService: UserService, private sharedService: SharedComponentServiceService, private inventoryService: InventoryService, private materialService: MaterialService, private comparativeStudy: ComparativeStudyService, private billService: BillService ) 
	{ 
		this.user = this.userService.getLoggedUser(); 
		this.authGuard.hasUserThisComponentPrivilege(this.user, 'inventory/comparative/study');
	}


	ngOnInit() {

		AlertMessage.init();

		// this.user = this.userService.getLoggedUser(); 
		// this.authGuard.hasUserThisMenuPrivilege(this.user);

		// this.hasCancelAuth = AuthorizedUser.isItLogin(this.user) || AuthorizedUser.isCommercialManager(this.user);

		
		this.SourceType = "local"; 
		if(this.CSCode.indexOf('CS-I-') > -1) this.SourceType = "import";
		
		if(this.SourceType == 'local') {
			this.loadCSWaitingReviewReportLocal();
		}
		else if(this.SourceType == 'import') {
			this.getCurrencyList();
			this.loadCSWaitingReviewReportImport();
		}		
	}


	ngDoCheck(){
		this.userPermission = Config.getPermission();
		// console.log('cs shared auth : ', this.userPermission);
	}
	

	// Local

	loadCSWaitingReviewReportLocal() {
		AlertMessage.clear();
		this.CSDetailsLocal = null;
		this.IsCancelCS = false;
		this.CSWaitingReviewDetails = [];
		this.sharedService.getCSReport(this.CSCode)
		.subscribe(
			data => this.setCSWaitingReviewReportLocal(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setCSWaitingReviewReportLocal(data){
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

		this.calculateTotalAmountLocal();
	}

	calculateTotalAmountLocal(){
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


	saveReviewCSDetailsLocal(){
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

		
		var encodedData = Library.encode(SelectedCSItem);

		if(Library.isNullOrEmpty(encodedData)) return;

		this.canCreate = false;
		this.comparativeStudy.saveReviewCSDetailsLocal(this.CSDetailsLocal.ID, encodedData, this.CSReviewRemarks, this.user.employeeid)
		.subscribe(
			response => this.setReviewSuccess(),
			error => { AlertMessage.setErrorMessage(error); this.canCreate = true; }
		);
	}


	setReviewSuccess(){
		AlertMessage.setSuccessMessage();
		setTimeout(() => {
			AlertMessage.init();
			this.CSReviewRemarks = "";
			this.CSDetailsLocal = null;
			this.CSWaitingReviewDetails = [];
			this.CSDetails = [];
			this.canCreate = true;
			this.IsCancelCS = false;
			this.closePanel();
			this.setReferenceModule('', this.CSCode);
		}, 1000);
	}



	// Import

	loadCSWaitingReviewReportImport(){
		AlertMessage.clear();
		this.IsCancelCS = false;
		this.CSWaitingReviewDetails = [];
		this.comparativeStudy.getComparativeStudyImportReport(this.CSCode)
		.subscribe(
			data => this.setCSWaitingReviewReportImport(data),
			error => AlertMessage.setErrorMessage(error)
		)
	}



	setCSWaitingReviewReportImport(data) {
		this.CSDetails = data['CS'];
		this.CSWaitingReviewDetails = data['Materials'];

		for (let material of this.CSWaitingReviewDetails) {

			for (let item of material.QuotationDetails) {

				item['IsSelected'] = false;

				if (material['IndentorCode'] == item['IndentorCode'] && material['SupplierCode'] == item['SupplierCode'] && material['ManufacturerCode'] == item['ManufacturerCode']) {


					item['IsSelected'] = true;
					item['OfferedDeliveryMode'] = material['DeliveryMode'];

					(material['DeliveryMode'] == 'FOB') ? (item['OfferedFOBRate'] = material['Rate']) : (item['OfferedCPTRate'] = material['Rate']);

					if (Library.isNullOrEmpty(item.OfferedCurrencyID)) item.OfferedCurrencyID = 2;
					var currency = this.CurrencyList.filter(c => c.ID == item.OfferedCurrencyID)[0];
					item['OfferedCurrencyName'] = currency.CurrencyName;
					item['CurrencyConversionRate'] = currency.CurrencyConversionRate;

				}
			}
		}

		this.materialService.getMaterialProfile(data['Materials'][0]['MaterialCode'])
		.subscribe(
			data => this.purchaseHistory = data['purchaseHistory'],
			error => AlertMessage.Error = error
		);

		this.calculateCSReviewAmount();
	}

	selectCSWaitingReview(selectedItem: any) {
		for (let material of this.CSWaitingReviewDetails) {
			for (let item of material.QuotationDetails) {
				item['IsSelected'] = false;
				if (selectedItem == item) {
					item['IsSelected'] = true;
					if (Library.isNullOrEmpty(item.OfferedCurrencyID)) item.OfferedCurrencyID = 2;
					var currency = this.CurrencyList.filter(c => c.ID == item.OfferedCurrencyID);
					item['OfferedCurrencyName'] = currency[0].CurrencyName;
					item['CurrencyConversionRate'] = currency[0].CurrencyConversionRate;
					if (Library.isNullOrEmpty(item.OfferedModeOfShipment)) item.OfferedModeOfShipment = 'Road';
					if (Library.isNullOrEmpty(item.OfferedDeliveryMode)) item.OfferedDeliveryMode = 'CPT';
					if (Library.isNullOrEmpty(item.OfferedQuantity)) item.OfferedQuantity = 0;
				}
			}
		}
	}

	calculateCSReviewAmount(){
		for(let material of this.CSWaitingReviewDetails){
			for(let item of material.QuotationDetails){
				if(Library.isNullOrEmpty(item.OfferedCurrencyID)) item.OfferedCurrencyID = 2;
				var currency = this.CurrencyList.filter(c => c.ID == item.OfferedCurrencyID);
				item['OfferedCurrencyName'] = currency[0].CurrencyName;
				item['CurrencyConversionRate'] = currency[0].CurrencyConversionRate;				
				item['FOBAmountInBDT'] = Library.valueDouble(item.OfferedQuantity) * Library.valueDouble(item.OfferedFOBRate) * Library.valueDouble(item['CurrencyConversionRate']);
				item['CPTAmountInBDT'] = Library.valueDouble(item.OfferedQuantity) * Library.valueDouble(item.OfferedCPTRate) * Library.valueDouble(item['CurrencyConversionRate']);
			}
		}
	}

	ChangeCSReviewCurrency(item: any){
	
		var currency = this.CurrencyList.filter(c => c.ID == item.OfferedCurrencyID);
		item['OfferedCurrencyID'] = currency[0].ID;
		item['CurrencyConversionRate'] = currency[0].CurrencyConversionRate;

		this.calculateCSReviewAmount();
	}

	saveReviewCSDetailsImport(){

		var SelectedCSItem: {
			Selected : boolean, 
			CSID : number,
			RequisitionCode : string, 
			MaterialCode : string, 
			IndentorCode : string,
			SupplierCode: string,
			ManufacturerCode: string, 
			Quantity : number, 
			Rate : number, 
			ModeOfShipment : string, 
			DeliveryMode : string, 	
			CurrencyID : number, 
			CurrencyConversionRate : number, 	
			PackagingInfo : string, 
			Remarks : string, 
		}[] = [];

		for(let material of this.CSWaitingReviewDetails){
			for(let item of material.QuotationDetails){
				if(item.IsSelected){

					if(Library.isNullOrEmpty(item.OfferedQuantity) || item.OfferedQuantity == 0) { AlertMessage.Error = "Invalid Quantity"; return; }

					var csitem = {
						Selected : item['IsSelected'],
						CSID : this.CSDetails[0].ID,
						RequisitionCode : material['RequisitionCode'],
						MaterialCode : material['MaterialCode'],
						IndentorCode : item['IndentorCode'],
						SupplierCode : item['SupplierCode'],
						ManufacturerCode : item['ManufacturerCode'],
						Quantity : item['OfferedQuantity'],
						Rate :  item['OfferedDeliveryMode'] == 'FOB' ? item['OfferedFOBRate'] : item['OfferedCPTRate'],
						ModeOfShipment : item['OfferedModeOfShipment'],
						DeliveryMode : item['OfferedDeliveryMode'],
						CurrencyID : item['OfferedCurrencyID'],
						CurrencyConversionRate : item['CurrencyConversionRate'],
						PackagingInfo : item['PackagingInfo'],
						Remarks : item['Remarks'],
					}
					SelectedCSItem.push(csitem);
				}
			}
		}

		var encodedData = Library.encode(SelectedCSItem);

		if(Library.isNullOrEmpty(encodedData)) return;

		this.comparativeStudy.saveReviewCSDetailsImport(encodedData, this.CSReviewRemarks, this.user.employeeid)
		.subscribe(
			response => this.setReviewSuccess(),
			error => AlertMessage.setErrorMessage(error)
		);
	}









	getCurrencyList(){
		this.billService.getCurrencyList()
		.subscribe(
			data => this.CurrencyList = (data),
			error => AlertMessage.setErrorMessage(error)
		);
	}








	
	// Cancel CS
	
	openCancelCSPanel(){
		AlertMessage.clear();
		this.cancelCSentry = {
			ID : 0,
			Code : "",
			Data: [],
			EmployeeCode : this.user.employeeid,
			Remarks:"", TypeID : 0
		}

		if(this.SourceType == 'local'){
			this.cancelCSentry.ID = this.CSDetailsLocal['ID'];
			this.cancelCSentry.Code = this.CSDetailsLocal['CSCode'];			
		}
		
		else if(this.SourceType == 'import'){
			// this.cancelCSentry.ID = this.CSDetails[0]['ID'];
			// this.cancelCSentry.Code = this.CSDetails[0]['CSCode'];	
		}

		setTimeout("scrollAt('', 0)",500);

	}


	cancelCS(){
		AlertMessage.clear();

		if(Library.isNullOrEmpty(this.cancelCSentry.Remarks)) { AlertMessage.setCustomErrorMessage('Please provide reason to cancel.'); return;}
		
		if(this.SourceType == 'local'){
			this.comparativeStudy.cancelComparativeStudyLocal(this.cancelCSentry.ID, this.cancelCSentry.EmployeeCode, this.cancelCSentry.Remarks)
			.subscribe(
				response => this.setCancelSucces(),
				error => AlertMessage.setErrorMessage(error)
			)
		}
		
		else if(this.SourceType == 'import'){
			this.comparativeStudy.cancelComparativeStudyImport(this.cancelCSentry.ID, this.cancelCSentry.EmployeeCode, this.cancelCSentry.Remarks)
			.subscribe(
				response => this.setCancelSucces(),
				error => AlertMessage.setErrorMessage(error)
			)
		}		
	}

	
	setCancelSucces(){
		AlertMessage.setSuccessMessage();

		setTimeout(() => {
			AlertMessage.clear();	
			this.cancelCSentry = {
				ID : 0,
				Code : "",
				Data: [],
				EmployeeCode : "",
				Remarks:"", TypeID : 0
			}
			this.setReferenceModule('', this.CSCode);
		}, 1000);
	}



	sortData(Data: any[], fieldName: string){
		Data = Library.sortArray(Data, fieldName);
	}
	
	
	// Others
	IsNewData(ApprovedOn: string) {
		return Library.isNewData(ApprovedOn);
	}


	
	//version
	getVersionNo(VersionNo: string) {
		if (!Library.isNullOrEmpty(VersionNo)) return " Version: " + VersionNo;
	}


	

	/// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}

	closePanel(){
		AlertMessage.ClosePanelCode = "CSReview"; 
	}

	
}