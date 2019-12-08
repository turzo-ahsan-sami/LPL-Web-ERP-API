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
import 'rxjs/add/operator/map';
import { MasterService } from './masterService';
let DepotService = class DepotService {
    constructor(masterService) {
        this.masterService = masterService;
    }
    getDepotMonthlySalesReport(fromDate, toDate) { return this.masterService.get("sales/depo/report/" + fromDate + "/" + toDate); }
    getDepoSalesProductReport() { return this.masterService.get("sales/depo/product/report"); }
    getProductSalesAllDepo(productcode) { return this.masterService.get("sales/product/depo/all/" + productcode); }
    getDepotExpenseHeadList() { return this.masterService.get("account/depot/expense/head/list"); }
    getDepotLastExpenseDetails(DepotID) { return this.masterService.get("account/depot/last/expense/details/" + DepotID); }
    getDepotNewExpenseEntryData(DepotID) { return this.masterService.get("account/depot/new/expense/entry/" + DepotID); }
    getDepotExpenseDetails(DepotID, ExpenseDate) { return this.masterService.get("account/depot/expense/details/" + DepotID + '/' + ExpenseDate); }
    saveDepotExpenseDetails(ExpenseID, ExpenseDetailsData, CashInHand, CashToHeadOffice, ExpenseReturn, ExpenseReturnCause, CashToHeadCause, ClosingBalanceCause, DepoID, ExpenseDate, AddedBy, DateAdded) {
        return this.masterService.post("account/depot/expense/details/save", {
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
            DateAdded: DateAdded,
        });
    }
    unlockCashBookEntry(ExpenseID, IsLocked, EmployeeID) { return this.masterService.put("account/depot/expense/lock/change/" + ExpenseID + "/" + IsLocked + "/" + EmployeeID, {}); }
    ;
    deleteDepotExpenseDetail(ExpenseDetailID) { return this.masterService.delete("account/depot/expense/details/inactive/" + ExpenseDetailID); }
    getDepotCollection(fromDate, toDate) { return this.masterService.get(" sales/depot/collection/" + fromDate + "/" + toDate); }
    editDepotExpenseHead(ExpenseHeadID, HeadName, UpdatedBy) {
        return this.masterService.put("account/depot/expense/head/edit", {
            ExpenseHeadID: ExpenseHeadID,
            HeadName: HeadName,
            UpdatedBy: UpdatedBy,
            IsActive: false
        });
    }
    getDepotExpenseSummary(LocationCode, fromDate, toDate) { return this.masterService.get("account/depot/expense/summary/" + LocationCode + "/" + fromDate + "/" + toDate); }
    getAllDepotExpenseSummary(fromDate, toDate) { return this.masterService.get("account/all/depot/expense/summary/" + fromDate + "/" + toDate); }
};
DepotService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [MasterService])
], DepotService);
export { DepotService };
//# sourceMappingURL=depot.service.js.map