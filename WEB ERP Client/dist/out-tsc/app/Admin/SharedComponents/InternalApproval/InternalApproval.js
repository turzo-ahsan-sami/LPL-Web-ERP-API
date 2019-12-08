var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Component, Input } from '@angular/core';
// library
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
import { Common } from "../../../library/common";
// Service
import { UserService } from "../../../services/user.service";
import { InventoryService } from "../../../services/inventory.service";
import { ProductionPlanningService } from "../../../services/productionPlanning.service";
import { ComparativeStudyService } from "../../../services/comparativeStudy.service";
import { SharedComponentServiceService } from "../../../services/sharedComponentService.service";
import { MaterialService } from "../../../services/material.service";
// Guard
import { AuthGuard } from "../../../authGuard.guard";
let InternalApproval = class InternalApproval {
    constructor(authGuard, userService, sharedService, inventoryService, materialService, planningService, comparativeStudy) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.sharedService = sharedService;
        this.inventoryService = inventoryService;
        this.materialService = materialService;
        this.planningService = planningService;
        this.comparativeStudy = comparativeStudy;
        this.dateFrom = moment().startOf('month').format(Common.SQLDateFormat);
        this.dateTo = moment().format(Common.SQLDateFormat);
        this.InternalApprovalMaterials = [];
        this.InternalApprovalMaterialsImport = [];
        this.InternalApprovals = [];
        this.InternalApprovalReport = [];
        this.totalInternalApprovalAmount = 0;
        this.GrandTotal = 0;
        this.ShowInReport = true;
        this.isChildInitialized = false;
    }
    ngOnInit() {
        AlertMessage.init();
        this.getInternalApprovalMaterials();
    }
    getDatePickerValues(e, status) {
        (status == 1) ? this.dateFrom = e : this.dateTo = e;
        if (Library.isNullOrEmpty(this.dateFrom) || Library.isNullOrEmpty(this.dateTo))
            return;
        this.getInternalApprovalMaterials();
    }
    //  Internal Approval Materials
    getInternalApprovalMaterials() {
        this.InternalApprovalMaterials = [];
        this.InternalApprovalMaterialsImport = [];
        if (Library.isNullOrEmpty(this.dateFrom) || Library.isNullOrEmpty(this.dateTo))
            return;
        if (this.SourceType == 'local') {
            this.comparativeStudy.getInternalApprovalMaterialsLocal(this.dateFrom, this.dateTo)
                .subscribe(data => this.setInternalApprovalMaterials(data), error => AlertMessage.Error = error);
        }
        else if (this.SourceType == 'import') {
            this.comparativeStudy.getInternalApprovalMaterialsImport(this.dateFrom, this.dateTo)
                .subscribe(data => this.setInternalApprovalMaterials(data), error => AlertMessage.Error = error);
        }
    }
    setInternalApprovalMaterials(data) {
        console.log(data);
        if (this.SourceType == 'local')
            this.InternalApprovalMaterials = data;
        else if (this.SourceType == 'import')
            this.InternalApprovalMaterialsImport = data;
    }
    getInternalApprovalReport(item) {
        this.SelectedInternalApproval = item;
        this.comparativeStudy.getInternalApprovalReport(item.ID)
            .subscribe(data => this.setInternalApprovalReport(data), error => AlertMessage.Error = error);
    }
    setInternalApprovalReport(data) {
        this.InternalApprovalReport = (data);
        var grandTotal = 0;
        this.GrandTotal = 0;
        for (let supplier of this.InternalApprovalReport) {
            supplier['totalAmount'] = 0;
            for (let material of supplier.Materials) {
                var amount = Library.valueDouble(material.Quantity) * Library.valueDouble(material.Price);
                material['Amount'] = amount;
                supplier['totalAmount'] += (Library.valueDouble(material['Amount']));
                grandTotal += amount;
            }
        }
        this.GrandTotal = grandTotal;
    }
    setPrint() {
        this.ShowInReport = false;
        setTimeout(() => {
            window.printReportById('divInternalApprovalReport', 'Internal Approval Report');
        }, 100);
        setTimeout(() => {
            this.ShowInReport = true;
        }, 500);
    }
    // Version
    getVersionNo(VersionNo) {
        if (!Library.isNullOrEmpty(VersionNo))
            return "| Version: " + VersionNo;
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
__decorate([
    Input(),
    __metadata("design:type", String)
], InternalApproval.prototype, "SourceType", void 0);
InternalApproval = __decorate([
    Component({
        selector: 'InternalApproval',
        templateUrl: 'InternalApproval.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, SharedComponentServiceService, InventoryService, MaterialService, ProductionPlanningService, ComparativeStudyService])
], InternalApproval);
export { InternalApproval };
//# sourceMappingURL=InternalApproval.js.map