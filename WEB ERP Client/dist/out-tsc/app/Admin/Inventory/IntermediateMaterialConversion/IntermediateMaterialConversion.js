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
import { AlertMessage } from "../../../library/AlertMessage";
import { Common } from "../../../library/common";
//Service
import { UserService } from '../../../services/user.service';
import { DashboardService } from '../../../services/dashboard.service';
import { MISService } from '../../../services/mis.service';
import { InventoryService } from '../../../services/inventory.service';
import { MaterialService } from '../../../services/material.service';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let IntermediateMaterialConversion = class IntermediateMaterialConversion {
    constructor(authGuard, userService, dashboardService, misService, inventoryService, materialService) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.dashboardService = dashboardService;
        this.misService = misService;
        this.inventoryService = inventoryService;
        this.materialService = materialService;
        this.ProductionLocationID = "";
        this.MaterialConversionList = [];
        this.MaterialFrom = [];
        this.MaterialTo = [];
        this.searchMaterialFrom = "";
        this.searchMaterialTo = "";
        this.selectedMaterialCodesFrom = "";
        this.selectedMaterialCodesTo = "";
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.MaterialConversionList = [];
        this.getIntermediateMaterialConversionList();
    }
    getIntermediateMaterialConversionList() {
        this.MaterialConversionList = [];
        this.materialService.getIntermediateMaterialConversionList().subscribe(data => this.setIntermediateMaterialConversionList(data), error => AlertMessage.setErrorMessage(error));
    }
    setIntermediateMaterialConversionList(data) {
        this.MaterialConversionList = data;
        var productionLocation = "";
        for (var x = 0; x < this.MaterialConversionList.length; x++) {
            if (this.MaterialConversionList[x]['LocationName'] != productionLocation)
                productionLocation = this.MaterialConversionList[x]['LocationName'];
            else
                this.MaterialConversionList[x]['LocationName'] = "";
        }
    }
    createNewMaterialConversion() {
        this.ProductionLocationID = "";
        this.getMaterialList();
    }
    getMaterialList() {
        this.MaterialFrom = [];
        this.MaterialTo = [];
        this.materialService.getMaterialList("0").subscribe(data => this.setMaterialList(data), error => AlertMessage.setErrorMessage(error));
    }
    setMaterialList(data) {
        for (var x = 0; x < data.length; x++)
            data[x]['IsSelected'] = false;
        this.MaterialFrom = JSON.parse(JSON.stringify(data));
        this.MaterialTo = JSON.parse(JSON.stringify(data));
    }
    setProductionLocation(productionLocation) {
        if (productionLocation == 'Cepha')
            this.ProductionLocationID = '1';
        else if (productionLocation == 'General')
            this.ProductionLocationID = '2';
    }
    selectMaterialsFrom(selectedMaterial) {
        this.selectedMaterialCodesFrom = "";
        for (var x = 0; x < this.MaterialFrom.length; x++) {
            if (this.MaterialFrom[x]['MaterialCode'] == selectedMaterial.MaterialCode) {
                this.MaterialFrom[x]['IsSelected'] = !this.MaterialFrom[x]['IsSelected'];
            }
            if (this.MaterialFrom[x]['IsSelected']) {
                this.selectedMaterialCodesFrom += this.MaterialFrom[x]['MaterialCode'] + ";";
            }
        }
    }
    selectMaterialsTo(selectedMaterial) {
        this.selectedMaterialCodesTo = "";
        for (var x = 0; x < this.MaterialTo.length; x++) {
            if (this.MaterialTo[x]['MaterialCode'] == selectedMaterial.MaterialCode) {
                this.MaterialTo[x]['IsSelected'] = !this.MaterialTo[x]['IsSelected'];
            }
            if (this.MaterialTo[x]['IsSelected']) {
                this.selectedMaterialCodesTo += this.MaterialTo[x]['MaterialCode'] + ";";
            }
        }
    }
    saveNewMaterialConversion() {
        AlertMessage.clear();
        if (this.selectedMaterialCodesFrom == "" || this.selectedMaterialCodesTo == "" || this.ProductionLocationID == "") {
            AlertMessage.Warning = "Must Select production Location & Materials From & Materials To";
        }
        else {
            this.materialService.saveNewMaterialConversion(this.ProductionLocationID, this.selectedMaterialCodesFrom, this.selectedMaterialCodesTo)
                .subscribe(res => this.setSaveSuccess(res, "Successfully Saved"), error => AlertMessage.setErrorMessage(error));
        }
    }
    setSaveSuccess(res, message) {
        AlertMessage.setSuccessMessage();
        setTimeout(() => {
            AlertMessage.clear();
            this.clearSelection();
            this.getIntermediateMaterialConversionList();
        }, 2000);
    }
    clearSelection() {
        this.selectedMaterialCodesFrom = "";
        this.selectedMaterialCodesTo = "";
        this.MaterialFrom = [];
        this.MaterialTo = [];
    }
    deleteConvertedMaterials(item) {
        this.materialService.deleteConvertedMaterials(item.ID)
            .subscribe(res => this.setSaveSuccess(res, "Successfully Deleted"), error => AlertMessage.setErrorMessage(error));
    }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
};
IntermediateMaterialConversion = __decorate([
    Component({
        templateUrl: 'IntermediateMaterialConversion.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, DashboardService, MISService, InventoryService, MaterialService])
], IntermediateMaterialConversion);
export { IntermediateMaterialConversion };
//# sourceMappingURL=IntermediateMaterialConversion.js.map