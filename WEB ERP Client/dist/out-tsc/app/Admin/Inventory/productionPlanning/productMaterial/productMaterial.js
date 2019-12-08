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
import { Config } from "../../../../config";
import { Library } from "../../../../library/library";
import { Common } from "../../../../library/common";
import { AlertMessage } from "../../../../library/AlertMessage";
//Service
import { ProductionPlanningService } from "../../../../services/productionPlanning.service";
let ProductMaterial = class ProductMaterial {
    constructor(planningService) {
        this.planningService = planningService;
        this.materialName = "";
        this.totalAmount = 0;
        this.subReportName = "";
        this.ProfileMaterial = null;
        this.totalRequisitionQuantity = 0;
        this.totalBookingQuantity = 0;
        this.totalQuarantineQuantity = 0;
        this.totalAvailableQty = 0;
        this.TotalRequiredQuantity = 0;
        this.IntermediateMaterialDetails = [];
    }
    ngOnInit() {
        AlertMessage.clear();
        this.materials = [];
        this.IntermediateMaterialDetails = [];
        this.getProductMaterial();
    }
    getProductMaterial() {
        this.planningService.getProductMaterial(this.ProductID)
            .subscribe(data => this.setProductMaterialReport(data), error => AlertMessage.setErrorMessage(error));
    }
    setProductMaterialReport(data) {
        for (var x = 0; x < data.length; x++) {
            data[x]['TotalRequiredQuantity'] = this.getTotalRequiredQuantity(Library.valueDouble(data[x]['FreeStockQuantity']), Library.valueDouble(data[x]['QuarantineQuantity']), Library.valueDouble(data[x]['BookingQuantity']), (Library.valueDouble(data[x]['Quantity']) * Library.valueDouble(this.NoRequiredBatch)));
        }
        this.materials = data;
        setTimeout("setPopOver()", 100);
    }
    showMaterialProduct(index) {
        this.materials[index].IsOpen = !this.materials[index].IsOpen;
    }
    getTotalRequiredQuantity(FreeStockQuantity, QuarantineQuantity, BookingQuantity, TotalBatchQuantity) {
        return this.TotalRequiredQuantity = ((Library.valueDouble(FreeStockQuantity) + Library.valueDouble(QuarantineQuantity)) - Library.valueDouble(BookingQuantity)) - Library.valueDouble(TotalBatchQuantity);
    }
    getTotalRequiredQuantityInfo(FreeStockQuantity, QuarantineQuantity, BookingQuantity, TotalBatchQuantity) {
        var stock = (Library.valueDouble(FreeStockQuantity) + Library.valueDouble(QuarantineQuantity));
        var avStock = (stock - Library.valueDouble(BookingQuantity));
        var finalVal = avStock - Library.valueDouble(TotalBatchQuantity);
        return "Free Stock Quantity (" + Library.valueDouble(FreeStockQuantity) + ") + Quarantine Quantity (" + Library.valueDouble(QuarantineQuantity) + ") = " + Library.valueDouble(stock) + " - Booking Quantity(" + Library.valueDouble(BookingQuantity) + ") = " + Library.valueDouble(avStock) + " - Batch Quantity(" + Library.valueDouble(TotalBatchQuantity) + ") = " + Library.valueDouble(finalVal);
    }
    getIntermediateMaterialDetails(item) {
        this.SelectedMaterial = item;
        this.planningService.getIntermediateMaterialDetails(this.SelectedMaterial.MaterialCode)
            .subscribe(data => this.IntermediateMaterialDetails = Config.log(data), error => AlertMessage.setErrorMessage(error));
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
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
};
__decorate([
    Input(),
    __metadata("design:type", String)
], ProductMaterial.prototype, "ProductID", void 0);
__decorate([
    Input(),
    __metadata("design:type", String)
], ProductMaterial.prototype, "ProductName", void 0);
__decorate([
    Input(),
    __metadata("design:type", Number)
], ProductMaterial.prototype, "NoRequiredBatch", void 0);
__decorate([
    Input(),
    __metadata("design:type", Array)
], ProductMaterial.prototype, "products", void 0);
ProductMaterial = __decorate([
    Component({
        selector: 'ProductMaterial',
        templateUrl: 'productMaterial.html'
    }),
    __metadata("design:paramtypes", [ProductionPlanningService])
], ProductMaterial);
export { ProductMaterial };
//# sourceMappingURL=productMaterial.js.map