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
import { MasterService } from './masterService';
import 'rxjs/add/operator/map';
let SupplierService = class SupplierService {
    constructor(masterService) {
        this.masterService = masterService;
    }
    getSupplierProfile(SupplierCode) { return this.masterService.get("inventory/supplier/profile/" + SupplierCode); }
    getSupplierDetails(SupplierCode) { return this.masterService.get("inventory/supplier/details/" + SupplierCode); }
    saveSupplierTDS(SupplierCode, BillGroupName, TDSPercent) {
        return this.masterService.post("inventory/supplier/tds/save", {
            SupplierCode: SupplierCode,
            BillGroupName: BillGroupName,
            TDSPercent: TDSPercent
        });
    }
    getVendorDesignSubmitList(submitstatus) { return this.masterService.get("inventory/supplier/design/submit/material/" + submitstatus.toString()); }
    submitVendorDesigns(RequisitionCode, SupplierCode, MaterialCode, Remarks, Message, SendEmail, CreatedByID) {
        return this.masterService.post("inventory/supplier/design/submit", {
            RequisitionCode: RequisitionCode,
            SupplierCode: SupplierCode,
            MaterialCode: MaterialCode,
            Remarks: Remarks,
            Message: Message,
            SendEmail: SendEmail,
            CreatedByID: CreatedByID
        });
    }
    getIndentorList() { return this.masterService.get("inventory/supplier/indentor/list/"); }
    getBillSuppliers(IsPendingBill = 0) { return this.masterService.get("inventory/account/bill/supplier/" + IsPendingBill); } //  IsPendingBill ? 0 : 1
    updateSupplierContact(SupplierID, ContactPerson, Fax, Phone, Address, Email) {
        return this.masterService.post("inventory/supplier/update", {
            SupplierID: SupplierID,
            ContactPerson: ContactPerson,
            Fax: Fax,
            Phone: Phone,
            Email: Email,
            Address: Address
        });
    }
};
SupplierService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [MasterService])
], SupplierService);
export { SupplierService };
//# sourceMappingURL=supplier.service.js.map