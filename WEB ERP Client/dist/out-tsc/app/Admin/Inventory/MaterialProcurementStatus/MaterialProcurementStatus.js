var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Component } from '@angular/core';
import { Library } from "../../../library/library";
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";
//Service
import { UserService } from '../../../services/user.service';
import { LCService } from "../../../services/lc.service";
import { BillService } from "../../../services/bill.service";
import { SupplierService } from "../../../services/supplier.service";
import { ProformaService } from "../../../services/proforma.service";
import { InventoryService } from "../../../services/inventory.service";
import { RequisitionService } from "../../../services/requisition.service";
import { QuotationService } from "../../../services/quotation.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let MaterialProcurementStatus = class MaterialProcurementStatus {
    constructor(authGuard, requisitionService, quotationService, lcService, billService, supplierService, inventoryService, proformaService, userService) {
        this.authGuard = authGuard;
        this.requisitionService = requisitionService;
        this.quotationService = quotationService;
        this.lcService = lcService;
        this.billService = billService;
        this.supplierService = supplierService;
        this.inventoryService = inventoryService;
        this.proformaService = proformaService;
        this.userService = userService;
        // Requisition Status
        this.RequisitionStatus = [];
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.getRequisitionStatus();
    }
    // Requisition Status
    getRequisitionStatus() {
        AlertMessage.clear();
        this.RequisitionStatus = [];
        this.quotationService.getRequisitionStatus()
            .subscribe(data => this.setRequisitionStatus(data), error => AlertMessage.setErrorMessage(error));
    }
    setRequisitionStatus(data) {
        this.RequisitionStatus = (data);
    }
    // Source
    getSource(source) {
        if (Library.isNullOrEmpty(source))
            return '';
        else if (source == 'Local')
            return 'L';
        else if (source == 'Import')
            return 'I';
        else if (source == 'Local/Import')
            return 'L/I';
    }
    // Version
    getVersionNo(VersionNo) {
        if (!Library.isNullOrEmpty(VersionNo))
            return "| Version: " + VersionNo;
    }
    // Grade
    getMaterialGrade(Grade) {
        if (!Library.isNullOrEmpty(Grade))
            return "| Grade: " + Grade;
    }
    // Sort
    sortData(Data, fieldName) {
        Data = Library.sortArray(Data, fieldName);
    }
    // NEW DATA
    IsNewData(Date) {
        return Library.isNewData(Date);
    }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
};
MaterialProcurementStatus = __decorate([
    Component({
        templateUrl: 'MaterialProcurementStatus.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, RequisitionService, QuotationService, LCService, BillService, SupplierService, InventoryService, ProformaService, UserService])
], MaterialProcurementStatus);
export { MaterialProcurementStatus };
//# sourceMappingURL=MaterialProcurementStatus.js.map