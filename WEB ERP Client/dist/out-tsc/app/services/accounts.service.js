var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import 'rxjs/add/operator/map';
import 'rxjs/add/operator/catch';
import 'rxjs/add/observable/throw';
import { MasterService } from './masterService';
let AccountsService = class AccountsService {
    constructor(http, masterService) {
        this.http = http;
        this.masterService = masterService;
    }
    getAccountsExpense(expenseDate) { return this.masterService.get("account/expense/" + expenseDate); }
    saveAccountsExpenseDetails(AccountsExpenseMasterEntry) {
        return this.masterService.post("account/expense/details/save", {
            ExpenseID: AccountsExpenseMasterEntry.ExpenseID,
            ExpenseDate: AccountsExpenseMasterEntry.ExpenseDate,
            AccountsExpenseDetailData: AccountsExpenseMasterEntry.AccountsExpenseDetailData,
            AddedBy: AccountsExpenseMasterEntry.AddedBy
        });
    }
};
AccountsService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [HttpClient, MasterService])
], AccountsService);
export { AccountsService };
//# sourceMappingURL=accounts.service.js.map