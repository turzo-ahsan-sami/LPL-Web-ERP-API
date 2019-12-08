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
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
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
        if (Library.getLength(this.ExpenseDetails) == 0)
            return;
        if (Library.isNullOrEmpty(this.selectedLocationCode)) {
            AlertMessage.setCustomErrorMessage('Please select a depot');
            return;
        }
        if (Library.isNullOrEmpty(this.reportDate)) {
            AlertMessage.setCustomErrorMessage('Please select a date');
            return;
        }
        var addedBy = this.user.employeeid;
        var dateAdded = this.today;
        var ExpenseDetailsData = JSON.parse(JSON.stringify(this.ExpenseDetails));
        ExpenseDetailsData.forEach(item => { delete item.HeadName, delete item.ExpenseDate, item['AddedBy'] = addedBy, item['DateAdded'] = dateAdded; });
        var encodedData = Library.encode(Config.log(ExpenseDetailsData));
        var expenseID = this.ExpenseDetails[0]['ExpenseID'];
        this.depotService.saveDepotExpenseDetails(expenseID, encodedData, this.CashInHand, this.selectedLocationCode, this.reportDate, addedBy, dateAdded)
            .subscribe(response => {
            AlertMessage.setSuccessMessage();
            setTimeout(() => { this.loadExpenseHistory(2); }, 1000);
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
            this.hasEntryPermission = false;
            this.ExpenseDetails = [];
            this.ExpenseHeads.map(item => item['IsSelected'] = false);
            return;
        }
        if (item.ExpenseID == 0 && this.reportDate == this.today) {
            this.ExpenseDetails.splice(index, 1);
            this.ExpenseHeads.map(r => { if (r.ExpenseHeadID == item.ExpenseHeadID)
                r.IsSelected = false; });
            this.calculateTotal();
        }
        else if (item.ExpenseID != 0 && this.reportDate == this.today) {
            this.depotService.deleteDepotExpenseDetail(item.ExpenseDetailID)
                .subscribe(response => {
                AlertMessage.setDeleteSuccess(JSON.stringify(response));
                setTimeout(() => { this.getDepotNewExpenseEntryData(); }, 1000);
            }, error => AlertMessage.setErrorMessage(error));
        }
    }
    // EXPENSE HISTORY
    loadExpenseHistory(ExpenseStatus) {
        AlertMessage.clear();
        this.ExpenseStatus = ExpenseStatus;
        this.hasEntryPermission = false;
        //this.hasEntryPermission = (!Library.isNullOrEmpty(this.reportDate) && this.reportDate == this.today) ? true : false;
        this.ExpenseHeads.map(item => item['IsSelected'] = false);
        this.ExpenseDetails = [];
        this.CashInHand = 0;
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
        if (this.ExpenseStatus == 1) {
            this.reportDate = "";
            this.lastEntryDate = "";
        }
        else if (this.ExpenseStatus == 2)
            this.lastEntryDate = this.reportDate;
        if (Library.getLength(data['DepotExpenseDetails']) == 0)
            return;
        this.lastEntryDate = moment(data['DepotExpenseDetails'][0]['ExpenseDate']).format(Common.SQLDateFormat);
        if (this.ExpenseStatus == 1 || this.ExpenseStatus == 2)
            this.reportDate = moment(data['DepotExpenseDetails'][0]['ExpenseDate']).format(Common.SQLDateFormat);
        this.CashInHand = Library.valueDouble(data['DepotExpenseDetails'][0]['CashInHand']);
        data['DepotExpenseDetails'].forEach(item => {
            this.ExpenseDetails.push({
                'ExpenseID': item.ExpenseID,
                'ExpenseDetailID': item.ExpenseDetailID,
                'ExpenseHeadID': item.ExpenseHeadID,
                'ExpenseDate': item.ExpenseDate,
                'Purpose': item.Purpose,
                'Amount': Library.valueDouble(item.Amount),
                'Remarks': item.Remarks,
                'HeadName': this.ExpenseHeads.filter(r => r.ExpenseHeadID == item.ExpenseHeadID)[0]['HeadName'],
            });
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
        this.AvailableCash = 0;
        this.totalExpenseAmount = 0;
        this.Expenses = 0;
        this.ClosingBalance = 0;
        this.depotService.getDepotNewExpenseEntryData(this.selectedLocationCode)
            .subscribe(data => this.createNewEntryForm(data), error => AlertMessage.setErrorMessage(error));
    }
    createNewEntryForm(data) {
        AlertMessage.clear();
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
            this.ExpenseDetails = data['DepotExpenseDetails'];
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
        this.CashInHand = Library.valueInt(this.ExpenseDetails[0]['CashInHand']);
        this.AvailableCash = this.CashInHand + this.CollectionAmount;
        this.totalExpenseAmount = Common.calculateTotal(this.ExpenseDetails, 'Amount');
        this.Expenses = this.totalExpenseAmount + this.BankDepositAmount;
        this.ClosingBalance = this.AvailableCash - this.Expenses;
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
        this.AvailableCash = this.CashInHand + this.CollectionAmount;
        this.Expenses = this.totalExpenseAmount + this.BankDepositAmount;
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
        this.depotService.getDepotExpenseSummary(this.selectedLocationCode, this.fromDate, this.toDate)
            .subscribe(data => this.setDepotExpenseSummary(data), error => AlertMessage.setErrorMessage(error));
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
                expense['AvailableCash'] = Library.valueInt(expense['CashInHand']) + Library.valueInt(expense['CashCollection']) + Library.valueInt(expense['InstrumentCollection']);
                expense['TotalExpenseAmount'] = Library.valueInt(expense['Amount']) + Library.valueInt(expense['CashDeposit']) + Library.valueInt(expense['InstrumentDeposit']);
                expense['ClosingBalance'] = Library.valueInt(expense['AvailableCash']) - Library.valueInt(expense['TotalExpenseAmount']);
            });
        }
        this.tempData = JSON.parse(JSON.stringify(expenseSummary));
        this.viewReportBy(this.reportType);
    }
    viewReportBy(reportType) {
        this.reportType = reportType;
        this.depotExpenseSummary = [];
        this.depotExpenseSummary = JSON.parse(JSON.stringify(this.tempData));
        this.depotExpenseSummary = this.depotExpenseSummary.filter(item => item['Amount'] > 0);
        console.log(this.depotExpenseSummary);
        if (this.reportType == 'summary')
            this.depotExpenseSummary = Common.GroupByProperty(this.depotExpenseSummary, 'HeadName');
        else if (this.reportType == 'detail')
            this.depotExpenseSummary = Common.GroupByProperty(this.depotExpenseSummary, 'ExpenseDate');
        this.depotExpenseSummary['GrandTotalAmount'] = 0;
        this.depotExpenseSummary.forEach(item => {
            item['TotalAmount'] = 0;
            item.forEach(expense => { item['TotalAmount'] += Library.valueInt(expense['Amount']); });
            this.depotExpenseSummary['GrandTotalAmount'] += Library.valueInt(item['TotalAmount']);
        });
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
        if (Library.getLength(data['ExpenseSummary']) == 0)
            return;
        var expenseSummary = JSON.parse(JSON.stringify(data['ExpenseSummary']));
        var depotCollection = JSON.parse(JSON.stringify(data['DepotCollection']));
        if (Library.getLength(depotCollection) > 0) {
            expenseSummary.forEach(expense => {
                depotCollection.forEach(collection => {
                    if (expense['DepoID'] == collection['Location']) {
                        expense['CashCollection'] = collection['CashCollection'],
                            expense['InstrumentCollection'] = collection['InstrumentCollection'],
                            expense['CashDeposit'] = collection['CashDeposit'],
                            expense['InstrumentDeposit'] = collection['InstrumentDeposit'];
                    }
                });
            });
        }
        expenseSummary.forEach(expense => {
            expense['AvailableCash'] = Library.valueInt(expense['CashInHand']) + Library.valueInt(expense['CashCollection']) + Library.valueInt(expense['InstrumentCollection']);
            expense['TotalExpenseAmount'] = Library.valueInt(expense['Amount']) + Library.valueInt(expense['CashDeposit']) + Library.valueInt(expense['InstrumentDeposit']);
            expense['ClosingBalance'] = Library.valueInt(expense['AvailableCash']) - Library.valueInt(expense['TotalExpenseAmount']);
            this.locations.forEach(location => {
                if (expense['DepoID'] == location['LocationID']) {
                    expense['DepotName'] = location['LocationName'];
                }
            });
        });
        this.AllDepotExpenseSummary = JSON.parse(JSON.stringify(expenseSummary));
        this.AllDepotExpenseSummary['TotalExpenseAmount'] = Common.calculateTotal(this.AllDepotExpenseSummary, 'Amount');
        this.AllDepotExpenseSummary['TotalCashInHand'] = Common.calculateTotal(this.AllDepotExpenseSummary, 'CashInHand');
        this.AllDepotExpenseSummary['AvailableCash'] = Common.calculateTotal(this.AllDepotExpenseSummary, 'AvailableCash');
        this.AllDepotExpenseSummary['TotalExpenseAmount'] = Common.calculateTotal(this.AllDepotExpenseSummary, 'TotalExpenseAmount');
        this.AllDepotExpenseSummary['ClosingBalance'] = Common.calculateTotal(this.AllDepotExpenseSummary, 'ClosingBalance');
        if (Library.getLength(depotCollection) > 0)
            this.AllDepotExpenseSummary['TotalCashCollection'] = Common.calculateTotal(this.AllDepotExpenseSummary, 'CashCollection');
        if (Library.getLength(depotCollection) > 0)
            this.AllDepotExpenseSummary['TotalInstrumentCollection'] = Common.calculateTotal(this.AllDepotExpenseSummary, 'InstrumentCollection');
        if (Library.getLength(depotCollection) > 0)
            this.AllDepotExpenseSummary['TotalCashDeposit'] = Common.calculateTotal(this.AllDepotExpenseSummary, 'CashDeposit');
        if (Library.getLength(depotCollection) > 0)
            this.AllDepotExpenseSummary['TotalInstrumentDeposit'] = Common.calculateTotal(this.AllDepotExpenseSummary, 'InstrumentDeposit');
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