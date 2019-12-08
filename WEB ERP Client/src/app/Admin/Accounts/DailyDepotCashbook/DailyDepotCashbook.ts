import { Component, OnInit } from "@angular/core";

import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";
import { AuthorizedUser } from "../../../library/AuthorizedUser";

//Service
import { UserService } from "../../../services/user.service";
import { DepotService } from "../../../services/depot.service";


//Guard
import { AuthGuard } from "../../../authGuard.guard";

declare var moment: any;

@Component({
	templateUrl: 'DailyDepotCashbook.html'
})


export class DailyDepotCashbook implements OnInit {

	user: any;
	selectedTabCode: string = "";

	isDiC: boolean = false;
	hasEntryPermission: boolean = false;
	hasCashInHandEntryPermission: boolean = false;

	ExpenseStatus: number = 1; 	// 0 = New Entry, 1 = latest data, 2 = date wise data,


	reportDate: string = moment().format(Common.SQLDateFormat);
	lastEntryDate: string = "";
	locations: any[] = [];
	selectedLocationCode: string = "";

	ExpenseHeads: any[] = [];
	ExpenseDetails: depotExpenseForm[] = [];

	searchHead: string = "";
	expenseDetailsID: number = 0;

	CashInHand: number = 0;
	CashToHeadOffice: number = 0;
	ExpenseReturn: number = 0;

	ExpenseReturnCause: string = "";
	CashToHeadCause: string = "";
	ClosingBalanceCause: string = "";

	totalExpenseAmount: number = 0;
	BankDepositAmount: number = 0;
	CollectionAmount: number = 0;

	CashCollectionAmount: number = 0;
	InstrumentCollectionAmount: number = 0;
	CashDepositAmount: number = 0;
	InstrumentDepositAmount: number = 0;

	AvailableCash: number = 0;
	Expenses: number = 0;
	ClosingBalance: number = 0;



	// Daily Report
	newExpenseHeadName: string = "";
	IsManageExpenseHead: boolean = false;
	removalCheck: number = 0;
	removalExpenseHeadID: number = 0;


	// DEPOT EXPENSE SUMMARY
	selectedLocationName: string = "";
	fromDate: string = "";
	toDate: string = "";
	depotExpenseSummary: any[] = [];
	tempData: any[] = [];
	reportType: string = "summary";


	// ALL DEPOT EXPENSE SUMMARY	
	AllDepotExpenseSummary: any[] = [];
	tempAllDepotExpenses: any[] = [];


	today: string = moment().format(Common.SQLDateFormat);

	isManagingDirector: boolean = false;

	constructor(private userService: UserService, private depotService: DepotService, private authGuard: AuthGuard) { }

	ngOnInit() {
		AlertMessage.init();

		this.user = this.userService.getLoggedUser();
		this.authGuard.hasUserThisMenuPrivilege(this.user);
		
		
		this.today = moment().format(Common.SQLDateFormat);
		
		this.selectedLocationCode = (this.isDiC = AuthorizedUser.isDepotInCharge(this.user)) ? this.user.locationcode : 'HO';
		
		this.isManagingDirector = AuthorizedUser.isManagingDirector(this.user) || false;
		
		if(this.isDiC) this.selectedTabCode = 'EF';
		if(!this.isDiC) this.selectedTabCode = 'DR';
		if(this.isManagingDirector) this.selectedTabCode = 'ARP';


		this.getDepotExpenseHeadList(0);
	}


	// ENTRY FORM
	loadDICExpenseDetails() {
		AlertMessage.clear();
		//this.selectedTabCode = "EF";
		this.loadExpenseHistory(1);
	}



	


	// EXPENSE HISTORY

