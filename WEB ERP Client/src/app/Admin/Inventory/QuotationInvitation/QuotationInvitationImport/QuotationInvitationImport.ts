import { Component, OnInit} from '@angular/core';


import { Library } from "../../../../library/library";
import { AlertMessage } from "../../../../library/AlertMessage";
import { Common } from "../../../../library/common";
import { Config } from "../../../../config";

//Service
import { UserService } from '../../../../services/user.service';
import { SupplierService } from "../../../../services/supplier.service";
import { RequisitionService } from "../../../../services/requisition.service";
import { QuotationService } from "../../../../services/quotation.service";


//Guard
import { AuthGuard } from '../../../../authGuard.guard';


// Classes
import { ConstantParameters } from "../../../../classes/ConstantParameters.class";

declare var $: any;
declare var moment: any;


@Component({
	selector: 'QuotationInvitationImport',
	templateUrl: 'QuotationInvitationImport.html',
	styles: [` 	
		.textWrap { word-wrap: break-word;; }	
	`]
})
export class QuotationInvitationImport implements OnInit {


	user: any;

	SourceType: string = "import";
	receiveStatus: number = 0;
	selectedTabCode: string = "PR";

	// Pending Requisitions

	txtReportDate: string = "";
	LastReceiveDate: string = "";

	requisitionPendingList: any[] = [];
	requisitionPendingListFilter: any[] = [];

	isAllReqSelected: boolean = false;
	selectAllSupplier: boolean = true;
	selectAllMaterial: boolean = true;

	selectedQuotations: string = "";
	selectedSuppliers: string = "";
	MaterialCodes: string = "";
	
	requisitionMaterials: any[];
	supplierList: any[];
	invitationDetails: any[];
	QuotationMaterials: any[];
	hasSpecifications: boolean = true;
	FOB: boolean = false;
	CPT: boolean = false;


	indentorList: any[] = [];
	searchindentors: string = "";


	// Invited Quotations
	invitedQuotations: any[] = [];
	invitedQuotationsFilter: any[] = [];


	TermsAndCondition: string = ConstantParameters.QuotationInvitation_TermsAndConditions;
	MandatoryCheckList: string = ConstantParameters.QuotationInvitation_MandatoryItems;
	InvitationRemarks: string = "";


	// Requisition Status
	RequisitionStatus: any[] = [];

	// Email check
	IsEmailSent: boolean = false;

	constructor(private authGuard: AuthGuard, private userService: UserService, private requisitionService: RequisitionService, private quotationService: QuotationService, private supplierService: SupplierService) { }


	ngOnInit() {

		AlertMessage.init();

		this.user = this.userService.getLoggedUser();
		this.authGuard.hasUserThisMenuPrivilege(this.user);
	
		this.getPendingRequisition();
	}


	
	
	

