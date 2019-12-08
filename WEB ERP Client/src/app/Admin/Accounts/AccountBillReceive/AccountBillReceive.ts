import { Component, OnInit, DoCheck} from '@angular/core';

import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
import { AuthorizedUser } from "../../../library/AuthorizedUser";
import { Common } from "../../../library/common";

//Service
import { UserService } from '../../../services/user.service';
import { BillService } from "../../../services/bill.service";
import { InventoryService } from "../../../services/inventory.service";


//Guard
import { AuthGuard } from '../../../authGuard.guard';


declare var $: any;
declare var moment: any;

@Component({
	templateUrl: 'AccountBillReceive.html'
})
export class AccountBillReceive implements OnInit, DoCheck {

	
	user: any;

	printDate: string = moment().format('L');
	todayDate: string = moment().format('L');
	
	dateFrom: string = moment().startOf('year').format(Common.SQLDateFormat);
	dateTo: string = moment().format(Common.SQLDateFormat);

	BillSuppliers: any[] = [];
	BillPendingSuppliers: any[] = [];
	BillPendingList: any[] = [];
	BillReceivedTodayList: any[] = [];
	BillReceivedList: any[] = [];
	BillAutoSettlesList: any[] = [];
	BillSettledList: any[] = [];

	SupplierPendingBills: any[] = [];

	pendingBillAmount: number = 0;
	advanceBillAmount: number = 0;
	totalBillAmount: number = 0;
	totalDueAmount: number = 0;
	totalPaidAmount: number = 0;
	selectedSupplierCode : string = "0";
	selectedTABCode: string = "";



	///////////////////////////////////////////////////////////

	isPendingRightPanel: boolean = false;
	isReceivedTodayRightPanel: boolean = false;
	isReceivedRightPanel: boolean = false;

	PendingBillDetails: any[] = [];
	ReceivedBillDetails: any[] = [];

	AccountsRemarks: string = "";
	SettlementRemarks: string = "";

	BillPaidDetails: any[] = [];
	issueDetails: any;

	totalBillQty: number = 0;
	totalRate: number = 0;
	totalVatAmt: number = 0;
	totalAITAmt: number = 0;
	DocumentValue: number = 0;
	BillAmount: number = 0;
	NetPayableAmount: number = 0;

	billID: string;
	BillGroup: string = "";
	BillDate: string = "";


	pendingBillAge: any = 0;
	reveivedBillAge: any = 0;
	reveivedTodayBillAge: any = 0;
	settledBillAge: any = 0;

	paymenttypes: any[];
	banks: any[];

	paymentType: number = 2;  // 1 = Partial, 2 = Full
	paymentMethod: number = 1; // 1 = Cash, 2 = Cheque 

	paymentBillAmount: number = 0;

	paymentBankName: string = "";
	paymentBranchName: string = "";
	paymentChequeNo: string = "";
	paymentRemarks: string = "";
	paymentDate: any;

	totalDue: number = 0;
	dueBill: number = 0;

	toggleBtn: boolean = false;


	selectedMainTab: number = 0;
	selectedTab: number = 0;
	btnPayment: number = 1;

	isSupplyChainEmployee: boolean = false;


	isServiceBills: number = 0;

	hasPendingData: number = 0;
	hasReceivedData: number = 0;

	isSettledBill: boolean = false;
	isSettledPayment: boolean = false;
	ProfileSupplier: any = null;

	userPermission: any;
	userPermissionfetched: number = 0;

	constructor(private authGuard: AuthGuard, private billService: BillService, private inventoryService: InventoryService, private userService: UserService)
	{
		this.user = this.userService.getLoggedUser();
		this.authGuard.hasUserThisMenuPrivilege(this.user);
	}


	ngDoCheck(){
		this.userPermission = Config.getPermission();
		if(!Library.isNullOrEmpty(this.userPermission)){
			if(this.userPermission.HasView || this.userPermission.HasInsert || this.userPermission.HasUpdate || this.userPermission.HasDelete 
				|| this.userPermission.HasPrint || this.userPermission.HasFullAccess) this.userPermissionfetched++;
		}

		if(this.userPermissionfetched == 1){
			if(this.userPermission.HasFullAccess) this.setBillReportOnSelection('SB');
			else this.setBillReportOnSelection('PB');			
		}
	}