	loadExpenseHistory(ExpenseStatus: number) {
		AlertMessage.clear();
		this.ExpenseStatus = ExpenseStatus;
		this.hasEntryPermission = false;
		this.hasCashInHandEntryPermission = false;
		
		this.ExpenseHeads.map(item => item['IsSelected'] = false);

		this.ExpenseDetails = [];

		this.CashInHand = 0;
		this.CashToHeadOffice = 0; 
		this.ExpenseReturn = 0;
		this.ExpenseReturnCause = "";
		this.CashToHeadCause = "";
		this.ClosingBalanceCause = "";
		this.CollectionAmount = 0;
		this.AvailableCash = 0;
		this.BankDepositAmount = 0;
		this.totalExpenseAmount = 0;
		this.Expenses = 0;
		this.ClosingBalance = 0;

		this.CashCollectionAmount = 0;
		this.InstrumentCollectionAmount = 0;
		this.CashDepositAmount = 0;
		this.InstrumentDepositAmount = 0;

		if(this.reportDate > moment().format(Common.SQLDateFormat)) this.reportDate = moment().format(Common.SQLDateFormat);

		if (Library.isNullOrEmpty(this.selectedLocationCode)) { AlertMessage.setCustomErrorMessage('Please select a depot'); return; }

		if (this.ExpenseStatus == 1) {
			this.depotService.getDepotLastExpenseDetails(this.selectedLocationCode)
				.subscribe(
					data => this.setExpenseHistory(data),
					error => AlertMessage.setErrorMessage(error)
				)
		}
		else if (this.ExpenseStatus == 2) {
			if (Library.isNullOrEmpty(this.reportDate)) this.reportDate = this.today;
			this.depotService.getDepotExpenseDetails(this.selectedLocationCode, this.reportDate)
				.subscribe(
					data => this.setExpenseHistory(data),
					error => AlertMessage.setErrorMessage(error)
				)
		}
	}

	setExpenseHistory(data) {
		if (Library.getLength(data['DepotCollection']) > 0) {

			this.CashCollectionAmount = Library.valueDouble(data['DepotCollection'][0]['CashCollection']);
			this.InstrumentCollectionAmount = Library.valueDouble(data['DepotCollection'][0]['InstrumentCollection']);
			this.CashDepositAmount = Library.valueDouble(data['DepotCollection'][0]['CashDeposit']);
			this.InstrumentDepositAmount = Library.valueDouble(data['DepotCollection'][0]['InstrumentDeposit']);

			this.CollectionAmount = Library.valueDouble(this.CashCollectionAmount) + Library.valueDouble(this.InstrumentCollectionAmount);
			this.BankDepositAmount = Library.valueDouble(this.CashDepositAmount) + Library.valueDouble(this.InstrumentDepositAmount);
		}

		

		if (this.ExpenseStatus == 1 || this.ExpenseStatus == 2) this.reportDate = moment(data['DepotExpenseDetails'][0]['ExpenseDate']).format(Common.SQLDateFormat);

		this.CashInHand = Library.valueDouble(data['DepotExpenseDetails'][0]['CashInHand']);
		this.CashToHeadOffice  = Library.valueDouble(data['DepotExpenseDetails'][0]['CashToHeadOffice']);
		this.ExpenseReturn = Library.valueDouble(data['DepotExpenseDetails'][0]['ExpenseReturn']);
		this.ExpenseReturnCause = data['DepotExpenseDetails'][0]['ExpenseReturnCause'];
		this.CashToHeadCause = data['DepotExpenseDetails'][0]['CashToHeadCause'];
		this.ClosingBalanceCause = data['DepotExpenseDetails'][0]['ClosingBalanceCause'];

		
		data['DepotExpenseDetails'].forEach(item => {
			if(!Library.isNullOrEmpty(item.HeadName)){
				this.ExpenseDetails.push({
					'ExpenseID': item.ExpenseID,
					'ExpenseDetailID': item.ExpenseDetailID,
					'ExpenseHeadID': item.ExpenseHeadID,
					'ExpenseDate': item.ExpenseDate,
					'Purpose': item.Purpose,
					'Amount': Library.valueDouble(item.Amount),
					'Remarks': item.Remarks,
					'HeadName': item.HeadName
				});
			}
			// this.ExpenseHeads.forEach(head => { if (head['ExpenseHeadID'] == item.ExpenseHeadID) head['IsSelected'] = true; });
		});

		this.calculateTotal();
	}



