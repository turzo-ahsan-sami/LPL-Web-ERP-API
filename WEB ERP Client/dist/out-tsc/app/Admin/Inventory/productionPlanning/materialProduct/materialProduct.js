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
import { Library } from "../../../../library/library";
import { Common } from "../../../../library/common";
import { AlertMessage } from "../../../../library/AlertMessage";
import { ProductionPlanningService } from "../../../../services/productionPlanning.service";
let MaterialProduct = class MaterialProduct {
    constructor(planningService) {
        this.planningService = planningService;
        this.totalAmount = 0;
        this.allProductRequiredBatchQuantity = 0;
        this.allProductBookingQuantity = 0;
        this.ActualFreeStock = 0;
        this.AvailableQuantity = 0;
        this.twoMonthAgoMonthName = "";
        this.lastMonthName = "";
        this.nextMonthName = "";
        this.nextNextMonthName = "";
        this.currentMonthName = "";
        this.Month1Name = "";
        this.Month2Name = "";
        this.Month3Name = "";
        this.Month4Name = "";
        this.Month5Name = "";
        this.Month6Name = "";
    }
    ngOnInit() {
        this.twoMonthAgoMonthName = Library.getFullMonthName(Library.currentMonthNumber() - 2).substr(0, 3);
        this.lastMonthName = Library.getFullMonthName(Library.currentMonthNumber() - 1).substr(0, 3);
        this.currentMonthName = Library.getFullMonthName(Library.currentMonthNumber()).substr(0, 3);
        this.nextMonthName = Library.getFullMonthName(Library.currentMonthNumber() + 1).substr(0, 3);
        this.nextNextMonthName = Library.getFullMonthName(Library.currentMonthNumber() + 2).substr(0, 3);
        this.Month1Name = Library.getFullMonthName(Library.currentMonthNumber()).substr(0, 3);
        this.Month2Name = Library.getFullMonthName(Library.currentMonthNumber() + 1).substr(0, 3);
        this.Month3Name = Library.getFullMonthName(Library.currentMonthNumber() + 2).substr(0, 3);
        this.Month4Name = Library.getFullMonthName(Library.currentMonthNumber() + 3).substr(0, 3);
        this.Month5Name = Library.getFullMonthName(Library.currentMonthNumber() + 4).substr(0, 3);
        this.Month6Name = Library.getFullMonthName(Library.currentMonthNumber() + 5).substr(0, 3);
        this.filteredProducts = this.RootProducts;
        this.getProductMaterial();
        this.getMaterialPurchaseHistory();
    }
    ngOnChanges(changes) {
        if (this.products != null)
            this.updateFilteredProducts();
    }
    getProductMaterial() {
        this.planningService.getMaterialProductList(this.MaterialCode)
            .subscribe(data => this.setProductMaterialReport(data), error => AlertMessage.setErrorMessage(error));
    }
    getMaterialPurchaseHistory() {
        this.planningService.getMaterialPurchaseHistory(this.MaterialCode)
            .subscribe(data => this.materialPurchaseHistory = (data), error => AlertMessage.setErrorMessage(error));
    }
    setProductMaterialReport(data) {
        this.products = data;
        this.updateFilteredProducts();
    }
    updateFilteredProducts() {
        this.filteredProducts = [];
        this.allProductRequiredBatchQuantity = this.ActualFreeStock = this.allProductBookingQuantity = this.AvailableQuantity = 0;
        for (var x = 0; x < this.products.length; x++) {
            this.allProductBookingQuantity += Library.valueDouble(this.products[x]['BookingQuantity']);
            var p = this.RootProducts.filter(p => p.ProductID == this.products[x]['ID']);
            if (p != null && p != undefined && p.length > 0) {
                this.allProductRequiredBatchQuantity += Library.valueDouble(p[0]['NoOfBatchRequired']) * Library.valueDouble(this.products[x]['StandardQuantity']);
                this.filteredProducts.push(p[0]);
            }
        }
        this.ActualFreeStock = (this.MaterialFreeStock + this.QuarantineQuantity) - this.allProductBookingQuantity;
        this.AvailableQuantity = (this.ActualFreeStock) - this.allProductRequiredBatchQuantity;
    }
    getBatchRequiredQuantity(productID, StandardQuantity) {
        var p = this.RootProducts.filter(p => p.ProductID == productID);
        if (p != null && p != undefined && p.length > 0)
            return Library.valueDouble(p[0]['NoOfBatchRequired']) * Library.valueDouble(StandardQuantity);
        else
            return 0;
    }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
    getMaterialSpecs(material) {
        var materialSpec = "";
        if (Library.isNullOrEmpty(material.MaterialCode))
            return '';
        materialSpec += material.MaterialCode + " ";
        if (!Library.isNullOrEmpty(material.VersionNo))
            materialSpec += "| Ver. " + material.VersionNo + " ";
        if (!Library.isNullOrEmpty(material.MaterialGrade))
            materialSpec += "| Gr. " + material.MaterialGrade + " ";
        if (!Library.isNullOrEmpty(material.ModeOfShipment))
            materialSpec += "| MoS. " + material.ModeOfShipment + " ";
        if (!Library.isNullOrEmpty(material.Source))
            materialSpec += "| Src. " + material.Source + " ";
        if (!Library.isNullOrEmpty(material.DeliveryMode))
            materialSpec += "| Del Mode. " + material.DeliveryMode + " ";
        if (!Library.isNullOrEmpty(material.UOM))
            materialSpec += "| UOM. " + material.UOM + " ";
        return materialSpec;
    }
};
__decorate([
    Input(),
    __metadata("design:type", String)
], MaterialProduct.prototype, "MaterialCode", void 0);
__decorate([
    Input(),
    __metadata("design:type", String)
], MaterialProduct.prototype, "MaterialName", void 0);
__decorate([
    Input(),
    __metadata("design:type", Number)
], MaterialProduct.prototype, "MaterialFreeStock", void 0);
__decorate([
    Input(),
    __metadata("design:type", Number)
], MaterialProduct.prototype, "RequisitionQuantity", void 0);
__decorate([
    Input(),
    __metadata("design:type", Number)
], MaterialProduct.prototype, "QuarantineQuantity", void 0);
__decorate([
    Input(),
    __metadata("design:type", Array)
], MaterialProduct.prototype, "RootProducts", void 0);
__decorate([
    Input(),
    __metadata("design:type", Number)
], MaterialProduct.prototype, "NoRequiredBatch", void 0);
MaterialProduct = __decorate([
    Component({
        selector: 'MaterialProduct',
        templateUrl: 'materialProduct.html'
    }),
    __metadata("design:paramtypes", [ProductionPlanningService])
], MaterialProduct);
export { MaterialProduct };
//# sourceMappingURL=materialProduct.js.map