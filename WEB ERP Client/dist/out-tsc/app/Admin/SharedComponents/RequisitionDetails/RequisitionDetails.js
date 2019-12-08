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
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";
import { Library } from "../../../library/library";
//Service
import { UserService } from '../../../services/user.service';
import { MaterialService } from '../../../services/material.service';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let RequisitionDetails = class RequisitionDetails {
    constructor(authGuard, userService, materialService) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.materialService = materialService;
        this.MaterialName = "";
        this.RequisitionDetails = [];
        this.POLCDetails = [];
        this.POLCRemainingDetails = [];
        this.GRNHistory = [];
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.materialService.getMaterialList(this.MaterialCode)
            .subscribe(data => { this.MaterialName = data[0]['MaterialName']; this.getMaterialRequisitionQuantityStatus(); });
    }
    getMaterialRequisitionQuantityStatus() {
        this.RequisitionDetails = [];
        this.POLCDetails = [];
        this.POLCRemainingDetails = [];
        this.materialService.getMaterialRequisitionQuantityStatus(this.MaterialCode)
            .subscribe(data => this.setMaterialRequisitionQuantityStatus(data), error => AlertMessage.Error = error);
    }
    setMaterialRequisitionQuantityStatus(data) {
        this.RequisitionDetails = data['Requisition'];
        this.POLCDetails = data['PurchaseOrder'];
        this.POLCRemainingDetails = data['PurchaseOrderRemaining'];
        this.GRNHistory = data['GRNHistory'];
        this.POLCRemainingDetails.forEach(item => item['RemainingQuantity'] = this.getPORemainingQuantity(item));
        setTimeout("calculateTableTotal('divRequisitionDetails')", 100);
        setTimeout("calculateTableTotal('divPOLCRemaining')", 100);
        setTimeout("calculateTableTotal('divPOLCDetails')", 100);
        setTimeout("calculateTableTotal('divGRNHistory')", 100);
    }
    // PO Remaining Qty
    getPORemainingQuantity(item) {
        var PORemainingQty;
        PORemainingQty = Library.valueDouble(item['RequisitionQuantity']) - Library.valueDouble(item['Quantity']);
        return PORemainingQty;
    }
    /// Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
    closePanel() {
        AlertMessage.ClosePanelCode = "RD";
    }
};
__decorate([
    Input(),
    __metadata("design:type", String)
], RequisitionDetails.prototype, "MaterialCode", void 0);
RequisitionDetails = __decorate([
    Component({
        selector: 'RequisitionDetails',
        templateUrl: 'RequisitionDetails.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, MaterialService])
], RequisitionDetails);
export { RequisitionDetails };
//# sourceMappingURL=RequisitionDetails.js.map