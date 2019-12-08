import { Component, OnInit} from '@angular/core';

import { Config } from "../../../config";
import { Common } from "../../../library/common";
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
import { AuthorizedUser } from "../../../library/AuthorizedUser";


//Service
import { UserService } from '../../../services/user.service';
import { ComparativeStudyService } from "../../../services/comparativeStudy.service";
import { SupplierService } from "../../../services/supplier.service";
import { InventoryService } from "../../../services/inventory.service";


//Guard
import { AuthGuard } from '../../../authGuard.guard';


declare var $: any;
declare var moment: any;


@Component({
	templateUrl: 'RequisitionFollowUp.html'
})


export class RequisitionFollowUp implements OnInit {


	user: any;

	txtReportDate: string = "";
	
	requisitionFollowupList: any[] = [];
	requisitionFollowupListFilter: any[] = [];
	
	showRequisitionPendingList: boolean = false;
	requisitionPendingList: any[] = [];

	searchText: string = "";

	selectedItemtoAdd: any = null;

	isSCMEmployee: boolean = false;
	isFactoryEmployee: boolean = false;


	existingRequisitions: number = 0;
	newRequisitions: number = 0;
	quotationinvited: number = 0;
	inrequisition: number = 0;
	csdone: number = 0;
	lcdone: number = 0;
	grndone: number = 0;


	materialSource: string = '';
	materialType: string = '';


	// shared component
	subReportName: string = "";
	ProfileMaterial: any = null;
	ProfileSupplier: any = null;



	constructor(private authGuard: AuthGuard, private userService: UserService, private comparativeStudy: ComparativeStudyService, private inventoryService: InventoryService) { }

	ngOnInit() {

		AlertMessage.init();
		
		this.user = this.userService.getLoggedUser();
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		if(AuthorizedUser.isSupplyChainEmployee(this.user)) this.isSCMEmployee = true;
		else this.isFactoryEmployee = true;

		this.getRequisitionPendingList();
		this.loadRequisitionFollowupList();
	}





	// Save Requisition Followup