	// DAILY REPORT

	loadDailyExpenseReport() {
		AlertMessage.clear();
		this.selectedTabCode = "DR";
		this.loadExpenseHistory(1);
	}


	// Add/Remove Expense Head
	addNewExpenseHead() {
		AlertMessage.clear();
		if (Library.isNullOrEmpty(this.newExpenseHeadName)) { AlertMessage.setCustomErrorMessage('Please input expense head name'); return; }
		this.depotService.editDepotExpenseHead(0, this.newExpenseHeadName, this.user.employeeid)
		.subscribe(
			response => {
				AlertMessage.setDeleteSuccess();
				setTimeout(() => { AlertMessage.clear(); this.getDepotExpenseHeadList(1); this.newExpenseHeadName = ""; }, 1000);
			},
			error => AlertMessage.setErrorMessage(error)
		)
	}

	removeExpenseHead(removalCheck: number) {
		AlertMessage.clear();
		this.removalCheck = removalCheck;
		if (this.removalCheck != 2) return;
		this.depotService.editDepotExpenseHead(this.removalExpenseHeadID, '', this.user.employeeid)
		.subscribe(
			response => {
				AlertMessage.setDeleteSuccess();
				setTimeout(() => { AlertMessage.clear(); this.getDepotExpenseHeadList(1); this.removalCheck = 0; }, 1000);
			},
			error => AlertMessage.setErrorMessage(error)
		)
	}



	// calculate Total
	calculateTotal() {
		this.totalExpenseAmount = Common.calculateTotal(this.ExpenseDetails, 'Amount');
		this.AvailableCash = this.CashInHand + this.CollectionAmount + this.ExpenseReturn;
		this.Expenses = this.totalExpenseAmount + this.BankDepositAmount + this.CashToHeadOffice;
		this.ClosingBalance = this.AvailableCash - this.Expenses;
	}





	// location list
	getLocationList() {
		this.userService.getLocationList()
		.subscribe(
			data => this.locations = (data),
			error => AlertMessage.setErrorMessage(error)
		)
	}


	// Expense Head List
	getDepotExpenseHeadList(isFirstLoad: number) {
		this.depotService.getDepotExpenseHeadList()
		.subscribe(
			data => this.ExpenseHeads = (data),
			error => AlertMessage.setErrorMessage(error)
		)

		if (isFirstLoad == 0) {
			if (this.isDiC) { this.loadDICExpenseDetails(); return; }
			this.getLocationList();
			this.loadDailyExpenseReport();
		}
	}




	//////////////////// DEPOT EXPENSE SUMMARY - DATE RANGE REPORT /////////////////////////////////////////////////////////////////////////////////




	getDatePickerValues(e: string, status: number) {

		if (status == 1) this.fromDate = e;
		if (status == 2) this.toDate = e;

		if (Library.isNullOrEmpty(this.fromDate) || Library.isNullOrEmpty(this.toDate)) return;

		if (status == 2) {
			if (this.selectedTabCode == 'DES') this.getDepotExpenseSummary();
			else if (this.selectedTabCode == 'ADES') this.getAllDepotExpenseSummary();
		}
	}

	getDepotExpenseSummary() {
		AlertMessage.clear();

		this.depotExpenseSummary = [];
		this.tempData = [];

		if (Library.isNullOrEmpty(this.fromDate) || Library.isNullOrEmpty(this.toDate)) return;

		if(this.isDiC){
			this.depotService.getDepotExpenseSummary(this.user.locationcode, this.fromDate, this.toDate)
			.subscribe(
				data => this.setDepotExpenseSummary(data),
				error => AlertMessage.setErrorMessage(error)
			)
		}
		else if (!this.isDiC){
			this.depotService.getDepotExpenseSummary(this.selectedLocationCode, this.fromDate, this.toDate)
			.subscribe(
				data => this.setDepotExpenseSummary(data),
				error => AlertMessage.setErrorMessage(error)
			)
		}
	}

