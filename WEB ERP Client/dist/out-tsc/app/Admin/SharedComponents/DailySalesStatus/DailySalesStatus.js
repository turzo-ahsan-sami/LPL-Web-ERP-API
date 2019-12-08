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
//Service
import { UserService } from '../../../services/user.service';
import { SalesAnalysisService } from '../../../services/salesAnalysis.service';
import { SalesSearchService } from '../../../services/salesSearch.service';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let DailySalesStatus = class DailySalesStatus {
    constructor(userService, salesSearch, salesService, authGuard) {
        this.userService = userService;
        this.salesSearch = salesSearch;
        this.salesService = salesService;
        this.authGuard = authGuard;
        this.salesReport = [];
    }
    ngOnInit() {
        this.user = this.userService.getLoggedUser();
        if (this.user.locationlevel == "" || this.user.locationlevel == "OA" || this.user.locationlevel == "ZM" || this.user['employeeid'] == "LPL02913")
            this.getDailySearchStatus();
    }
    getDailySearchStatus() {
        this.salesSearch.getDailySearchStatus()
            .subscribe(data => this.setReport(data), error => this.authGuard.setErrorMessage(error));
    }
    setReport(data) {
        this.dailySales = data;
        for (var x = 0; x < 7; x++) {
            var day = moment().subtract(x, 'day').format('YYYY-MM-DD') + "T00:00:00";
            //if(moment().subtract(x,'day').format('ddd')=="Fri") break;
            var sales = Library.setDataFilter(this.dailySales, "InvoiceDate", day);
            var totalSales = 0;
            if (sales != null && sales.length > 0)
                totalSales = Library.valueDouble(sales[0]['TotalSales']);
            var item = {
                ReportDate: moment().subtract(x, 'day').format('YYYY-MM-DD'),
                TotalSales: totalSales
            };
            this.salesReport.push(item);
        }
    }
};
DailySalesStatus = __decorate([
    Component({
        templateUrl: 'DailySalesStatus.html',
        selector: 'DailySalesStatus'
    }),
    __metadata("design:paramtypes", [UserService, SalesSearchService, SalesAnalysisService, AuthGuard])
], DailySalesStatus);
export { DailySalesStatus };
//# sourceMappingURL=DailySalesStatus.js.map