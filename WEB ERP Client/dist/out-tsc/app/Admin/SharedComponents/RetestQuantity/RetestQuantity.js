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
//Service
import { UserService } from '../../../services/user.service';
import { InventoryService } from "../../../services/inventory.service";
import { MaterialService } from "../../../services/material.service";
import { SupplierService } from "../../../services/supplier.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let RetestQuantity = class RetestQuantity {
    constructor(authGuard, userService, inventoryService, materialService, supplierService) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.inventoryService = inventoryService;
        this.materialService = materialService;
        this.supplierService = supplierService;
        this.MaterialCode = "";
        this.materialRetestQuantity = [];
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.getRetestQuantityDetails();
    }
    getRetestQuantityDetails() {
        if (Library.isNullOrEmpty(this.MaterialCode))
            return;
        this.materialService.getMaterialRetestQuantityDetails(this.MaterialCode)
            .subscribe(data => this.setRetestQuantityDetails(data), error => AlertMessage.setErrorMessage(error));
    }
    setRetestQuantityDetails(data) {
        this.materialRetestQuantity = data;
    }
    closePanel() {
        AlertMessage.ClosePanelCode = "RetQty";
    }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
};
__decorate([
    Input(),
    __metadata("design:type", String)
], RetestQuantity.prototype, "MaterialCode", void 0);
RetestQuantity = __decorate([
    Component({
        selector: 'RetestQuantity',
        templateUrl: 'RetestQuantity.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, InventoryService, MaterialService, SupplierService])
], RetestQuantity);
export { RetestQuantity };
//# sourceMappingURL=RetestQuantity.js.map