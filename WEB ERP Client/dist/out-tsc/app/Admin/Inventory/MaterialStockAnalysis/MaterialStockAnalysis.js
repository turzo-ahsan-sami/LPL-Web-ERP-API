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
import { MaterialService } from "../../../services/material.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let MaterialStockAnalysis = class MaterialStockAnalysis {
    constructor(authGuard, materialService, userService) {
        this.authGuard = authGuard;
        this.materialService = materialService;
        this.userService = userService;
        this.productMaterialStock = [];
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.getProductMaterialStockAnalysis();
    }
    getProductMaterialStockAnalysis() {
        AlertMessage.clear();
        this.productMaterialStock = [];
        this.materialService.getProductMaterialStockAnalysis()
            .subscribe(data => this.productMaterialStock = data, error => AlertMessage.setErrorMessage(error));
    }
    // sort
    sortData(Data, fieldName) { Data = Library.sortArray(Data, fieldName); }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) { Common.setReferenceModule(ModuleName, RefCode); }
};
MaterialStockAnalysis = __decorate([
    Component({
        templateUrl: 'MaterialStockAnalysis.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, MaterialService, UserService])
], MaterialStockAnalysis);
export { MaterialStockAnalysis };
//# sourceMappingURL=MaterialStockAnalysis.js.map