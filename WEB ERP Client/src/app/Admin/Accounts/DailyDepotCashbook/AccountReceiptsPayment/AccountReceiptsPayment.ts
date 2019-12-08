import { Component, OnInit } from "@angular/core";

import { Config } from "../../../../config";
import { Library } from "../../../../library/library";
import { Common } from "../../../../library/common";
import { AlertMessage } from "../../../../library/AlertMessage";
import { AuthorizedUser } from "../../../../library/AuthorizedUser";

//Service
import { UserService } from "../../../../services/user.service";
import { AccountsService } from "../../../../services/accounts.service";


//Guard
import { AuthGuard } from "../../../../authGuard.guard";

declare var moment: any;

@Component({
    selector: 'AccountReceiptsPayment',
    templateUrl: 'AccountReceiptsPayment.html'
})


export class AccountReceiptsPayment implements OnInit {

    constructor(private accountService: AccountsService, private authGuard: AuthGuard, private userService: UserService) { }

    user: any = null;
    expensedate: string = '0';

    isEdit: boolean = false;

    AccountsExpenseMasterEntry: AccountsExpenseMasterEntry;
    AccountsExpenseDetailEntry: AccountsExpenseDetailEntry[];

    CollectionAgainstSales: any[] = [];
    SourceOfFund: any[] = [];
    ApplicationOfFund: any[] = [];
    BreakdownSurplusDeficit: any[] = [];

    totalReceipts: number = 0;
    totalPayment: number = 0;
    surplus_deficit: number = 0;
    grandTotal: number = 0;


    canSubmit: boolean = true;

    UserPrivilege: any = {
        HasView       : false,      
        HasInsert     : false,    
        HasUpdate     : false,   
        HasDelete     : false,  
        HasPrint      : false,  
        HasFullAccess : false,
    };


    isValid: boolean = false;


    ngOnInit() {

        AlertMessage.init();

        this.user = this.userService.getLoggedUser();
        // this.authGuard.hasUserThisMenuPrivilege(this.user);    
        this.UserPrivilege = Config.getPermission();
        // console.log('child permission...', Config.getPermission());
    }

    ngAfterViewInit(){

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
        this.BreakdownSurplusDeficit = [];

        this.totalReceipts = 0;
        this.totalPayment = 0;
        this.surplus_deficit = 0;
        this.grandTotal = 0;

        this.accountService.getAccountsExpense(this.expensedate)
        .subscribe(
            data => this.setAccountsExpense(data),
            error => AlertMessage.Error
        )
    }

    setAccountsExpense(data) {
        // console.log(data);

        // Commented => Temporary fix
        // if(this.expensedate != moment().format(Common.SQLDateFormat)) this.isEdit = false;
        this.isEdit = false;

        this.CollectionAgainstSales = data['CollectionAginstSales'];
        this.SourceOfFund = data['SourceOfFund'];
        this.ApplicationOfFund = data['ApplicationOfFund'];
        this.BreakdownSurplusDeficit = data['BreakdownSurplusDeficit'];

        this.expensedate = moment(data['ApplicationOfFund'][0]['ExpenseDate']).format(Common.SQLDateFormat);
        this.isValid = data['DateValidation']['IsValid'] || false;

        this.calculateTotal();
    }

    calculateTotal(){
        this.totalReceipts = 0;
        this.totalPayment = 0;
        this.surplus_deficit = 0;
        this.grandTotal = 0;

        this.totalReceipts = Common.calculateTotal(this.SourceOfFund, 'Amount');
        this.totalReceipts += Common.calculateTotal(this.CollectionAgainstSales, 'Amount');
        this.totalPayment = Common.calculateTotal(this.ApplicationOfFund, 'Amount');

        this.surplus_deficit = Library.valueDouble(this.totalReceipts) - Library.valueDouble(this.totalPayment);

        this.grandTotal = Common.calculateTotal(this.BreakdownSurplusDeficit, 'Amount');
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
                Amount: Library.valueDouble(item['Amount']),
                Remarks: item['Remarks']
            })
        });

        this.SourceOfFund.forEach(item => {
            this.AccountsExpenseDetailEntry.push({
                ExpenseID: item['ExpenseID'],
                ExpenseDetailID: item['ExpenseDetailID'],
                ExpenseHeadID: item['ExpenseHeadID'],
                Amount: Library.valueDouble(item['Amount']),
                Remarks: item['Remarks']
            })
        });

        this.ApplicationOfFund.forEach(item => {
            this.AccountsExpenseDetailEntry.push({
                ExpenseID: item['ExpenseID'],
                ExpenseDetailID: item['ExpenseDetailID'],
                ExpenseHeadID: item['ExpenseHeadID'],
                Amount: Library.valueDouble(item['Amount']),
                Remarks: item['Remarks']
            })
        });
        
        this.BreakdownSurplusDeficit.forEach(item => {
            this.AccountsExpenseDetailEntry.push({
                ExpenseID: item['ExpenseID'],
                ExpenseDetailID: item['ExpenseDetailID'],
                ExpenseHeadID: item['ExpenseHeadID'],
                Amount: Library.valueDouble(item['Amount']),
                Remarks: item['Remarks']
            })
        })

        console.log(this.AccountsExpenseDetailEntry);

        this.AccountsExpenseMasterEntry = {
            ExpenseID: this.AccountsExpenseDetailEntry[0]['ExpenseID'],
            ExpenseDate: this.expensedate,
            AddedBy: this.user.employeeid,
            AccountsExpenseDetailData: Library.encode(this.AccountsExpenseDetailEntry)
        }

        console.log(this.AccountsExpenseMasterEntry);

        this.canSubmit = false;

        this.accountService.saveAccountsExpenseDetails(this.AccountsExpenseMasterEntry)
            .subscribe(
                response => this.setSaveSuccess(response),
                error => AlertMessage.Error
            )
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
        }
        this.AccountsExpenseDetailEntry = [];

        this.totalReceipts = 0;
        this.totalPayment = 0;
        this.surplus_deficit = 0;
        this.grandTotal = 0;
    }


    setEditOption(){
        // if(this.expensedate != moment().format(Common.SQLDateFormat)) return;
        this.isEdit = !this.isEdit;
    }

}



interface AccountsExpenseMasterEntry {
    ExpenseID: number,
    ExpenseDate: string,
    AddedBy: string
    AccountsExpenseDetailData: string,
}


interface AccountsExpenseDetailEntry {
    ExpenseID: number,
    ExpenseDetailID: number,
    ExpenseHeadID: number,
    Amount: number,
    Remarks: string
}
