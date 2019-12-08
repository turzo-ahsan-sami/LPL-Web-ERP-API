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
//Service
import { UserService } from '../../../../services/user.service';
import { SalesReportService } from '../../../../services/salesReport.service';
import { AlertMessage } from "../../../../library/AlertMessage";
//Guard
import { AuthGuard } from '../../../../authGuard.guard';
let BrandWiseSalesDetails = class BrandWiseSalesDetails {
    constructor(userService, salesService, authGuard) {
        this.userService = userService;
        this.salesService = salesService;
        this.authGuard = authGuard;
        this.openedZoneId = 0;
        this.openedRegionId = 0;
        this.openedAreaId = 0;
        this.openedTerritoryId = 0;
        this.yearOne = 0;
        this.yearTwo = 0;
        this.yearThree = 0;
        this.monthFirstDate = "";
        this.today = "";
        this.threeDaysAgo = 0;
        this.twoDaysAgo = 0;
        this.yesterDay = 0;
        this.threeMonthAgo = "";
        this.twoMonthAgo = "";
        this.oneMonthAgo = "";
        this.thisMonth = "";
        this.lastYearTwoMonthAgo = "";
        this.lastYearOneMonthAgo = "";
        this.lastYearCurrentMonth = "";
    }
    ngOnInit() {
        this.user = this.userService.getLoggedUser();
        // console.log(this.Brand);
        this.yearOne = Library.getYear(-2);
        this.yearTwo = Library.getYear(-1);
        this.yearThree = Library.getYear(0);
        this.threeDaysAgo = Library.getDay(-3);
        this.twoDaysAgo = Library.getDay(-2);
        this.yesterDay = Library.getDay(-1);
        this.threeMonthAgo = Library.getMonth(-3);
        this.twoMonthAgo = Library.getMonth(-2);
        this.oneMonthAgo = Library.getMonth(-1);
        this.thisMonth = Library.getMonth(0);
        this.monthFirstDate = Library.getMonthFirstDate();
        this.today = Library.getTodayDate();
        this.lastYearOneMonthAgo = Library.getThisDate(-1, -1);
        this.lastYearTwoMonthAgo = Library.getThisDate(-1, -2);
        this.lastYearCurrentMonth = Library.getThisDate(-1, 0);
        this.getBrandWiseYearlySalesDetails();
    }
    getBrandWiseYearlySalesDetails() {
        this.productSales = null;
        setTimeout("showLoader()", 100);
        this.salesService.getBrandWiseYearlySalesDetails(this.Brand['BrandId'], "ZM", "0")
            .subscribe(data => this.setReport(data), error => AlertMessage.Error = error);
    }
    setReport(data) {
        // console.log(data);
        // for(var x=0;x<data.length;x++) this.totalAmount += Library.valueDouble(data[x].NoOfInvoice);
        this.productSales = data['productSales'];
        this.productDailySales = data['productDailySales'];
        this.zoneSales = this.regionSales = this.areaSales = this.territorySales = null;
        this.openedZoneId = this.openedRegionId = this.openedAreaId = 0;
        this.zoneSales = data['zoneSales'];
        for (var x = 0; x < this.zoneSales.length; x++) {
            this.zoneSales[x].Growth = this.getGrowth(this.zoneSales[x].UptoSales3, this.zoneSales[x].UptoSales2);
        }
        setTimeout("calculateTableTotal('tblProductYearly" + this.Brand['BrandId'] + "')", 500);
        setTimeout("calculateTableTotal('tblProductDaily" + this.Brand['BrandId'] + "')", 500);
        setTimeout("calculateTableTotal('tblZoneDetails" + this.Brand['BrandId'] + "')", 500);
        setTimeout("hideLoader()", 100);
    }
    /////////////////////////////////////////////////////////////
    getRegionSales(zone) {
        // console.log(zone);
        if (this.openedZoneId == zone['LocationID']) {
            this.openedZoneId = 0;
            return;
        }
        this.openedZoneId = zone['LocationID'];
        this.selectedZone = zone;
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
        this.salesService.getBrandWiseYearlySalesDetails(this.Brand['BrandId'], "RM", zoneID)
            .subscribe(data => this.setRegionReport(data), error => AlertMessage.Error = error);
    }
    setRegionReport(data) {
        // console.log(data);
        this.productSales = data['productSales'];
        this.productDailySales = data['productDailySales'];
        this.regionSales = data['zoneSales'];
        for (var x = 0; x < this.regionSales.length; x++) {
            this.regionSales[x].Growth = this.getGrowth(this.regionSales[x].UptoSales3, this.regionSales[x].UptoSales2);
        }
        setTimeout("calculateTableTotal('tblRegionDetails" + this.selectedZone['LocationID'] + "')", 500);
        setTimeout("scrollToDiv2('tblRegionDetails" + this.selectedZone['LocationID'] + "',100)", 100);
        setTimeout("hideLoader()", 10);
        this.openedZoneId = 1;
    }
    // Area ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    getAreaSales(region) {
        // console.log(region);
        if (this.openedRegionId == region['LocationID']) {
            this.openedRegionId = 0;
            return;
        }
        this.openedRegionId = region['LocationID'];
        this.selectedRegion = region;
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
        this.salesService.getBrandWiseYearlySalesDetails(this.Brand['BrandId'], "AM", regionID)
            .subscribe(data => this.setAreaReport(data), error => AlertMessage.Error = error);
    }
    setAreaReport(data) {
        this.productSales = data['productSales'];
        this.productDailySales = data['productDailySales'];
        this.areaSales = data['zoneSales'];
        for (var x = 0; x < this.areaSales.length; x++) {
            this.areaSales[x].Growth = this.getGrowth(this.areaSales[x].UptoSales3, this.areaSales[x].UptoSales2);
        }
        setTimeout("calculateTableTotal('tblAreaDetails" + this.selectedRegion['LocationID'] + "')", 500);
        setTimeout("scrollToDiv2('tblAreaDetails" + this.selectedRegion['LocationID'] + "',300)", 100);
        setTimeout("hideLoader()", 10);
    }
    // Territory ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    getTerritorySales(area) {
        if (this.openedAreaId == area['LocationID']) {
            this.openedAreaId = 0;
            return;
        }
        this.openedAreaId = area['LocationID'];
        this.selectedArea = area;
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
        this.salesService.getBrandWiseYearlySalesDetails(this.Brand['BrandId'], "TM", areaID)
            .subscribe(data => this.setTerritoryReport(data), error => AlertMessage.Error = error);
    }
    setTerritoryReport(data) {
        this.productSales = data['productSales'];
        this.productDailySales = data['productDailySales'];
        this.territorySales = data['zoneSales'];
        for (var x = 0; x < this.territorySales.length; x++) {
            this.territorySales[x].Growth = this.getGrowth(this.territorySales[x].UptoSales3, this.territorySales[x].UptoSales2);
        }
        setTimeout("calculateTableTotal('tblTerritoryDetails" + this.selectedArea['LocationID'] + "')", 500);
        setTimeout("scrollToDiv2('tblTerritoryDetails" + this.selectedArea['LocationID'] + "',300)", 100);
        setTimeout("hideLoader()", 10);
    }
    closeThis() {
        this.Brand.IsOpen = false;
    }
    ///////////////////////////////////////////////////////////////
    getAverage(TotalSales, ShareParcent) {
        return Library.getAverage(TotalSales, ShareParcent);
    }
    getAchievement(TotalSales, Target) {
        return Library.getAchievement(TotalSales, Target);
    }
    getGrowth(TotalSales, LastMonthSales) {
        return Library.getGrowth(TotalSales, LastMonthSales);
    }
}; // END of MAIN CLASS
__decorate([
    Input(),
    __metadata("design:type", Object)
], BrandWiseSalesDetails.prototype, "Brand", void 0);
BrandWiseSalesDetails = __decorate([
    Component({
        selector: 'BrandWiseSalesDetails',
        templateUrl: 'BrandWiseSalesDetails.html'
    }),
    __metadata("design:paramtypes", [UserService, SalesReportService, AuthGuard])
], BrandWiseSalesDetails);
export { BrandWiseSalesDetails };
//# sourceMappingURL=BrandWiseSalesDetails.js.map