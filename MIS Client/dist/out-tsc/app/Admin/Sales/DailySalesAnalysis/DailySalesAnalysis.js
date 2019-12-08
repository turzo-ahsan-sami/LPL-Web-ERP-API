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
import { Router, ActivatedRoute } from '@angular/router';
import { Library } from "../../../library/library";
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";
//Service
import { UserService } from '../../../services/user.service';
import { SalesService } from '../../../services/Sales.service';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
import { dailySalesAnalysis } from '../../../classes/dailySalesAnalysis';
let DailySalesAnalysis = class DailySalesAnalysis {
    constructor(fb, authGuard, userService, salesService, router, route) {
        this.fb = fb;
        this.authGuard = authGuard;
        this.userService = userService;
        this.salesService = salesService;
        this.router = router;
        this.route = route;
        this.salesDate = "";
        this.lastMonthDate = "";
        this.lastYearDate = "";
        this.currentMonthName = "";
        this.selectedLocation = "";
        this.growthAVG = 0;
        this.salesPrediction = 0;
        this.isSalesManager = false;
        this.operationalAreaTotal = new dailySalesAnalysis();
    }
    ngOnInit() {
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.salesDate = moment().format(Common.SQLDateFormat);
        this.currentMonthName = Library.getCurrentMonthName();
        if (this.user['locationlevel'] == "OA")
            this.isSalesManager = true;
        this.getDailySales();
        setTimeout("initJS()", 100);
    }
    getDailySales() {
        setTimeout("showLoader()", 100);
        this.lastMonthDate = Library.getLastMonthThisDate(this.salesDate);
        this.lastYearDate = Library.getLastYearThisDate(this.salesDate);
        this.operationalAreaTotal.salesPrediction = 0;
        this.salesService.loadDailySalesAnalysis(this.salesDate, "OA", "0")
            .subscribe(data => this.setReport(data), error => AlertMessage.Error = error);
        this.salesService.loadDailySalesForLocations(this.salesDate, this.user['employeeid'])
            .subscribe(data => this.setDailyLocationReport(data), error => AlertMessage.Error = error);
    }
    setReport(data) {
        this.dailySales = data;
        this.operationalAreaTotal.salesPrediction = 0;
        this.operationalAreaTotal.LastMonthSoldValue = Library.getTotalValue(this.dailySales, "LastMonthSoldValue");
        this.operationalAreaTotal.LastMonthWeeklySoldValue = Library.getTotalValue(this.dailySales, "LastMonthWeeklySoldValue");
        this.operationalAreaTotal.LastYearSoldValue = Library.getTotalValue(this.dailySales, "LastYearSoldValue");
        this.operationalAreaTotal.LastYearWeeklySoldValue = Library.getTotalValue(this.dailySales, "LastYearWeeklySoldValue");
        this.operationalAreaTotal.MonthASoldValue = Library.getTotalValue(this.dailySales, "MonthASoldValue");
        this.operationalAreaTotal.MonthBSoldValue = Library.getTotalValue(this.dailySales, "MonthBSoldValue");
        this.operationalAreaTotal.MonthCSoldValue = Library.getTotalValue(this.dailySales, "MonthCSoldValue");
        this.operationalAreaTotal.MonthDSoldValue = Library.getTotalValue(this.dailySales, "MonthDSoldValue");
        this.operationalAreaTotal.SoldValueUpto = Library.getTotalValue(this.dailySales, "SoldValueUpto");
        this.operationalAreaTotal.TotalSoldValue = Library.getTotalValue(this.dailySales, "TotalSoldValue");
        this.operationalAreaTotal.WeeklySoldValue = Library.getTotalValue(this.dailySales, "WeeklySoldValue");
        setTimeout("hideLoader()", 100);
    }
    setDailyLocationReport(data) {
        this.dailyLocationSales = data;
        this.dailyZoneSales = data.filter(d => d.LocationLevel == 'ZM');
        this.dailyRegionSales = data.filter(d => d.LocationLevel == 'RM');
        this.dailyAreaSales = data.filter(d => d.LocationLevel == 'AM');
        this.dailyTerritorySales = data.filter(d => d.LocationLevel == 'TM');
        // console.log(this.dailySales);
        setTimeout("calculateTableTotal('tblDailyZone')", 500);
        setTimeout("calculateTableTotal('tblDailyRegion')", 500);
        setTimeout("calculateTableTotal('tblDailyArea')", 500);
        setTimeout("calculateTableTotal('tblDailyTerritory')", 500);
    }
    getDataClass(value1, value2) {
        if (value1 > value2)
            return "text-success";
        else if (value1 < value2)
            return "text-danger";
        else
            return '';
    }
    showZones(index) {
        this.dailySales[index].IsOpen = !this.dailySales[index].IsOpen;
    }
    getGrowth(value1, value2) {
        if (value2 > 0)
            return ((value1 - value2) / value2) * 100;
        return 0;
    }
    getGrowthAvg(value1, value2, value3, value4) {
        var growth1 = ((value1 - value2) / value2) * 100;
        var growth2 = ((value2 - value3) / value3) * 100;
        var growth3 = ((value3 - value4) / value4) * 100;
        this.growthAVG = (growth1 + growth2 + growth3) / 3;
        return (growth1 + growth2 + growth3) / 3;
    }
    getCurrentMonthForecast(value1, value2, value3, value4) {
        this.salesPrediction = ((this.growthAVG / 100) * value1) + value1;
        // this.operationalAreaTotal.salesPrediction += this.salesPrediction;
        this.operationalAreaTotal.salesPrediction += this.salesPrediction;
        return this.salesPrediction;
    }
    getAchievement(value1) {
        if (value1 > 0)
            return (value1 / this.salesPrediction) * 100;
        return 0;
    }
    getValueChangeStatus(value, value2) {
        if (value == NaN || value == undefined)
            return "";
        var changeVal = value - value2;
        if (changeVal > 0)
            return "text-success";
        else if (changeVal < 0)
            return "text-danger";
        else
            return "";
    }
    getChemistList(item, locationCode, locationName) {
        this.selectedLocation = item;
        this.salesService.getChemistList(locationCode)
            .subscribe(data => this.chemistList = (data), error => AlertMessage.Error = error);
    }
};
DailySalesAnalysis = __decorate([
    Component({
        templateUrl: 'DailySalesAnalysis.html'
    }),
    __metadata("design:paramtypes", [FormBuilder, AuthGuard, UserService,
        SalesService, Router, ActivatedRoute])
], DailySalesAnalysis);
export { DailySalesAnalysis };
//# sourceMappingURL=DailySalesAnalysis.js.map