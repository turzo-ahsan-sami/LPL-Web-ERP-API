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
import { MaterialService } from "../../../services/material.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let MaterialFreeStock = class MaterialFreeStock {
    constructor(authGuard, materialService, inventoryService, userService) {
        this.authGuard = authGuard;
        this.materialService = materialService;
        this.inventoryService = inventoryService;
        this.userService = userService;
        this.materialName = "";
        this.minBatchFailed = 0;
        this.showFilter = false;
        this.selectedMaterialType = "All";
        this.selectedCategory = "All";
        this.selectedSourceType = "All";
        this.allSourceType = [];
        this.allMaterialType = [];
        this.allCategory = [];
        this.subReportName = "";
        this.ProfileMaterial = null;
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.getMaterialTypes();
        this.getMaterialCategories();
        this.getMaterialFreeStock();
    }
    getMaterialTypes() {
        this.materialService.getMaterialTypes()
            .subscribe(data => this.setMaterialTypes(data), error => AlertMessage.setErrorMessage(error));
    }
    setMaterialTypes(data) {
        this.materialTypes = data;
        for (let item of this.materialTypes) {
            item['IsSelected'] = false;
        }
    }
    getMaterialCategories() {
        this.materialService.getMaterialCategories()
            .subscribe(data => this.setMaterialCategories(data), error => AlertMessage.setErrorMessage(error));
    }
    setMaterialCategories(data) {
        this.materialCategories = data;
        for (let item of this.materialCategories) {
            item['IsSelected'] = false;
        }
    }
    getMaterialFreeStock() {
        AlertMessage.clear();
        this.inventoryService.getMaterialStockDetails()
            .subscribe(data => this.setMaterialFreeStock(data), error => AlertMessage.setErrorMessage(error));
    }
    setMaterialFreeStock(data) {
        this.filteredMaterials = JSON.parse(JSON.stringify(data));
        this.materials = JSON.parse(JSON.stringify(data));
        this.AllMaterials = JSON.parse(JSON.stringify(data));
    }
    sortArray(Data, fieldName) {
        Data = Library.sortArray(Data, fieldName);
    }
    showMaterials(material, index) {
        this.materials[index].IsOpen = !this.materials[index].IsOpen;
    }
    ////////////////////////////// Filters ////////////////////////
    displayFilter() {
        this.showFilter = !this.showFilter;
        this.filteredMaterials = JSON.parse(JSON.stringify(this.AllMaterials));
    }
    FilterBySourceType(sourcetype) {
        this.selectedSourceType = sourcetype;
        this.FILTER();
    }
    FilterByMaterialType(materialtype, index) {
        for (let item of this.materialTypes) {
            item['IsSelected'] = false;
        }
        if (index != -1)
            this.materialTypes[index]['IsSelected'] = true;
        this.selectedMaterialType = materialtype;
        this.FILTER();
    }
    FilterByCategory(category, index) {
        for (let item of this.materialCategories) {
            item['IsSelected'] = false;
        }
        if (index != -1)
            this.materialCategories[index]['IsSelected'] = true;
        this.selectedCategory = category;
        this.FILTER();
    }
    FILTER() {
        this.AllMaterialsTemp = this.AllMaterials;
        if (this.selectedSourceType == 'All' && this.selectedMaterialType == 'All' && this.selectedCategory == 'All') {
            this.filteredMaterials = this.AllMaterialsTemp;
        }
        else if (this.selectedSourceType != 'All' && this.selectedMaterialType == 'All' && this.selectedCategory == 'All') {
            this.filteredMaterials = this.AllMaterialsTemp.filter(r => r.SourceType == this.selectedSourceType);
        }
        else if (this.selectedSourceType == 'All' && this.selectedMaterialType != 'All' && this.selectedCategory == 'All') {
            this.filteredMaterials = this.AllMaterialsTemp.filter(r => r.MaterialType == this.selectedMaterialType);
        }
        else if (this.selectedSourceType == 'All' && this.selectedMaterialType == 'All' && this.selectedCategory != 'All') {
            this.filteredMaterials = this.AllMaterialsTemp.filter(r => r.MaterialCategory == this.selectedCategory);
        }
        else if (this.selectedSourceType != 'All' && this.selectedMaterialType != 'All' && this.selectedCategory == 'All') {
            this.filteredMaterials = this.AllMaterialsTemp.filter(r => (r.SourceType == this.selectedSourceType) && (r.MaterialType == this.selectedMaterialType));
        }
        else if (this.selectedSourceType != 'All' && this.selectedMaterialType == 'All' && this.selectedCategory != 'All') {
            this.filteredMaterials = this.AllMaterialsTemp.filter(r => (r.SourceType == this.selectedSourceType) && (r.MaterialCategory == this.selectedCategory));
        }
        else if (this.selectedSourceType == 'All' && this.selectedMaterialType != 'All' && this.selectedCategory != 'All') {
            this.filteredMaterials = this.AllMaterialsTemp.filter(r => (r.MaterialCategory == this.selectedCategory) && (r.MaterialType == this.selectedMaterialType));
        }
        else if (this.selectedSourceType != 'All' && this.selectedMaterialType != 'All' && this.selectedCategory != 'All') {
            this.filteredMaterials = this.AllMaterialsTemp.filter(r => (r.SourceType == this.selectedSourceType) && (r.MaterialType == this.selectedMaterialType) && (r.MaterialCategory == this.selectedCategory));
        }
        this.materials = this.filteredMaterials;
    }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
};
MaterialFreeStock = __decorate([
    Component({
        templateUrl: 'MaterialFreeStock.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, MaterialService, InventoryService, UserService])
], MaterialFreeStock);
export { MaterialFreeStock };
//# sourceMappingURL=MaterialFreeStock.js.map