var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Component } from "@angular/core";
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
let DailyDepotCashbook = class DailyDepotCashbook {
    constructor(userService, depotService, authGuard) {
        this.userService = userService;
        this.depotService = depotService;
        this.authGuard = authGuard;
        this.selectedTabCode = "";
        this.isDiC = false;
        this.hasEntryPermission = false;
        this.hasCashInHandEntryPermission = false;
        this.ExpenseStatus = 1; // 0 = New Entry, 1 = latest data, 2 = date wise data,
        this.reportDate = "";
        this.lastEntryDate = "";
        this.locations = [];
        this.selectedLocationCode = "";
        this.ExpenseHeads = [];
        this.ExpenseDetails = [];
        this.searchHead = "";
        this.expenseDetailsID = 0;
        this.CashInHand = 0;
        this.CashToHeadOffice = 0;
        this.ExpenseReturn = 0;
        this.ExpenseReturnCause = "";
        this.CashToHeadCause = "";
        this.ClosingBalanceCause = "";
        this.totalExpenseAmount = 0;
        this.BankDepositAmount = 0;
        this.CollectionAmount = 0;
        this.CashCollectionAmount = 0;
        this.InstrumentCollectionAmount = 0;
        this.CashDepositAmount = 0;
        this.InstrumentDepositAmount = 0;
        this.AvailableCash = 0;
        this.Expenses = 0;
        this.ClosingBalance = 0;
        // Daily Report
        this.newExpenseHeadName = "";
        this.IsManageExpenseHead = false;
        this.removalCheck = 0;
        this.removalExpenseHeadID = 0;
        // DEPOT EXPENSE SUMMARY
        this.selectedLocationName = "";
        this.fromDate = "";
        this.toDate = "";
        this.depotExpenseSummary = [];
        this.tempData = [];
        this.reportType = "summary";
        // ALL DEPOT EXPENSE SUMMARY	
        this.AllDepotExpenseSummary = [];
        this.tempAllDepotExpenses = [];
        this.today = "";
        this.hasLockAuth = false;
        this.isLocked = true;
        this.SelectedExpenseID = 0;
        this.entrySaveDate = "";
        this.dateCheck = moment().format('YYYY-MM-DD');
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        console.log(this.user, this.dateCheck);
        this.hasLockAuth = AuthorizedUser.isItLogin(this.user) || AuthorizedUser.isAccountsDepartment(this.user);
        this.today = moment().format(Common.SQLDateFormat);
        this.selectedLocationCode = (this.isDiC = AuthorizedUser.isDepotInCharge(this.user)) ? this.user.locationcode : 'HO';
        this.getDepotExpenseHeadList(0);
    }
    // ENTRY FORM
    loadDICExpenseDetails() {
        AlertMessage.clear();
        //this.selectedTabCode = "EF";
        this.loadExpenseHistory(1);
    }
    // save
    saveDepotExpensedetails() {
        AlertMessage.clear();
        //if (Library.getLength(this.ExpenseDetails) == 0) return;
        //if (Library.isNullOrEmpty(this.selectedLocationCode)) { AlertMessage.setCustomErrorMessage('Please select a depot'); return; }
        //if (Library.isNullOrEmpty(this.reportDate)) { AlertMessage.setCustomErrorMessage('Please select a date'); return; }
        // var addedBy = this.user.employeeid;
        // var dateAdded = this.today;
        var ExpenseDetailsData = JSON.parse(JSON.stringify(this.ExpenseDetails));
        //ExpenseDetailsData = ExpenseDetailsData.filter(item => Library.valueInt(item['Amount'] > 0));
        //if(Library.getLength(ExpenseDetailsData) == 0) { AlertMessage.setCustomErrorMessage("Inputs can not be 0 or empty"); return; }
        ExpenseDetailsData.forEach(item => { delete item.HeadName, delete item.ExpenseDate, item['AddedBy'] = this.user.employeeid, item['DateAdded'] = this.today; });
        var encodedData = Library.encode(Config.log(ExpenseDetailsData));
        // var expenseID = 0;
        // if (Library.getLength(this.ExpenseDetails) > 0) expenseID = this.ExpenseDetails[0]['ExpenseID'];
        // console.log(expenseID, encodedData, this.CashInHand, this.CashToHeadOffice, this.ExpenseReturn, this.ExpenseReturnCause, this.CashToHeadCause, this.user.locationcode, this.reportDate, this.user.employeeid, this.today)
        // console.log(this.entrySaveDate);
        this.depotService.saveDepotExpenseDetails(this.SelectedExpenseID, encodedData, this.CashInHand, this.CashToHeadOffice, this.ExpenseReturn, this.ExpenseReturnCause, this.CashToHeadCause, this.ClosingBalanceCause, this.user.locationcode, this.entrySaveDate, this.user.employeeid, this.today)
            .subscribe(response => {
            AlertMessage.setSuccessMessage();
            setTimeout(() => { this.loadExpenseHistory(1); }, 1000);
        }, error => AlertMessage.setErrorMessage(error));
    }
    // add item
    addItem(item) {
        AlertMessage.clear();
        if (!this.hasEntryPermission) {
            AlertMessage.setCustomErrorMessage("Can not overwrite existing data. Please create new expense entry.");
            return;
        }
        if (Library.isNullOrEmpty(this.selectedLocationCode)) {
            AlertMessage.setCustomErrorMessage('Please select a depot');
            return;
        }
        item.IsSelected = !item.IsSelected;
        if (item.IsSelected) {
            var flag = 0;
            // omit already existing head
            if (Library.getLength(this.ExpenseDetails) > 0) {
                for (let expense of this.ExpenseDetails) {
                    if (expense['ExpenseHeadID'] == item['ExpenseHeadID']) {
                        flag = 1;
                        break;
                    }
                }
            }
            if (flag == 1)
                return;
            // push new head only
            this.ExpenseDetails.push({
                'ExpenseID': 0,
                'ExpenseDetailID': 0,
                'ExpenseHeadID': item.ExpenseHeadID,
                'ExpenseDate': this.reportDate,
                'HeadName': item.HeadName,
                'Purpose': '',
                'Amount': 0,
                'Remarks': '',
            });
            return;
        }
        // remove unchecked
        for (let index in this.ExpenseDetails) {
            if (this.ExpenseDetails[index]['ExpenseHeadID'] == item['ExpenseHeadID'])
                this.ExpenseDetails.splice(Library.valueInt(index), 1);
        }
    }
    // remove item
    removeItem(item, index, isAll) {
        console.log(item);
        AlertMessage.clear();
        if (!this.hasEntryPermission) {
            AlertMessage.setCustomErrorMessage("Can not overwrite existing data. Please create new expense entry.");
            return;
        }
        if (isAll) {
            this.hasCashInHandEntryPermission = false;
            this.hasEntryPermission = false;
            this.ExpenseDetails = [];
            this.ExpenseHeads.map(item => item['IsSelected'] = false);
            return;
        }
        // if (item.ExpenseID == 0 && this.reportDate == this.today) { // remove only today's expenses
        if (item.ExpenseID == 0) {
            this.ExpenseDetails.splice(index, 1);
            this.ExpenseHeads.map(r => { if (r.ExpenseHeadID == item.ExpenseHeadID)
                r.IsSelected = false; });
            this.calculateTotal();
        }
        // else if (item.ExpenseID != 0 && this.reportDate == this.today) { // remove only today's expenses
        else if (item.ExpenseID != 0) {
            this.depotService.deleteDepotExpenseDetail(item.ExpenseDetailID)
                .subscribe(response => {
                AlertMessage.setDeleteSuccess(JSON.stringify(response));
                // setTimeout(() => { this.getDepotNewExpenseEntryData(); }, 1000);
                setTimeout(() => { this.loadExpenseHistory(2); }, 500);
            }, error => AlertMessage.setErrorMessage(error));
        }
    }
    // EXPENSE HISTORY
    loadExpenseHistory(ExpenseStatus) {
        AlertMessage.clear();
        this.SelectedExpenseID = 0;
        this.ExpenseStatus = ExpenseStatus;
        this.hasEntryPermission = false;
        this.hasCashInHandEntryPermission = false;
        this.isLocked = true;
        this.entrySaveDate = "";
        //this.hasEntryPermission = (!Library.isNullOrEmpty(this.reportDate) && this.reportDate == this.today) ? true : false;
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
        if (this.reportDate > moment().format(Common.SQLDateFormat))
            this.reportDate = moment().format(Common.SQLDateFormat);
        if (Library.isNullOrEmpty(this.selectedLocationCode)) {
            AlertMessage.setCustomErrorMessage('Please select a depot');
            return;
        }
        if (this.ExpenseStatus == 1) {
            this.depotService.getDepotLastExpenseDetails(this.selectedLocationCode)
                .subscribe(data => this.setExpenseHistory(data), error => AlertMessage.setErrorMessage(error));
        }
        else if (this.ExpenseStatus == 2) {
            if (Library.isNullOrEmpty(this.reportDate))
                this.reportDate = this.today;
            this.depotService.getDepotExpenseDetails(this.selectedLocationCode, this.reportDate)
                .subscribe(data => this.setExpenseHistory(data), error => AlertMessage.setErrorMessage(error));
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
        this.entrySaveDate = data['DepotCollection'][0]['TransactionDate'];
        if (this.ExpenseStatus == 1) {
            this.reportDate = "";
            this.lastEntryDate = "";
        }
        else if (this.ExpenseStatus == 2)
            this.lastEntryDate = this.reportDate;
        if (Library.getLength(data['DepotExpenseDetails']) == 0) {
            this.hasCashInHandEntryPermission = true;
            this.hasEntryPermission = true;
            return;
        }
        ;
        this.hasCashInHandEntryPermission = false;
        this.SelectedExpenseID = data['DepotExpenseDetails'][0]['ExpenseID'];
        this.isLocked = data['DepotExpenseDetails'][0]['IsLocked'];
        this.lastEntryDate = moment(data['DepotExpenseDetails'][0]['ExpenseDate']).format(Common.SQLDateFormat);
        if (this.ExpenseStatus == 1 || this.ExpenseStatus == 2)
            this.reportDate = moment(data['DepotExpenseDetails'][0]['ExpenseDate']).format(Common.SQLDateFormat);
        this.CashInHand = Library.valueDouble(data['DepotExpenseDetails'][0]['CashInHand']);
        this.CashToHeadOffice = Library.valueDouble(data['DepotExpenseDetails'][0]['CashToHeadOffice']);
        this.ExpenseReturn = Library.valueDouble(data['DepotExpenseDetails'][0]['ExpenseReturn']);
        this.ExpenseReturnCause = data['DepotExpenseDetails'][0]['ExpenseReturnCause'];
        this.CashToHeadCause = data['DepotExpenseDetails'][0]['CashToHeadCause'];
        this.ClosingBalanceCause = data['DepotExpenseDetails'][0]['ClosingBalanceCause'];
        // Is Locked Checking - Back Date Entry
        if (!data['DepotExpenseDetails'][0]['IsLocked'])
            this.hasEntryPermission = true;
        data['DepotExpenseDetails'].forEach(item => {
            if (!Library.isNullOrEmpty(item.HeadName)) {
                this.ExpenseDetails.push({
                    'ExpenseID': item.ExpenseID,
                    'ExpenseDetailID': item.ExpenseDetailID,
                    'ExpenseHeadID': item.ExpenseHeadID,
                    'ExpenseDate': item.ExpenseDate,
                    'Purpose': item.Purpose,
                    'Amount': Library.valueDouble(item.Amount),
                    'Remarks': item.Remarks,
                    'HeadName': item.HeadName
                    //'HeadName': Library.isNullOrEmpty(this.ExpenseHeads.filter(r => r.ExpenseHeadID == item.ExpenseHeadID)[0]['HeadName']) ? '' : this.ExpenseHeads.filter(r => r.ExpenseHeadID == item.ExpenseHeadID)[0]['HeadName'],
                });
            }
            this.ExpenseHeads.forEach(head => { if (head['ExpenseHeadID'] == item.ExpenseHeadID)
                head['IsSelected'] = true; });
        });
        this.calculateTotal();
    }
    // NEW EXPENSE ENTRY
    getDepotNewExpenseEntryData() {
        AlertMessage.init();
        this.hasEntryPermission = true;
        this.reportDate = this.today;
        this.ExpenseDetails = [];
        this.CashCollectionAmount = 0;
        this.InstrumentCollectionAmount = 0;
        this.CashDepositAmount = 0;
        this.InstrumentDepositAmount = 0;
        this.CollectionAmount = 0;
        this.BankDepositAmount = 0;
        this.CashInHand = 0;
        this.CashToHeadOffice = 0;
        this.ExpenseReturn = 0;
        this.ExpenseReturnCause = "";
        this.CashToHeadCause = "";
        this.ClosingBalanceCause = "";
        this.AvailableCash = 0;
        this.totalExpenseAmount = 0;
        this.Expenses = 0;
        this.ClosingBalance = 0;
        this.depotService.getDepotNewExpenseEntryData(this.selectedLocationCode)
            .subscribe(data => this.createNewEntryForm(data), error => AlertMessage.setErrorMessage(error));
    }
    createNewEntryForm(data) {
        AlertMessage.clear();
        this.entrySaveDate = moment().format(Common.SQLDateFormat);
        this.SelectedExpenseID = 0;
        // Collection and Deposit
        if (Library.getLength(data['DepotCollection']) > 0) {
            this.CashCollectionAmount = Library.valueDouble(data['DepotCollection'][0]['CashCollection']);
            this.InstrumentCollectionAmount = Library.valueDouble(data['DepotCollection'][0]['InstrumentCollection']);
            this.CashDepositAmount = Library.valueDouble(data['DepotCollection'][0]['CashDeposit']);
            this.InstrumentDepositAmount = Library.valueDouble(data['DepotCollection'][0]['InstrumentDeposit']);
            this.CollectionAmount = Library.valueDouble(this.CashCollectionAmount) + Library.valueDouble(this.InstrumentCollectionAmount);
            this.BankDepositAmount = Library.valueDouble(this.CashDepositAmount) + Library.valueDouble(this.InstrumentDepositAmount);
        }
        if (Library.getLength(data['DepotExpenseDetails']) > 0) {
            this.CashInHand = Library.valueInt(data['DepotExpenseDetails'][0]['CashInHand']);
            this.CashToHeadOffice = Library.valueInt(data['DepotExpenseDetails'][0]['CashToHeadOffice']);
            this.ExpenseReturn = Library.valueInt(data['DepotExpenseDetails'][0]['ExpenseReturn']);
            this.ExpenseReturnCause = data['DepotExpenseDetails'][0]['ExpenseReturnCause'];
            this.CashToHeadCause = data['DepotExpenseDetails'][0]['CashToHeadCause'];
            this.ClosingBalanceCause = data['DepotExpenseDetails'][0]['ClosingBalanceCause'];
            this.AvailableCash = this.CashInHand + this.CollectionAmount + this.ExpenseReturn;
            this.totalExpenseAmount = Common.calculateTotal(data['DepotExpenseDetails'], 'Amount');
            this.Expenses = this.totalExpenseAmount + this.BankDepositAmount + this.CashToHeadOffice;
            this.ClosingBalance = this.AvailableCash - this.Expenses;
        }
        if (Library.getLength(data['DepotExpenseDetails']) > 0) {
            //this.ExpenseDetails = data['DepotExpenseDetails'];
            data['DepotExpenseDetails'].forEach(element => {
                if (!Library.isNullOrEmpty(element.HeadName)) {
                    this.ExpenseDetails.push(element);
                }
            });
            if (Library.getLength(this.ExpenseDetails) > 0) {
                this.ExpenseDetails.forEach(item => {
                    if (this.today != moment(item.ExpenseDate).format(Common.SQLDateFormat)) {
                        item['ExpenseID'] = 0;
                        item['ExpenseDetailID'] = 0;
                        item['Purpose'] = "";
                        item['Amount'] = 0;
                        item['Remarks'] = "";
                        this.totalExpenseAmount = 0;
                        this.Expenses = 0;
                    }
                });
            }
            this.SelectedExpenseID = data['DepotExpenseDetails'][0]['ExpenseID'];
        }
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
        if (Library.isNullOrEmpty(this.newExpenseHeadName)) {
            AlertMessage.setCustomErrorMessage('Please input expense head name');
            return;
        }
        this.depotService.editDepotExpenseHead(0, this.newExpenseHeadName, this.user.employeeid)
            .subscribe(response => {
            AlertMessage.setDeleteSuccess();
            setTimeout(() => { AlertMessage.clear(); this.getDepotExpenseHeadList(1); this.newExpenseHeadName = ""; }, 1000);
        }, error => AlertMessage.setErrorMessage(error));
    }
    removeExpenseHead(removalCheck) {
        AlertMessage.clear();
        this.removalCheck = removalCheck;
        if (this.removalCheck != 2)
            return;
        this.depotService.editDepotExpenseHead(this.removalExpenseHeadID, '', this.user.employeeid)
            .subscribe(response => {
            AlertMessage.setDeleteSuccess();
            setTimeout(() => { AlertMessage.clear(); this.getDepotExpenseHeadList(1); this.removalCheck = 0; }, 1000);
        }, error => AlertMessage.setErrorMessage(error));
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
            .subscribe(data => this.locations = (data), error => AlertMessage.setErrorMessage(error));
    }
    // Expense Head List
    getDepotExpenseHeadList(isFirstLoad) {
        this.depotService.getDepotExpenseHeadList()
            .subscribe(data => this.ExpenseHeads = (data), error => AlertMessage.setErrorMessage(error));
        if (isFirstLoad == 0) {
            if (this.isDiC) {
                this.loadDICExpenseDetails();
                return;
            }
            this.getLocationList();
            this.loadDailyExpenseReport();
        }
    }
    // UNLOCK
    unlockCashBookEntry() {
        AlertMessage.clear();
        this.isLocked = !this.isLocked;
        this.depotService.unlockCashBookEntry(this.SelectedExpenseID, this.isLocked, this.user.employeeid)
            .subscribe(response => AlertMessage.setSuccessMessage(JSON.stringify(response)), error => AlertMessage.setErrorMessage(error));
    }
    //////////////////// DEPOT EXPENSE SUMMARY - DATE RANGE REPORT /////////////////////////////////////////////////////////////////////////////////
    getDatePickerValues(e, status) {
        if (status == 1)
            this.fromDate = e;
        if (status == 2)
            this.toDate = e;
        if (Library.isNullOrEmpty(this.fromDate) || Library.isNullOrEmpty(this.toDate))
            return;
        if (status == 2) {
            if (this.selectedTabCode == 'DES')
                this.getDepotExpenseSummary();
            else if (this.selectedTabCode == 'ADES')
                this.getAllDepotExpenseSummary();
        }
    }
    getDepotExpenseSummary() {
        AlertMessage.clear();
        this.depotExpenseSummary = [];
        this.tempData = [];
        if (Library.isNullOrEmpty(this.fromDate) || Library.isNullOrEmpty(this.toDate))
            return;
        if (this.isDiC) {
            this.depotService.getDepotExpenseSummary(this.user.locationcode, this.fromDate, this.toDate)
                .subscribe(data => this.setDepotExpenseSummary(data), error => AlertMessage.setErrorMessage(error));
        }
        else if (!this.isDiC) {
            this.depotService.getDepotExpenseSummary(this.selectedLocationCode, this.fromDate, this.toDate)
                .subscribe(data => this.setDepotExpenseSummary(data), error => AlertMessage.setErrorMessage(error));
        }
    }
    setDepotExpenseSummary(data) {
        if (Library.getLength(data['ExpenseSummary']) == 0)
            return;
        var expenseSummary = JSON.parse(JSON.stringify(data['ExpenseSummary']));
        var depotCollection = JSON.parse(JSON.stringify(data['DepotCollection']));
        if (Library.getLength(depotCollection) > 0) {
            expenseSummary.forEach(expense => {
                depotCollection.forEach(collection => {
                    if (expense['ExpenseDate'] == collection['TransactionDate']) {
                        expense['CashCollection'] = collection['CashCollection'],
                            expense['InstrumentCollection'] = collection['InstrumentCollection'],
                            expense['CashDeposit'] = collection['CashDeposit'],
                            expense['InstrumentDeposit'] = collection['InstrumentDeposit'];
                    }
                });
            });
        }
        this.tempData = (JSON.parse(JSON.stringify(expenseSummary)));
        this.viewReportBy(this.reportType);
    }
    viewReportBy(reportType) {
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
        if (Library.isNullOrEmpty(this.fromDate) || Library.isNullOrEmpty(this.toDate))
            return;
        this.depotService.getAllDepotExpenseSummary(this.fromDate, this.toDate)
            .subscribe(data => this.setAllDepotExpenseSummary(data), error => AlertMessage.setErrorMessage(error));
    }
    setAllDepotExpenseSummary(data) {
        if (Library.getLength(data) == 0)
            return;
        var expenseSummary = data;
        expenseSummary.forEach(expense => {
            this.locations.forEach(location => {
                if (expense['DepoID'] == location['LocationID']) {
                    expense['DepotName'] = location['LocationName'];
                }
            });
        });
        this.AllDepotExpenseSummary = JSON.parse(JSON.stringify(expenseSummary));
        if (this.isDiC)
            this.AllDepotExpenseSummary = this.AllDepotExpenseSummary.filter(r => r.DepoID == this.user.locationcode);
        setTimeout("calculateTableTotal('tblAllDepotExpenseSummary')", 200);
    }
};
DailyDepotCashbook = __decorate([
    Component({
        templateUrl: 'DailyDepotCashbook.html'
    }),
    __metadata("design:paramtypes", [UserService, DepotService, AuthGuard])
], DailyDepotCashbook);
export { DailyDepotCashbook };
;
//# sourceMappingURL=DailyDepotCashbook.js.map