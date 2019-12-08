var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Component, Input } from '@angular/core';
import { Library } from "../../../../library/library";
import { AlertMessage } from "../../../../library/AlertMessage";
//Service
import { UserService } from '../../../../services/user.service';
import { SalesService } from '../../../../services/Sales.service';
//Guard
import { AuthGuard } from '../../../../authGuard.guard';
import { dailySalesAnalysis } from '../../../../classes/dailySalesAnalysis';
let DailySalesAnalysisDetails = class DailySalesAnalysisDetails {
    constructor(authGuard, userService, salesService) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.salesService = salesService;
        this.currentMonthName = "";
        this.lastMonthDate = "";
        this.lastYearDate = "";
        this.MonthA = "";
        this.MonthB = "";
        this.MonthC = "";
        this.MonthD = "";
        this.WeeklyRangeA = "";
        this.WeeklyRangeB = "";
        this.WeeklyRangeC = "";
        this.growthAVG = 0;
        this.salesPrediction = 0;
        this.openedZoneId = 0;
        this.openedRegionId = 0;
        this.openedAreaId = 0;
        this.openedTerritoryId = 0;
        this.operationalAreaTotal = new dailySalesAnalysis();
        this.zoneTotal = new dailySalesAnalysis();
        this.regionTotal = new dailySalesAnalysis();
        this.areaTotal = new dailySalesAnalysis();
        this.territoryTotal = new dailySalesAnalysis();
    }
    ngOnInit() {
        this.user = this.userService.getLoggedUser();
        this.currentMonthName = Library.getCurrentMonthName();
        this.salesDate = Library.convertToMySqlDate($('#datePicker').val());
        this.lastMonthDate = Library.getLastMonthThisDate(this.salesDate);
        this.lastYearDate = Library.getLastYearThisDate(this.salesDate);
        this.MonthA = Library.getMonthName(this.salesDate, 1);
        this.MonthB = Library.getMonthName(this.salesDate, 2);
        this.MonthC = Library.getMonthName(this.salesDate, 3);
        this.MonthD = Library.getMonthName(this.salesDate, 4);
        this.WeeklyRangeA = Library.getLastWeekRange(this.salesDate);
        this.WeeklyRangeB = Library.getLastMonthWeekRange(this.salesDate);
        this.WeeklyRangeC = Library.getLastYearWeekRange(this.salesDate);
        this.getZoneSales();
    }
    // ZONE ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    getZoneSales() {
        setTimeout("showLoader()", 100);
        this.zoneSales = this.regionSales = this.areaSales = this.territorySales = null;
        this.openedZoneId = this.openedRegionId = this.openedAreaId = 0;
        this.zoneTotal.salesPrediction = 0;
        this.salesService.loadDailySalesAnalysis(this.salesDate, 'ZM', this.item['LocationID'])
            .subscribe(data => this.setZoneReport(data), error => AlertMessage.Error = error);
    }
    setZoneReport(data) {
        this.zoneSales = data;
        this.zoneTotal.LastMonthSoldValue = Library.getTotalValue(this.zoneSales, "LastMonthSoldValue");
        this.zoneTotal.LastMonthWeeklySoldValue = Library.getTotalValue(this.zoneSales, "LastMonthWeeklySoldValue");
        this.zoneTotal.LastYearSoldValue = Library.getTotalValue(this.zoneSales, "LastYearSoldValue");
        this.zoneTotal.LastYearWeeklySoldValue = Library.getTotalValue(this.zoneSales, "LastYearWeeklySoldValue");
        this.zoneTotal.MonthASoldValue = Library.getTotalValue(this.zoneSales, "MonthASoldValue");
        this.zoneTotal.MonthBSoldValue = Library.getTotalValue(this.zoneSales, "MonthBSoldValue");
        this.zoneTotal.MonthCSoldValue = Library.getTotalValue(this.zoneSales, "MonthCSoldValue");
        this.zoneTotal.MonthDSoldValue = Library.getTotalValue(this.zoneSales, "MonthDSoldValue");
        this.zoneTotal.SoldValueUpto = Library.getTotalValue(this.zoneSales, "SoldValueUpto");
        this.zoneTotal.TotalSoldValue = Library.getTotalValue(this.zoneSales, "TotalSoldValue");
        this.zoneTotal.WeeklySoldValue = Library.getTotalValue(this.zoneSales, "WeeklySoldValue");
        setTimeout("hideLoader()", 100);
    }
    // REGION ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    getRegionSales(zone) {
        if (this.openedZoneId == zone['LocationID']) {
            this.openedZoneId = 0;
            return;
        }
        this.openedZoneId = zone['LocationID'];
        this.selectedZone = zone;
        this.regionTotal.salesPrediction = 0;
        setTimeout("showLoader()", 100);
        this.getDailySalesRegionWise();
    }
    getDailySalesRegionWise() {
        this.regionSales = this.areaSales = this.territorySales = null;
        this.openedRegionId = this.openedAreaId = 0;
        var zoneID = "0";
        if (this.user['locationlevel'] == 'RM') {
            this.openedZoneId = 1;
            zoneID = "0";
        }
        else
            zoneID = this.selectedZone['LocationID'];
        this.salesService.loadDailySalesAnalysis(this.salesDate, 'RM', zoneID)
            .subscribe(data => this.setRegionReport(data), error => AlertMessage.Error = error);
    }
    setRegionReport(data) {
        this.regionSales = data;
        setTimeout("scrollToDiv2('divRegionSales" + this.openedZoneId + "',100)", 100);
        setTimeout("hideLoader()", 10);
        this.openedZoneId = 1;
        this.regionTotal.salesPrediction = 0;
        this.regionTotal.LastMonthSoldValue = Library.getTotalValue(this.regionSales, "LastMonthSoldValue");
        this.regionTotal.LastMonthWeeklySoldValue = Library.getTotalValue(this.regionSales, "LastMonthWeeklySoldValue");
        this.regionTotal.LastYearSoldValue = Library.getTotalValue(this.regionSales, "LastYearSoldValue");
        this.regionTotal.LastYearWeeklySoldValue = Library.getTotalValue(this.regionSales, "LastYearWeeklySoldValue");
        this.regionTotal.MonthASoldValue = Library.getTotalValue(this.regionSales, "MonthASoldValue");
        this.regionTotal.MonthBSoldValue = Library.getTotalValue(this.regionSales, "MonthBSoldValue");
        this.regionTotal.MonthCSoldValue = Library.getTotalValue(this.regionSales, "MonthCSoldValue");
        this.regionTotal.MonthDSoldValue = Library.getTotalValue(this.regionSales, "MonthDSoldValue");
        this.regionTotal.SoldValueUpto = Library.getTotalValue(this.regionSales, "SoldValueUpto");
        this.regionTotal.TotalSoldValue = Library.getTotalValue(this.regionSales, "TotalSoldValue");
        this.regionTotal.WeeklySoldValue = Library.getTotalValue(this.regionSales, "WeeklySoldValue");
    }
    // Area ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    getAreaSales(region) {
        console.log(region);
        if (this.openedRegionId == region['LocationID']) {
            this.openedRegionId = 0;
            return;
        }
        this.openedRegionId = region['LocationID'];
        this.selectedRegion = region;
        this.areaTotal.salesPrediction = 0;
        setTimeout("showLoader()", 100);
        this.getDailySalesAreaWise();
    }
    getDailySalesAreaWise() {
        this.areaSales = this.territorySales = null;
        this.openedAreaId = 0;
        var regionID = "0";
        if (this.user['locationlevel'] == 'AM') {
            this.openedZoneId = 0;
            this.openedRegionId = 1;
            regionID = "0";
        }
        else
            regionID = this.selectedRegion['LocationID'];
        this.salesService.loadDailySalesAnalysis(this.salesDate, 'AM', regionID)
            .subscribe(data => this.setAreaReport(data), error => AlertMessage.Error = error);
    }
    setAreaReport(data) {
        this.areaSales = data;
        setTimeout("scrollToDiv2('divAreaSales" + this.openedRegionId + "',300)", 100);
        setTimeout("hideLoader()", 10);
        this.areaTotal.salesPrediction = 0;
        this.areaTotal.LastMonthSoldValue = Library.getTotalValue(this.areaSales, "LastMonthSoldValue");
        this.areaTotal.LastMonthWeeklySoldValue = Library.getTotalValue(this.areaSales, "LastMonthWeeklySoldValue");
        this.areaTotal.LastYearSoldValue = Library.getTotalValue(this.areaSales, "LastYearSoldValue");
        this.areaTotal.LastYearWeeklySoldValue = Library.getTotalValue(this.areaSales, "LastYearWeeklySoldValue");
        this.areaTotal.MonthASoldValue = Library.getTotalValue(this.areaSales, "MonthASoldValue");
        this.areaTotal.MonthBSoldValue = Library.getTotalValue(this.areaSales, "MonthBSoldValue");
        this.areaTotal.MonthCSoldValue = Library.getTotalValue(this.areaSales, "MonthCSoldValue");
        this.areaTotal.MonthDSoldValue = Library.getTotalValue(this.areaSales, "MonthDSoldValue");
        this.areaTotal.SoldValueUpto = Library.getTotalValue(this.areaSales, "SoldValueUpto");
        this.areaTotal.TotalSoldValue = Library.getTotalValue(this.areaSales, "TotalSoldValue");
        this.areaTotal.WeeklySoldValue = Library.getTotalValue(this.areaSales, "WeeklySoldValue");
    }
    // Territory ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    getTerritorySales(area) {
        if (this.openedAreaId == area['LocationID']) {
            this.openedAreaId = 0;
            return;
        }
        this.openedAreaId = area['LocationID'];
        this.selectedArea = area;
        this.territoryTotal.salesPrediction = 0;
        setTimeout("showLoader()", 100);
        this.getDailySalesTerritoryWise();
    }
    getDailySalesTerritoryWise() {
        this.territorySales = null;
        this.openedTerritoryId = 0;
        var areaID = "0";
        if (this.user['locationlevel'] == 'AM') {
            this.openedZoneId = 0;
            this.openedRegionId = 0;
            this.openedAreaId = 1;
            areaID = "0";
        }
        else
            areaID = this.selectedArea['LocationID'];
        this.salesService.loadDailySalesAnalysis(this.salesDate, 'TM', areaID)
            .subscribe(data => this.setTerritoryReport(data), error => AlertMessage.Error = error);
    }
    setTerritoryReport(data) {
        this.territorySales = data;
        setTimeout("scrollToDiv2('divTerritorySales" + this.openedAreaId + "',300)", 100);
        setTimeout("hideLoader()", 10);
        this.territoryTotal.salesPrediction = 0;
        this.territoryTotal.LastMonthSoldValue = Library.getTotalValue(this.territorySales, "LastMonthSoldValue");
        this.territoryTotal.LastMonthWeeklySoldValue = Library.getTotalValue(this.territorySales, "LastMonthWeeklySoldValue");
        this.territoryTotal.LastYearSoldValue = Library.getTotalValue(this.territorySales, "LastYearSoldValue");
        this.territoryTotal.LastYearWeeklySoldValue = Library.getTotalValue(this.territorySales, "LastYearWeeklySoldValue");
        this.territoryTotal.MonthASoldValue = Library.getTotalValue(this.territorySales, "MonthASoldValue");
        this.territoryTotal.MonthBSoldValue = Library.getTotalValue(this.territorySales, "MonthBSoldValue");
        this.territoryTotal.MonthCSoldValue = Library.getTotalValue(this.territorySales, "MonthCSoldValue");
        this.territoryTotal.MonthDSoldValue = Library.getTotalValue(this.territorySales, "MonthDSoldValue");
        this.territoryTotal.SoldValueUpto = Library.getTotalValue(this.territorySales, "SoldValueUpto");
        this.territoryTotal.TotalSoldValue = Library.getTotalValue(this.territorySales, "TotalSoldValue");
        this.territoryTotal.WeeklySoldValue = Library.getTotalValue(this.territorySales, "WeeklySoldValue");
    }
    //////////////////////////////////////////////////////////////////////////////
    getDataClass(value1, value2) {
        if (value1 > value2)
            return "text-success";
        else if (value1 < value2)
            return "text-danger";
        else
            return '';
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
    getCurrentMonthForecast(value1, value2, value3, value4, LocationLevel) {
        this.salesPrediction = ((this.growthAVG / 100) * value1) + value1;
        if (LocationLevel == 'ZM')
            this.zoneTotal.salesPrediction += this.salesPrediction;
        else if (LocationLevel == 'RM')
            this.regionTotal.salesPrediction += this.salesPrediction;
        else if (LocationLevel == 'AM')
            this.areaTotal.salesPrediction += this.salesPrediction;
        else if (LocationLevel == 'TM')
            this.territoryTotal.salesPrediction += this.salesPrediction;
        return this.salesPrediction;
    }
    getAchievement(value1) {
        if (value1 > 0)
            return (value1 / this.salesPrediction) * 100;
        return 0;
    }
    closeThis() {
        this.item.IsOpen = false;
    }
};
__decorate([
    Input(),
    __metadata("design:type", Object)
], DailySalesAnalysisDetails.prototype, "item", void 0);
__decorate([
    Input(),
    __metadata("design:type", String)
], DailySalesAnalysisDetails.prototype, "salesDate", void 0);
DailySalesAnalysisDetails = __decorate([
    Component({
        selector: 'DailySalesAnalysisDetails',
        templateUrl: 'DailySalesAnalysisDetails.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, SalesService])
], DailySalesAnalysisDetails);
export { DailySalesAnalysisDetails };
//# sourceMappingURL=DailySalesAnalysisDetails.js.map