	getPendingRequisition() {

		this.selectedTabCode = "PR";

		this.txtReportDate = Library.getDatePart(moment().subtract(12, 'months').format('L'), 0);

		this.quotationService.getRequisitionPPICPending(this.SourceType)
		.subscribe(
			data => this.setPendingRequisition(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	
	setPendingRequisition(data) {

		this.requisitionPendingList = JSON.parse(JSON.stringify(data));

		Common.AgeCalculation(this.requisitionPendingList, 'ReqAge', 'ReqDate');

		this.requisitionPendingListFilter = JSON.parse(JSON.stringify(this.requisitionPendingList));
	}




	// Select Requisitions

	selectAllRequisitions() {

		this.isAllReqSelected = !this.isAllReqSelected;
		for (let item of this.requisitionPendingList) item['IsSelected'] = this.isAllReqSelected;

		for (let item of this.requisitionPendingList) 
		{
			if (item['IsSelected'] && this.selectedQuotations.indexOf(item['RequisitionID']) == -1) this.selectedQuotations += item['RequisitionID'] + ",";
			else this.selectedQuotations = this.selectedQuotations.replace(item['RequisitionID'] + ",", "");
		}

		if (this.selectedQuotations.length > 0)  this.getRequisitionMaterialList();		
		else this.closePanel();		
	}

	setSelected(item: any) {

		this.IsEmailSent = false;
		this.InvitationRemarks = "";
		
		this.hasSpecifications = true;
		this.selectAllSupplier = true;
		this.selectAllMaterial = true;
		
		item['IsSelected'] = !item['IsSelected'];

		if (item['IsSelected'] && this.selectedQuotations.indexOf(item['RequisitionID']) == -1) this.selectedQuotations += item['RequisitionID'] + ",";
		else this.selectedQuotations = this.selectedQuotations.replace(item['RequisitionID'] + ",", "");

		if (this.selectedQuotations.length > 0)  this.getRequisitionMaterialList();		
		else this.closePanel();	
	}

	getRequisitionMaterialList(){		
		this.requisitionService.getRequisitionImportMaterialList(this.selectedQuotations)
		.subscribe(
			data => this.setRequisitonMaterialList(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setRequisitonMaterialList(data) {

		this.requisitionMaterials = data['materials'];
		this.supplierList = data['supplierImport'];
			
		this.selectAllSupplier = true;
		for (let item of this.supplierList) {
			item.IsSelected = this.selectAllSupplier;
		}

		
		this.selectAllMaterial = true;
		for (let item of this.requisitionMaterials) 
		{
			item.IsSelected = this.selectAllMaterial;
		
			
			// check hasSpecifications
			if(item['ShortSpec'] == null || item['ShortSpec'] == '') {
				this.hasSpecifications = false;
				break;
			}

			if(Library.isNullOrEmpty(item.ModeOfShipment)) item.ModeOfShipment = "Road";
		}

		setTimeout(() => {
			$('#datepicker').val(moment().format('L'));
		}, 100); 

	}



	closePanel() {
		this.LastReceiveDate = "";
		this.requisitionMaterials = null;
		this.invitationDetails = null;
		this.selectedQuotations = "";
		this.isAllReqSelected = false;
		this.FOB = false;
		this.CPT = false;

		for (let item of this.requisitionPendingList) item['IsSelected'] = this.isAllReqSelected;
	}


	setAllSupplier() {
		this.selectAllSupplier = !this.selectAllSupplier;
		for (let item of this.supplierList) {
			item.IsSelected = this.selectAllSupplier;
		}
	}

	setSupplierSelected(index: number) {
		this.supplierList[index].IsSelected = !this.supplierList[index].IsSelected;
	}

	setAllMaterial() {
		this.selectAllMaterial = !this.selectAllMaterial;
		for (let item of this.requisitionMaterials) {
			item.IsSelected = this.selectAllMaterial;
		}
	}

	setMaterialSelected(index: number) {
		this.requisitionMaterials[index].IsSelected = !this.requisitionMaterials[index].IsSelected;
	}


	// Send Email

	sendQuotationInvitationEmail() {

		this.LastReceiveDate = Library.getDatePart($('#datepicker').val(), 0);

		if(Library.isNullOrEmpty(this.LastReceiveDate)){
			AlertMessage.Warning = "Send failed. Last receive date is required";
			return;
		}

		
		this.selectedSuppliers = "";
		this.selectedQuotations = "";

		var log: {
			IndentorCode: string,
			SupplierCode: string,
			ManufacturerCode: string			
		}[] = [];

		for(let item of this.supplierList){
			if(item['IsSelected']) {
				var supplier = {
					IndentorCode: item.IndentorID,
					SupplierCode: item.SupplierID,
					ManufacturerCode: item.ManufacturerID				
				};
				log.push(supplier);
			} 
			// this.selectedSuppliers += item.IndentorID + "," + item.SupplierID + ',' + item.ManufacturerID + ';';
		}

		this.selectedSuppliers = Library.encode(log);

		if(Library.isNullOrEmpty(this.selectedSuppliers)) { AlertMessage.Warning = "Please select a supplier."; return; }
		
		if(Library.getLength(log) == 0) { AlertMessage.Warning = "Please select a supplier."; return; }


		for (let item of this.requisitionMaterials){			
			this.selectedQuotations += item.RequisitionID + ',' + item.MaterialCode + ',' + item.Qty + ',' + item.ModeOfShipment + ';';			
		}

		var match = /([\n])/g;
		var replace = '<br/>';
		var MandatoryCheckList = this.MandatoryCheckList.replace(match, replace).toString();
		
		AlertMessage.setSuccessMessage("Sending email. Please wait ...");
		this.IsEmailSent = true;
			
		setTimeout("showProgress()", 100);		
		
		// console.log(this.requisitionMaterials, this.selectedQuotations);

		// console.log(this.CPT, this.FOB);

		this.quotationService.sendQuotationInvitationEmailImport(this.user['employeeid'], this.selectedQuotations, this.selectedSuppliers, this.LastReceiveDate, this.TermsAndCondition, MandatoryCheckList, this.FOB, this.CPT, this.InvitationRemarks)
		.subscribe(
			data => this.setSentReport(data),
			error => { AlertMessage.setErrorMessage(error), this.IsEmailSent = false; }
		);

	}

	setSentReport(data) {
		AlertMessage.setSuccessMessage("Successfully sent quotation invitation");			
		setTimeout(() => {
			AlertMessage.clear();
			this.closePanel();
			this.getPendingRequisition();
			this.IsEmailSent = false;
			this.InvitationRemarks = "";
		}, 2000);
	}


	// INVITED QUOTATIONS

	getInvitedQuotations(){
		AlertMessage.clear();
		this.selectedTabCode = "IQ";
		this.invitedQuotations = [];
		this.receiveStatus = 0;

		this.quotationService.getQuotationList(this.SourceType, this.receiveStatus)
		.subscribe(
			data => this.setInvitedQuotations(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setInvitedQuotations(data){
		this.invitedQuotations = data;
		this.invitedQuotationsFilter = data;
		// console.log(data);
	}


	// Requisition Status
	getRequisitionStatus(){
		AlertMessage.clear();
		this.selectedTabCode = "RS";
		this.RequisitionStatus = [];

		this.quotationService.getRequisitionStatus('0', '0')
		.subscribe(
			data => this.RequisitionStatus = (data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	// check Null

	checkNullorEmpty(value: string){
		if(Library.isNullOrEmpty(value)) return true;

		return false;
	}


	getSource(source: string){
		if(Library.isNullOrEmpty(source)) return '';
		else if(source == 'Local') return 'L';
		else if(source == 'Import') return 'I';
		else if(source == 'Local/Import') return 'L/I';
	}

	// Version
	getVersionNo(VersionNo: string){
		if(!Library.isNullOrEmpty(VersionNo)) return "| Version: " + VersionNo;
	}



	// Sort
	sortData(Data: any[], fieldName: string){
		Data = Library.sortArray(Data, fieldName);	
	}

	// NEW DATA
	IsNewData(Date: string){
		return Library.isNewData(Date);
	}



	// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}


	splitRequisition(item){
		var newitem = {
			MaterialCode : item.MaterialCode,
			MaterialName: item.MaterialName,
			UOM: item.UOM,
			Qty: item.Qty,
			ModeOfShipment: item.ModeOfShipment,
			DeliveryDate: item.DeliveryDate,
			RequisitionID: item.RequisitionID + '_NEW',
			MaterialGrade: item.MaterialGrade,
			SplitRequisition: true
		};
		this.requisitionMaterials.filter(i=> i.MaterialCode== item.MaterialCode)[0].SplitRequisition=true;
		this.requisitionMaterials.push(newitem);

	}

	getMaterialSpecs(material: any){
		return Common.getMaterialSpecs(material);
	}

	changeFOB(index: number){
		if(index == 0) 
		{
			if( this.FOB) this.FOB = false;
			else this.FOB = true;
		}
		else{
			if( this.CPT) this.CPT= false;
			else this.CPT = true;
		} 
	}



}