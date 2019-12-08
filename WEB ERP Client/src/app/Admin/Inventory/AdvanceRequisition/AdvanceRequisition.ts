import { Component,OnInit} from '@angular/core';

import { Library } from "../../../library/library";
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";

//Service
import { UserService } from '../../../services/user.service';
import { InventoryService } from "../../../services/inventory.service";


//Guard
import { AuthGuard } from '../../../authGuard.guard';


declare var $ :any;
declare var moment :any;

@Component({
	templateUrl: 'AdvanceRequisition.html'
})

export class AdvanceRequisition implements OnInit {
	
	user: any;
	
	BillGroupList: any[];
	purchaseOrderList: any[];
	advancePaymentHistory: any[];

	supplierDetails: any[];

	tabPurchase: boolean = false;
	tabAdvance: boolean = false;
	
	selectedBillGroupID: any;
	selectedBillGroupName: any;

	rightPanelSubjectDetails: boolean = false;
	
	POAmount: any;
	POID: any;
	subject: any;
	supplier: any;	
	supplierid: any;

	AdvancePercent: number = 0;
	AdvancePaymentAmount: number = 0;
	remarks: string = '';
	isUrgent: boolean = false;

	constructor	(private authGuard: AuthGuard, private inventoryService: InventoryService, private userService: UserService ){ }

	ngOnInit() {

		AlertMessage.init();
		
		this.user = this.userService.getLoggedUser(); 
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		this.rightPanelSubjectDetails = false;
		this.BillGroupList = null;

		this.tabPurchase = true; this.tabAdvance = false;

		this.getBillGroupList();
		
	}


	getBillGroupList(){
		
		this.inventoryService.getBillGroupList()
		.subscribe(
			data => this.setBillGroupList(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setBillGroupList(data){
		this.BillGroupList = data;

		for(var x=0; x<this.BillGroupList.length; x++){
			this.BillGroupList[x]['IsSelected'] = false;
		}
		
		this.BillGroupList[0]['IsSelected'] = true;
			
		this.selectedBillGroupName = this.BillGroupList[0].BillGroupName;
		this.selectedBillGroupID = this.BillGroupList[0].ID;

		this.getPurchaseOrderList(this.selectedBillGroupName);
		this.getAdvancedPaymentHistory(this.selectedBillGroupName);
	}


	getPurchaseOrderList(BillGroupName){
		this.inventoryService.getPurchaseOrderList(BillGroupName)
		.subscribe(
			data => this.setPurchaseOrderList(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setPurchaseOrderList(data){
		this.purchaseOrderList = data;
		setTimeout("calculateTableTotal('divPurchaseOrderList')",500);
	}


	getAdvancedPaymentHistory(BillGroupName){
		this.inventoryService.getAdvancedPendingHistory(BillGroupName, -1)
		.subscribe(
			data => this.setAdvancedPendingHistory(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setAdvancedPendingHistory(data) {
		this.advancePaymentHistory = data;

		for(var i=0; i<this.advancePaymentHistory.length; i++)
		{
			this.advancePaymentHistory[i]['CSAge'] = this.AgeCalculation(this.advancePaymentHistory[i].AdvanceRequestedOn, this.advancePaymentHistory[i].ApprovedOn);
		}

		setTimeout("calculateTableTotal('divAdvancePaymentHistory')",500);		
	}


	AgeCalculation(reqDate, appDate){

		var today = new Date();
		var date2 = new Date(appDate);		
		var timeDiff = Math.ceil((today.getTime() - date2.getTime()) / (1000 * 3600 * 24));
		return timeDiff;
	}


	//////////////////////////////////////////////////////

	loadPurchaseOrder(item){

		this.rightPanelSubjectDetails = false;
		this.AdvancePaymentAmount = 0;
		this.AdvancePercent = 0;
		this.remarks = "";
		this.selectedBillGroupID = item.ID;
		this.selectedBillGroupName = item.BillGroupName;
		
		for(var x=0; x<this.BillGroupList.length; x++){
			this.BillGroupList[x]['IsSelected'] = false;
		}

		for(var x=0; x<this.BillGroupList.length; x++){
			if(this.BillGroupList[x].ID == this.selectedBillGroupID){
				this.BillGroupList[x]['IsSelected'] = true;
			}
		}
		
		
		if(this.tabPurchase) 	
			this.getPurchaseOrderList(this.selectedBillGroupName);
		else if(this.tabAdvance) 
			this.getAdvancedPaymentHistory(this.selectedBillGroupName);


    }

	///////////////////////////////////////////////////////////
	
	advancePaymentOptions(item){

		this.AdvancePaymentAmount = 0;
		this.AdvancePercent = 0;
		this.remarks = "";
		this.rightPanelSubjectDetails = true;
		this.POAmount	 = item.BillAmount;	
		this.POID = item.POID;
		this.subject = item.Subject;
		this.supplier = item.SupplierName;
		this.supplierid = item.SupplierID;
		this.isUrgent = false;
		this.supplierDetails = null;

		this.inventoryService.getSupplierDetails(this.selectedBillGroupName, this.supplierid)
		.subscribe(
			data => this.setSupplierDetails(data),
			error => AlertMessage.setErrorMessage(error)
		);

	}

	setSupplierDetails(data){
		this.supplierDetails = data;
	}

	calculateAdvancePaymentPercentAmount(){
		
		if(this.AdvancePercent > 100) this.AdvancePercent = 0;

		this.AdvancePaymentAmount = Library.valueDouble(this.POAmount) * ( Library.valueDouble(this.AdvancePercent) / 100.00 ) ;
	}

	calculatePercentAmount(){

		if(this.AdvancePaymentAmount > this.POAmount) this.AdvancePaymentAmount = 0;

		this.AdvancePercent = Library.valueInt( ( Library.valueDouble(this.AdvancePaymentAmount) / Library.valueDouble(this.POAmount) ) *  100.00 );
	}

	saveAdvancePayment(){
	
		this.inventoryService.saveAdvancePayment(this.POID, this.selectedBillGroupID, this.supplierid, this.POAmount, this.AdvancePercent, this.AdvancePaymentAmount, this.remarks, this.user['employeeid'], this.isUrgent)
		.subscribe(		
			response => this.setSaveSuccess(response),
			error => AlertMessage.setErrorMessage(error)
		);
	
	}


	setSaveSuccess(response: any) {	
		AlertMessage.setSuccessMessage(response);
		this.rightPanelSubjectDetails = false;
		this.loadPurchaseOrderTab();
	}



	loadPurchaseOrderTab(){
		this.tabPurchase = true; 
		this.tabAdvance = false;		
		this.getPurchaseOrderList(this.selectedBillGroupName);
	}

	
	loadAdvancePaymentTab(){
		this.rightPanelSubjectDetails = false;
		this.tabPurchase = false; 
		this.tabAdvance = true;		
		this.getAdvancedPaymentHistory(this.selectedBillGroupName);
	}



	// Sort 
	sortData(Data: any[], fieldName: string){
		Data = Library.sortArray(Data, fieldName);
	}


	IsNewData(ApprovedOn: string){
		return Library.isNewData(ApprovedOn);
	}

	
	

	// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}


	

}
// end of main class