	ngOnInit() {
		AlertMessage.init();

		// this.user = this.userService.getLoggedUser();
		// this.authGuard.hasUserThisMenuPrivilege(this.user);

		// this.isSupplyChainEmployee = AuthorizedUser.isSupplyChainEmployee(this.user) || false;

		this.clear();

		this.advanceBillAmount = 0;		
		this.pendingBillAmount = 0;		
		this.totalBillAmount = 0;
		this.totalDueAmount  = 0;
		this.totalPaidAmount = 0;

		this.isPendingRightPanel = false;
		this.isReceivedTodayRightPanel = false;
		this.isReceivedRightPanel = false;

		
		// if(this.isSupplyChainEmployee) this.loadBillPending(); 
		// else this.setBillReportOnSelection('BR');

		this.loadBillSupplier(0);
		this.loadBillSupplier(1);

	}


	getDatePickerValues(e: string, status: number){
		
		if(status == 1) this.dateFrom = e;
		else if(status == 2) this.dateTo = e;

		if(Library.isNullOrEmpty(this.dateFrom) || Library.isNullOrEmpty(this.dateTo)) return;	

		this.generateReport();
	}


	loadBillSupplier(IsPendingBill: number) {		
		
		if(IsPendingBill==1)
		{
			this.billService.getBillSuppliers(1)
			.subscribe(
				data => this.BillPendingSuppliers = (data),
				error => AlertMessage.setErrorMessage(error)
			);
		}
		else{
			this.billService.getBillSuppliers(0)
			.subscribe(
				data => this.BillSuppliers = (data),
				error => AlertMessage.setErrorMessage(error)
			);
		}
	}
	

	
	setBillReport(SupplierCode: string=''){
		this.selectedSupplierCode = SupplierCode;
		this.generateReport();
	}

	setBillReportOnSelection(selectedTABCode: string){
		this.selectedTABCode = selectedTABCode;
		this.generateReport();
	}

	generateReport(){
		if(this.selectedTABCode=='PB') this.loadBillPending();
		else if(this.selectedTABCode=='RT') this.loadBillReceivedToday();
		else if(this.selectedTABCode=='BR') this.loadBillReceived();
		else if(this.selectedTABCode=='ASB') this.loadAutoSettledBills();
		else if(this.selectedTABCode=='SB') this.loadBillSettled();
		else if(this.selectedTABCode=='SPB') this.loadSupplierPendingBills();
		else this.loadBillPending();
	}

