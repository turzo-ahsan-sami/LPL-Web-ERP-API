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
import { Router } from '@angular/router';
import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
//Service
import { UserService } from '../../../services/user.service';
import { SalesAnalysisService } from '../../../services/salesAnalysis.service';
import { SalesSearchService } from '../../../services/salesSearch.service';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let EmployeeWiseSales = class EmployeeWiseSales {
    constructor(router, userService, salesSearch, salesService, authGuard) {
        this.router = router;
        this.userService = userService;
        this.salesSearch = salesSearch;
        this.salesService = salesService;
        this.authGuard = authGuard;
        this.allData = 0;
        this.openedOAId = 0;
        this.openedZoneId = 0;
        this.openedRegionId = 0;
        this.openedAreaId = 0;
        this.openedTerritoryId = 0;
        this.currMonth = "";
        this.prevMonth = "";
        this.dateFrom = "";
        this.dateTo = "";
        this.yesterday = "";
        this.lastMonthDate = "";
        this.lastYearDate = "";
        this.nationalTotal = 0;
    }
    ngOnInit() {
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.currMonth = moment().format('MMM YY');
        this.prevMonth = moment().subtract(1, 'month').format('MMM YY');
        this.yesterday = moment().subtract(1, 'day'); //.format('MMM YY'); // Library.setDate(Library.getTodayDate(),-1);
        this.lastMonthDate = Library.getLastMonthThisDate(this.yesterday);
        this.lastYearDate = Library.getLastYearThisDate(this.yesterday);
        if (this.user.locationlevel == "" || this.user.locationlevel == "OA") {
            this.allData = 1;
            this.loadReport();
            this.getSalesNationalForecast();
        }
        else if (this.user.locationlevel == "ZM") {
            this.getDailySalesZoneWise();
            this.getSalesNationalForecast();
        }
        else if (this.user.locationlevel == "RM") {
            this.getDailySalesRegionWise();
        }
        else if (this.user.locationlevel == "AM") {
            this.getDailySalesAreaWise();
        }
        setTimeout("initJS()", 100);
    }
    getDatePickerValues(e, status) {
        if (status == 1)
            this.dateFrom = e;
        else if (status == 2)
            this.dateTo = e;
        if (Library.isNullOrEmpty(this.dateFrom) || Library.isNullOrEmpty(this.dateTo))
            return;
        if (this.user.locationlevel == "" || this.user.locationlevel == "OA") {
            this.allData = 1;
            this.loadReport();
            this.getSalesNationalForecast();
        }
        else if (this.user.locationlevel == "ZM") {
            this.getDailySalesZoneWise();
            this.getSalesNationalForecast();
        }
        else if (this.user.locationlevel == "RM") {
            this.getDailySalesRegionWise();
        }
        else if (this.user.locationlevel == "AM") {
            this.getDailySalesAreaWise();
        }
    }
    loadReport() {
        if (Library.isNullOrEmpty(this.dateFrom) || Library.isNullOrEmpty(this.dateTo))
            return;
        this.salesService.getEmployeeLocationWiseSales(this.user['employeeid'], 'OA', '0', this.dateFrom, this.dateTo)
            .subscribe(data => this.setReport(data), error => AlertMessage.Error = error);
    }
    setReport(data) {
        this.OASales = this.zoneSales = this.regionSales = this.areaSales = this.territorySales = null;
        this.openedOAId = this.openedZoneId = this.openedRegionId = this.openedAreaId = 0;
        this.OASales = data;
        this.nationalTotal = 0;
        this.OASales['CurrentMonthSalesUptoTotal'] = 0;
        this.OASales['YearlyGrowthTotal'] = 0;
        for (let item of this.OASales) {
            item['Growth'] = this.getGrowth(item['CurrentMonthSalesUpto'], item['LastMonthSalesUpto']);
            item['Growth2'] = this.getGrowth(item['CurrentMonthSalesUpto'], item['LastYearMonthSalesUpto']);
            item['Average'] = this.getAverage(item['CurrentMonthSalesUpto'], item['STPercent']);
            item['Achievement'] = this.getAchievement(item['CurrentMonthSalesUpto'], item['SalesTarget']);
            item['YearlyGrowth'] = Library.valueDouble(item['CurrentMonthSalesUpto']) - Library.valueDouble(item['LastYearMonthSalesUpto']);
            this.nationalTotal += Library.valueDouble(item['CurrentMonthSalesUpto']);
            this.OASales['CurrentMonthSalesUptoTotal'] += Library.valueDouble(item['CurrentMonthSalesUpto']);
            this.OASales['YearlyGrowthTotal'] += Library.valueDouble(item['YearlyGrowth']);
        }
        setTimeout("calculateTableTotal('tblOA')", 500);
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
    ////////////////////////////////////////////////////////////////////////////////////////////
    // ZONE ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    getZoneSales(selectedOASales) {
        // console.log(selectedOASales);
        if (this.openedOAId == selectedOASales['LocationID']) {
            this.openedOAId = 0;
            return;
        }
        this.openedOAId = selectedOASales['LocationID'];
        this.selectedOA = selectedOASales;
        this.getDailySalesZoneWise();
    }
    getDailySalesZoneWise() {
        this.zoneSales = this.regionSales = this.areaSales = this.territorySales = null;
        this.openedZoneId = this.openedRegionId = this.openedAreaId = 0;
        var oaID = "0";
        if (this.user['locationlevel'] == 'ZM') {
            this.openedOAId = 1;
            oaID = this.user['locationcode'];
        }
        else
            oaID = this.selectedOA['LocationCode'];
        if (Library.isNullOrEmpty(this.dateFrom) || Library.isNullOrEmpty(this.dateTo))
            return;
        this.salesService.getEmployeeLocationWiseSales(this.user['employeeid'], 'ZM', oaID, this.dateFrom, this.dateTo)
            .subscribe(data => this.setZoneReport(data), error => AlertMessage.Error = error);
    }
    setZoneReport(data) {
        // console.log(data);
        this.zoneSales = data;
        this.zoneSales['CurrentMonthSalesUptoTotal'] = 0;
        this.zoneSales['YearlyGrowthTotal'] = 0;
        for (let item of this.zoneSales) {
            item['Growth'] = this.getGrowth(item['CurrentMonthSalesUpto'], item['LastMonthSalesUpto']);
            item['Growth2'] = this.getGrowth(item['CurrentMonthSalesUpto'], item['LastYearMonthSalesUpto']);
            item['Achievement'] = this.getAchievement(item['CurrentMonthSalesUpto'], item['SalesTarget']);
            item['Average'] = this.getAverage(item['CurrentMonthSalesUpto'], item['STPercent']);
            item['YearlyGrowth'] = Library.valueDouble(item['CurrentMonthSalesUpto']) - Library.valueDouble(item['LastYearMonthSalesUpto']);
            this.zoneSales['CurrentMonthSalesUptoTotal'] += Library.valueDouble(item['CurrentMonthSalesUpto']);
            this.zoneSales['YearlyGrowthTotal'] += Library.valueDouble(item['YearlyGrowth']);
        }
        setTimeout("calculateTableTotal('tblZoneDetails" + this.selectedOA['LocationCode'] + "')", 500);
        setTimeout("scrollToDiv2('tblZoneDetails" + this.selectedOA['LocationCode'] + "',100)", 100);
    }
    // REGION ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    getRegionSales(zone) {
        if (this.openedZoneId == zone['LocationID']) {
            this.openedZoneId = 0;
            return;
        }
        this.openedZoneId = zone['LocationID'];
        this.selectedZone = zone;
        this.getDailySalesRegionWise();
    }
    getDailySalesRegionWise() {
        this.regionSales = this.areaSales = this.territorySales = null;
        this.openedRegionId = this.openedAreaId = 0;
        var zoneID = "0";
        if (this.user['locationlevel'] == 'RM') {
            zoneID = this.user['locationcode'];
            this.openedZoneId = 1;
        }
        else
            zoneID = this.selectedZone['LocationCode'];
        if (Library.isNullOrEmpty(this.dateFrom) || Library.isNullOrEmpty(this.dateTo))
            return;
        this.salesService.getEmployeeLocationWiseSales(this.user['employeeid'], 'RM', zoneID, this.dateFrom, this.dateTo)
            .subscribe(data => this.setRegionReport(data), error => AlertMessage.Error = error);
    }
    setRegionReport(data) {
        // console.log(data);
        this.regionSales = data;
        this.regionSales['CurrentMonthSalesUptoTotal'] = 0;
        this.regionSales['YearlyGrowthTotal'] = 0;
        for (let item of this.regionSales) {
            item['Growth'] = this.getGrowth(item['CurrentMonthSalesUpto'], item['LastMonthSalesUpto']);
            item['Growth2'] = this.getGrowth(item['CurrentMonthSalesUpto'], item['LastYearMonthSalesUpto']);
            item['Achievement'] = this.getAchievement(item['CurrentMonthSalesUpto'], item['SalesTarget']);
            item['Average'] = this.getAverage(item['CurrentMonthSalesUpto'], item['STPercent']);
            item['YearlyGrowth'] = Library.valueDouble(item['CurrentMonthSalesUpto']) - Library.valueDouble(item['LastYearMonthSalesUpto']);
            this.regionSales['CurrentMonthSalesUptoTotal'] += Library.valueDouble(item['CurrentMonthSalesUpto']);
            this.regionSales['YearlyGrowthTotal'] += Library.valueDouble(item['YearlyGrowth']);
        }
        setTimeout("calculateTableTotal('tblRegionDetails" + this.selectedZone['LocationCode'] + "')", 500);
        setTimeout("scrollToDiv2('tblRegionDetails" + this.selectedZone['LocationCode'] + "',100)", 100);
        this.openedZoneId = 1;
    }
    // Area ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    getAreaSales(region) {
        if (this.openedRegionId == region['LocationID']) {
            this.openedRegionId = 0;
            return;
        }
        this.openedRegionId = region['LocationID'];
        this.selectedRegion = region;
        this.getDailySalesAreaWise();
    }
    getDailySalesAreaWise() {
        this.areaSales = this.territorySales = null;
        this.openedAreaId = 0;
        var regionID = "0";
        if (this.user['locationlevel'] == 'AM') {
            this.openedZoneId = 0;
            this.openedRegionId = 1;
            regionID = this.user['locationcode'];
        }
        else
            regionID = this.selectedRegion['LocationCode'];
        if (Library.isNullOrEmpty(this.dateFrom) || Library.isNullOrEmpty(this.dateTo))
            return;
        this.salesService.getEmployeeLocationWiseSales(this.user['employeeid'], 'AM', regionID, this.dateFrom, this.dateTo)
            .subscribe(data => this.setAreaReport(data), error => AlertMessage.Error = error);
    }
    setAreaReport(data) {
        // console.log(data);
        this.areaSales = data;
        this.areaSales['CurrentMonthSalesUptoTotal'] = 0;
        this.areaSales['YearlyGrowthTotal'] = 0;
        for (let item of this.areaSales) {
            item['Growth'] = this.getGrowth(item['CurrentMonthSalesUpto'], item['LastMonthSalesUpto']);
            item['Growth2'] = this.getGrowth(item['CurrentMonthSalesUpto'], item['LastYearMonthSalesUpto']);
            item['Achievement'] = this.getAchievement(item['CurrentMonthSalesUpto'], item['SalesTarget']);
            item['Average'] = this.getAverage(item['CurrentMonthSalesUpto'], item['STPercent']);
            item['YearlyGrowth'] = Library.valueDouble(item['CurrentMonthSalesUpto']) - Library.valueDouble(item['LastYearMonthSalesUpto']);
            this.areaSales['CurrentMonthSalesUptoTotal'] += Library.valueDouble(item['CurrentMonthSalesUpto']);
            this.areaSales['YearlyGrowthTotal'] += Library.valueDouble(item['YearlyGrowth']);
        }
        setTimeout("calculateTableTotal('tblAreaDetails" + this.selectedRegion['LocationCode'] + "')", 500);
        setTimeout("scrollToDiv2('tblAreaDetails" + this.selectedRegion['LocationCode'] + "',100)", 100);
        this.openedRegionId = 1;
    }
    // Territory ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    getTerritorySales(area) {
        if (this.openedAreaId == area['LocationID']) {
            this.openedAreaId = 0;
            return;
        }
        this.openedAreaId = area['LocationID'];
        this.selectedArea = area;
        this.getDailySalesTerritoryWise();
    }
    getDailySalesTerritoryWise() {
        this.territorySales = null;
        var areaID = "0";
        areaID = this.selectedArea['LocationCode'];
        if (Library.isNullOrEmpty(this.dateFrom) || Library.isNullOrEmpty(this.dateTo))
            return;
        this.salesService.getEmployeeLocationWiseSales(this.user['employeeid'], 'TM', areaID, this.dateFrom, this.dateTo)
            .subscribe(data => this.setTerritoryReport(data), error => AlertMessage.Error = error);
    }
    setTerritoryReport(data) {
        // console.log(data);
        this.territorySales = data;
        this.territorySales['CurrentMonthSalesUptoTotal'] = 0;
        this.territorySales['YearlyGrowthTotal'] = 0;
        for (let item of this.territorySales) {
            item['Growth'] = this.getGrowth(item['CurrentMonthSalesUpto'], item['LastMonthSalesUpto']);
            item['Growth2'] = this.getGrowth(item['CurrentMonthSalesUpto'], item['LastYearMonthSalesUpto']);
            item['Achievement'] = this.getAchievement(item['CurrentMonthSalesUpto'], item['SalesTarget']);
            item['Average'] = this.getAverage(item['CurrentMonthSalesUpto'], item['STPercent']);
            item['YearlyGrowth'] = Library.valueDouble(item['CurrentMonthSalesUpto']) - Library.valueDouble(item['LastYearMonthSalesUpto']);
            this.territorySales['CurrentMonthSalesUptoTotal'] += Library.valueDouble(item['CurrentMonthSalesUpto']);
            this.territorySales['YearlyGrowthTotal'] += Library.valueDouble(item['YearlyGrowth']);
        }
        setTimeout("calculateTableTotal('tblTerritoryDetails" + this.selectedArea['LocationCode'] + "')", 500);
        setTimeout("scrollToDiv2('tblTerritoryDetails" + this.selectedArea['LocationCode'] + "',100)", 100);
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
    getSalesNationalForecast() {
        this.salesService.getSalesNationalForecast()
            .subscribe(data => this.salesForecast = Config.log(data), error => AlertMessage.Error = error);
    }
    getAchievementWiseMPOSales(SelectedSales) {
        this.selectedSales = SelectedSales;
        if (Library.isNullOrEmpty(this.dateFrom) || Library.isNullOrEmpty(this.dateTo))
            return;
        this.salesSearch.getAchievementWiseMPOSales(this.selectedSales['EmployeeID'], this.dateFrom, this.dateTo, 0, 50)
            .subscribe(data => this.setMPOSalesReport(data), error => AlertMessage.Error = error);
    }
    setMPOSalesReport(data) {
        this.mpoSales = data;
        for (var x = 0; x < this.mpoSales.length; x++) {
            this.mpoSales[x]['AchievementDifference'] = Library.valueDouble(this.mpoSales[x]['CurrentMonthAchievement']) - Library.valueDouble(this.mpoSales[x]['LastMonthAchievement']);
        }
    }
    sortArray(filedName) {
        this.mpoSales = Library.sortArray(this.mpoSales, filedName);
    }
    navTo(url) {
        if (Library.isNullOrEmpty(url))
            return;
        this.router.navigate([url]);
    }
}; // END of MAIN CLASS
EmployeeWiseSales = __decorate([
    Component({
        templateUrl: 'EmployeeWiseSales.html'
    }),
    __metadata("design:paramtypes", [Router, UserService, SalesSearchService, SalesAnalysisService, AuthGuard])
], EmployeeWiseSales);
export { EmployeeWiseSales };
//# sourceMappingURL=EmployeeWiseSales.js.map