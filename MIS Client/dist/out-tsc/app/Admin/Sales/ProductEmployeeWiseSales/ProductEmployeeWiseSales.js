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
import { SalesAnalysisService } from '../../../services/salesAnalysis.service';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let ProductEmployeeWiseSales = class ProductEmployeeWiseSales {
    constructor(authGuard, userService, salesService, SalesAnalysis) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.salesService = salesService;
        this.SalesAnalysis = SalesAnalysis;
        this.brandSales = [];
        this.salesForecast = [];
        this.dateFrom = "";
        this.dateTo = "";
        this.currentMonthName = "";
        this.previousMonthName = "";
        this.currMonth = "";
        this.prevMonth = "";
        this.nationalTotal = 0;
        this.isChildInitialized = false;
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.currMonth = moment().subtract(0, 'months').format('MMM,YY');
        this.prevMonth = moment().subtract(1, 'months').format('MMM,YY');
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
    }
    getDatePickerValues(e, status) {
        if (status == 1)
            this.dateFrom = e;
        else if (status == 2)
            this.dateTo = e;
        if (Library.isNullOrEmpty(this.dateFrom) || Library.isNullOrEmpty(this.dateTo))
            return;
        this.loadBrandSalesReport();
        if (this.user.locationlevel == "" || this.user.locationlevel == "OA" || this.user.locationlevel == "ZM")
            this.getSalesNationalForecast();
    }
    clearData() {
        this.brandSales = [];
        this.salesForecast = [];
        this.nationalTotal = 0;
        this.CurrentMonthTotalSales = 0;
    }
    loadBrandSalesReport() {
        this.clearData();
        this.currentMonthName = moment(this.dateFrom).format('MMM,YY');
        this.previousMonthName = moment(this.dateFrom).subtract(1, 'months').format('MMM,YY');
        if (Library.isNullOrEmpty(this.dateFrom) || Library.isNullOrEmpty(this.dateTo))
            return;
        this.salesService.getBrandSalesAchievement(this.dateFrom, this.dateTo)
            .subscribe(data => this.setBrandReport(data), error => AlertMessage.setErrorMessage(error));
    }
    setBrandReport(data) {
        this.brandSales = [];
        for (let item of data) {
            if (!Library.isNullOrEmpty(item.TotalSales))
                this.brandSales.push(item);
        }
        for (let item of data) {
            if (Library.isNullOrEmpty(item.TotalSales))
                this.brandSales.push(item);
        }
        if (Library.getLength(this.brandSales) == 0)
            return;
        for (let item of this.brandSales) {
            this.CurrentMonthTotalSales += Library.valueDouble(item['CurrentMonthSalesUpto']);
        }
        for (let item of this.brandSales) {
            this.nationalTotal += Library.valueDouble(item['TotalSales']);
            item['CurrentMonthContribution'] = this.getContribution(item['CurrentMonthSalesUpto'], this.CurrentMonthTotalSales);
        }
        setTimeout("calculateTableTotal('tblBrands')", 500);
        setTimeout("hideLoader()", 100);
    }
    showProducts(index) {
        this.brandSales[index].IsOpen = !this.brandSales[index].IsOpen;
    }
    getSalesNationalForecast() {
        this.SalesAnalysis.getSalesNationalForecast()
            .subscribe(data => this.salesForecast = (data), error => AlertMessage.Error = error);
    }
    getContribution(BrandTotalSales, YearTotalSales) {
        if (Library.valueDouble(YearTotalSales) == 0)
            return 0;
        return (Library.valueDouble(BrandTotalSales) / Library.valueDouble(YearTotalSales)) * 100;
    }
    sortArray(Data, filedName) {
        Data = Library.sortArray(Data, filedName);
    }
};
ProductEmployeeWiseSales = __decorate([
    Component({
        templateUrl: 'ProductEmployeeWiseSales.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, SalesService, SalesAnalysisService])
], ProductEmployeeWiseSales);
export { ProductEmployeeWiseSales };
//# sourceMappingURL=ProductEmployeeWiseSales.js.map