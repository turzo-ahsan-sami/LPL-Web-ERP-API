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
let QuotationService = class QuotationService {
    constructor(masterService) {
        this.masterService = masterService;
    }
    // Local
    getRequisitionPending(SourceType = "local", DateFrom, ShowAll) {
        return this.masterService.get("inventory/requisition/pending/" + SourceType + "/" + DateFrom + "/" + ShowAll);
    }
    getQuotationList(SourceType = "0", ReceivedStatus) {
        return this.masterService.get("inventory/quotation/pending/" + SourceType + "/" + ReceivedStatus);
    }
    getRequisitionMaterialList(RequisitionCodes) {
        return this.masterService.get("inventory/requisition/material/list/" + RequisitionCodes);
    }
    getQuotationDetails(RequisitionID, ReceiveStatus) {
        return this.masterService.get("inventory/quotation/receive/details/" + RequisitionID + "/" + ReceiveStatus);
    }
    sendQuotationInvitationEmail(EmployeeCode, RequisitionCode, SelectedSuppliers, LastReceiveDate) {
        return this.masterService.post("inventory/send/quotation/invitation/email", {
            EmployeeID: EmployeeCode,
            RequisitionCodes: RequisitionCode,
            SelectedSuppliers: SelectedSuppliers,
            LastReceiveDate: LastReceiveDate
        });
    }
    sendQuotationInvitationEmailImport(EmployeeCode, RequisitionCode, SelectedSuppliers, LastReceiveDate, TermsAndCondition, MandatoryCheckList, FOB, CPT) {
        return this.masterService.post("inventory/send/quotation/invitation/email/import", {
            EmployeeID: EmployeeCode,
            RequisitionCodes: RequisitionCode,
            SelectedSuppliers: SelectedSuppliers,
            LastReceiveDate: LastReceiveDate,
            TermsAndCondition: TermsAndCondition,
            MandatoryCheckList: MandatoryCheckList,
            FOB: FOB,
            CPT: CPT
        });
    }
    getQuotationMaterialList(QuotationID) {
        return this.masterService.get("inventory/quotation/material/list/" + QuotationID);
    }
    deleteQuotation(QuotationID) {
        return this.masterService.delete("inventory/quotation/delete/" + QuotationID);
    }
    // Import
    getQuotationImportMaterialList(QuotationCode) {
        return this.masterService.get("inventory/quotation/import/material/list/by/code/" + QuotationCode);
    }
    getQuotationImportReceiveDetails(QuotationCode, MaterialCode, ReceiveStatus) {
        return this.masterService.get("inventory/quotation/import/receive/details/" + QuotationCode + "/" + MaterialCode + "/" + ReceiveStatus);
    }
    saveQuotationImportReceive(QuotationID, Data, Remarks, EmployeeID, IsReceiveComplete) {
        return this.masterService.post("inventory/quotation/import/receive/save", {
            QuotationInvitationID: QuotationID,
            Data: Data,
            EmployeeID: EmployeeID,
            Remarks: Remarks,
            IsReceiveComplete: IsReceiveComplete
        });
    }
    getRequisitionStatus() { return this.masterService.get("inventory/requisition/status"); }
};
QuotationService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [MasterService])
], QuotationService);
export { QuotationService };
// End of Service Class
//# sourceMappingURL=quotation.service.js.map