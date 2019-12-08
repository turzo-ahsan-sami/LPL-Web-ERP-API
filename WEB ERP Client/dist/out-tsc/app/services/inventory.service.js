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
let InventoryService = class InventoryService {
    constructor(masterService) {
        this.masterService = masterService;
    }
    paymentType() { return this.masterService.get("/inventory/account/bill/payment/type/list"); }
    getBanks() { return this.masterService.get("inventory/bank/list"); }
    accountBillDetailsPayment(BillID, PaymentDate, PaymentTypeId, PaymentStatusId, CheckNo, BankID, BankBranchName, PaymentBy, PaymentAmount, Remarks) {
        return this.masterService.post("/inventory/account/bill/payment/save", {
            BillID: BillID,
            PaymentDate: PaymentDate,
            PaymentTypeId: PaymentTypeId,
            PaymentStatusId: PaymentStatusId,
            CheckNo: CheckNo,
            BankID: BankID,
            BankBranchName: BankBranchName,
            PaymentBy: PaymentBy,
            PaymentAmount: PaymentAmount,
            Remarks: Remarks
        });
    }
    getBillsPaidDetails(billID) { return this.masterService.get("/inventory/bill/payment/details/" + billID); }
    // Quotation Invitation
    getRequisitionPending(SourceType = "local", DateFrom, ShowAll) { return this.masterService.get("inventory/requisition/pending/" + SourceType + "/" + DateFrom + "/" + ShowAll); }
    getQuotationList(SourceType = "0", ReceivedStatus) { return this.masterService.get("inventory/quotation/pending/" + SourceType + "/" + ReceivedStatus); }
    getRequisitionDetails(RequisitionCode) { return this.masterService.get("inventory/requisition/details/" + RequisitionCode); }
    getRequisitionMaterialList(RequisitionCodes) { return this.masterService.get("inventory/requisition/material/list/" + RequisitionCodes); }
    getMaterialSupplierList(MaterialCode) { return this.masterService.get("inventory/material/supplier/list/" + MaterialCode); }
    getSupplierEmailFormat(EmployeeCode, RequisitionCode, MaterialCode) { return this.masterService.get("inventory/material/supplier/email/format/" + EmployeeCode + "/" + RequisitionCode + "/" + MaterialCode); }
    sendQuotationInvitationEmail(EmployeeCode, RequisitionCode, SelectedSuppliers, LastReceiveDate) {
        return this.masterService.post("inventory/quotation/invitation/send/email", {
            EmployeeID: EmployeeCode,
            RequisitionCodes: RequisitionCode,
            SelectedSuppliers: SelectedSuppliers,
            LastReceiveDate: LastReceiveDate
        });
    }
    getQuotationInvitationSentDetails(RequisitionCode) { return this.masterService.get("inventory/quotation/invitation/sent/details/" + RequisitionCode); }
    getProductionTransferStatement(FromDate, ToDate) { return this.masterService.get("inventory/production/transfer/statement/" + FromDate + "/" + ToDate); }
    //	Material Free Stock
    getMaterialCategories(Material) { return this.masterService.get("inventory/material/" + Material); }
    getMaterialFreeStock() { return this.masterService.get("inventory/material/free/stock"); }
    getMaterialStockDetails() { return this.masterService.get("inventory/material/stock/details"); }
    getMaterialProductList(MaterialCode) { return this.masterService.get("material/product/list/" + MaterialCode); }
    /// Quotation Receive 
    saveQuotationDetails(QuotationID, Data, Remarks, QuotationReceivedOn, EmployeeID) {
        return this.masterService.post("/inventory/quotation/receive/save", {
            QuotationInvitationID: QuotationID,
            Data: Data,
            EmployeeID: EmployeeID,
            QuotationReceivedOn: QuotationReceivedOn,
            Remarks: Remarks
        });
    }
    // Advance Payment
    getBillGroupList() { return this.masterService.get("inventory/bill/group/list"); }
    getPurchaseOrderList(billgroupname) { return this.masterService.get("inventory/purchase/order/list/for/advance/requisition/" + billgroupname); }
    getAdvancedPendingHistory(billgroupname, status) { return this.masterService.get("inventory/bill/advance/requisition/" + billgroupname + "/" + status.toString()); }
    getSupplierDetails(billgroupname, supplierid) { return this.masterService.get("inventory/supplier/payment/advance/history/" + billgroupname + "/" + supplierid); }
    saveAdvancePayment(POID, BillGroupTypeID, SupplierID, POAmount, AdvancePercent, AdvancePaymentAmount, Remarks, EmployeeID, IsUrgent) {
        return this.masterService.post("inventory/bill/payment/advance/save", {
            POID: POID,
            BillGroupTypeID: BillGroupTypeID,
            SupplierID: SupplierID,
            POAmount: POAmount,
            AdvancePercent: AdvancePercent,
            AdvancePaymentAmount: AdvancePaymentAmount,
            Remarks: Remarks,
            EmployeeID: EmployeeID,
            IsUrgent: IsUrgent
        });
    }
    // Advance Requisition Approval
    getAdvanceRequisitionList(billgroupname, status) { return this.masterService.get("inventory/advance/requisition/approval/" + billgroupname + "/" + status); }
    approveAdvanceRequisition(POID, ApprovedBy, ApprovalRemarks) {
        return this.masterService.post("inventory/bill/advance/requisition/approve", {
            POID: POID,
            ApprovedBy: ApprovedBy,
            ApprovalRemarks: ApprovalRemarks
        });
    }
    getRequisitionItemForCSList() { return this.masterService.get("inventory/quotation/requisition/cs/item"); }
    // Comparative Study
    getRequisitionItemForCS() { return this.masterService.get("inventory/quotation/requisition/cs/item"); }
    getRequisitionItemDetailsForCS(requisitionids) { return this.masterService.get("inventory/quotation/requisition/cs/item/details/" + requisitionids); }
    getSupplierPurchaseHistory(supplierid) { return this.masterService.get("inventory/material/purchase/supplier/history/" + supplierid); }
    savePurchaseOrder(RequisitionID, Data, Remarks, EmployeeID) {
        return this.masterService.post("inventory/comparative/study/save", {
            RequisitionID: RequisitionID,
            Data: Data,
            Remarks: Remarks,
            EmployeeID: EmployeeID
        });
    }
    getCSItemsForReview(reviewedstatus, AccountsApproveStatus, ManagementApproveStatus) { return this.masterService.get("inventory/comparative/study/list/" + reviewedstatus + "/" + AccountsApproveStatus + "/" + ManagementApproveStatus); }
    getPendingCSItemDetails(cscode) { return this.masterService.get("inventory/comparative/study/details/" + cscode); }
    getReviewedCSItemDetails(cscode) { return this.masterService.get("inventory/comparative/study/details/" + cscode); }
    getAccountsPendingCSItemDetails(cscode) { return this.masterService.get("inventory/comparative/study/details/" + cscode); }
    getAccountsApprovedCSItemDetails(cscode) { return this.masterService.get("inventory/comparative/study/details/" + cscode); }
    getComparativeStudyList(ApproveStatus) { return this.masterService.get("inventory/comparative/study/list/" + ApproveStatus); }
    getCSForAccounts(ApproveStatus) { return this.masterService.get("inventory/comparative/study/accounts/list/" + ApproveStatus); }
    getCSForManagement(ApproveStatus) { return this.masterService.get("inventory/comparative/study/management/list/" + ApproveStatus); }
    getManagingDirectorApprovedCSItemDetails(cscode) { return this.masterService.get("inventory/comparative/study/details/" + cscode); }
    approveAccountsPendingCSItemDetails(CSCode, Remarks, EmployeeID) {
        return this.masterService.post("inventory/comparative/study/account/approve/", {
            CSCode: CSCode,
            Remarks: Remarks,
            EmployeeID: EmployeeID
        });
    }
    approveManagingDirectorCSItemDetails(CSCode, Remarks, EmployeeID) {
        return this.masterService.post("inventory/comparative/study/management/approve", {
            CSCode: CSCode,
            Remarks: Remarks,
            EmployeeID: EmployeeID
        });
    }
    // requisition PO summary
    getReqPOSummary() { return this.masterService.get("inventory/requisition/po/grn/summary"); }
    getMaterialShortage() { return this.masterService.get("inventory/ppic/material/shortage/report"); }
    getQuotationDetails(RequisitionID, ReceiveStatus) { return this.masterService.get("inventory/quotation/receive/details/" + RequisitionID + "/" + ReceiveStatus); }
    getSampleStockSummary() { return this.masterService.get("product/sample/stock/summary"); }
    getDosageFormList() { return this.masterService.get("inventory/dosage/form/list"); }
    // Update PPIC Requisition
    savePPICRequistion(RequisitionDate, MaterialTypeCode, Data, EmployeeCode, Remarks) {
        return this.masterService.post("inventory/PPIC/requisition/save", {
            RequisitionDate: RequisitionDate,
            MaterialTypeCode: MaterialTypeCode,
            Data: Data,
            EmployeeCode: EmployeeCode,
            Remarks: Remarks
        });
    }
    // delete requisition
    deleteRequisition(RequisitionID, DeletedBy) { return this.masterService.delete("inventory/PPIC/requisition/delete/" + RequisitionID + "/" + DeletedBy); }
    loadSupplierPendingBills(DateFrom, DateTo) { return this.masterService.get("inventory/supplier/pending/bills/summery/details/" + DateFrom + "/" + DateTo); }
    UpdateRequisitionList(Data, EmployeeID) {
        return this.masterService.post("", {
            Data: Data,
            EmployeeID: EmployeeID
        });
    }
    // Requisition Follow Up
    getRequisitionFollowupList() { return this.masterService.get("inventory/requisition/followup/list"); }
    SaveRequisitionFollowup(Data, EmployeeName) {
        return this.masterService.post("inventory/requisition/followup/save", {
            Data: Data,
            EmployeeName: EmployeeName
        });
    }
    UpdateRequisitionFollowup(Data, EmployeeName) {
        return this.masterService.put("inventory/requisition/followup/update", {
            Data: Data,
            EmployeeName: EmployeeName
        });
    }
    // Material Worksheet
    getInventoryMaterialWorksheet() { return this.masterService.get("inventory/material/worksheet"); }
    getMaterialWorksheetProduct(MaterialCode) { return this.masterService.get("inventory/material/worksheet/product/" + MaterialCode); }
};
InventoryService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [MasterService])
], InventoryService);
export { InventoryService };
//# sourceMappingURL=inventory.service.js.map