	loadBillPending() {
		AlertMessage.clear();
		this.clear();
		this.selectedTABCode = "PB";
		this.isPendingRightPanel = this.isReceivedRightPanel = false;
		
		if(this.checkSupplierCode()) return;

		this.billService.getPendingBillList(this.selectedSupplierCode)
		.subscribe(
			data => this.setBillPending(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setBillPending(data) {	

		this.BillPendingList = data;
		this.advanceBillAmount = Common.calculateTotal(this.BillPendingList, 'AdvancePaid');		
		this.pendingBillAmount = Common.calculateTotal(this.BillPendingList, 'TotalBillAmount');		
		
		Common.AgeCalculation(this.BillPendingList, 'BillAge', 'BillDate');		
	}

	loadBillReceivedToday() {
		AlertMessage.clear();
		this.clear();
		this.isPendingRightPanel = this.isReceivedRightPanel = false;
		this.selectedTABCode = "RT";

		if(this.checkSupplierCode()) return;

		this.isPendingRightPanel = this.isReceivedRightPanel = false;
		this.BillReceivedTodayList = [];

		this.todayDate = Library.getDatePart(moment().format('L'));

		this.billService.getReceivedBillList(this.selectedSupplierCode, this.todayDate, this.todayDate)
		.subscribe(
			data => this.setBillReceivedToday(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setBillReceivedToday(data) {

		this.BillReceivedTodayList = data;		
		this.totalBillAmount = Common.calculateTotal(this.BillReceivedTodayList, 'TotalBillAmount');
		this.totalDueAmount  = Common.calculateTotal(this.BillReceivedTodayList, 'TotalDue');
		this.totalPaidAmount = Common.calculateTotal(this.BillReceivedTodayList, 'TotalPaid');

		Common.AgeCalculation(this.BillReceivedTodayList, 'BillAge', 'AccountsReceiveDate');	
	}


	loadBillReceived() {
		AlertMessage.clear();
		this.clear();
		this.isPendingRightPanel = this.isReceivedRightPanel = false;
		this.selectedTABCode = "BR";

		if(this.checkSupplierCode()) return;

		this.billService.getReceivedBillList(this.selectedSupplierCode, this.dateFrom, this.dateTo)
		.subscribe(
			data => this.setBillReceived(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setBillReceived(data) {

		this.BillReceivedList = data.filter(q => (q.TotalDue != 0) || (q.TotalBillAmount != q.TotalPaid));
		
		this.totalBillAmount = Common.calculateTotal(this.BillReceivedList, 'TotalBillAmount');
		this.totalDueAmount  = Common.calculateTotal(this.BillReceivedList, 'TotalDue');
		this.totalPaidAmount = Common.calculateTotal(this.BillReceivedList, 'TotalPaid');

		Common.AgeCalculation(this.BillReceivedList, 'BillAge', 'AccountsReceiveDate');			
	}


	loadAutoSettledBills(){
		AlertMessage.clear();
		this.clear();
		this.isPendingRightPanel = this.isReceivedRightPanel = false;

		this.selectedTABCode = "ASB";
		if(this.checkSupplierCode()) return;

		this.billService.getReceivedBillList(this.selectedSupplierCode, this.dateFrom, this.dateTo)
		.subscribe(
			data => this.setAutoSettledBills(data),
			error => AlertMessage.setErrorMessage(error)
		);		
	}

	setAutoSettledBills(data){

		this.BillAutoSettlesList = data.filter(q => (q.TotalDue == 0) || (q.TotalBillAmount == q.TotalPaid));
						
		this.totalBillAmount = Common.calculateTotal(this.BillAutoSettlesList, 'TotalBillAmount');
		this.totalDueAmount  = Common.calculateTotal(this.BillAutoSettlesList, 'TotalDue');
		this.totalPaidAmount = Common.calculateTotal(this.BillAutoSettlesList, 'TotalPaid');
		
		Common.AgeCalculation(this.BillAutoSettlesList, 'BillAge', 'AccountsReceiveDate');
	}




	loadBillSettled() {
		AlertMessage.clear();
		this.clear();
		this.isPendingRightPanel = this.isReceivedRightPanel = false;		
		this.selectedTABCode = "SB";
		
		if(this.checkSupplierCode()) return;
		
		this.billService.getSettledBillList(this.selectedSupplierCode, this.dateFrom, this.dateTo)
		.subscribe(
			data => this.setBillSettled(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}


	setBillSettled(data) {
		
		this.BillSettledList = data;

		this.totalBillAmount = Common.calculateTotal(this.BillSettledList, 'TotalBillAmount');
		this.totalDueAmount  = Common.calculateTotal(this.BillSettledList, 'TotalDue');
		this.totalPaidAmount = Common.calculateTotal(this.BillSettledList, 'TotalPaid');

		Common.AgeCalculation(this.BillSettledList, 'BillAge', 'AccountsReceiveDate');		
	}




	loadSupplierPendingBills(){
		AlertMessage.clear();
		this.clear();
		this.isPendingRightPanel = this.isReceivedRightPanel = false;
		this.selectedTABCode = "SPB";

		if(this.checkSupplierCode()) return;

		this.inventoryService.loadSupplierPendingBills(this.dateFrom, this.dateTo)
		.subscribe(
			data => this.setSupplierPendingBills(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}



	setSupplierPendingBills(data){
		
		if(Library.getLength(data) == 0 || Library.isNullOrZero(data)) return;

		this.SupplierPendingBills = data;

		if(!Library.isNullOrZero(this.selectedSupplierCode)){
			this.SupplierPendingBills = this.SupplierPendingBills.filter(r => r.SupplierID == this.selectedSupplierCode);
		}

		for(let item of this.SupplierPendingBills)
		{
			item.IsOpen = false;
			Common.AgeCalculation(item.BillDetails, 'BillAge', 'BillDate');
		
			item['totalamt']  = Common.calculateTotal(item.BillDetails, 'TotalBillAmount');
			item['totalpaid'] = Common.calculateTotal(item.BillDetails, 'TotalPaid');
			item['totaldue']  = Common.calculateTotal(item.BillDetails, 'TotalDue');

			this.SupplierPendingBills['TotalBillAmount'] = Common.calculateTotal(this.SupplierPendingBills, 'TotalBillAmount');
			this.SupplierPendingBills['TotalPaid'] = Common.calculateTotal(this.SupplierPendingBills, 'TotalPaid');
			this.SupplierPendingBills['TotalDue'] = Common.calculateTotal(this.SupplierPendingBills, 'TotalDue');
		}
	}


	setView(){		
		for(let item of this.SupplierPendingBills){
			item.IsOpen = !item.IsOpen;
		}
	}

	showBillDetails(index: number){
		
		this.SupplierPendingBills[index].IsOpen = !this.SupplierPendingBills[index].IsOpen;
	}



	


	sortPendingBillList(fieldName: string) {
		this.BillPendingList = Library.sortArray(this.BillPendingList, fieldName);
	}
	sortReceivedTodayBillList(fieldName: string) {
		this.BillReceivedTodayList = Library.sortArray(this.BillReceivedTodayList, fieldName);
	}
	sortReceivedBillList(fieldName: string) {
		this.BillReceivedList = Library.sortArray(this.BillReceivedList, fieldName);
	}
	sortAutoSettledBillList(fieldName: string) {
		this.BillAutoSettlesList = Library.sortArray(this.BillAutoSettlesList, fieldName);
	}
	sortSettledBillList(fieldName: string) {
		this.BillSettledList = Library.sortArray(this.BillSettledList, fieldName);
	}
	sortSupplierPendingBillList(fieldName: string) {
		this.SupplierPendingBills = Library.sortArray(this.SupplierPendingBills, fieldName);
	}



	// ==============================================================================================



	

	clear(){
		this.BillPendingList = [];
		this.BillReceivedList = [];
		this.BillReceivedTodayList = [];
		this.BillSettledList = [];
		this.BillAutoSettlesList = [];
		this.SupplierPendingBills = [];

		this.advanceBillAmount = 0;		
		this.pendingBillAmount = 0;		
		this.totalBillAmount = 0;
		this.totalDueAmount  = 0;
		this.totalPaidAmount = 0;

		this.isPendingRightPanel = false;
		this.isReceivedTodayRightPanel = false;
		this.isReceivedRightPanel = false;
	}








	// ================================================================


	loadIssueDetails(billmaster: any, tabNo: number) {
		AlertMessage.clear();
		this.PendingBillDetails = [];
		this.ReceivedBillDetails = [];

		this.totalBillQty = 0;
		this.totalRate = 0;
		this.totalBillAmount = 0;
		this.totalVatAmt = 0;
		this.totalAITAmt = 0;
		this.DocumentValue = 0;
		this.BillAmount = 0;
		this.NetPayableAmount = 0;

		this.dueBill = 0;

		this.billID = billmaster.BillID;
		this.BillGroup = billmaster['BillGroup'];

		if (billmaster.BillGroup == "Service") {
			this.isServiceBills = 1;
		}
		else {
			this.isServiceBills = 0;
		}

		this.selectedTab = 0;
		this.toggleBtn = false;

		if (tabNo == 1) {
			this.isPendingRightPanel = true;
			this.isReceivedRightPanel = false;
			this.getPendingBillDetails();
		}

		else if (tabNo == 2) {
			this.isPendingRightPanel = false;
			this.isReceivedRightPanel = true;
			this.inventoryService.paymentType().subscribe(data => this.paymenttypes = data);
			this.inventoryService.getBanks().subscribe(data => this.banks = data);
			this.getReceivedBillDetails();
		}
	}



	getPendingBillDetails() {
		AlertMessage.clear();
		this.billService.getAccountBillDetails(this.billID, this.isServiceBills)
			.subscribe(
				data => this.setPendingBillDetails(data),
				error => AlertMessage.setErrorMessage(error)
			);
	}

	setPendingBillDetails(data) {
		this.PendingBillDetails = data;
		setTimeout("calculateTableTotal('tblPendingServiceBills')",500);

		if (this.isServiceBills == 0) {
			for (var x = 0; x < this.PendingBillDetails.length; x++) {
				this.totalBillQty += this.PendingBillDetails[x]['BillQty'];
				this.totalRate += this.PendingBillDetails[x]['Rate'];
				this.totalBillAmount += this.PendingBillDetails[x]['BillAmount'];
				this.totalVatAmt += this.PendingBillDetails[x]['VatAmt'];
				this.totalAITAmt += this.PendingBillDetails[x]['AITAmt'];
			}
		}
		else if (this.isServiceBills == 1) {
			for (var x = 0; x < this.PendingBillDetails.length; x++) {
				this.DocumentValue += this.PendingBillDetails[x]['DocumentValue'];
				this.totalBillAmount += this.PendingBillDetails[x]['BillAmount'];
				this.NetPayableAmount += this.PendingBillDetails[x]['NetPayableAmount'];
			}
		}
		this.paymentBillAmount = this.totalBillAmount;
	}



	getReceivedBillDetails() {
		AlertMessage.clear();
		this.billService.getAccountBillDetails(this.billID, this.isServiceBills)
		.subscribe(
			data => this.setReceivedBillDetails(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setReceivedBillDetails(data) {
		this.ReceivedBillDetails = data;
		setTimeout("calculateTableTotal('tblReceivedBills')",500);
		if (this.isServiceBills == 0) {
			for (var x = 0; x < this.ReceivedBillDetails.length; x++) {
				this.totalBillQty += this.ReceivedBillDetails[x]['BillQty'];
				this.totalRate += this.ReceivedBillDetails[x]['Rate'];
				this.totalBillAmount += this.ReceivedBillDetails[x]['BillAmount'];
				this.totalVatAmt += this.ReceivedBillDetails[x]['VatAmt'];
				this.totalAITAmt += this.ReceivedBillDetails[x]['AITAmt'];
			}
		}
		else if (this.isServiceBills == 1) {
			for (var x = 0; x < this.ReceivedBillDetails.length; x++) {
				this.DocumentValue += this.ReceivedBillDetails[x]['DocumentValue'];
				this.totalBillAmount += this.ReceivedBillDetails[x]['BillAmount'];
				this.NetPayableAmount += this.ReceivedBillDetails[x]['NetPayableAmount'];
			}
		}
		this.paymentBillAmount = this.totalBillAmount;
		this.dueBill = Library.valueDouble(this.totalBillAmount) - Library.valueDouble(this.totalPaidAmount);
	}




	receivePendingBills() {
	AlertMessage.clear();		
		this.billService.receiveAccountBill(this.billID, this.user['employeeid'], this.AccountsRemarks)
		.subscribe(
			response => this.saveReceivedPendingBills(response),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	saveReceivedPendingBills(response: any) {
		AlertMessage.setSuccessMessage(response);
		this.AccountsRemarks = "";
		setTimeout(() => {
			AlertMessage.clear();
			this.clear();
			this.setBillReportOnSelection('PB');
		}, 2000);
	}



	settleBill() {
		AlertMessage.clear();
		this.billService.settleAccountBill(this.billID, this.user['employeeid'], this.SettlementRemarks)
		.subscribe(
			response => this.settleBillSuccess(response),
			error => AlertMessage.setErrorMessage(error)
		);
	}


	settleBillSuccess(response: any) {		
		AlertMessage.setSuccessMessage(response);
		setTimeout(() => { 			
			this.BillReceivedList.splice(this.BillReceivedList.findIndex(r => r.BillID == this.billID), 1);
			AlertMessage.clear();
			this.isReceivedRightPanel = false;
			// this.setBillReportOnSelection('BR'); 
		}, 200);
	}



	
	// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}



	IsNewData(ApprovedOn: string){
		return Library.isNewData(ApprovedOn);
	}

	checkSupplierCode():boolean{
		AlertMessage.clear();
		if(Library.isNullOrEmpty(this.selectedSupplierCode)) 
		{
			AlertMessage.Warning = "Please select a supplier";
			return true;
		}
		else return false;
	}
	

}
