var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable } from '@angular/core';
import 'rxjs/add/operator/map';
import { MasterService } from './masterService';
let MaterialService = class MaterialService {
    constructor(masterService) {
        this.masterService = masterService;
    }
    getMaterialProfile(MaterialCode) { return this.masterService.get("inventory/material/profile/" + MaterialCode); }
    getMaterialPurchaseHistory(MaterialCode) { return this.masterService.get("inventory/material/purchase/history/" + MaterialCode); }
    getMaterialList(MaterialCode) { return this.masterService.get("inventory/material/list/" + MaterialCode); }
    getIntermediateMaterialConversionList() { return this.masterService.get("inventory/intermediate/material/conversion"); }
    getMaterialPurchaseTimeline() { return this.masterService.get("inventory/material/purchase/timeline"); }
    saveNewMaterialConversion(ProductionLocation, MaterialFrom, MaterialTo) {
        return this.masterService.post("inventory/intermediate/material/conversion/save", {
            ProductionLocationID: ProductionLocation,
            MaterialFrom: MaterialFrom,
            MaterialTo: MaterialTo
        });
    }
    deleteConvertedMaterials(MaterialConversionID) { return this.masterService.delete("inventory/intermediate/material/delete/" + MaterialConversionID); }
    getMaterialTypes() { return this.masterService.get("inventory/material/types"); }
    getMaterialCategories() { return this.masterService.get("inventory/material/categories"); }
    updateInventoryMaterial(MaterialCode, MOQ, MSL, MaterialGrade, Source, ShortSpec, Updatedby) {
        return this.masterService.put("inventory/material/update/", {
            MaterialCode: MaterialCode,
            MOQ: MOQ,
            MSL: MSL,
            MaterialGrade: MaterialGrade,
            Source: Source,
            ShortSpec: ShortSpec,
            Updatedby: Updatedby
        });
    }
    getRequisitionReport(RequisitionCode) { return this.masterService.get("inventory/requisition/report/" + RequisitionCode); }
    getMaterialLatestEvents() { return this.masterService.get("inventory/material/latest/events"); }
    getMaterialShortProfile(MaterialCode) { return this.masterService.get("inventory/material/short/profile/" + MaterialCode); }
    getProductMaterialStockAnalysis() { return this.masterService.get("inventory/material/stock/analysis"); }
    getMaterialRequisitionQuantityStatus(MaterialCode) { return this.masterService.get("inventory/material/requisition/status/report/" + MaterialCode); }
    getMaterialRetestQuantityDetails(MaterialCode) { return this.masterService.get("inventory/material/retest/quantity/details/" + MaterialCode); }
};
MaterialService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [MasterService])
], MaterialService);
export { MaterialService };
//# sourceMappingURL=material.service.js.map