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
let RequisitionService = class RequisitionService {
    constructor(masterService) {
        this.masterService = masterService;
    }
    loadInventoryRequisitionsbySearch(searchtext) { return this.masterService.get("inventory/requisitions/by/search/" + btoa(searchtext)); }
    getRequisitionQuantitySummary() { return this.masterService.get("inventory/requisition/quantity/summary"); }
    getPPICRequisitionPending() { return this.masterService.get("inventory/PPIC/requisition/pending"); }
    getRequisitionCanceled() { return this.masterService.get("inventory/requisition/canceled"); }
    getRequisitionImportMaterialList(RequisitionCodes) { return this.masterService.get("inventory/requisition/import/material/list/" + RequisitionCodes); }
    updateRequisition(RequisitionID, Remarks, Data, EmployeeCode) {
        return this.masterService.put("inventory/requisition/update", {
            RequisitionID: RequisitionID,
            Data: Data,
            EmployeeCode: EmployeeCode,
            Remarks: Remarks
        });
    }
    cancelRequisition(RequisitionCode, ReasonToCancel, EmployeeCode) {
        return this.masterService.put("inventory/requisition/cancel/", {
            RequisitionCode: RequisitionCode,
            ReasonToCancel: ReasonToCancel,
            EmployeeCode: EmployeeCode
        });
    }
};
RequisitionService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [MasterService])
], RequisitionService);
export { RequisitionService };
//# sourceMappingURL=requisition.service.js.map