	setDepotExpenseSummary(data) {
		if (Library.getLength(data['ExpenseSummary']) == 0) return;

		var expenseSummary = JSON.parse(JSON.stringify(data['ExpenseSummary']));
		var depotCollection = JSON.parse(JSON.stringify(data['DepotCollection']));

		if (Library.getLength(depotCollection) > 0) {
			expenseSummary.forEach(expense => {
				depotCollection.forEach(collection => {

					if (expense['ExpenseDate'] == collection['TransactionDate']) {
						expense['CashCollection'] = collection['CashCollection'],
							expense['InstrumentCollection'] = collection['InstrumentCollection'],
							expense['CashDeposit'] = collection['CashDeposit'],
							expense['InstrumentDeposit'] = collection['InstrumentDeposit']
					}
				});

			});
		}

		this.tempData = (JSON.parse(JSON.stringify(expenseSummary)));
		this.viewReportBy(this.reportType);
	}

	viewReportBy(reportType: string) {
		this.reportType = reportType;

		this.depotExpenseSummary = [];
		this.depotExpenseSummary = JSON.parse(JSON.stringify(this.tempData));
		// this.depotExpenseSummary = this.depotExpenseSummary.filter(item => item['Amount'] > 0);

		if (this.reportType == 'summary') {
			this.depotExpenseSummary = Common.GroupByProperty(this.depotExpenseSummary, 'HeadName');

			this.depotExpenseSummary['GrandTotalAmount'] = 0;
			this.depotExpenseSummary['totalOpeningBalance'] = 0;
			this.depotExpenseSummary['totalCashCollection'] = 0;
			this.depotExpenseSummary['totalInstrumentCollection'] = 0;
			this.depotExpenseSummary['totalCashDeposit'] = 0;
			this.depotExpenseSummary['totalInstrumentDeposit'] = 0;
			this.depotExpenseSummary['totalAvailableCash'] = 0;
			this.depotExpenseSummary['totalDisbursement'] = 0;
			this.depotExpenseSummary['totalClosingBalance'] = 0;
			this.depotExpenseSummary['totalExpenseReturn'] = 0;
			this.depotExpenseSummary['totalCashToHeadOffice'] = 0;

			this.depotExpenseSummary.forEach(element => {
				element['ExpenseAmount'] = 0;
				element.forEach(expense => { element['ExpenseAmount'] += Library.valueInt(expense['Amount']); });
				this.depotExpenseSummary['GrandTotalAmount'] += Library.valueInt(element['ExpenseAmount']);
			});

			var summaryData = JSON.parse(JSON.stringify(this.tempData));
			summaryData = Common.GroupByProperty(summaryData, 'ExpenseDate');
			summaryData.forEach(item => {
				item['ExpenseAmount'] = 0;
				item['OpeningBalance'] = 0;
				item['CashCollection'] = 0;
				item['InstrumentCollection'] = 0;
				item['CashDeposit'] = 0;
				item['InstrumentDeposit'] = 0;
				item['AvailableCash'] = 0;
				item['Disbursement'] = 0;
				item['ClosingBalance'] = 0;
				item['ExpenseReturn'] = 0;
				item['CashToHeadOffice'] = 0;

				item.forEach(expense => {
					item['ExpenseAmount'] += Library.valueInt(expense['Amount']);
					item['OpeningBalance'] = Library.valueInt(expense['CashInHand']);
					item['CashCollection'] = Library.valueInt(expense['CashCollection']);
					item['InstrumentCollection'] = Library.valueInt(expense['InstrumentCollection']);
					item['CashDeposit'] = Library.valueInt(expense['CashDeposit']);
					item['InstrumentDeposit'] = Library.valueInt(expense['InstrumentDeposit']);
					item['ExpenseReturn'] = Library.valueInt(expense['ExpenseReturn']);
					item['CashToHeadOffice'] = Library.valueInt(expense['CashToHeadOffice']);
				});

				item['AvailableCash'] = Library.valueInt(item['OpeningBalance']) + Library.valueInt(item['CashCollection']) + Library.valueInt(item['InstrumentCollection']) + Library.valueInt(item['ExpenseReturn']);
				item['Disbursement'] = Library.valueInt(item['ExpenseAmount']) + Library.valueInt(item['CashDeposit']) + Library.valueInt(item['InstrumentDeposit']) + Library.valueInt(item['CashToHeadOffice']);
				item['ClosingBalance'] = Library.valueInt(item['AvailableCash']) - Library.valueInt(item['Disbursement']);

				// this.depotExpenseSummary['GrandTotalAmount'] += Library.valueInt(item['ExpenseAmount']);

				this.depotExpenseSummary['totalOpeningBalance'] += Library.valueInt(item['OpeningBalance']);
				this.depotExpenseSummary['totalCashCollection'] += Library.valueInt(item['CashCollection']);
				this.depotExpenseSummary['totalInstrumentCollection'] += Library.valueInt(item['InstrumentCollection']);
				this.depotExpenseSummary['totalCashDeposit'] += Library.valueInt(item['CashDeposit']);
				this.depotExpenseSummary['totalInstrumentDeposit'] += Library.valueInt(item['InstrumentDeposit']);
				this.depotExpenseSummary['totalAvailableCash'] += Library.valueInt(item['AvailableCash']);
				this.depotExpenseSummary['totalDisbursement'] += Library.valueInt(item['Disbursement']);
				this.depotExpenseSummary['totalClosingBalance'] += Library.valueInt(item['ClosingBalance']);
				this.depotExpenseSummary['totalExpenseReturn'] += Library.valueInt(item['ExpenseReturn']);
				this.depotExpenseSummary['totalCashToHeadOffice'] += Library.valueInt(item['CashToHeadOffice']);
			});
		}
		else if (this.reportType == 'detail') {
			this.depotExpenseSummary = Common.GroupByProperty(this.depotExpenseSummary, 'ExpenseDate');

			this.depotExpenseSummary['GrandTotalAmount'] = 0;
			this.depotExpenseSummary['totalOpeningBalance'] = 0;
			this.depotExpenseSummary['totalCashCollection'] = 0;
			this.depotExpenseSummary['totalInstrumentCollection'] = 0;
			this.depotExpenseSummary['totalCashDeposit'] = 0;
			this.depotExpenseSummary['totalInstrumentDeposit'] = 0;
			this.depotExpenseSummary['totalAvailableCash'] = 0;
			this.depotExpenseSummary['totalDisbursement'] = 0;
			this.depotExpenseSummary['totalClosingBalance'] = 0;
			this.depotExpenseSummary['totalExpenseReturn'] = 0;
			this.depotExpenseSummary['totalCashToHeadOffice'] = 0;

			this.depotExpenseSummary.forEach(item => {
				item['ExpenseAmount'] = 0;
				item['OpeningBalance'] = 0;
				item['CashCollection'] = 0;
				item['InstrumentCollection'] = 0;
				item['CashDeposit'] = 0;
				item['InstrumentDeposit'] = 0;
				item['AvailableCash'] = 0;
				item['Disbursement'] = 0;
				item['ClosingBalance'] = 0;
				item['ExpenseReturn'] = 0;
				item['CashToHeadOffice'] = 0;

				item.forEach(expense => {
					item['ExpenseAmount'] += Library.valueInt(expense['Amount']);
					item['OpeningBalance'] = Library.valueInt(expense['CashInHand']);
					item['CashCollection'] = Library.valueInt(expense['CashCollection']);
					item['InstrumentCollection'] = Library.valueInt(expense['InstrumentCollection']);
					item['CashDeposit'] = Library.valueInt(expense['CashDeposit']);
					item['InstrumentDeposit'] = Library.valueInt(expense['InstrumentDeposit']);
					item['ExpenseReturn'] = Library.valueInt(expense['ExpenseReturn']);
					item['CashToHeadOffice'] = Library.valueInt(expense['CashToHeadOffice']);
				});

				item['AvailableCash'] = Library.valueInt(item['OpeningBalance']) + Library.valueInt(item['CashCollection']) + Library.valueInt(item['InstrumentCollection']) + Library.valueInt(item['ExpenseReturn']);
				item['Disbursement'] = Library.valueInt(item['ExpenseAmount']) + Library.valueInt(item['CashDeposit']) + Library.valueInt(item['InstrumentDeposit']) + Library.valueInt(item['CashToHeadOffice']);
				item['ClosingBalance'] = Library.valueInt(item['AvailableCash']) - Library.valueInt(item['Disbursement']);

				this.depotExpenseSummary['GrandTotalAmount'] += Library.valueInt(item['ExpenseAmount']);

				this.depotExpenseSummary['totalOpeningBalance'] += Library.valueInt(item['OpeningBalance']);
				this.depotExpenseSummary['totalCashCollection'] += Library.valueInt(item['CashCollection']);
				this.depotExpenseSummary['totalInstrumentCollection'] += Library.valueInt(item['InstrumentCollection']);
				this.depotExpenseSummary['totalCashDeposit'] += Library.valueInt(item['CashDeposit']);
				this.depotExpenseSummary['totalInstrumentDeposit'] += Library.valueInt(item['InstrumentDeposit']);
				this.depotExpenseSummary['totalAvailableCash'] += Library.valueInt(item['AvailableCash']);
				this.depotExpenseSummary['totalDisbursement'] += Library.valueInt(item['Disbursement']);
				this.depotExpenseSummary['totalClosingBalance'] += Library.valueInt(item['ClosingBalance']);
				this.depotExpenseSummary['totalExpenseReturn'] += Library.valueInt(item['ExpenseReturn']);
				this.depotExpenseSummary['totalCashToHeadOffice'] += Library.valueInt(item['CashToHeadOffice']);
			});
			console.log(this.depotExpenseSummary);
		}
	}






