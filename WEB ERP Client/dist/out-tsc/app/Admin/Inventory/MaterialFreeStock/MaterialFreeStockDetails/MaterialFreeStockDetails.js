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
import { Common } from "../../../../library/common";
import { AlertMessage } from "../../../../library/AlertMessage";
//Service
import { InventoryService } from "../../../../services/inventory.service";
let MaterialFreeStockDetails = class MaterialFreeStockDetails {
    constructor(planningService) {
        this.planningService = planningService;
        this.totalStandardQuantity = 0;
        this.totalBookingQuantity = 0;
    }
    ngOnInit() {
        AlertMessage.clear();
        this.getProductMaterial(this.material);
    }
    getProductMaterial(material) {
        this.planningService.getMaterialProductList(material.MaterialCode)
            .subscribe(data => this.setProductMaterialReport(data), error => AlertMessage.setErrorMessage(error));
    }
    setProductMaterialReport(data) {
        this.products = data;
        this.totalStandardQuantity = 0;
        this.totalBookingQuantity = 0;
        for (var x = 0; x < this.products.length; x++) {
            this.totalStandardQuantity += this.products[x].StandardQuantity;
            this.totalBookingQuantity += this.products[x].BookingQuantity;
        }
    }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
};
__decorate([
    Input(),
    __metadata("design:type", Object)
], MaterialFreeStockDetails.prototype, "material", void 0);
MaterialFreeStockDetails = __decorate([
    Component({
        selector: 'MaterialFreeStockDetails',
        templateUrl: 'MaterialFreeStockDetails.html'
    }),
    __metadata("design:paramtypes", [InventoryService])
], MaterialFreeStockDetails);
export { MaterialFreeStockDetails };
//# sourceMappingURL=MaterialFreeStockDetails.js.map