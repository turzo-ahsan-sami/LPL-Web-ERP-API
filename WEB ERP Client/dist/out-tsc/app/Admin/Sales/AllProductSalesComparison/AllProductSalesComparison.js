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
import { FormBuilder } from '@angular/forms';
//Service
import { UserService } from '../../../services/user.service';
import { SalesDashboardService } from '../../../services/SalesDashboard.service';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
let AllProductSalesComparison = class AllProductSalesComparison {
    constructor(fb, authGuard, userService, dashboardService) {
        this.fb = fb;
        this.authGuard = authGuard;
        this.userService = userService;
        this.dashboardService = dashboardService;
        this.chartValues = "";
        this.OrderBy = 0;
        this.currMonth = "";
        this.prevMonth = "";
    }
    ngOnInit() {
        this.user = this.userService.getLoggedUser();
        this.currMonth = Library.getCurrentMonthName();
        this.prevMonth = Library.getPreviousMonthName();
        this.loadTopSellingProducts(3);
    }
    loadTopSellingProducts(orderby) {
        this.OrderBy = orderby;
        this.dashboardService.loadTopSellingProducts(orderby)
            .subscribe(data => this.setReport(data), error => AlertMessage.Error = error);
    }
    setReport(data) {
        this.topSellingProducts = data;
        this.chartValues = "";
        if (this.OrderBy == 3) {
            for (var x = 0; x < this.topSellingProducts.length; x++) {
                this.topSellingProducts[x]['Growth'] = this.getGrowth(this.topSellingProducts[x]['TotalSales'], this.topSellingProducts[x]['LastMonthSales']);
                this.chartValues += this.topSellingProducts[x]['ProductName'].replace(',', ' ') + "," + this.topSellingProducts[x]['TotalSales'] + "," + this.topSellingProducts[x]['LastMonthSales'] + ";";
            }
        }
        else {
            for (var x = 0; x < this.topSellingProducts.length; x++) {
                this.topSellingProducts[x]['Growth'] = this.getGrowth(this.topSellingProducts[x]['TotalQuantity'], this.topSellingProducts[x]['LastMonthQuantity']);
                this.chartValues += this.topSellingProducts[x]['ProductName'].replace(',', ' ') + "," + this.topSellingProducts[x]['TotalQuantity'] + "," + this.topSellingProducts[x]['LastMonthQuantity'] + ";";
            }
        }
        setTimeout("showTopProductsChart('Product Selling Comparison', 3500,700,92)", 200);
    }
    getGrowth(TotalSales, LastMonthSales) {
        return Library.getGrowth(TotalSales, LastMonthSales);
    }
};
AllProductSalesComparison = __decorate([
    Component({
        templateUrl: 'AllProductSalesComparison.html'
    }),
    __metadata("design:paramtypes", [FormBuilder, AuthGuard, UserService, SalesDashboardService])
], AllProductSalesComparison);
export { AllProductSalesComparison };
//# sourceMappingURL=AllProductSalesComparison.js.map