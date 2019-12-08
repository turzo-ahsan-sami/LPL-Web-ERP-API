import { Component, OnInit, Input } from "@angular/core";

import { Config } from "../../../../config";
import { Library } from "../../../../library/library";
import { Common } from "../../../../library/common";
import { AlertMessage } from "../../../../library/AlertMessage";
import { AuthorizedUser } from "../../../../library/AuthorizedUser";

//Service
import { UserService } from "../../../../services/user.service";
import { DepotService } from "../../../../services/depot.service";


//Guard
import { AuthGuard } from "../../../../authGuard.guard";

declare var moment: any;

@Component({
    selector: 'DepotEntryForm',
    templateUrl: 'DepotEntryForm.html'    
})


export class DepotEntryForm implements OnInit {

    @Input() selectedLocationCode: string;

    user: any;
        
	ExpenseStatus: number = 1; 	// 0 = New Entry, 1 = latest data, 2 = date wise data,
	
	ExpenseHeads: any[] = [];
	ExpenseDetails: depotExpenseForm[] = [];
    SelectedExpenseID: number = 0;

    expenseDate: string = "";
    today: string = moment().format(Common.SQLDateFormat);
    hasEntryPermission: boolean= false;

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


    constructor(private depotService: DepotService, private authGuard: AuthGuard, private userService: UserService) { }

    ngOnInit(){
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        
        this.getDepotExpenseHeadList(0);
    }




    // Expense Head List
	getDepotExpenseHeadList(isFirstLoad: number) {
		this.depotService.getDepotExpenseHeadList()
			.subscribe(
				data => this.ExpenseHeads = (data),
				error => AlertMessage.setErrorMessage(error)
			)

		if (isFirstLoad == 0) this.loadExpenseHistory(1); 			
    }
    
    
   // EXPENSE HISTORY

	loadExpenseHistory(ExpenseStatus: number) {
		AlertMessage.clear();
        
        this.SelectedExpenseID = 0;

        this.ExpenseStatus = ExpenseStatus;
        
        this.hasEntryPermission = false;
				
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

		
		if (this.ExpenseStatus == 1) {
			this.depotService.getDepotLastExpenseDetails(this.selectedLocationCode)
            .subscribe(
                data => this.setExpenseHistory(data),
                error => AlertMessage.setErrorMessage(error)
            )
		}
		else if (this.ExpenseStatus == 2) {			
			this.depotService.getDepotExpenseDetails(this.selectedLocationCode, this.expenseDate)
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


		this.CashInHand = Library.valueDouble(data['DepotExpenseDetails'][0]['CashInHand']);
		this.CashToHeadOffice  = Library.valueDouble(data['DepotExpenseDetails'][0]['CashToHeadOffice']);
		this.ExpenseReturn = Library.valueDouble(data['DepotExpenseDetails'][0]['ExpenseReturn']);
		this.ExpenseReturnCause = data['DepotExpenseDetails'][0]['ExpenseReturnCause'];
		this.CashToHeadCause = data['DepotExpenseDetails'][0]['CashToHeadCause'];
		this.ClosingBalanceCause = data['DepotExpenseDetails'][0]['ClosingBalanceCause'];

        if (this.ExpenseStatus == 1) this.expenseDate = moment(data['DepotExpenseDetails'][0]['ExpenseDate']).format(Common.SQLDateFormat);
        
        this.SelectedExpenseID = data['DepotExpenseDetails'][0]['ExpenseID'];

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
			this.ExpenseHeads.forEach(head => { if (head['ExpenseHeadID'] == item.ExpenseHeadID) head['IsSelected'] = true; });
		});