	//////////////////// All Depot Expense Summary /////////////////////////////////////////////////////////////////////////////////




	getAllDepotExpenseSummary() {
		AlertMessage.clear();

		this.AllDepotExpenseSummary = [];
		this.tempAllDepotExpenses = [];

		if (Library.isNullOrEmpty(this.fromDate) || Library.isNullOrEmpty(this.toDate)) return;

		this.depotService.getAllDepotExpenseSummary(this.fromDate, this.toDate)
			.subscribe(
				data => this.setAllDepotExpenseSummary(data),
				error => AlertMessage.setErrorMessage(error)
			)
	}

	setAllDepotExpenseSummary(data) {
		if (Library.getLength(data) == 0) return;
		var expenseSummary = data;		
		expenseSummary.forEach(expense => {
			this.locations.forEach(location => {
				if (expense['DepoID'] == location['LocationID']) {
					expense['DepotName'] = location['LocationName']
				}
			});
		});

		this.AllDepotExpenseSummary = JSON.parse(JSON.stringify(expenseSummary));

		if (this.isDiC) this.AllDepotExpenseSummary = this.AllDepotExpenseSummary.filter(r => r.DepoID == this.user.locationcode);

		setTimeout("calculateTableTotal('tblAllDepotExpenseSummary')",200);
	}




	

}
// end of main class



interface depotExpenseForm {
	ExpenseID: number,
	ExpenseDetailID: number,
	ExpenseHeadID: number,
	ExpenseDate: string,
	HeadName: string,
	Purpose: string,
	Amount: number,
	Remarks: string,
};

interface ExpenseStatus {
	ExpenseDate: string,
	HeadName: string,
	Amount: number,
	CashInHand: number,
	CollectionAmount: number,
	DepositAmount: number,
}