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
import { Config } from "../../../../config";
import { Library } from "../../../../library/library";
import { Common } from "../../../../library/common";
import { AlertMessage } from "../../../../library/AlertMessage";
//Service
import { UserService } from "../../../../services/user.service";
import { AccountsService } from "../../../../services/accounts.service";
import { DepotService } from "../../../../services/depot.service";
//Guard
import { AuthGuard } from "../../../../authGuard.guard";
let AccountReceiptsPayment = class AccountReceiptsPayment {
    constructor(accountService, depotService, authGuard, userService) {
        this.accountService = accountService;
        this.depotService = depotService;
        this.authGuard = authGuard;
        this.userService = userService;
        this.user = null;
        this.expensedate = moment().format(Common.SQLDateFormat);
        this.isEdit = false;
        this.CollectionAgainstSales = [];
        this.SourceOfFund = [];
        this.ApplicationOfFund = [];
        this.totalReceipts = 0;
        this.totalPayment = 0;
        this.surplus_deficit = 0;
        this.grandTotal = 0;
        this.canSubmit = true;
        this.UserPrivilege = {
            HasView: false,
            HasInsert: false,
            HasUpdate: false,
            HasDelete: false,
            HasPrint: false,
            HasFullAccess: false,
        };
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        // this.authGuard.hasUserThisMenuPrivilege(this.user);    
        this.UserPrivilege = Config.getPermission();
        // console.log('child permission...', Config.getPermission());
    }
    ngAfterViewInit() {
        console.log('Account Expense ... ');
        this.getAccountsExpense();
    }
    getAccountsExpense() {
        AlertMessage.clear();
        this.clearData();
        this.canSubmit = true;
        this.isEdit = false;
        this.CollectionAgainstSales = [];
        this.SourceOfFund = [];
        this.ApplicationOfFund = [];
        this.accountService.getAccountsExpense(this.expensedate)
            .subscribe(data => this.setAccountsExpense(data), error => AlertMessage.Error);
    }
    setAccountsExpense(data) {
        // console.log(data);
        this.CollectionAgainstSales = data['CollectionAginstSales'];
        this.SourceOfFund = data['SourceOfFund'];
        this.ApplicationOfFund = data['ApplicationOfFund'];
        this.calculateTotal();
    }
    calculateTotal() {
        this.totalReceipts = 0;
        this.totalPayment = 0;
        this.surplus_deficit = 0;
        this.grandTotal = 0;
        this.totalReceipts = Common.calculateTotal(this.SourceOfFund, 'Amount');
        this.totalReceipts += Common.calculateTotal(this.CollectionAgainstSales, 'Amount');
        this.totalPayment = Common.calculateTotal(this.ApplicationOfFund, 'Amount');
        this.surplus_deficit = Library.valueInt(this.totalReceipts) - Library.valueInt(this.totalPayment);
        this.grandTotal = 0;
    }
    saveAccountsExpense() {
        AlertMessage.clear();
        this.canSubmit = true;
        this.AccountsExpenseDetailEntry = [];
        this.CollectionAgainstSales.forEach(item => {
            this.AccountsExpenseDetailEntry.push({
                ExpenseID: item['ExpenseID'],
                ExpenseDetailID: item['ExpenseDetailID'],
                ExpenseHeadID: item['ExpenseHeadID'],
                Amount: Library.valueInt(item['Amount']),
                Remarks: item['Remarks']
            });
        });
        this.SourceOfFund.forEach(item => {
            this.AccountsExpenseDetailEntry.push({
                ExpenseID: item['ExpenseID'],
                ExpenseDetailID: item['ExpenseDetailID'],
                ExpenseHeadID: item['ExpenseHeadID'],
                Amount: Library.valueInt(item['Amount']),
                Remarks: item['Remarks']
            });
        });
        this.ApplicationOfFund.forEach(item => {
            this.AccountsExpenseDetailEntry.push({
                ExpenseID: item['ExpenseID'],
                ExpenseDetailID: item['ExpenseDetailID'],
                ExpenseHeadID: item['ExpenseHeadID'],
                Amount: Library.valueInt(item['Amount']),
                Remarks: item['Remarks']
            });
        });
        console.log(this.AccountsExpenseDetailEntry);
        this.AccountsExpenseMasterEntry = {
            ExpenseID: this.AccountsExpenseDetailEntry[0]['ExpenseID'],
            ExpenseDate: this.expensedate,
            AddedBy: this.user.employeeid,
            AccountsExpenseDetailData: Library.encode(this.AccountsExpenseDetailEntry)
        };
        console.log(this.AccountsExpenseMasterEntry);
        this.canSubmit = false;
        this.accountService.saveAccountsExpenseDetails(this.AccountsExpenseMasterEntry)
            .subscribe(response => this.setSaveSuccess(response), error => AlertMessage.Error);
    }
    setSaveSuccess(response) {
        AlertMessage.setSuccessMessage();
        this.clearData();
        setTimeout(() => {
            AlertMessage.clear();
            this.isEdit = false;
            this.canSubmit = true;
            this.getAccountsExpense();
        }, 1000);
    }
    clearData() {
        this.AccountsExpenseMasterEntry = {
            ExpenseID: 0,
            ExpenseDate: this.expensedate,
            AddedBy: this.user.employeeid,
            AccountsExpenseDetailData: "",
        };
        this.AccountsExpenseDetailEntry = [];
        this.totalReceipts = 0;
        this.totalPayment = 0;
        this.surplus_deficit = 0;
        this.grandTotal = 0;
    }
};
AccountReceiptsPayment = __decorate([
    Component({
        selector: 'AccountReceiptsPayment',
        templateUrl: 'AccountReceiptsPayment.html'
    }),
    __metadata("design:paramtypes", [AccountsService, DepotService, AuthGuard, UserService])
], AccountReceiptsPayment);
export { AccountReceiptsPayment };
//# sourceMappingURL=AccountReceiptsPayment.js.map