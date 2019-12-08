import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs/Observable';
import 'rxjs/add/operator/map';
import 'rxjs/add/operator/catch';
import 'rxjs/add/observable/throw';

import { Config } from "../config";
import { Library } from "../library/library";

import { MasterService } from './masterService';




@Injectable()
export class AccountsService{
    
    constructor(private http: HttpClient, private masterService: MasterService){ }

    
    getAccountsExpense(expenseDate: string){ return this.masterService.get("account/expense/" + expenseDate) }

    saveAccountsExpenseDetails(AccountsExpenseMasterEntry: any){ return this.masterService.post("account/expense/details/save", {
            ExpenseID : AccountsExpenseMasterEntry.ExpenseID,
            ExpenseDate : AccountsExpenseMasterEntry.ExpenseDate,
            AccountsExpenseDetailData : AccountsExpenseMasterEntry.AccountsExpenseDetailData,
            AddedBy : AccountsExpenseMasterEntry.AddedBy
        }); 
    }


}