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
import { ProductService } from "../../../services/product.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
import { AuthorizedUser } from '../../../library/AuthorizedUser';
let ProductSampleInformation = class ProductSampleInformation {
    constructor(authGuard, productService, userService) {
        this.authGuard = authGuard;
        this.productService = productService;
        this.userService = userService;
        this.printDate = moment().format('DD MMM, YY');
        this.selectedProduct = null;
        this.productMaterialDetails = [];
        this.hasMaterialProfileAuth = false;
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.hasMaterialProfileAuth = AuthorizedUser.isItLogin(this.user) || AuthorizedUser.isPMDDepartment(this.user) || AuthorizedUser.isSupplyChainEmployee(this.user);
        this.getProductMapping();
    }
    getProductMapping() {
        this.selectedProduct = null;
        this.productService.getProductMapping()
            .subscribe(data => this.setReport(data), error => AlertMessage.setErrorMessage(error));
    }
    setReport(data) {
        this.products = data;
        for (let item of this.products) {
            item['ProductType'] = item['ProductType'].split(' ')[2];
        }
        Common.setGroupRow(this.products, 'BrandName');
    }
    IsNewData(TP, ProductType) {
        if (Library.isNullOrEmpty(TP) && ProductType.toLowerCase() == 'commercial')
            return true;
        return false;
    }
    // product materials
    loadProductMaterials(item) {
        this.productMaterialDetails = [];
        this.selectedProduct = item;
        this.productService.getMaterialList(this.selectedProduct.ProductID)
            .subscribe(data => this.setProductMaterials(data), error => AlertMessage.setErrorMessage(error));
    }
    setProductMaterials(data) {
        this.productMaterialDetails = data;
    }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
};
ProductSampleInformation = __decorate([
    Component({
        templateUrl: 'ProductSampleInformation.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, ProductService, UserService])
], ProductSampleInformation);
export { ProductSampleInformation };
//# sourceMappingURL=ProductSampleInformation.js.map