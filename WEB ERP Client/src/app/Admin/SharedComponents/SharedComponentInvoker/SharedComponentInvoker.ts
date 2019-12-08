import { Component,OnInit } from '@angular/core';
import { AlertMessage } from "../../../library/AlertMessage";
import { Library } from '../../../library/library';
import { DomSanitizer  } from '@angular/platform-browser';

//Service
import { UserService } from '../../../services/user.service';
import { Common } from '../../../library/common';
import { Config } from '../../../config';
import { config } from 'rxjs';
import { MaterialService } from '../../../services/material.service';



declare var $: any;
declare var moment: any;

@Component({
	templateUrl: 'SharedComponentInvoker.html',
	selector: 'SharedComponent'
})
export class SharedComponentInvoker implements OnInit {

	user: any;
	RefCode: string = "";
	ModuleName: string = "";

	MaterialProfile: boolean = false;
	SupplierProfile: boolean = false;
	CSReport: boolean = false;
	CSReview: boolean = false;
	LCReport: boolean = false;
	BillReport: boolean = false;
	RequisitionReport: boolean = false;
	QuotationReport: boolean = false;
	POReport: boolean = false;
	ProformaInvoiceReport: boolean = false;
	moreSearch: boolean = false;
	
	RequisitionDetails: boolean = false;
	BookingDetails: boolean = false;
	QuarantineDetails: boolean = false;

	JournalVoucher: boolean = false;

	RetestQuantity: boolean = false;
	GRNReport: boolean = false;

	DynamicPanel: boolean = false;

	SearchText: string = "";

	POCode: string = "";
	QuotationCode: string = "";
	MaterialCode: string = "";
	SupplierCode: string = "";
	BillCode : string = "";
	CSCode: string = "";
	LCCode: string = "";
	PICode: string = "";

	VoucherID: string ="";
	
	ReqMaterialCode: string = "";
	BookingMaterialCode: string = "";
	QuarantineMaterialCode: string = "";
	
	RequisitionCode: string = "";

	RetestMaterialCode: string = "";
	GRNPOCode: string = "";

	searchResult: any[]= [];
	DataKeys: any;
	TableHeaders: any;

	SearchTag: any;
	RequisitionList: any[] = [];
	CSList: any[] = [];
	POList: any[] = [];
	LCList: any[] = [];
	GRNList: any[] = [];
	MaterialList: any[] = [];



	constructor(private userService: UserService, private materialService: MaterialService, private sanitizer: DomSanitizer) { }

	ngOnInit() {
		this.user = this.userService.getLoggedUser();
	}
	
	ngDoCheck(){
		if(!Library.isNullOrEmpty(AlertMessage.RefCode)) 
		{
			this.RefCode = "";
			this.ModuleName = "";

			// console.log(AlertMessage.RefCode);
			// console.log(AlertMessage.ModuleName);
			setTimeout(()=>{			
				if(!Library.isNullOrEmpty(AlertMessage.RefCode)) this.setReferenceComponent();
			},500);
		}

		if(!Library.isNullOrEmpty(AlertMessage.ClosePanelCode)) this.resetPanel(AlertMessage.ClosePanelCode, false);
	}
	


	setReferenceComponent(){
		this.ModuleName = AlertMessage.ModuleName;
		this.RefCode = AlertMessage.RefCode;

		if(this.RefCode == "CS" || this.RefCode == "PO" || this.RefCode == "LC" || this.RefCode == "QUOTATION") this.ModuleName = "DynamicPanel";

		this.resetPanel(this.ModuleName,false);

		setTimeout(()=>{			
			this.resetPanel(this.ModuleName,true);
		},500);

		AlertMessage.RefCode = "";
		AlertMessage.ModuleName = "";
	}