	SaveRequisitionFollowup(){
		var data = JSON.parse(JSON.stringify(this.requisitionFollowupList.filter(r => r.IsServerData == false)));

		data.forEach(function(v){ 
			delete v.IsServerData,
			delete v.MaterialName,
			delete v.VersionNo,
			delete v.Quantity,
			delete v.Source,
			delete v.RequisitionDate, 
			delete v.DeliveryDate 
			delete v.RequiredFor
		});

		var encodeData = Library.encode(data);

		this.inventoryService.SaveRequisitionFollowup(encodeData, this.user['employeename'])
		.subscribe(
			response => this.setSuccessMessage(),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	
	// Update Requisition Followup

	UpdateRequisitionFollowup(){

		var data = JSON.parse(JSON.stringify(this.requisitionFollowupList));

		data.forEach(function(v){ 
			delete v.IsServerData,
			delete v.MaterialName,
			delete v.VersionNo,
			delete v.Quantity,
			delete v.Source,
			delete v.RequisitionDate, 
			delete v.DeliveryDate 
			delete v.RequiredFor
		});

		var encodeData = Library.encode(data);

		this.inventoryService.UpdateRequisitionFollowup(encodeData, this.user['employeename'])
		.subscribe(
			response => this.setSuccessMessage(),
			error => AlertMessage.setErrorMessage(error)
		);
	}
	

	// save urgent requisition follow up
	SaveUrgentRequisitionFollowup(item: any){

		item.IsUrgent = !item.IsUrgent;

		var data = JSON.parse(JSON.stringify(item));

		delete data.IsServerData;
		delete data.MaterialName;
		delete data.VersionNo;
		delete data.Quantity;
		delete data.Source;
		delete data.RequisitionDate; 
		delete data.DeliveryDate; 
		delete data.RequiredFor;

		var encodeData = Library.encode([data]);

		this.inventoryService.SaveRequisitionFollowup(encodeData, this.user['employeename'])
		.subscribe(
			response => this.setSuccessMessage(),
			error => AlertMessage.setErrorMessage(error)
		);

	}

	// close  requisition follow up
	CloseRequisitionFollowup(item: any){

		var data = JSON.parse(JSON.stringify(item));

		data['IsClosed'] = true;

		delete data.IsServerData;
		delete data.MaterialName;
		delete data.VersionNo;
		delete data.Quantity;
		delete data.Source;
		delete data.RequisitionDate; 
		delete data.DeliveryDate; 
		delete data.RequiredFor;

		var encodeData = Library.encode([data]);

		this.inventoryService.UpdateRequisitionFollowup(encodeData, this.user['employeename'])
		.subscribe(
			response => this.setSuccessMessage(),
			error => AlertMessage.setErrorMessage(error)
		);
	}


	setSuccessMessage(){

		AlertMessage.setSuccessMessage();

		setTimeout(() => {
			AlertMessage.init();
			this.requisitionFollowupList = [];
			this.loadRequisitionFollowupList();
		}, 1000);
	}


	




	loadRequisitionFollowupList(){
				
		$('#datepicker').val(moment().format('L'));
						
		this.getRequisitionFollowupList();
	}

	getRequisitionFollowupList(){

		this.inventoryService.getRequisitionFollowupList()
		.subscribe(
			data => this.setRequisitionFollowupList(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setRequisitionFollowupList(data){

		data.forEach(function(v){ 
			v['IsServerData'] = true;
			v['RequisitionAge'] = Common.daysDifference(v['RequisitionDate']);

			Library.isNullOrEmpty(v['EntryDate']) ? v['EntryDate'] = "" : v['EntryDate'] = moment(v['EntryDate']).format(Common.SQLDateFormat);
			Library.isNullOrEmpty(v['DeliveryDate']) ? v['DeliveryDate'] = "" : v['DeliveryDate'] = moment(v['DeliveryDate']).format(Common.SQLDateFormat);
			Library.isNullOrEmpty(v['TentativeAvailableDate']) ? v['TentativeAvailableDate'] = "" : v['TentativeAvailableDate'] = moment(v['TentativeAvailableDate']).format(Common.SQLDateFormat);
			Library.isNullOrEmpty(v['ActualAvailableDate']) ? v['ActualAvailableDate'] = "" : v['ActualAvailableDate'] = moment(v['ActualAvailableDate']).format(Common.SQLDateFormat);

			// v['DeliveryDate'] = moment(v['DeliveryDate']).format(Common.SQLDateFormat);
			// v['TentativeAvailableDate'] = moment(v['TentativeAvailableDate']).format(Common.SQLDateFormat);
			// v['ActualAvailableDate'] = moment(v['ActualAvailableDate']).format(Common.SQLDateFormat);
		});

		this.existingRequisitions = data.length;
		this.newRequisitions = 0;
		
		this.requisitionFollowupList = data;
		this.requisitionFollowupListFilter = JSON.parse(JSON.stringify(this.requisitionFollowupList));

		this.calculatePurchaseStatus();

		setTimeout("initJS()",100);
	}

	calculatePurchaseStatus(){
		this.quotationinvited = 0;
		this.inrequisition = 0;
		this.csdone = 0;
		this.lcdone = 0;
		this.grndone = 0;
		for(let v of this.requisitionFollowupList){
				if(v.PurchaseStatus == 'Quotation Invited') this.quotationinvited += 1;
				if(v.PurchaseStatus == 'In Requisition') this.inrequisition += 1;
				if(v.PurchaseStatus == 'CS Done') this.csdone += 1;
				if(v.PurchaseStatus == 'LC Done') this.lcdone += 1;
				if(v.PurchaseStatus == 'GRN Done') this.grndone += 1;
		}
	}
	


	getRequisitionPendingList(){
		this.txtReportDate = Library.getDatePart(moment().subtract(3, 'months').format('L'), 0);
		this.inventoryService.getRequisitionPending("0",this.txtReportDate, 1)
		.subscribe(
			data => this.setRequisitionPendingList(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setRequisitionPendingList(data){
		this.requisitionPendingList = data;	
		setTimeout("initJS()",100);
	}


	addRequisitionToFollowuplist(item: any){

		this.selectedItemtoAdd = item;

		// getPurchaseOrderByRequisitionCode
		var POSummary;
		this.comparativeStudy.getPurchaseOrderByRequisitionCode(item.RequisitionID, item.Materials[0].MaterialCode)
		.subscribe(
			data => POSummary = data,
			error => AlertMessage.clear()
		);
		

		setTimeout(() => {	

			for(var x=0; x<this.requisitionFollowupList.length; x++){
				if(this.requisitionFollowupList[x].MaterialCode == item.Materials[0].MaterialCode)	this.requisitionFollowupList.splice(x,1);
			}

			this.requisitionFollowupList.unshift({
				IsServerData : false,
				EntryDate : moment().format('L'),
				MaterialCode : item.Materials[0].MaterialCode,
				MaterialName : item.Materials[0].MaterialName,
				VersionNo : item.Materials[0].VersionNo,
				Quantity : item.Materials[0].Qty,
				RequisitionCode : item.RequisitionID,
				POID : POSummary ? POSummary.POID : '',
				Source : item.Source,
				RequisitionDate : moment(item.ReqDate).format('L'),
				DeliveryDate : item.Materials[0].DeliveryDate,
				CreatedBy : this.user['employeename'],				
				RemarksFromFactory : '',

				TentativeAvailableDate : POSummary ? POSummary.PODate : '',
				RemarksFromSCM : '',
				SupplierName : POSummary ? POSummary.SupplierName : '',

				ActualAvailableDate : '',
				ClosedBy : ''
			});	
	

			this.showRequisitionPendingList = false;
			
			this.newRequisitions = 0;			
			for(let v of this.requisitionFollowupList){
				 if(v.IsServerData == false) this.newRequisitions += 1; 
			}

			this.calculatePurchaseStatus();
	
			this.requisitionFollowupListFilter = JSON.parse(JSON.stringify(this.requisitionFollowupList));

		}, 200);
		

		setTimeout("initJS()",100);
		setTimeout("setJQueryDatePicker()",100);		
	}

	removeRequisitionFromFollowuplist(indx: number){
		this.requisitionFollowupList.splice(indx,1);
		this.newRequisitions = 0;			
		for(let v of this.requisitionFollowupList){
				if(v.IsServerData == false) this.newRequisitions += 1; 
		}
	}

	
	setSource(selection: string){
		this.materialSource = selection;
		this.FilterRequisitionFollowupList();
	}


	setSearch(selection: string){
		this.materialType = selection;
		this.FilterRequisitionFollowupList();
	}


	FilterRequisitionFollowupList(){

		this.requisitionFollowupList = JSON.parse(JSON.stringify(this.requisitionFollowupListFilter));

		if(this.materialSource != '') this.requisitionFollowupList = this.requisitionFollowupList.filter(r => r.Source == this.materialSource);

		if(this.materialType != '')	this.requisitionFollowupList = Common.SearchFilter(this.requisitionFollowupList, this.materialType);
			

		this.calculatePurchaseStatus();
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

}
