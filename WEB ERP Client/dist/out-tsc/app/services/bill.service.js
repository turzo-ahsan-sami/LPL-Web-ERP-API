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
let BillService = class BillService {
    constructor(masterService) {
        this.masterService = masterService;
    }
    /////////////////////////// Account Bill Receive //////////////////////////////////
    getBillSuppliers(IsPendingBill = 0) {
        return this.masterService.get("inventory/account/bill/supplier/" + IsPendingBill);
    }
    getPendingBillList(SupplierCode) {
        return this.masterService.get("/inventory/account/bill/pending/" + SupplierCode);
    }
    getReceivedBillList(SupplierCode, datefrom, dateto) {
        return this.masterService.get("/inventory/account/bill/received/" + SupplierCode + "/" + datefrom + "/" + dateto);
    }
    getSettledBillList(SupplierCode, datefrom, dateto) {
        return this.masterService.get("inventory/account/bill/settled/" + SupplierCode + "/" + datefrom + "/" + dateto);
    }
    getAccountBillDetails(billid, billgroup) {
        return this.masterService.get("inventory/account/bill/details/" + billid + "/" + billgroup);
    }
    receiveAccountBill(BillId, AccountsReceiveBy, AccountsRemarks) {
        return this.masterService.post("/inventory/account/bill/receive", {
            BillId: BillId,
            AccountsReceiveBy: AccountsReceiveBy,
            AccountsRemarks: AccountsRemarks
        });
    }
    settleAccountBill(BillId, EmployeeID, Remarks) {
        return this.masterService.post("/inventory/account/bill/settle", {
            BillId: BillId,
            EmployeeID: EmployeeID,
            Remarks: Remarks
        });
    }
    getReceivedBills(SupplierCode, datefrom, dateto) {
        return this.masterService.get("inventory/account/bill/received/" + SupplierCode + "/" + datefrom + "/" + dateto);
    }
    getReceivedBillDetails(billid, billgroup) {
        return this.masterService.get("inventory/account/bill/details/" + billid + "/" + billgroup);
    }
    saveInventoryBillReview(BillCode, BillAmount, AdvancePaid, TDS, AdvanceVAT, OthersAddition, OthersDeduction, TotalPayable, Remarks, ChallanBillNo, ChallanBillDate, EmployeeID) {
        return this.masterService.post("inventory/bill/review/save", {
            BillCode: BillCode,
            BillAmount: BillAmount,
            AdvancePaid: AdvancePaid,
            TDS: TDS,
            AdvanceVAT: AdvanceVAT,
            OthersAddition: OthersAddition,
            OthersDeduction: OthersDeduction,
            TotalPayable: TotalPayable,
            Remarks: Remarks,
            ChallanBillNo: ChallanBillNo,
            ChallanBillDate: ChallanBillDate,
            EmployeeID: EmployeeID
        });
    }
    getApprovedBills(IsManagementApproved) {
        return this.masterService.get("inventory/bill/review/" + IsManagementApproved);
    }
    getBillDetailsForReview(billid, billgroup) {
        return this.masterService.get("inventory/account/bill/details/for/review/" + billid + "/" + billgroup);
    }
    rollBackBillVerify(Code, EmployeeCode) { return this.masterService.put("accounts/bill/review/verify/rollback", { Code: Code, EmployeeCode: EmployeeCode }); }
    verifyAccountPendingBills(BillID, EmployeeCode, IsSCMVerify) {
        return this.masterService.post("inventory/bill/review/verify", {
            BillID: BillID,
            EmployeeCode: EmployeeCode,
            IsSCMVerify: IsSCMVerify
        });
    }
    approveAccountPendingBills(BillIDs, EmployeeCode) {
        return this.masterService.post("inventory/bill/approval", {
            BillIDs: BillIDs,
            EmployeeCode: EmployeeCode
        });
    }
    getReviewedBillDetails(billid) {
        return this.masterService.get("inventory/bill/review/print/" + billid);
    }
    rollbackAccountBills(BillID) {
        return this.masterService.delete("inventory/bill/review/rollback/" + BillID);
    }
    getInventoryBillAmountDetails(billid) {
        return this.masterService.get("inventory/bill/amount/details/" + billid);
    }
    saveAccountBill(BillDate, SubmittedBy, BillGroup, SupplierID, SupplierBillNo, SupplierBillDate, BillDescription, Remarks, CarryingCharge, LoadingCharge, OtherCharge, AdvancePaid, Discount, Data) {
        return this.masterService.post("accounts/bill/save", {
            BillDate: BillDate,
            SubmittedBy: SubmittedBy,
            BillGroup: BillGroup,
            SupplierID: SupplierID,
            SupplierBillNo: SupplierBillNo,
            SupplierBillDate: SupplierBillDate,
            BillDescription: BillDescription,
            Remarks: Remarks,
            CarryingCharge: CarryingCharge,
            LoadingCharge: LoadingCharge,
            OtherCharge: OtherCharge,
            AdvancePaid: AdvancePaid,
            Discount: Discount,
            Data: Data
        });
    }
    getBillReport(BillCode) {
        return this.masterService.get("inventory/bill/report/" + BillCode);
    }
    getCurrencyList() {
        return this.masterService.get("inventory/account/currency/list");
    }
    // Journal Voucher
    getJournalVoucherReport(vouchercode) { return this.masterService.get("accounts/journal/voucher/report/" + vouchercode); }
    createJournalVoucher(ID, EmployeeCode) {
        return this.masterService.post("accounts/journal/voucher/create", { ID: ID, EmployeeCode: EmployeeCode });
    }
    // REQUEST FOR CORRECTION
    requestForCorrectionBill(Code, EmployeeCode, Remarks) {
        return this.masterService.post("inventory/account/bill/send/for/correction", {
            Code: Code,
            EmployeeCode: EmployeeCode,
            Remarks: Remarks,
        });
    }
};
BillService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [MasterService])
], BillService);
export { BillService };
//# sourceMappingURL=bill.service.js.map