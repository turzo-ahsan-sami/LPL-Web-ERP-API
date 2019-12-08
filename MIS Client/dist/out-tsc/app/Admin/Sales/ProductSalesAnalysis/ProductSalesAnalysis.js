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
import { AlertMessage } from "../../../library/AlertMessage";
//Service
import { UserService } from '../../../services/user.service';
import { SalesService } from '../../../services/Sales.service';
import { ProductService } from '../../../services/product.service';
import { SalesSearchService } from '../../../services/salesSearch.service';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let ProductSalesAnalysis = class ProductSalesAnalysis {
    constructor(authGuard, userService, productService, salesSearch, salesService) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.productService = productService;
        this.salesSearch = salesSearch;
        this.salesService = salesService;
        this.Products = [];
        this.DepoSales = [];
        this.InProcessQuantity = 0;
        this.InReleaseQuantity = 0;
        this.TotalFreeStock = 0;
    }
    ngOnInit() {
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.getProducts();
    }
    getProducts() {
        this.productService.getProductList()
            .subscribe(data => this.Products = (data), error => AlertMessage.Error = error);
    }
    loadProductReport(product) {
        this.selectedProduct = product;
        this.productService.getProductAnalysis(this.selectedProduct)
            .subscribe(data => this.setReport(data), error => AlertMessage.Error = error);
    }
    setReport(Data) {
        console.log(Data);
        this.DepoSales = Data['DepoSales'];
        this.TotalFreeStock = Library.getTotalValue(this.DepoSales, "ClosingQuantity");
        this.InProcessQuantity = Library.valueInt(Data['InRelease'][0]['BatchOutputInProcess']);
        this.InReleaseQuantity = Library.valueInt(Data['InRelease'][0]['BatchInReleaseOutput']);
    }
};
ProductSalesAnalysis = __decorate([
    Component({
        templateUrl: 'ProductSalesAnalysis.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, ProductService, SalesSearchService, SalesService])
], ProductSalesAnalysis);
export { ProductSalesAnalysis };
//# sourceMappingURL=ProductSalesAnalysis.js.map