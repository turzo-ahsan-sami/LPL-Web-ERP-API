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
import { Router } from '@angular/router';
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
import { Common } from "../../../library/common";
import { AuthorizedUser } from "../../../library/AuthorizedUser";
//Service
import { UserService } from '../../../services/user.service';
import { InventoryService } from "../../../services/inventory.service";
import { MaterialService } from "../../../services/material.service";
import { SupplierService } from "../../../services/supplier.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let SupplierProfile = class SupplierProfile {
    constructor(authGuard, router, userService, inventoryService, materialService, supplierService) {
        this.authGuard = authGuard;
        this.router = router;
        this.userService = userService;
        this.inventoryService = inventoryService;
        this.materialService = materialService;
        this.supplierService = supplierService;
        this.SupplierCode = "";
        this.purchaseHistory = [];
        this.pendingBills = [];
        this.settledBills = [];
        this.hasEditAuth = false;
        this.isEdit = false;
        this.supplier_contact = "";
        this.supplier_phone = "";
        this.supplier_email = "";
        this.supplier_fax = "";
        this.supplier_address = "";
    }
    ngOnInit() {
        setTimeout("showLoader()", 100);
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.hasEditAuth = AuthorizedUser.isSupplyChainEmployee(this.user);
        this.purchaseHistory = [];
        this.pendingBills = [];
        this.settledBills = [];
        this.supplierDetails = "";
        this.getSupplierProfile();
        setTimeout("initJS()", 100);
    }
    getSupplierProfile() {
        this.purchaseHistory = [];
        this.pendingBills = [];
        this.settledBills = [];
        this.supplierDetails = "";
        if (Library.isNullOrEmpty(this.SupplierCode)) {
            setTimeout("hideLoader()", 100);
            AlertMessage.Warning = "Invalid supplier";
            return;
        }
        this.supplierService.getSupplierProfile(this.SupplierCode)
            .subscribe(data => this.setSupplierProfile(data), error => AlertMessage.Error = error);
    }
    setSupplierProfile(data) {
        this.pendingBills = data['pendingBills'];
        this.purchaseHistory = data['purchaseHistory'];
        this.settledBills = data['settledBills'];
        this.supplierDetails = data['supplierInfo'];
        if (this.purchaseHistory) {
            this.sortPurchaseHistory('MaterialCode');
            var materialcode = "";
            for (var x = 0; x < Library.getLength(this.purchaseHistory); x++) {
                if (this.purchaseHistory[x]['MaterialCode'] != materialcode)
                    materialcode = this.purchaseHistory[x]['MaterialCode'];
                else
                    this.purchaseHistory[x]['MaterialCode'] = this.purchaseHistory[x]['MaterialName'] = "";
            }
        }
        if (Library.getLength(this.pendingBills) > 0) {
            this.pendingBills[0]['BillAmountTotal'] = Common.calculateTotal(this.pendingBills, 'TotalBillAmount');
            this.pendingBills[0]['DueTotal'] = Common.calculateTotal(this.pendingBills, 'TotalDue');
            this.pendingBills[0]['PaidTotal'] = Common.calculateTotal(this.pendingBills, 'TotalPaid');
            this.pendingBills[0]['CarryingChargeTotal'] = Common.calculateTotal(this.pendingBills, 'CarryingCharge');
            this.pendingBills[0]['LoadingChargeTotal'] = Common.calculateTotal(this.pendingBills, 'LoadingCharge');
            this.pendingBills[0]['OtherChargeTotal'] = Common.calculateTotal(this.pendingBills, 'OtherCharge');
        }
        if (Library.getLength(this.settledBills) > 0) {
            this.settledBills[0]['BillAmountTotal'] = Common.calculateTotal(this.settledBills, 'TotalBillAmount');
            this.settledBills[0]['DueTotal'] = Common.calculateTotal(this.settledBills, 'TotalDue');
            this.settledBills[0]['PaidTotal'] = Common.calculateTotal(this.settledBills, 'TotalPaid');
            this.settledBills[0]['CarryingChargeTotal'] = Common.calculateTotal(this.settledBills, 'CarryingCharge');
            this.settledBills[0]['LoadingChargeTotal'] = Common.calculateTotal(this.settledBills, 'LoadingCharge');
            this.settledBills[0]['OtherChargeTotal'] = Common.calculateTotal(this.settledBills, 'OtherCharge');
        }
        Common.setTagHistory('Supplier', this.supplierDetails.SupplierName, this.SupplierCode);
        setTimeout("initJS()", 100);
        setTimeout("hideLoader()", 100);
    }
    sortPurchaseHistory(filedName) {
        this.purchaseHistory = Library.sortArray(this.purchaseHistory, filedName);
    }
    closeSupplierProfile() {
        this.purchaseHistory = [];
        this.pendingBills = [];
        this.settledBills = [];
        this.supplierDetails = "";
        this.SupplierCode = "";
    }
    editSupplierContact() {
        this.isEdit = !this.isEdit;
        this.supplier_contact = this.supplierDetails.ContactPerson;
        this.supplier_email = this.supplierDetails.Email;
        this.supplier_phone = this.supplierDetails.Phone;
        this.supplier_address = this.supplierDetails.Address;
    }
    updateSupplierContact() {
        this.supplierService.updateSupplierContact(this.supplierDetails.SupplierID, this.supplier_contact, this.supplier_fax, this.supplier_phone, this.supplier_address, this.supplier_email)
            .subscribe(res => this.setUpdateSuccess(), error => AlertMessage.Error = error);
    }
    setUpdateSuccess() {
        AlertMessage.Message = "Successfully Updated";
        setTimeout(() => {
            AlertMessage.Message = "";
            this.closeSupplierProfile();
        }, 1000);
    }
    closePanel() {
        AlertMessage.ClosePanelCode = "SP";
    }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
};
__decorate([
    Input(),
    __metadata("design:type", String)
], SupplierProfile.prototype, "SupplierCode", void 0);
SupplierProfile = __decorate([
    Component({
        selector: 'SupplierProfile',
        templateUrl: 'SupplierProfile.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, Router, UserService, InventoryService,
        MaterialService, SupplierService])
], SupplierProfile);
export { SupplierProfile };
//# sourceMappingURL=SupplierProfile.js.map