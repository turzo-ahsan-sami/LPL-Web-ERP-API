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
let ComparativeStudyService = class ComparativeStudyService {
    constructor(masterService) {
        this.masterService = masterService;
    }
    // Quotation Invitation
    sendQuotationInvitationEmail(EmployeeCode, RequisitionCode, SelectedSuppliers, LastReceiveDate) {
        return this.masterService.post("inventory/send/quotation/invitation/email", {
            EmployeeID: EmployeeCode,
            RequisitionCodes: RequisitionCode,
            SelectedSuppliers: SelectedSuppliers,
            LastReceiveDate: LastReceiveDate
        });
    }
    getQuotationMaterialList(QuotationID) {
        return this.masterService.get("inventory/quotation/material/list/" + QuotationID);
    }
    deleteQuotation(QuotationID) {
        return this.masterService.delete("inventory/quotation/delete/" + QuotationID);
    }
    // Comparative Study 
    getQuotationMaterialsForCS(quotationids) {
        return this.masterService.get("inventory/quotation/materials/for/cs/" + quotationids);
    }
    getQuotationForCSDetails(quotationids) {
        return this.masterService.get("inventory/quotation/details/for/cs/" + quotationids);
    }
    getQuotationMaterialSupplier(RequisitionCode, MaterialCode) {
        return this.masterService.get("inventory/quotation/material/supplier/" + RequisitionCode + "/" + MaterialCode);
    }
    getComparativeStudyList(ApprovedStatus) {
        return this.masterService.get("inventory/comparative/study/list/" + ApprovedStatus);
    }
    // save CS Details
    // Save Comparative Study  Details
    saveCSDetails(Data, EmployeeID, Remarks) {
        return this.masterService.post("inventory/comparative/study/save", { Data: Data,
            EmployeeID: EmployeeID,
            Remarks: Remarks });
    }
    // Comparative Study - Delete Pending CS
    deletePendingCS(selectedCS) {
        return this.masterService.delete("inventory/comparative/study/delete/" + selectedCS.ID);
    }
    deleteMaterialCS(selectedCSID, selectedMaterialCS) {
        return this.masterService.delete("inventory/comparative/study/material/delete/" + selectedCSID + "/" + selectedMaterialCS.MaterialCode);
    }
    loadMaterialCSDetails(selectedCS) {
        return this.masterService.get("inventory/comparative/study/material/details/" + selectedCS.CSCode);
    }
    updateCSDetails(Data, EmployeeID, CSID) {
        return this.masterService.put("inventory/comparative/study/update", { Data: Data,
            EmployeeID: EmployeeID,
            CSID: CSID });
    }
    getComparativeStudyMaterialSupplier(CSID, MaterialCode) {
        return this.masterService.get("inventory/comparative/study/material/supplier/" + CSID + "/" + MaterialCode);
    }
    getComparativeStudyMaterialSupplier2(CSCode, MaterialCode) {
        return this.masterService.get("inventory/comparative/study/material/supplier/2/" + CSCode + "/" + MaterialCode);
    }
    deleteSelectedSuppliersFromCS(CSID, MaterialCode, SupplierCode) {
        return this.masterService.delete("inventory/comparative/study/material/supplier/delete/" + CSID + "/" + MaterialCode + "/" + SupplierCode);
    }
    approvePendingCS(EmployeeID, CSID, Remarks) {
        return this.masterService.post("inventory/comparative/study/review/save/", { EmployeeID: EmployeeID,
            CSID: CSID,
            Remarks: Remarks });
    }
    // CS Accounts Approval
    getAccountsCSlist(ApproveStatus) {
        return this.masterService.get("inventory/comparative/study/accounts/list/" + ApproveStatus);
    }
    getMarketingGMCSlist(ApproveStatus) {
        return this.masterService.get("inventory/comparative/study/marketing/list/" + ApproveStatus);
    }
    getManagementCSlist(ApproveStatus) {
        return this.masterService.get("inventory/comparative/study/management/list/" + ApproveStatus);
    }
    approveCSfromAccounts(Data, EmployeeID, Remarks) {
        return this.masterService.post("inventory/comparative/study/account/approve", { Data: Data,
            EmployeeID: EmployeeID,
            Remarks: Remarks });
    }
    approveCSfromMarketingGM(Data, EmployeeID, Remarks) {
        return this.masterService.post("inventory/comparative/study/marketing/approve", { Data: Data,
            EmployeeID: EmployeeID,
            Remarks: Remarks });
    }
    approveCSfromManagement(Data, EmployeeID, Remarks) {
        return this.masterService.post("inventory/comparative/study/management/approve", { Data: Data,
            EmployeeID: EmployeeID,
            Remarks: Remarks });
    }
    getInternalApprovalList(DateFrom, DateTo) {
        return this.masterService.get("inventory/comparative/study/internal/approval/list/" + DateFrom + "/" + DateTo);
    }
    getInternalApprovalReport(InternalApprovalID) {
        return this.masterService.get("inventory/comparative/study/internal/approval/report/" + InternalApprovalID);
    }
    // Scheduled Emails List
    getScheduledEmails() {
        return this.masterService.get("maintenance/email/schedule/list");
    }
    getmaterialsForNewInternalApproval() {
        return this.masterService.get("inventory/comparative/study/new/internal/approval/material/list");
    }
    CSRollBackReview(CSID, Department) {
        return this.masterService.delete("inventory/comparative/study/rollback/review/" + CSID + "/" + Department);
    }
    // Purchase Order
    getPurchaseOrder() {
        return this.masterService.get("inventory/Internal/Approval/Materials/ForPurchaseOrder");
    }
    // inventory terms and conditions
    getInventoryTermsConditions() {
        return this.masterService.get('inventory/terms/conditions');
    }
    // Create New Purchase Order
    createNewPurchaseOrder(SupplierCode, Data, Subject, DeliveryDate, ModeOfPayment, CountryOfOrigin, VatPercent, DiscountPercent, TermsConditions, Remarks, CreatedBy) {
        return this.masterService.post("inventory/purchase/order/save", {
            SupplierCode: SupplierCode,
            Data: Data,
            Subject: Subject,
            DeliveryDate: DeliveryDate,
            ModeOfPayment: ModeOfPayment,
            CountryOfOrigin: CountryOfOrigin,
            VatPercent: VatPercent,
            DiscountPercent: DiscountPercent,
            TermsConditions: TermsConditions,
            Remarks: Remarks,
            CreatedBy: CreatedBy
        });
    }
    createNewPurchaseOrderImport(Subject, IndentorCode, SupplierCode, ManufacturerCode, DeliveryDate, ModeOfPayment, TermsConditions, CountryofOrigin, VATPercent, DiscountPercent, CreatedBy, Data) {
        return this.masterService.post("inventory/purchase/order/import/save", {
            Subject: Subject,
            IndentorCode: IndentorCode,
            SupplierCode: SupplierCode,
            ManufacturerCode: ManufacturerCode,
            DeliveryDate: DeliveryDate,
            ModeOfPayment: ModeOfPayment,
            TermsConditions: TermsConditions,
            CountryofOrigin: CountryofOrigin,
            VATPercent: VATPercent,
            DiscountPercent: DiscountPercent,
            CreatedBy: CreatedBy,
            Data: Data
        });
    }
    getPurchasedOrderList(datefrom, dateto) {
        return this.masterService.get('inventory/purchase/order/list/' + datefrom + "/" + dateto);
    }
    getPurchasedOrderDetails(POID) {
        return this.masterService.get('inventory/purchase/order/details/' + POID);
    }
    deletePurchaseOrder(POID) {
        return this.masterService.delete("inventory/purchase/order/delete/" + POID);
    }
    rollBackReceivedQuotation(ReceiveID) {
        return this.masterService.delete("inventory/quotation/receive/delete/" + ReceiveID);
    }
    getPurchaseOrderSuppliersForClose(IsPOClosed = 0) {
        return this.masterService.get("inventory/purchase/order/suppliers/forclose/" + IsPOClosed);
    }
    getPurchaseOrderForCloseList(SupplierCode, IsPOClosed = 0) {
        return this.masterService.get("inventory/purchase/orders/forclose/" + SupplierCode + "/" + IsPOClosed);
    }
    getPurchaseOrdersForBillSubmit(SupplierCode) {
        return this.masterService.get("inventory/purchase/orders/for/bill/submit/" + SupplierCode);
    }
    closePurchaseOrder(POID, POClosedBy) {
        return this.masterService.post("inventory/purchase/order/close", { POID: POID, POClosedBy: POClosedBy });
    }
    loadClosingPurchasedOrdersItemDetails(POID) {
        return this.masterService.get("inventory/purchase/orders/grn/details/" + POID);
    }
    getPurchaseOrderByRequisitionCode(RequisitionCode, MaterialCode) {
        return this.masterService.get("inventory/purchase/order/" + RequisitionCode + "/" + MaterialCode);
    }
    getPurchaseOrderMaterials(POID) {
        return this.masterService.get("inventory/purchase/order/material/" + POID);
    }
    getPurchasedOrderReport(POCode) {
        return this.masterService.get('inventory/purchase/order/report/' + POCode);
    }
    // get quotation details by code
    getQuotationMaterialListByCode(QuotationCode) {
        return this.masterService.get("inventory/quotation/material/list/by/code/" + QuotationCode);
    }
    getQuotationDetailsByCode(QuotationCode, ReceiveStatus) {
        return this.masterService.get("inventory/quotation/receive/details/by/code/" + QuotationCode + "/" + ReceiveStatus);
    }
    // IMPORT
    getQuotationImportMaterialsForCS(quotationids) {
        return this.masterService.get("inventory/quotation/import/materials/for/cs/" + quotationids);
    }
    getQuotationImportDetailsForCS(RequisitionCode, MaterialCode) {
        return this.masterService.get("inventory/quotation/import/material/supplier/" + RequisitionCode + "/" + MaterialCode);
    }
    createComparativeStudyImport(Data, EmployeeID, Remarks) {
        return this.masterService.post("inventory/comparative/study/import/save", { Data: Data,
            EmployeeID: EmployeeID,
            Remarks: Remarks });
    }
    getComparativeStudyImportReport(CSCode) {
        return this.masterService.get("inventory/comparative/study/import/report/" + CSCode);
    }
    getInternalApprovalMaterialsLocal(DateFrom, DateTo) {
        return this.masterService.get("inventory/comparative/study/internal/approval/materials/" + DateFrom + "/" + DateTo);
    }
    getInternalApprovalMaterialsImport(DateFrom, DateTo) {
        return this.masterService.get("inventory/comparative/study/import/internal/approval/materials/" + DateFrom + "/" + DateTo);
    }
    getComparativeStudyImport(ReviewStatus) {
        return this.masterService.get("inventory/comparative/study/import/" + ReviewStatus);
    }
    getCSImportWaitingforApproval(DepartmentCode) {
        return this.masterService.get("inventory/comparative/study/import/" + DepartmentCode);
    }
    getCSLocalWaitingforApproval(DepartmentCode) {
        return this.masterService.get("inventory/comparative/study/local/" + DepartmentCode);
    }
    getInternalApprovalIndentor() {
        return this.masterService.get("inventory/internal/approval/import/indentor");
    }
    getInternalApprovalIndentorMaterials(InentorCode) {
        return this.masterService.get("inventory/internal/approval/import/indentor/materials/" + InentorCode);
    }
    saveReviewedCSImport(CSID, EmployeeID, Remarks) {
        return this.masterService.post("inventory/comparative/study/import/review/save", {
            CSID: CSID,
            EmployeeID: EmployeeID,
            Remarks: Remarks
        });
    }
    saveAccountApprovedCSImport(Data, EmployeeID) {
        return this.masterService.post("inventory/comparative/study/import/account/approve", {
            Data: Data,
            EmployeeID: EmployeeID
        });
    }
    saveMarketingVerifiedCSImport(Data, EmployeeID) {
        return this.masterService.post("inventory/comparative/study/import/marketing/verify", {
            Data: Data,
            EmployeeID: EmployeeID
        });
    }
    saveManagementApprovalCSImport(Data, EmployeeID) {
        return this.masterService.post("inventory/comparative/study/import/management/approve", {
            Data: Data,
            EmployeeID: EmployeeID
        });
    }
    saveReviewCSDetailsImport(Data, Remarks, EmployeeID) {
        return this.masterService.post("inventory/comparative/study/import/review/save", {
            Data: Data,
            Remarks: Remarks,
            EmployeeID: EmployeeID
        });
    }
    saveReviewCSDetailsLocal(CSID, Data, Remarks, EmployeeID) {
        return this.masterService.post("inventory/comparative/study/review/save/", {
            CSID: CSID,
            Data: Data,
            Remarks: Remarks,
            EmployeeID: EmployeeID
        });
    }
    // REQUEST FOR CORRECTION
    requestForCorrectionLocal(Data, EmployeeCode, Remarks) {
        return this.masterService.post("inventory/comparative/study/request/for/correction/local", {
            Data: Data,
            EmployeeCode: EmployeeCode,
            Remarks: Remarks,
        });
    }
    requestForCorrectionImport(Data, EmployeeCode, Remarks) {
        return this.masterService.post("inventory/comparative/study/request/for/correction/import", {
            Data: Data,
            EmployeeCode: EmployeeCode,
            Remarks: Remarks,
        });
    }
    // CANCEL CS
    cancelComparativeStudyLocal(ID, EmployeeCode, Remarks) {
        return this.masterService.post("inventory/comparative/study/local/cancel", {
            ID: ID,
            EmployeeCode: EmployeeCode,
            Remarks: Remarks,
        });
    }
    cancelComparativeStudyImport(ID, EmployeeCode, Remarks) {
        return this.masterService.post("inventory/comparative/study/import/cancel", {
            ID: ID,
            EmployeeCode: EmployeeCode,
            Remarks: Remarks,
        });
    }
    cancelPurchaseOrder(Code, EmployeeCode, Remarks) {
        return this.masterService.post("inventory/purchase/order/cancel", {
            Code: Code,
            EmployeeCode: EmployeeCode,
            Remarks: Remarks,
        });
    }
    unlockPurchaseOrder(Code, EmployeeCode) {
        return this.masterService.post("inventory/purchase/order/unlock", {
            Code: Code,
            EmployeeCode: EmployeeCode
        });
    }
    cancelQuotationLocal(Code, EmployeeCode, Remarks) {
        return this.masterService.post("inventory/quotation/local/cancel", {
            Code: Code,
            EmployeeCode: EmployeeCode,
            Remarks: Remarks,
        });
    }
    cancelQuotationImport(Code, EmployeeCode, Remarks) {
        return this.masterService.post("inventory/quotation/import/cancel", {
            Code: Code,
            EmployeeCode: EmployeeCode,
            Remarks: Remarks,
        });
    }
    cancelLC(Code, EmployeeCode, Remarks) {
        return this.masterService.post("", {
            Code: Code,
            EmployeeCode: EmployeeCode,
            Remarks: Remarks,
        });
    }
    closeLC(Code, EmployeeCode, Remarks) {
        return this.masterService.post("", {
            Code: Code,
            EmployeeCode: EmployeeCode,
            Remarks: Remarks,
        });
    }
    unlockLC(Code, EmployeeCode) {
        return this.masterService.post("inventory/letter/of/credit/unlock", {
            Code: Code,
            EmployeeCode: EmployeeCode
        });
    }
    forceClosePurchaseOrder(Code, EmployeeCode, Remarks) {
        return this.masterService.post("inventory/purchase/order/force/close", {
            Code: Code,
            EmployeeCode: EmployeeCode,
            Remarks: Remarks
        });
    }
    getClosedPurchasedOrders(supplierid, fromdate, todate) { return this.masterService.get("inventory/purchase/orders/closed/" + supplierid + "/" + fromdate + "/" + todate); }
};
ComparativeStudyService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [MasterService])
], ComparativeStudyService);
export { ComparativeStudyService };
// End of Service Class
//# sourceMappingURL=comparativeStudy.service.js.map