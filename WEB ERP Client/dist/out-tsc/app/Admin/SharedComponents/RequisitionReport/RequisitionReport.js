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
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
import { Common } from "../../../library/common";
import { AuthorizedUser } from "../../../library/AuthorizedUser";
//Service
import { UserService } from '../../../services/user.service';
import { InventoryService } from "../../../services/inventory.service";
import { ComparativeStudyService } from "../../../services/comparativeStudy.service";
import { MaterialService } from "../../../services/material.service";
import { RequisitionService } from "../../../services/requisition.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let RequisitionReport = class RequisitionReport {
    constructor(authGuard, inventoryService, userService, comparativeStudy, materialService, requisitionService) {
        this.authGuard = authGuard;
        this.inventoryService = inventoryService;
        this.userService = userService;
        this.comparativeStudy = comparativeStudy;
        this.materialService = materialService;
        this.requisitionService = requisitionService;
        this.RequisitionDetails = [];
        this.RequisitionDetailsReport = null;
        this.isImport = false;
        this.PODetails = [];
        this.LCDetails = [];
        this.GRN = [];
        this.GRNDetails = [];
        this.requisitions = [];
        this.totalPOQuantity = 0;
        this.totalLCQuantity = 0;
        this.totalReceiveQuantity = 0;
        this.totalRequisitionQuantity = 0;
        this.totalRemainingQuantity = 0;
        this.totalPORemainingQuantity = 0;
        this.totalLCRemainingQuantity = 0;
        this.materialCode = "";
        this.isRequisitionCompleted = false;
        this.isIncorrectGRN = false;
        this.HasEditAuth = false;
        this.IsEditEnabled = false;
        this.IsCancelRequisition = false;
        this.ReasonToCancel = "";
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        if (AuthorizedUser.isPPICManager(this.user) || AuthorizedUser.isItLogin(this.user) || this.user['employeeid'] == "LPL03791")
            this.HasEditAuth = true;
        this.getRequisitionDetails();
    }
    getRequisitionDetails() {
        this.RequisitionDetails = [];
        this.RequisitionDetailsReport = null;
        this.requisitions = [];
        this.isRequisitionCompleted = false;
        this.IsEditEnabled = false;
        this.IsCancelRequisition = false;
        this.ReasonToCancel = "";
        this.materialService.getRequisitionReport(this.RequisitionCode)
            .subscribe(data => this.setRequisitionDetails(data), error => AlertMessage.setErrorMessage(error));
    }
    setRequisitionDetails(data) {
        this.RequisitionDetails = data['Details'];
        this.RequisitionDetailsReport = data['Requisition'];
        this.requisitions = data['LatestRequisition'];
        this.PODetails = data['PODetails'];
        this.LCDetails = data['LCDetails'];
        this.GRN = data['GRN'];
        this.GRNDetails = data['GRNDetails'];
        this.isIncorrectGRN = false;
        //this.IsCancelRequisition = this.RequisitionDetailsReport.IsCanceled;
        if (this.RequisitionDetails.length > 0)
            this.materialCode = this.RequisitionDetails[0].MaterialCode;
        if (this.LCDetails.length > 0 && this.PODetails.length == 0)
            this.isImport = true;
        else
            this.isImport = false;
        this.totalRequisitionQuantity = Library.getTotalValue(this.RequisitionDetails, "Qty");
        if (this.isImport) {
            this.totalLCQuantity = Library.getTotalValue(this.LCDetails, "Quantity");
            this.totalLCRemainingQuantity = this.totalRequisitionQuantity - this.totalLCQuantity;
        }
        else {
            this.totalPOQuantity = Library.getTotalValue(this.PODetails, "Quantity");
            this.totalPORemainingQuantity = this.totalRequisitionQuantity - this.totalPOQuantity;
        }
        var details = this.GRNDetails.filter(g => g.MaterialCode == this.materialCode);
        this.totalReceiveQuantity = Library.getTotalValue(details, "ReceiveQuantity");
        this.totalRemainingQuantity = this.totalRequisitionQuantity - this.totalReceiveQuantity;
        if (this.totalReceiveQuantity >= this.totalRequisitionQuantity)
            this.isRequisitionCompleted = true;
        if (this.GRNDetails.length > 0 && (details == null || details.length == 0))
            this.isIncorrectGRN = true;
    }
    // EDIT
    updateRequisition() {
        if (Library.getLength(this.RequisitionDetails) == 0)
            return;
        var requisition = JSON.parse(JSON.stringify(this.RequisitionDetails));
        requisition.forEach(function (v) {
            v['Quantity'] = v.Qty;
            delete v.Qty;
            delete v.MaterialName;
            delete v.UOM;
            delete v.Source;
            delete v.Remarks;
            delete v.ShortSpec;
        });
        var encodeData = Library.encode(requisition);
        this.requisitionService.updateRequisition(this.RequisitionCode, this.RequisitionDetailsReport.Remarks, encodeData, this.user['employeeid'])
            .subscribe(response => this.setUpdateSuccess(), error => AlertMessage.setErrorMessage(error));
    }
    cancelRequisition() {
        if (Library.isNullOrEmpty(this.ReasonToCancel)) {
            AlertMessage.setCustomErrorMessage("Reason can not be empty!");
            return;
        }
        this.requisitionService.cancelRequisition(this.RequisitionCode, this.ReasonToCancel, this.user['employeeid'])
            .subscribe(response => this.setCancelSuccess(), error => AlertMessage.setErrorMessage(error));
    }
    setUpdateSuccess() {
        AlertMessage.setUpdateSuccess();
        setTimeout(() => {
            AlertMessage.init();
            this.getRequisitionDetails();
        }, 1000);
    }
    setCancelSuccess() {
        AlertMessage.setDeleteSuccess();
        setTimeout(() => {
            AlertMessage.init();
            this.getRequisitionDetails();
        }, 1000);
    }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
    closePanel() {
        AlertMessage.ClosePanelCode = "PR";
    }
};
__decorate([
    Input(),
    __metadata("design:type", String)
], RequisitionReport.prototype, "RequisitionCode", void 0);
RequisitionReport = __decorate([
    Component({
        selector: 'RequisitionReport',
        templateUrl: 'RequisitionReport.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, InventoryService, UserService, ComparativeStudyService, MaterialService, RequisitionService])
], RequisitionReport);
export { RequisitionReport };
//# sourceMappingURL=RequisitionReport.js.map