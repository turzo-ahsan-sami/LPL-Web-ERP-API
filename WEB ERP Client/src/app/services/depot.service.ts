import { Injectable } from '@angular/core';
import 'rxjs/add/operator/map';
import { MasterService } from './masterService';


@Injectable()
export class DepotService{

	
	constructor(private masterService: MasterService) { }


	getDepotMonthlySalesReport(fromDate: string, toDate: string){return this.masterService.get("sales/depo/report/" + fromDate + "/" + toDate); }

	getDepoSalesProductReport(){return this.masterService.get("sales/depo/product/report"); }

	getProductSalesAllDepo(productcode: string){return this.masterService.get("sales/product/depo/all/" + productcode); }

	getDepotExpenseHeadList(){ return this.masterService.get("account/depot/expense/head/list"); }

	getDepotLastExpenseDetails(DepotID: string){ return this.masterService.get("account/depot/last/expense/details/" + DepotID); }
	
	getDepotNewExpenseEntryData(DepotID: string){ return this.masterService.get("account/depot/new/expense/entry/" + DepotID); }
	
	getDepotExpenseDetails(DepotID: string, ExpenseDate: string){ return this.masterService.get("account/depot/expense/details/" + DepotID + '/' + ExpenseDate); }

	saveDepotExpenseDetails(ExpenseID: number, ExpenseDetailsData: string, CashInHand: number, CashToHeadOffice: number, ExpenseReturn: number, ExpenseReturnCause: string, CashToHeadCause: string, ClosingBalanceCause: string, DepoID: string, ExpenseDate: string, AddedBy: string, DateAdded: string){
		return this.masterService.post("account/depot/expense/details/save",{
			ExpenseID: ExpenseID,
			ExpenseDetailsData: ExpenseDetailsData,
			CashInHand: CashInHand,
			CashToHeadOffice: CashToHeadOffice,
			ExpenseReturn: ExpenseReturn,
			ExpenseReturnCause: ExpenseReturnCause, 
			CashToHeadCause: CashToHeadCause,
			ClosingBalanceCause: ClosingBalanceCause,
			DepoID: DepoID,
			ExpenseDate: ExpenseDate,
			AddedBy: AddedBy,
			DateAdded: DateAdded,});
	}

	unlockCashBookEntry(ExpenseID: number, IsLocked: boolean, EmployeeID: string){ return this.masterService.put("account/depot/expense/lock/change/" + ExpenseID + "/" + IsLocked + "/" + EmployeeID, {} )};

	deleteDepotExpenseDetail(ExpenseDetailID: number, AddedBy: string){ return this.masterService.delete("account/depot/expense/details/inactive/" + ExpenseDetailID + "/" + AddedBy) }
	
	getDepotCollection(fromDate: string, toDate: string){ return this.masterService.get(" sales/depot/collection/" + fromDate + "/" + toDate) }
	
	editDepotExpenseHead(ExpenseHeadID: number, HeadName: string, UpdatedBy: string){
		return this.masterService.put("account/depot/expense/head/edit", {
			ExpenseHeadID : ExpenseHeadID,
			HeadName : HeadName,
			UpdatedBy : UpdatedBy,
			IsActive: false
		});
	}

	getDepotExpenseSummary(LocationCode: string, fromDate: string, toDate: string){ return this.masterService.get("account/depot/expense/summary/" + LocationCode + "/" +  fromDate + "/" +  toDate) }
	
	getAllDepotExpenseSummary(fromDate: string, toDate: string){ return this.masterService.get("account/all/depot/expense/summary/" + fromDate + "/" +  toDate) }
}

