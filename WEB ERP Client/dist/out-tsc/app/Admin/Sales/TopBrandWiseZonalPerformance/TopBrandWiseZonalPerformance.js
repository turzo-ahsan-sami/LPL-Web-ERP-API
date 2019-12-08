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
import { AlertMessage } from "../../../library/AlertMessage";
//Service
import { UserService } from '../../../services/user.service';
import { SalesService } from '../../../services/Sales.service';
import { SalesSearchService } from '../../../services/salesSearch.service';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let TopBrandWiseZonalPerformance = class TopBrandWiseZonalPerformance {
    constructor(fb, authGuard, userService, router, route, salesService, saleSearchService) {
        this.fb = fb;
        this.authGuard = authGuard;
        this.userService = userService;
        this.router = router;
        this.route = route;
        this.salesService = salesService;
        this.saleSearchService = saleSearchService;
        this.isZoneWise = true;
        this.isEmployeeWise = false;
        this.currentMonth = "";
        this.previousMonth1 = "";
        this.previousMonth2 = "";
        this.previousMonth3 = "";
        this.previousMonth4 = "";
        this.previousMonth5 = "";
        this.topBrandSalesZoneWise = [];
        this.brandSales = [];
        this.employeeWiseBrandDetails = [];
        this.currentMonthSalesTotal = 0;
        this.currentMonthSalesSub = 0;
        this.previousMonth1SalesSub = 0;
        this.previousMonth2SalesSub = 0;
        this.previousMonth3SalesSub = 0;
        this.previousMonth4SalesSub = 0;
        this.previousMonth5SalesSub = 0;
        this.locations = [];
        this.dateFrom = "";
        this.dateTo = "";
        this.presentMonth = "";
        this.previousMonth = "";
    }
    ngOnInit() {
        AlertMessage.Message = "";
        AlertMessage.Error = "";
        this.employeeID = "";
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.employeeID = this.user['employeeid'];
        this.currentMonth = moment().subtract(0, 'month');
        this.previousMonth1 = moment().subtract(1, 'month');
        this.previousMonth2 = moment().subtract(2, 'month');
        this.previousMonth3 = moment().subtract(3, 'month');
        this.previousMonth4 = moment().subtract(4, 'month');
        this.previousMonth5 = moment().subtract(5, 'month');
        this.getTopBrandWiseZonalPerformance();
    }
    getTopBrandWiseZonalPerformance() {
        this.isZoneWise = true;
        this.isEmployeeWise = false;
        this.topBrandSalesZoneWise = [];
        this.currentMonthSalesTotal = 0;
        this.currentMonthSalesSub = 0;
        this.previousMonth1SalesSub = 0;
        this.previousMonth2SalesSub = 0;
        this.previousMonth3SalesSub = 0;
        this.previousMonth4SalesSub = 0;
        this.previousMonth5SalesSub = 0;
        this.salesService.getTopBrandWiseZonalSales()
            .subscribe(data => this.setTopBrandWiseZonalPerformance(data), error => AlertMessage.Error = error);
    }
    setTopBrandWiseZonalPerformance(data) {
        for (var x = 0; x < data.length; x++) {
            data[x]['Rank'] = Library.valueInt(x + 1);
            this.currentMonthSalesTotal += data[x]['CurrentMonthSales'];
            for (var y = 0; y < data[x].ZonalDetails.length; y++) {
                data[x].ZonalDetails[y]['Rank'] = Library.valueInt(y + 1);
                data[x].ZonalDetails[y]['CurrentMonthGrowth'] = Library.getGrowth(Library.valueDouble(data[x].ZonalDetails[y]['CurrentMonthSales']), Library.valueDouble(data[x].ZonalDetails[y]['PreviousMonth1Sales']));
                data[x].ZonalDetails[y]['PreviousMonth1Growth'] = Library.getGrowth(Library.valueDouble(data[x].ZonalDetails[y]['PreviousMonth1Sales']), Library.valueDouble(data[x].ZonalDetails[y]['PreviousMonth2Sales']));
                data[x].ZonalDetails[y]['PreviousMonth2Growth'] = Library.getGrowth(Library.valueDouble(data[x].ZonalDetails[y]['PreviousMonth2Sales']), Library.valueDouble(data[x].ZonalDetails[y]['PreviousMonth3Sales']));
                data[x].ZonalDetails[y]['PreviousMonth3Growth'] = Library.getGrowth(Library.valueDouble(data[x].ZonalDetails[y]['PreviousMonth3Sales']), Library.valueDouble(data[x].ZonalDetails[y]['PreviousMonth4Sales']));
                data[x].ZonalDetails[y]['PreviousMonth4Growth'] = Library.getGrowth(Library.valueDouble(data[x].ZonalDetails[y]['PreviousMonth4Sales']), Library.valueDouble(data[x].ZonalDetails[y]['PreviousMonth5Sales']));
                data[x].ZonalDetails[y]['CurrentMonthAch'] = Library.getAchievement(Library.valueDouble(data[x].ZonalDetails[y]['CurrentMonthSales']), Library.valueDouble(data[x].ZonalDetails[y]['BrandTarget1']));
                data[x].ZonalDetails[y]['PreviousMonth1Ach'] = Library.getAchievement(Library.valueDouble(data[x].ZonalDetails[y]['Month2TotalSales']), Library.valueDouble(data[x].ZonalDetails[y]['BrandTarget2']));
                data[x].ZonalDetails[y]['PreviousMonth2Ach'] = Library.getAchievement(Library.valueDouble(data[x].ZonalDetails[y]['Month3TotalSales']), Library.valueDouble(data[x].ZonalDetails[y]['BrandTarget3']));
                data[x].ZonalDetails[y]['PreviousMonth3Ach'] = Library.getAchievement(Library.valueDouble(data[x].ZonalDetails[y]['Month4TotalSales']), Library.valueDouble(data[x].ZonalDetails[y]['BrandTarget4']));
                data[x].ZonalDetails[y]['PreviousMonth4Ach'] = Library.getAchievement(Library.valueDouble(data[x].ZonalDetails[y]['Month5TotalSales']), Library.valueDouble(data[x].ZonalDetails[y]['BrandTarget5']));
                data[x].ZonalDetails[y]['PreviousMonth5Ach'] = Library.getAchievement(Library.valueDouble(data[x].ZonalDetails[y]['Month6TotalSales']), Library.valueDouble(data[x].ZonalDetails[y]['BrandTarget6']));
                data[x].ZonalDetails[y]['AchAvg'] = (Library.valueDouble(data[x].ZonalDetails[y]['CurrentMonthAch']) + Library.valueDouble(data[x].ZonalDetails[y]['PreviousMonth1Ach']) + Library.valueDouble(data[x].ZonalDetails[y]['PreviousMonth2Ach']) + Library.valueDouble(data[x].ZonalDetails[y]['PreviousMonth3Ach']) + Library.valueDouble(data[x].ZonalDetails[y]['PreviousMonth4Ach']) + Library.valueDouble(data[x].ZonalDetails[y]['PreviousMonth5Ach'])) / 6.0;
                data[x].ZonalDetails[y]['GrowthAVG'] = (Library.valueDouble(data[x].ZonalDetails[y]['CurrentMonthGrowth']) + Library.valueDouble(data[x].ZonalDetails[y]['PreviousMonth1Growth']) + Library.valueDouble(data[x].ZonalDetails[y]['PreviousMonth2Growth']) + Library.valueDouble(data[x].ZonalDetails[y]['PreviousMonth3Growth']) + Library.valueDouble(data[x].ZonalDetails[y]['PreviousMonth4Growth'])) / 5.0;
                this.currentMonthSalesSub += Library.valueDouble(data[x].ZonalDetails[y]['CurrentMonthSales']);
                this.previousMonth1SalesSub += Library.valueDouble(data[x].ZonalDetails[y]['PreviousMonth1Sales']);
                this.previousMonth2SalesSub += Library.valueDouble(data[x].ZonalDetails[y]['PreviousMonth2Sales']);
                this.previousMonth3SalesSub += Library.valueDouble(data[x].ZonalDetails[y]['PreviousMonth3Sales']);
                this.previousMonth4SalesSub += Library.valueDouble(data[x].ZonalDetails[y]['PreviousMonth4Sales']);
                this.previousMonth5SalesSub += Library.valueDouble(data[x].ZonalDetails[y]['PreviousMonth5Sales']);
            }
        }
        this.topBrandSalesZoneWise = data;
        for (var x = 0; x < this.topBrandSalesZoneWise.length; x++) {
            for (var y = 0; y < this.topBrandSalesZoneWise[x].ZonalDetails.length; y++) {
                this.topBrandSalesZoneWise[0].ZonalDetails[y]['OverallRankAVG'] = Library.valueDouble(this.topBrandSalesZoneWise[0].ZonalDetails[y]['OverallRankAVG']) + Library.valueDouble(this.topBrandSalesZoneWise[x].ZonalDetails.filter(z => z.LocationCode == this.topBrandSalesZoneWise[0].ZonalDetails[y].LocationCode)[0]['RankAVG']);
                this.topBrandSalesZoneWise[0].ZonalDetails[y]['OverallAchAVG'] = Library.valueDouble(this.topBrandSalesZoneWise[0].ZonalDetails[y]['OverallAchAVG']) + Library.valueDouble(this.topBrandSalesZoneWise[x].ZonalDetails.filter(z => z.LocationCode == this.topBrandSalesZoneWise[0].ZonalDetails[y].LocationCode)[0]['AchAvg']);
                this.topBrandSalesZoneWise[0].ZonalDetails[y]['OverallGrowthAVG'] = Library.valueDouble(this.topBrandSalesZoneWise[0].ZonalDetails[y]['OverallGrowthAVG']) + Library.valueDouble(this.topBrandSalesZoneWise[x].ZonalDetails.filter(z => z.LocationCode == this.topBrandSalesZoneWise[0].ZonalDetails[y].LocationCode)[0]['GrowthAVG']);
            }
        }
    }
    sortTopBrandWiseGrowthReport(fieldName) {
        this.topBrandSalesZoneWise = Library.sortArray(this.topBrandSalesZoneWise, fieldName);
    }
    highlightEmployeeName(locationcode) {
        for (var x = 0; x < this.topBrandSalesZoneWise.length; x++) {
            for (var y = 0; y < this.topBrandSalesZoneWise[x].ZonalDetails.length; y++) {
                this.topBrandSalesZoneWise[x].ZonalDetails[y]['IsSelected'] = false;
            }
        }
        for (var x = 0; x < this.topBrandSalesZoneWise.length; x++) {
            for (var y = 0; y < this.topBrandSalesZoneWise[x].ZonalDetails.length; y++) {
                if (this.topBrandSalesZoneWise[x].ZonalDetails[y].LocationCode == locationcode)
                    this.topBrandSalesZoneWise[x].ZonalDetails[y]['IsSelected'] = true;
            }
        }
    }
    // Employee Wise Performance
    getEmployeeWisePerformance() {
        this.isZoneWise = false;
        this.isEmployeeWise = true;
        this.brandSales = [];
        this.employeeWiseBrandDetails = [];
        this.presentMonth = moment().subtract(0, 'months').format('MMM YYYY');
        this.previousMonth = moment().subtract(1, 'months').format('MMM YYYY');
        this.dateFrom = Library.getDatePart(moment().startOf('month').format('L'));
        this.dateTo = Library.getDatePart(moment().format('L'));
        this.saleSearchService.getTopBrandWiseEmployeeSales(this.dateFrom, this.dateTo)
            .subscribe(data => this.setTopBrandWiseEmployeePerformance(data), error => AlertMessage.Error = error);
    }
    setTopBrandWiseEmployeePerformance(data) {
        this.brandSales = data['brandSales'];
        this.employeeWiseBrandDetails = data['report'];
        var RegionCode = "";
        for (var x = 0; x < this.employeeWiseBrandDetails.length; x++) {
            if (this.employeeWiseBrandDetails[x]['RegionCode'] != RegionCode) {
                RegionCode = this.employeeWiseBrandDetails[x]['RegionCode'];
            }
            else {
                this.employeeWiseBrandDetails[x]['RegionName'] = '';
                this.employeeWiseBrandDetails[x]['RegionCode'] = '';
            }
        }
        var ParentLocationCode = "";
        for (var x = 0; x < this.employeeWiseBrandDetails.length; x++) {
            if (this.employeeWiseBrandDetails[x]['ParentLocationCode'] != ParentLocationCode) {
                ParentLocationCode = this.employeeWiseBrandDetails[x]['ParentLocationCode'];
            }
            else {
                this.employeeWiseBrandDetails[x]['ParentLocationCode'] = '';
                this.employeeWiseBrandDetails[x]['ParentLocationName'] = '';
            }
        }
        setTimeout("calculateTableTotal('divEmployeeWise')", 100);
    }
    sortTopBrandWiseEmployeeGrowthReport(fieldName) {
        this.employeeWiseBrandDetails = Library.sortArray(this.employeeWiseBrandDetails, fieldName);
    }
    getAverage(TotalSales, ShareParcent) {
        return Library.getAverage(TotalSales, ShareParcent);
    }
    getAchievement(TotalSales, Target) {
        return Library.getAchievement(TotalSales, Target);
    }
    getGrowth(TotalSales, LastMonthSales) {
        return Library.getGrowth(TotalSales, LastMonthSales);
    }
};
TopBrandWiseZonalPerformance = __decorate([
    Component({
        selector: 'ZonalPerformance',
        templateUrl: 'TopBrandWiseZonalPerformance.html'
    }),
    __metadata("design:paramtypes", [FormBuilder, AuthGuard, UserService, Router, ActivatedRoute,
        SalesService, SalesSearchService])
], TopBrandWiseZonalPerformance);
export { TopBrandWiseZonalPerformance };
// End of main Class
//# sourceMappingURL=TopBrandWiseZonalPerformance.js.map