	resetPanel(PanelCode: string, ClosePanel: boolean){
		
		if(PanelCode =="MP") 
		{	
			this.MaterialProfile = ClosePanel; 
			this.MaterialCode = this.RefCode;
			setTimeout("setTopZIndex('srMaterial')",600);
			// console.log(this.MaterialCode);
		}
		else if(PanelCode =="SP") 
		{
			this.SupplierProfile = ClosePanel; 
			this.SupplierCode = this.RefCode;
			setTimeout("setTopZIndex('srSupplier')",600);
		}
		else if(PanelCode =="PR") 
		{
			this.RequisitionReport = ClosePanel; 
			this.RequisitionCode = this.RefCode;
			setTimeout("setTopZIndex('srRequisition')",600);
		}
		else if(PanelCode =="BR") 
		{
			this.BillReport = ClosePanel; 
			this.BillCode = this.RefCode;
			setTimeout("setTopZIndex('srBill')",600);
		}
		else if(PanelCode =="CS") 
		{
			this.CSReport = ClosePanel; 
			this.CSCode = this.RefCode;
			setTimeout("setTopZIndex('srCS')",600);
		}
		else if(PanelCode =="CSReview") 
		{
			this.CSReview = ClosePanel; 
			this.CSCode = this.RefCode;
			setTimeout("setTopZIndex('srCSReview')",600);
		}
		else if(PanelCode =="QR") 
		{
			this.QuotationReport = ClosePanel; 
			this.QuotationCode = this.RefCode;
			setTimeout("setTopZIndex('srQuotation')",600);
		}
		else if(PanelCode =="PO") 
		{
			this.POReport = ClosePanel; 
			this.POCode = this.RefCode;
			setTimeout("setTopZIndex('srPO')",600);
		}
		else if(PanelCode =="LC") 
		{
			this.LCReport = ClosePanel; 
			this.LCCode = this.RefCode;
			setTimeout("setTopZIndex('srLC')",600);
		}
		else if(PanelCode =="PI") 
		{
			this.ProformaInvoiceReport = ClosePanel; 
			this.PICode = this.RefCode;
			setTimeout("setTopZIndex('srPI')",600);
		}

		else if(PanelCode =="RD") 
		{
			this.RequisitionDetails = ClosePanel; 
			this.ReqMaterialCode = this.RefCode;
			setTimeout("setTopZIndex('srRD')",600);
		}
		else if(PanelCode =="BD") 
		{
			this.BookingDetails = ClosePanel; 
			this.BookingMaterialCode = this.RefCode;
			setTimeout("setTopZIndex('srBD')",600);
		}
		else if(PanelCode =="QD") 
		{
			this.QuarantineDetails = ClosePanel; 
			this.QuarantineMaterialCode = this.RefCode;
			setTimeout("setTopZIndex('srQD')",600);
		}
		else if(PanelCode =="JV") 
		{
			this.JournalVoucher = ClosePanel; 
			this.VoucherID = this.RefCode;
			setTimeout("setTopZIndex('srJV')",600);
		}
		else if(PanelCode =="RetQty") 
		{
			this.RetestQuantity = ClosePanel; 
			this.RetestMaterialCode = this.RefCode;
			setTimeout("setTopZIndex('srRQ')",600);
		}
		else if(PanelCode =="GRN") 
		{
			this.GRNReport = ClosePanel; 
			this.GRNPOCode = this.RefCode;
			setTimeout("setTopZIndex('srGRN')",600);
		}
		else if(PanelCode =="DynamicPanel") 
		{
			this.DynamicPanel = ClosePanel; 
			this.SearchText = this.RefCode;
			setTimeout("setTopZIndex('srDRP')",600);
		}
		else if(ClosePanel){
			
			// console.log("Calling ...");

			this.userService.getSearchResult(this.user['employeeid'], this.RefCode)
			.subscribe(
				data => this.setSearchResult(data),
				error => AlertMessage.setErrorMessage(error)
			);
		}

		AlertMessage.ClosePanelCode = "";
	}

	setSearchResult(data){
		Config.log(data);
		this.searchResult = data;
		this.moreSearch = true;

		this.SearchTag = data['sTag'];

		// console.log(this.SearchTag);
		// console.log(this.SearchTag['Tag']);

		if(this.SearchTag['Tag']=="MATERIAL"){
			this.MaterialList = data['Materials'];
		}

		this.RequisitionList = data['ProfileData']['Requisition'];
		this.CSList = data['ProfileData']['CS'];
		this.POList = data['ProfileData']['PurchaseOrders'];
		this.LCList = data['ProfileData']['LC'];
		this.GRNList = data['ProfileData']['GRN'];

		
		// console.log(this.MaterialList);
		// console.log(this.CSList);
		// console.log(this.POList);
				
		setTimeout("initJS()", 100);
	}

	getTableHeader(PropertyName: string){

		if(PropertyName) {
			var keyName = PropertyName.toString().split(/(.*[a-z])(?=[A-Z])/);
			if(keyName) return keyName.join(" ");
			else return keyName;
		}
	}

	getShortProfile(MaterialCode: string){
		this.materialService.getMaterialShortProfile(MaterialCode)
			.subscribe(
				data => this.setShortProfileData(data),
				error => AlertMessage.setErrorMessage(error)
			);
	}

	setShortProfileData(data){
		// console.log(data);		
		this.RequisitionList = data['Requisition'];
		this.CSList = data['CS'];
		this.POList = data['PurchaseOrders'];
		this.LCList = data['LC'];
		this.GRNList = data['GRN'];
	}
	
	

	sortData(fieldName: string) {
		this.searchResult = Library.sortArray(this.searchResult, fieldName);
	}



	isModuleCode(itemName: string){
		if(Library.isNullOrEmpty(Common.getModuleNameFromCode(itemName))) return false;
		
		return true;
	}


	// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {
		if (Library.isNullOrEmpty(ModuleName)) AlertMessage.ModuleName = Common.getModuleNameFromCode(RefCode);
		else AlertMessage.ModuleName = ModuleName;
		AlertMessage.RefCode = RefCode;
	}
}