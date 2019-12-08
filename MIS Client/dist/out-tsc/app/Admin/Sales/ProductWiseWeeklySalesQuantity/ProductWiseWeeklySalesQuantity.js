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
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let ProductWiseWeeklySalesQuantity = class ProductWiseWeeklySalesQuantity {
    constructor(authGuard, userService, salesService) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.salesService = salesService;
        this.fromDate = "";
        this.toDate = "";
        this.weeklySales = [];
        this.salesValueReport = [];
        this.yearNumber = Array(4).fill(0).map((x, i) => i);
        this.years = [];
        this.monthNumber = Array(12).fill(0).map((x, i) => i);
        this.months = moment.monthsShort();
        this.currentMonthWeeks = [];
        this.currentMonth = "";
        this.previousMonth1 = "";
        this.previousMonth2 = "";
        this.selectedYear = "";
        this.selectedMonth = "";
        this.selectedDate = "";
        this.OAList = [];
        this.zoneNames = [];
        this.regionNames = [];
        this.areaNames = [];
        this.territoryNames = [];
        this.selectedOA = "";
        this.selectedZone = "";
        this.selectedRegion = "";
        this.selectedArea = "";
        this.territoryDetails = [];
        this.locations = [];
        this.selectedLocationLevel = "";
        this.selectedLocationCode = "";
        this.selectedProduct = "";
        this.showBack = false;
        this.IsNational = false;
        this.showSendSMS = false;
        this.userLocationLevel = "";
        this.monthNo = 0;
        this.dailyNationalSales = [];
        this.isDailyDetailsRightPanel = false;
        this.LocationTitle = " TOTAL";
        this.showCurrentMonthStyle = false;
        this.showPreviousMonth1Style = false;
        this.showPreviousMonth2Style = false;
    }
    ngOnInit() {
        this.employeeID = "";
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.employeeID = this.user['employeeid'];
        this.userLocationLevel = this.user.locationlevel;
        if (this.user.locationlevel == "" || this.user.locationlevel == null)
            this.userLocationLevel = 'HOEmployee';
        if (this.employeeID == "LPL02693" || this.employeeID == "LPL02773" || this.employeeID == "LPL02786" || this.employeeID == "LPL02913")
            this.showSendSMS = true;
        else
            this.showSendSMS = false;
        this.getWorkingProductID();
        this.generateDates();
        if (this.userLocationLevel == 'OA' || this.userLocationLevel == 'HOEmployee')
            this.getOAList();
        if (this.userLocationLevel == 'ZM') {
            this.selectedZone = this.user.locationcode;
            this.getZones();
        }
        if (this.userLocationLevel == 'RM')
            this.getRegions();
        if (this.userLocationLevel == 'AM')
            this.getAreas();
    }
    generateDates() {
        for (var x = 0; x < 4; x++) {
            this.years[x] = moment().subtract(x, 'years').format('YYYY');
        }
        var day, firstDay, seventhDay, eigththDay, fourteenthDay, fifteenthDay, twentyfirstDay, twentysecondDay, lastDay;
        day = moment();
        firstDay = moment(day).startOf('month').format('D');
        seventhDay = moment(firstDay).add(6, 'day').format('D');
        eigththDay = moment(firstDay).add(7, 'day').format('D');
        fourteenthDay = moment(firstDay).add(13, 'day').format('D');
        fifteenthDay = moment(firstDay).add(14, 'day').format('D');
        twentyfirstDay = moment(firstDay).add(20, 'day').format('D');
        twentysecondDay = moment(firstDay).add(21, 'day').format('D');
        lastDay = moment(day).endOf('month').format('D');
        this.currentMonthWeeks = [firstDay, seventhDay, eigththDay, fourteenthDay, fifteenthDay, twentyfirstDay, twentysecondDay, lastDay];
        this.selectedYear = moment().format('YYYY');
        this.selectedMonth = moment().format('MMM');
        this.selectedDate = Library.convertToMySqlDate(moment().startOf('month').format('L'));
        this.currentMonth = moment().format('MMM');
        this.previousMonth1 = moment().subtract(1, 'month').format('MMM');
        this.previousMonth2 = moment().subtract(2, 'month').format('MMM');
    }
    getOAList() {
        this.salesService.getSalesLocationList('OA', '0')
            .subscribe(data => this.setReport('OA', data), error => AlertMessage.Error = error);
    }
    getZones() {
        this.showBack = true;
        this.selectedZone = "";
        this.selectedRegion = "";
        this.selectedArea = "";
        if (this.selectedOA == "0")
            this.IsNational = true;
        else
            this.IsNational = false;
        if (this.userLocationLevel == 'ZM')
            this.selectedOA = "0";
        this.salesService.getSalesLocationList('ZM', this.selectedOA)
            .subscribe(data => this.setReport('ZM', data), error => AlertMessage.Error = error);
    }
    getRegions() {
        this.IsNational = false;
        this.selectedRegion = "";
        this.selectedArea = "";
        if (this.userLocationLevel == 'RM')
            this.selectedZone = "0";
        this.salesService.getSalesLocationList('RM', this.selectedZone)
            .subscribe(data => this.setReport('RM', data), error => AlertMessage.Error = error);
    }
    getAreas() {
        this.selectedArea = "";
        this.IsNational = false;
        if (this.userLocationLevel == 'AM')
            this.selectedRegion = "0";
        this.salesService.getSalesLocationList('AM', this.selectedRegion)
            .subscribe(data => this.setReport('AM', data), error => AlertMessage.Error = error);
    }
    setReport(LocationLevel, data) {
        if (LocationLevel == "OA") {
            this.OAList = data;
            // this.getWeeklySales("OA", this.selectedOA);
        }
        else if (LocationLevel == "ZM") {
            if (this.userLocationLevel == 'ZM')
                this.zoneNames = data.filter(r => r.LocationCode == this.user.locationcode);
            else
                this.zoneNames = data;
            // this.getWeeklySales("ZM", this.selectedOA);
        }
        else if (LocationLevel == "RM") {
            if (this.userLocationLevel == 'RM')
                this.regionNames = data.filter(r => r.LocationCode == this.user.locationcode);
            else
                this.regionNames = data;
            // this.getWeeklySales("RM", this.selectedZone);
        }
        else if (LocationLevel == "AM") {
            if (this.userLocationLevel == 'AM')
                this.areaNames = data.filter(r => r.LocationCode == this.user.locationcode);
            else
                this.areaNames = data;
            // this.getWeeklySales("AM", this.selectedRegion);
        }
        this.loadData();
    }
    getTerritorySalesReport() {
        this.getWeeklySales("TM", this.selectedArea);
    }
    getWeeklySales(LocationLevel, LocationCode) {
        if (LocationCode == null || LocationCode == "")
            return;
        this.selectedLocationLevel = LocationLevel;
        this.selectedLocationCode = LocationCode;
        this.salesService.getProductWeeklySales(this.selectedLocationLevel, this.selectedLocationCode, this.selectedDate)
            .subscribe(data => this.setWeeklySales(data), error => AlertMessage.Error = error);
    }
    setWeeklySales(data) {
        this.weeklySales = data['quantityReport'];
        this.locations = data["salesLocationEmployees"];
        this.territoryDetails = this.weeklySales[0]["TerritoryDetails"];
        this.salesValueReport = data['salesValueReport'];
        // total calculation
        for (var x = 0; x < this.weeklySales.length; x++) {
            this.weeklySales[x]['currentMonthTotal'] = 0;
            this.weeklySales[x]['PreviousMonth1Total'] = 0;
            this.weeklySales[x]['PreviousMonth2Total'] = 0;
            for (var y = 0; y < this.weeklySales[x].TerritoryDetails.length; y++) {
                this.weeklySales[x].TerritoryDetails[y]['currentMonthTotal'] = Library.valueDouble(this.weeklySales[x].TerritoryDetails[y].CurrentMonthWeek1Quantity)
                    + Library.valueDouble(this.weeklySales[x].TerritoryDetails[y].CurrentMonthWeek2Quantity)
                    + Library.valueDouble(this.weeklySales[x].TerritoryDetails[y].CurrentMonthWeek3Quantity)
                    + Library.valueDouble(this.weeklySales[x].TerritoryDetails[y].CurrentMonthWeek4Quantity);
                this.weeklySales[x].TerritoryDetails[y]['PreviousMonth1Total'] = Library.valueDouble(this.weeklySales[x].TerritoryDetails[y].PreviousMonth1Week1Quantity)
                    + Library.valueDouble(this.weeklySales[x].TerritoryDetails[y].PreviousMonth1Week2Quantity)
                    + Library.valueDouble(this.weeklySales[x].TerritoryDetails[y].PreviousMonth1Week3Quantity)
                    + Library.valueDouble(this.weeklySales[x].TerritoryDetails[y].PreviousMonth1Week4Quantity);
                this.weeklySales[x].TerritoryDetails[y]['PreviousMonth2Total'] = Library.valueDouble(this.weeklySales[x].TerritoryDetails[y].PreviousMonth2Week1Quantity)
                    + Library.valueDouble(this.weeklySales[x].TerritoryDetails[y].PreviousMonth2Week2Quantity)
                    + Library.valueDouble(this.weeklySales[x].TerritoryDetails[y].PreviousMonth2Week3Quantity)
                    + Library.valueDouble(this.weeklySales[x].TerritoryDetails[y].PreviousMonth2Week4Quantity);
                this.weeklySales[x]['currentMonthTotal'] += this.weeklySales[x].TerritoryDetails[y]['currentMonthTotal'];
                this.weeklySales[x]['PreviousMonth1Total'] += this.weeklySales[x].TerritoryDetails[y]['PreviousMonth1Total'];
                this.weeklySales[x]['PreviousMonth2Total'] += this.weeklySales[x].TerritoryDetails[y]['PreviousMonth2Total'];
            }
        }
        this.salesValueReport['currentMonthTotal'] = 0;
        this.salesValueReport['PreviousMonth1Total'] = 0;
        this.salesValueReport['PreviousMonth2Total'] = 0;
        for (var x = 0; x < this.salesValueReport.length; x++) {
            this.salesValueReport['currentMonthTotal'] += this.getMonthlySalesTotal(this.salesValueReport[x].CurrentMonthWeek1Sales, this.salesValueReport[x].CurrentMonthWeek2Sales, this.salesValueReport[x].CurrentMonthWeek3Sales, this.salesValueReport[x].CurrentMonthWeek4Sales);
            this.salesValueReport['PreviousMonth1Total'] += this.getMonthlySalesTotal(this.salesValueReport[x].PreviousMonth1Week1Sales, this.salesValueReport[x].PreviousMonth1Week2Sales, this.salesValueReport[x].PreviousMonth1Week3Sales, this.salesValueReport[x].PreviousMonth1Week4Sales);
            this.salesValueReport['PreviousMonth2Total'] += this.getMonthlySalesTotal(this.salesValueReport[x].PreviousMonth2Week1Sales, this.salesValueReport[x].PreviousMonth2Week2Sales, this.salesValueReport[x].PreviousMonth2Week3Sales, this.salesValueReport[x].PreviousMonth2Week4Sales);
        }
    }
    Reset() {
        this.selectedZone = "";
        this.selectedRegion = "";
        this.selectedArea = "";
        this.selectedOA = "";
        this.weeklySales = [];
        this.territoryDetails = [];
        // this.monthNumber = 
    }
    setMonth() {
        this.monthNo = 0;
        for (var x = 0; x < 12; x++) {
            if (this.months[x] == this.selectedMonth)
                this.monthNo = x;
        }
        this.currentMonth = this.months[this.monthNo];
        if (this.monthNo == 0) {
            this.previousMonth1 = this.months[11];
            this.previousMonth2 = this.months[10];
        }
        else if (this.monthNo == 1) {
            this.previousMonth1 = this.months[Library.valueInt(this.monthNo) - Library.valueInt(1)];
            this.previousMonth2 = this.months[11];
        }
        else {
            this.previousMonth1 = this.months[Library.valueInt(this.monthNo) - Library.valueInt(1)];
            this.previousMonth2 = this.months[Library.valueInt(this.monthNo) - Library.valueInt(2)];
        }
        var reportMonth = Library.valueInt(this.monthNo) + Library.valueInt(1);
        this.selectedDate = this.selectedYear + "-" + reportMonth + "-01";
        this.loadData();
    }
    loadData() {
        var locationLevel = "";
        var locationCode = "";
        if (this.selectedArea != "") {
            locationLevel = "TM";
            locationCode = this.selectedArea;
        }
        else if (this.selectedRegion != "") {
            locationLevel = "AM";
            locationCode = this.selectedRegion;
        }
        else if (this.selectedZone != "") {
            locationLevel = "RM";
            locationCode = this.selectedZone;
        }
        else if (this.selectedOA != "") {
            locationLevel = "ZM";
            locationCode = this.selectedOA;
        }
        else {
            this.weeklySales = [];
            this.showBack = false;
        }
        if (locationLevel == this.user.locationlevel && locationLevel == "ZM") {
            locationLevel = "RM";
            locationCode = this.user.locationcode;
            this.selectedZone = locationCode;
            this.getRegions();
            return;
        }
        else if (locationLevel == this.user.locationlevel && locationLevel == "RM") {
            locationLevel = "AM";
            locationCode = this.user.locationcode;
            this.selectedRegion = locationCode;
            this.getAreas();
            return;
        }
        this.LocationTitle = locationCode + " Monthly TOTAL";
        if (locationLevel == null || locationLevel == "" || locationCode == null || locationCode == "") {
            setTimeout("hideLoader()", 100);
            return;
        }
        this.salesService.getProductWeeklySales(locationLevel, locationCode, this.selectedDate)
            .subscribe(data => this.setWeeklySales(data), error => AlertMessage.Error = error);
    }
    selectProduct(product) {
        this.selectedProduct = product['ProductID'];
        if (!Library.isNullOrEmpty(this.selectedProduct))
            localStorage.setItem('WorkingProductID', this.selectedProduct);
    }
    getWorkingProductID() {
        var productID = localStorage.getItem('WorkingProductID');
        if (productID != null && productID != undefined && productID != "")
            this.selectedProduct = productID;
    }
    backAndLoad() {
        if (this.selectedArea != "")
            this.selectedArea = "";
        else if (this.selectedRegion != "")
            this.selectedRegion = "";
        else if (this.selectedZone != "")
            this.selectedZone = "";
        else if (this.selectedOA != "")
            this.selectedOA = "";
        this.loadData();
    }
    getDailyDetails(productid, MonthIndex) {
        this.showCurrentMonthStyle = false;
        this.showPreviousMonth1Style = false;
        this.showPreviousMonth2Style = false;
        this.dailyNationalSales = [];
        this.monthNo = 0;
        for (var x = 0; x < 12; x++) {
            if (this.months[x] == this.selectedMonth)
                this.monthNo = x;
        }
        var reportMonth = 0;
        var reportDate;
        if (MonthIndex == 0) {
            reportMonth = Library.valueInt(this.monthNo) + Library.valueInt(1);
            this.showCurrentMonthStyle = true;
        }
        else if (MonthIndex == -1) {
            reportMonth = Library.valueInt(this.monthNo) + Library.valueInt(0);
            this.showPreviousMonth1Style = true;
        }
        else if (MonthIndex == -2) {
            reportMonth = Library.valueInt(this.monthNo) + Library.valueInt(-1);
            this.showPreviousMonth2Style = true;
        }
        var mm = reportMonth.toString();
        if (Library.valueInt(mm) < 10)
            mm = "0" + mm;
        reportDate = this.selectedYear + "-" + mm + "-01";
        if (this.selectedOA != "0") {
            this.isDailyDetailsRightPanel = false;
        }
        else if (this.selectedOA == "0") {
            this.isDailyDetailsRightPanel = true;
            this.salesService.getProductDailyNationalSales(productid, reportDate)
                .subscribe(data => this.setDailyDetails(data), error => AlertMessage.Error = error);
        }
    }
    setDailyDetails(data) {
        this.dailyNationalSales = data;
        setTimeout("calculateTableTotal('tblDailyReport')", 50);
    }
    getMonthlySalesTotal(week1Sales, week2Sales, week3Sales, week4Sales) {
        var MonthlySalesTotal = Library.valueDouble(week1Sales) + Library.valueDouble(week2Sales) + Library.valueDouble(week3Sales) + Library.valueDouble(week4Sales);
        return MonthlySalesTotal;
    }
    showProductWiseWeeklySalesMonthlyDetails(index) {
        for (let i = 0; i < this.weeklySales.length; i++) {
            if (i == index)
                continue;
            else
                this.weeklySales[i].IsOpen = false;
        }
        this.weeklySales[index].IsOpen = !this.weeklySales[index].IsOpen;
    }
};
ProductWiseWeeklySalesQuantity = __decorate([
    Component({
        templateUrl: 'ProductWiseWeeklySalesQuantity.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, SalesService])
], ProductWiseWeeklySalesQuantity);
export { ProductWiseWeeklySalesQuantity };
// End of Main Class
//# sourceMappingURL=ProductWiseWeeklySalesQuantity.js.map