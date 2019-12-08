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
import { AlertMessage } from "../../../library/AlertMessage";
import { Common } from "../../../library/common";
//Service
import { UserService } from '../../../services/user.service';
import { InventoryService } from "../../../services/inventory.service";
import { MaterialService } from "../../../services/material.service";
import { SupplierService } from "../../../services/supplier.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let ProformaInvoice = class ProformaInvoice {
    constructor(authGuard, userService, inventoryService, materialService, supplierService) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.inventoryService = inventoryService;
        this.materialService = materialService;
        this.supplierService = supplierService;
        this.PICode = "";
        this.SelectedPI = null;
    }
    ngOnInit() {
        setTimeout("showLoader()", 100);
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        console.log(this.PICode);
        setTimeout("initJS()", 100);
    }
    closePanel() {
        AlertMessage.ClosePanelCode = "PI";
    }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
};
__decorate([
    Input(),
    __metadata("design:type", String)
], ProformaInvoice.prototype, "PICode", void 0);
ProformaInvoice = __decorate([
    Component({
        selector: 'ProformaInvoice',
        templateUrl: 'ProformaInvoice.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, InventoryService, MaterialService, SupplierService])
], ProformaInvoice);
export { ProformaInvoice };
//# sourceMappingURL=ProformaInvoice.js.map