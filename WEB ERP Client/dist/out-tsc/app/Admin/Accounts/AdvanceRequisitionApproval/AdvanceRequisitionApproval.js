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
import { InventoryService } from "../../../services/inventory.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let AdvanceRequisitionApproval = class AdvanceRequisitionApproval {
    constructor(authGuard, inventoryService, userService) {
        this.authGuard = authGuard;
        this.inventoryService = inventoryService;
        this.userService = userService;
        this.rightPanelOpen = false;
        this.tabPending = false;
        this.tabApproved = false;
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.tabPending = true;
        this.tabApproved = false;
        this.rightPanelOpen = false;
        this.getBillGroupList();
    }
    getBillGroupList() {
        this.inventoryService.getBillGroupList()
            .subscribe(data => this.setBillGroupList(data), error => AlertMessage.setErrorMessage(error));
    }
    setBillGroupList(data) {
        this.BillGroupList = data;
        for (var x = 0; x < this.BillGroupList.length; x++) {
            this.BillGroupList[x]['IsSelected'] = false;
        }
        this.BillGroupList[0]['IsSelected'] = true;
        this.selectedBillGroupName = this.BillGroupList[0].BillGroupName;
        this.selectedBillGroupID = this.BillGroupList[0].ID;
        this.getPendingRequisitionList(this.selectedBillGroupName);
        this.getApprovedRequisitionList(this.selectedBillGroupName);
    }
    loadPendingTab() {
        this.tabPending = true;
        this.tabApproved = false;
        this.getPendingRequisitionList(this.selectedBillGroupName);
    }
    loadApprovedTab() {
        this.tabPending = false;
        this.tabApproved = true;
        this.getApprovedRequisitionList(this.selectedBillGroupName);
    }
    ///////////////////////////////////////////////////////////////
    getPendingRequisitionList(BillGroupName) {
        this.inventoryService.getAdvanceRequisitionList(BillGroupName, 0)
            .subscribe(data => this.setPendingRequisitionList(data), error => AlertMessage.setErrorMessage(error));
    }
    setPendingRequisitionList(data) {
        this.reqPendingList = data;
        setTimeout("calculateTableTotal('tblPendingList')", 500);
    }
    getApprovedRequisitionList(BillGroupName) {
        this.inventoryService.getAdvanceRequisitionList(BillGroupName, 1)
            .subscribe(data => this.setApprovedRequisitionList(data), error => AlertMessage.setErrorMessage(error));
    }
    setApprovedRequisitionList(data) {
        this.reqApprovedList = data;
        setTimeout("calculateTableTotal('tblApprovedList')", 500);
    }
    //////////////////////////
    loadOrderList(item) {
        this.POID = '';
        this.supplier = '';
        this.subject = '';
        this.POAmount = 0;
        this.AdvancePercent = 0;
        this.AdvancePayment = 0;
        this.Date = '';
        this.Remarks = '';
        this.selectedBillGroupID = item.ID;
        this.selectedBillGroupName = item.BillGroupName;
        for (var x = 0; x < this.BillGroupList.length; x++) {
            this.BillGroupList[x]['IsSelected'] = false;
        }
        for (var x = 0; x < this.BillGroupList.length; x++) {
            if (this.BillGroupList[x].ID == this.selectedBillGroupID) {
                this.BillGroupList[x]['IsSelected'] = true;
            }
        }
        if (this.tabPending)
            this.getPendingRequisitionList(this.selectedBillGroupName);
        else if (this.tabApproved)
            this.getApprovedRequisitionList(this.selectedBillGroupName);
    }
    //////////////////////////////////////
    openRightpanel(item) {
        this.rightPanelOpen = true;
        this.POID = item.POID;
        this.supplier = item.SupplierName;
        this.subject = item.Subject;
        this.POAmount = item.POAmount;
        this.AdvancePercent = item.AdvancePercent;
        this.AdvancePayment = item.AdvancePaymentAmount;
        this.Date = item.AdvanceRequestedOn;
        this.Remarks = '';
    }
    approveAdvanceRequisition() {
        this.inventoryService.approveAdvanceRequisition(this.POID, this.user['employeeid'], this.Remarks)
            .subscribe(response => this.setSaveSuccess(response), error => AlertMessage.setErrorMessage(error));
    }
    setSaveSuccess(response) {
        AlertMessage.setSuccessMessage(response);
        this.rightPanelOpen = false;
        this.loadPendingTab();
    }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
    IsNewData(ApprovedOn) {
        return Library.isNewData(ApprovedOn);
    }
};
AdvanceRequisitionApproval = __decorate([
    Component({
        templateUrl: 'AdvanceRequisitionApproval.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, InventoryService, UserService])
], AdvanceRequisitionApproval);
export { AdvanceRequisitionApproval };
// End of main class
//# sourceMappingURL=AdvanceRequisitionApproval.js.map