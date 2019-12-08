import { Injectable } from '@angular/core';
import { MasterService } from './masterService';


@Injectable()
export class DepotService{
	
	constructor(private masterService: MasterService) { }


	getDepotMonthlySalesReport(fromDate: string, toDate: string){return this.masterService.get("sales/depo/report/" + fromDate + "/" + toDate); }

	getDepoSalesProductReport(){return this.masterService.get("sales/depo/product/report"); }

	getProductSalesAllDepo(productcode: string){return this.masterService.get("sales/product/depo/all/" + productcode); }

	getDepotExpenseHeadList(){ return this.masterService.get("account/depot/expense/head/list"); }

	getDepotLastExpenseDetails(DepotID: string){ return this.masterService.get("account/depot/last/expense/details/" + DepotID); }
	
	getDepotExpenseDetails(DepotID: string, ExpenseDate: string){ return this.masterService.get("account/depot/expense/details/" + DepotID + '/' + ExpenseDate); }

	saveDepotExpenseDetails(ExpenseID: number, ExpenseDetailsData: string, CashInHand: number, DepoID: string, ExpenseDate: string, AddedBy: string, DateAdded: string){
		return this.masterService.post("account/depot/expense/details/save",{
			ExpenseID: ExpenseID,
			ExpenseDetailsData: ExpenseDetailsData,
			CashInHand: CashInHand,
			DepoID: DepoID,
			ExpenseDate: ExpenseDate,
			AddedBy: AddedBy,
			DateAdded: DateAdded,});
	}

	deleteDepotExpenseDetail(ExpenseDetailID: number){ return this.masterService.delete("account/depot/expense/details/inactive/" + ExpenseDetailID) }
	
	getDepotCollection(fromDate: string, toDate: string){ return this.masterService.get(" sales/depot/collection/" + fromDate + "/" + toDate) }
	
	editDepotExpenseHead(ExpenseHeadID: number, HeadName: string, UpdatedBy: string){
		return this.masterService.put("account/depot/expense/head/edit", {
			ExpenseHeadID : ExpenseHeadID,
			HeadName : HeadName,
			UpdatedBy : UpdatedBy
		});
	}

	getDepotExpenseSummary(LocationCode: string, fromDate: string, toDate: string){ return this.masterService.get("account/depot/expense/summary/" + LocationCode + "/" +  fromDate + "/" +  toDate) }
}