		this.calculateTotal();
	}

	// NEW EXPENSE ENTRY
	getDepotNewExpenseEntryData() {
		AlertMessage.init();
		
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
        
        this.expenseDate = moment().format(Common.SQLDateFormat);
        this.hasEntryPermission = true;

		this.depotService.getDepotNewExpenseEntryData(this.selectedLocationCode)
		.subscribe(
			data => this.createNewEntryForm(data),
			error => AlertMessage.setErrorMessage(error)
		)
	}

	createNewEntryForm(data) {
		AlertMessage.clear();
        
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
    

    // add item
	addItem(item: any) {
		AlertMessage.clear();
		if (!this.hasEntryPermission) { AlertMessage.setCustomErrorMessage("Can not overwrite existing data. Please create new expense entry."); return; }

		if (Library.isNullOrEmpty(this.selectedLocationCode)) { AlertMessage.setCustomErrorMessage('Please select a depot'); return; }

		item.IsSelected = !item.IsSelected;

		if (item.IsSelected) {
			var flag = 0;

			// omit already existing head
			if (Library.getLength(this.ExpenseDetails) > 0) {
				for (let expense of this.ExpenseDetails) {
					if (expense['ExpenseHeadID'] == item['ExpenseHeadID']) { flag = 1; break; }
				}
			}

			if (flag == 1) return;

			// push new head only
			this.ExpenseDetails.push({
				'ExpenseID': 0,
				'ExpenseDetailID': 0,
				'ExpenseHeadID': item.ExpenseHeadID,
				'ExpenseDate': this.expenseDate,
				'HeadName': item.HeadName,
				'Purpose': '',
				'Amount': 0,
				'Remarks': '',
			});

			return;
		}

		// remove unchecked
		for (let index in this.ExpenseDetails) {
			if (this.ExpenseDetails[index]['ExpenseHeadID'] == item['ExpenseHeadID']) this.ExpenseDetails.splice(Library.valueInt(index), 1);
		}
	}


	// remove item
	removeItem(item: any, index: number, isAll: boolean) {
		
		AlertMessage.clear();
        
        if (!this.hasEntryPermission) { AlertMessage.setCustomErrorMessage("Can not overwrite existing data. Please create new expense entry."); return; }

		if (isAll) { this.ExpenseDetails = []; this.ExpenseHeads.map(item => item['IsSelected'] = false); return; }

		if (item.ExpenseID == 0) {
			this.ExpenseDetails.splice(index, 1); this.ExpenseHeads.map(r => { if (r.ExpenseHeadID == item.ExpenseHeadID) r.IsSelected = false; }); this.calculateTotal();
		}
        
		else if (item.ExpenseID != 0) {
			this.depotService.deleteDepotExpenseDetail(item.ExpenseDetailID, this.user.employeeid)
			.subscribe(
				response => {
					AlertMessage.setDeleteSuccess(JSON.stringify(response));
					setTimeout(() => { this.loadExpenseHistory(2); }, 500);
				},
				error => AlertMessage.setErrorMessage(error)
			)
		}
	}




    // save
	saveDepotExpensedetails() {
		AlertMessage.clear();

		var ExpenseDetailsData = JSON.parse(JSON.stringify(this.ExpenseDetails));
		
		ExpenseDetailsData.forEach(item => { delete item.HeadName, delete item.ExpenseDate, item['AddedBy'] = this.user.employeeid, item['DateAdded'] = this.today });
		var encodedData = Library.encode(Config.log(ExpenseDetailsData));

		this.depotService.saveDepotExpenseDetails(this.SelectedExpenseID, encodedData, this.CashInHand, this.CashToHeadOffice, this.ExpenseReturn, this.ExpenseReturnCause, this.CashToHeadCause, this.ClosingBalanceCause, this.user.locationcode, this.expenseDate, this.user.employeeid, this.today)
        .subscribe(
            response => {
                AlertMessage.setSuccessMessage();
                setTimeout(() => { this.loadExpenseHistory(1); }, 1000);
            },
            error => AlertMessage.setErrorMessage(error)
        )
	}





    calculateTotal() {
		this.totalExpenseAmount = Common.calculateTotal(this.ExpenseDetails, 'Amount');
		this.AvailableCash = this.CashInHand + this.CollectionAmount + this.ExpenseReturn;
		this.Expenses = this.totalExpenseAmount + this.BankDepositAmount + this.CashToHeadOffice;
		this.ClosingBalance = this.AvailableCash - this.Expenses;
	}



}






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