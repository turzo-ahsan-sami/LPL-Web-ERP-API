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
//Service
import { ProductionPlanningService } from "../../../../services/productionPlanning.service";
let ProductMaterialReport = class ProductMaterialReport {
    constructor(planningService) {
        this.planningService = planningService;
        this.materialName = "";
        this.TotalRequiredQuantity = 0;
        this.subReportName = "";
        this.ProfileMaterial = null;
    }
    ngOnInit() {
        AlertMessage.clear();
        this.getProductMaterial();
    }
    getProductMaterial() {
        AlertMessage.clear();
        this.planningService.getProductMaterialReport(this.ProductID, this.DetailsID)
            .subscribe(data => this.setProductMaterialReport(data), error => AlertMessage.setErrorMessage(error));
    }
    setProductMaterialReport(data) {
        this.materials = data;
    }
    getTotalRequiredQuantity(FreeStockQuantity, QuarantineQuantity, BookingQuantity, TotalBatchQuantity) {
        return this.TotalRequiredQuantity = ((Library.valueDouble(FreeStockQuantity) + Library.valueDouble(QuarantineQuantity)) - Library.valueDouble(BookingQuantity)) - Library.valueDouble(TotalBatchQuantity);
    }
    showMaterialProduct(index) {
        this.materials[index].IsOpen = !this.materials[index].IsOpen;
    }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
};
__decorate([
    Input(),
    __metadata("design:type", String)
], ProductMaterialReport.prototype, "DetailsID", void 0);
__decorate([
    Input(),
    __metadata("design:type", String)
], ProductMaterialReport.prototype, "ProductID", void 0);
__decorate([
    Input(),
    __metadata("design:type", String)
], ProductMaterialReport.prototype, "ProductName", void 0);
__decorate([
    Input(),
    __metadata("design:type", Number)
], ProductMaterialReport.prototype, "NoRequiredBatch", void 0);
__decorate([
    Input(),
    __metadata("design:type", Array)
], ProductMaterialReport.prototype, "products", void 0);
ProductMaterialReport = __decorate([
    Component({
        selector: 'ProductMaterialReport',
        templateUrl: 'ProductMaterialReport.html'
    }),
    __metadata("design:paramtypes", [ProductionPlanningService])
], ProductMaterialReport);
export { ProductMaterialReport };
//# sourceMappingURL=ProductMaterialReport.js.map