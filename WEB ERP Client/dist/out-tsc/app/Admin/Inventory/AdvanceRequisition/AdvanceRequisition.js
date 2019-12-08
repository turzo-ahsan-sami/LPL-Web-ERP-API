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
let AdvanceRequisition = class AdvanceRequisition {
    constructor(authGuard, inventoryService, userService) {
        this.authGuard = authGuard;
        this.inventoryService = inventoryService;
        this.userService = userService;
        this.tabPurchase = false;
        this.tabAdvance = false;
        this.rightPanelSubjectDetails = false;
        this.AdvancePercent = 0;
        this.AdvancePaymentAmount = 0;
        this.remarks = '';
        this.isUrgent = false;
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.rightPanelSubjectDetails = false;
        this.BillGroupList = null;
        this.tabPurchase = true;
        this.tabAdvance = false;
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
        this.getPurchaseOrderList(this.selectedBillGroupName);
        this.getAdvancedPaymentHistory(this.selectedBillGroupName);
    }
    getPurchaseOrderList(BillGroupName) {
        this.inventoryService.getPurchaseOrderList(BillGroupName)
            .subscribe(data => this.setPurchaseOrderList(data), error => AlertMessage.setErrorMessage(error));
    }
    setPurchaseOrderList(data) {
        this.purchaseOrderList = data;
        setTimeout("calculateTableTotal('divPurchaseOrderList')", 500);
    }
    getAdvancedPaymentHistory(BillGroupName) {
        this.inventoryService.getAdvancedPendingHistory(BillGroupName, -1)
            .subscribe(data => this.setAdvancedPendingHistory(data), error => AlertMessage.setErrorMessage(error));
    }
    setAdvancedPendingHistory(data) {
        this.advancePaymentHistory = data;
        for (var i = 0; i < this.advancePaymentHistory.length; i++) {
            this.advancePaymentHistory[i]['CSAge'] = this.AgeCalculation(this.advancePaymentHistory[i].AdvanceRequestedOn, this.advancePaymentHistory[i].ApprovedOn);
        }
        setTimeout("calculateTableTotal('divAdvancePaymentHistory')", 500);
    }
    AgeCalculation(reqDate, appDate) {
        var today = new Date();
        var date2 = new Date(appDate);
        var timeDiff = Math.ceil((today.getTime() - date2.getTime()) / (1000 * 3600 * 24));
        return timeDiff;
    }
    //////////////////////////////////////////////////////
    loadPurchaseOrder(item) {
        this.rightPanelSubjectDetails = false;
        this.AdvancePaymentAmount = 0;
        this.AdvancePercent = 0;
        this.remarks = "";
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
        if (this.tabPurchase)
            this.getPurchaseOrderList(this.selectedBillGroupName);
        else if (this.tabAdvance)
            this.getAdvancedPaymentHistory(this.selectedBillGroupName);
    }
    ///////////////////////////////////////////////////////////
    advancePaymentOptions(item) {
        this.AdvancePaymentAmount = 0;
        this.AdvancePercent = 0;
        this.remarks = "";
        this.rightPanelSubjectDetails = true;
        this.POAmount = item.BillAmount;
        this.POID = item.POID;
        this.subject = item.Subject;
        this.supplier = item.SupplierName;
        this.supplierid = item.SupplierID;
        this.isUrgent = false;
        this.supplierDetails = null;
        this.inventoryService.getSupplierDetails(this.selectedBillGroupName, this.supplierid)
            .subscribe(data => this.setSupplierDetails(data), error => AlertMessage.setErrorMessage(error));
    }
    setSupplierDetails(data) {
        this.supplierDetails = data;
    }
    calculateAdvancePaymentPercentAmount() {
        if (this.AdvancePercent > 100)
            this.AdvancePercent = 0;
        this.AdvancePaymentAmount = Library.valueDouble(this.POAmount) * (Library.valueDouble(this.AdvancePercent) / 100.00);
    }
    calculatePercentAmount() {
        if (this.AdvancePaymentAmount > this.POAmount)
            this.AdvancePaymentAmount = 0;
        this.AdvancePercent = Library.valueInt((Library.valueDouble(this.AdvancePaymentAmount) / Library.valueDouble(this.POAmount)) * 100.00);
    }
    saveAdvancePayment() {
        this.inventoryService.saveAdvancePayment(this.POID, this.selectedBillGroupID, this.supplierid, this.POAmount, this.AdvancePercent, this.AdvancePaymentAmount, this.remarks, this.user['employeeid'], this.isUrgent)
            .subscribe(response => this.setSaveSuccess(response), error => AlertMessage.setErrorMessage(error));
    }
    setSaveSuccess(response) {
        AlertMessage.setSuccessMessage(response);
        this.rightPanelSubjectDetails = false;
        this.loadPurchaseOrderTab();
    }
    loadPurchaseOrderTab() {
        this.tabPurchase = true;
        this.tabAdvance = false;
        this.getPurchaseOrderList(this.selectedBillGroupName);
    }
    loadAdvancePaymentTab() {
        this.rightPanelSubjectDetails = false;
        this.tabPurchase = false;
        this.tabAdvance = true;
        this.getAdvancedPaymentHistory(this.selectedBillGroupName);
    }
    // Sort 
    sortData(Data, fieldName) {
        Data = Library.sortArray(Data, fieldName);
    }
    IsNewData(ApprovedOn) {
        return Library.isNewData(ApprovedOn);
    }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
};
AdvanceRequisition = __decorate([
    Component({
        templateUrl: 'AdvanceRequisition.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, InventoryService, UserService])
], AdvanceRequisition);
export { AdvanceRequisition };
// end of main class
//# sourceMappingURL=AdvanceRequisition.js.map