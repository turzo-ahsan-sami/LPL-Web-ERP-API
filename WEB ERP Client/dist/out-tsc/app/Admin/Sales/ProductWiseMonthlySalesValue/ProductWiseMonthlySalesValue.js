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
let ProductWiseMonthlySalesValue = class ProductWiseMonthlySalesValue {
    constructor(authGuard, userService, salesService) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.salesService = salesService;
        this.fromDate = "";
        this.toDate = "";
        this.monthlySales = [];
        this.salesValueReport = [];
        this.yearNumber = Array(4).fill(0).map((x, i) => i);
        this.years = [];
        this.monthNumber = Array(12).fill(0).map((x, i) => i);
        this.months = moment.monthsShort();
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
        this.LocationDetails = [];
        this.locations = [];
        this.selectedLocationLevel = "";
        this.selectedLocationCode = "";
        this.selectedBrand = "";
        this.selectedLocations = "";
        this.showBack = false;
        this.IsNational = false;
        this.showSendSMS = false;
        this.userLocationLevel = "";
        this.monthNo = 0;
        this.dailyNationalSales = [];
        this.isDailyDetailsRightPanel = false;
        this.LocationTitle = " TOTAL";
        this.isQuarter1 = true;
        this.isQuarter2 = true;
        this.isQuarter3 = true;
        this.isQuarter4 = false;
        this.colspan = 15;
        this.colspanSubReport = 15 + 4;
        this.LocationIndex = 0;
        this.isQuantityDetails = false;
        this.selectedBrandName = "";
        this.currentMonthNo = 0;
        this.monthlySalesQuantity = [];
        this.locationsQuantity = [];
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
        this.getWorkingBrandID();
        this.setQuarter();
        this.generateMonths();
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
    generateMonths() {
        for (var x = 0; x < 4; x++) {
            this.years[x] = moment().subtract(x, 'years').format('YYYY');
        }
        this.selectedYear = moment().format('YYYY');
        this.selectedMonth = moment().format('MMM');
        this.selectedDate = Library.convertToMySqlDate(moment().startOf('month').format('L'));
        this.currentMonth = moment().format('MMM');
        this.previousMonth1 = moment().subtract(1, 'month').format('MMM');
        this.previousMonth2 = moment().subtract(2, 'month').format('MMM');
        for (var i = 0; i < 12; i++)
            if (this.months[i] == this.currentMonth)
                this.currentMonthNo = i + 1;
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
        this.LocationIndex = 0;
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
        this.LocationIndex = 1;
        if (this.userLocationLevel == 'RM')
            this.selectedZone = "0";
        this.salesService.getSalesLocationList('RM', this.selectedZone)
            .subscribe(data => this.setReport('RM', data), error => AlertMessage.Error = error);
    }
    getAreas() {
        this.selectedArea = "";
        this.IsNational = false;
        this.LocationIndex = 2;
        if (this.userLocationLevel == 'AM')
            this.selectedRegion = "0";
        this.salesService.getSalesLocationList('AM', this.selectedRegion)
            .subscribe(data => this.setReport('AM', data), error => AlertMessage.Error = error);
    }
    setReport(LocationLevel, data) {
        this.selectedLocations = "";
        if (LocationLevel == "OA") {
            this.OAList = data;
        }
        else if (LocationLevel == "ZM") {
            if (this.userLocationLevel == 'ZM')
                this.zoneNames = data.filter(r => r.LocationCode == this.user.locationcode);
            else
                this.zoneNames = data;
            for (var x = 0; x < this.zoneNames.length; x++) {
                this.selectedLocations += this.zoneNames[x].LocationCode + ",";
                this.zoneNames[x].IsSelected = true;
            }
        }
        else if (LocationLevel == "RM") {
            if (this.userLocationLevel == 'RM')
                this.regionNames = data.filter(r => r.LocationCode == this.user.locationcode);
            else
                this.regionNames = data;
            for (var x = 0; x < this.regionNames.length; x++) {
                this.selectedLocations += this.regionNames[x].LocationCode + ",";
                this.regionNames[x].IsSelected = true;
            }
        }
        else if (LocationLevel == "AM") {
            if (this.userLocationLevel == 'AM')
                this.areaNames = data.filter(r => r.LocationCode == this.user.locationcode);
            else
                this.areaNames = data;
            for (var x = 0; x < this.areaNames.length; x++) {
                this.selectedLocations += this.areaNames[x].LocationCode + ",";
                this.areaNames[x].IsSelected = true;
            }
        }
        this.loadData();
    }
    getTerritorySalesReport() {
        this.getMonthlySales("TM", this.selectedArea);
    }
    getMonthlySales(LocationLevel, LocationCode) {
        if (LocationCode == null || LocationCode == "")
            return;
        this.selectedLocationLevel = LocationLevel;
        this.selectedLocationCode = LocationCode;
        this.salesService.getProductMonthlyValueAverage(this.selectedLocationLevel, this.selectedLocationCode)
            .subscribe(data => this.setMonthlySales(data), error => AlertMessage.Error = error);
    }
    setMonthlySales(data) {
        this.locations = data["salesLocationEmployees"];
        this.monthlySales = data['valueReport']['report'];
        this.salesValueReport = data['valueReport']['reportTotal'];
        this.LocationDetails = this.monthlySales[0]["LocationDetails"];
        this.monthlySales[0]['LocationDetails'][0].IsSelected = false;
        for (var x = 0; x < this.salesValueReport.length; x++) {
            this.salesValueReport[x]['MonthTotalSales'] = Library.valueDouble(this.salesValueReport[x].Month1Sales)
                + Library.valueDouble(this.salesValueReport[x].Month2Sales)
                + Library.valueDouble(this.salesValueReport[x].Month3Sales)
                + Library.valueDouble(this.salesValueReport[x].Month4Sales)
                + Library.valueDouble(this.salesValueReport[x].Month5Sales)
                + Library.valueDouble(this.salesValueReport[x].Month6Sales)
                + Library.valueDouble(this.salesValueReport[x].Month7Sales)
                + Library.valueDouble(this.salesValueReport[x].Month8Sales)
                + Library.valueDouble(this.salesValueReport[x].Month9Sales)
                + Library.valueDouble(this.salesValueReport[x].Month10Sales)
                + Library.valueDouble(this.salesValueReport[x].Month11Sales)
                + Library.valueDouble(this.salesValueReport[x].Month12Sales);
            this.salesValueReport[x]['quarter1Sales'] = Library.valueDouble(this.salesValueReport[x].Month1Sales)
                + Library.valueDouble(this.salesValueReport[x].Month2Sales)
                + Library.valueDouble(this.salesValueReport[x].Month3Sales);
            this.salesValueReport[x]['quarter2Sales'] = Library.valueDouble(this.salesValueReport[x].Month4Sales)
                + Library.valueDouble(this.salesValueReport[x].Month5Sales)
                + Library.valueDouble(this.salesValueReport[x].Month6Sales);
            this.salesValueReport[x]['quarter3Sales'] = Library.valueDouble(this.salesValueReport[x].Month7Sales)
                + Library.valueDouble(this.salesValueReport[x].Month8Sales)
                + Library.valueDouble(this.salesValueReport[x].Month9Sales);
            this.salesValueReport[x]['quarter4Sales'] = Library.valueDouble(this.salesValueReport[x].Month10Sales)
                + Library.valueDouble(this.salesValueReport[x].Month11Sales)
                + Library.valueDouble(this.salesValueReport[x].Month12Sales);
            this.salesValueReport[x]['Quarter2Growth'] = Library.getGrowth(Library.valueDouble(this.salesValueReport[x]['quarter2Sales']), Library.valueDouble(this.salesValueReport[x]['quarter1Sales']));
            this.salesValueReport[x]['Quarter3Growth'] = Library.getGrowth(Library.valueDouble(this.salesValueReport[x]['quarter3Sales']), Library.valueDouble(this.salesValueReport[x]['quarter2Sales']));
            this.salesValueReport[x]['Quarter4Growth'] = Library.getGrowth(Library.valueDouble(this.salesValueReport[x]['quarter4Sales']), Library.valueDouble(this.salesValueReport[x]['quarter3Sales']));
        }
        for (var x = 0; x < this.monthlySales.length; x++) {
            this.monthlySales[x]['LocationTotal'] = 0;
            for (var y = 0; y < this.monthlySales[x].LocationDetails.length; y++) {
                this.monthlySales[x].LocationDetails[y]['quarter1Total'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month1SalesValue)
                    + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month2SalesValue)
                    + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month3SalesValue);
                this.monthlySales[x].LocationDetails[y]['quarter2Total'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month4SalesValue)
                    + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month5SalesValue)
                    + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month6SalesValue);
                this.monthlySales[x].LocationDetails[y]['quarter3Total'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month7SalesValue)
                    + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month8SalesValue)
                    + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month9SalesValue);
                this.monthlySales[x].LocationDetails[y]['quarter4Total'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month10SalesValue)
                    + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month11SalesValue)
                    + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month12SalesValue);
                this.monthlySales[x].LocationDetails[y]['currentLocationTotal'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month1SalesValue)
                    + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month2SalesValue)
                    + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month3SalesValue)
                    + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month4SalesValue)
                    + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month5SalesValue)
                    + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month6SalesValue)
                    + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month7SalesValue)
                    + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month8SalesValue)
                    + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month9SalesValue)
                    + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month10SalesValue)
                    + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month11SalesValue)
                    + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month12SalesValue);
                this.monthlySales[x].LocationDetails[y]['Quarter2Growth'] = Library.getGrowth(Library.valueDouble(this.monthlySales[x].LocationDetails[y]['quarter2Total']), Library.valueDouble(this.monthlySales[x].LocationDetails[y]['quarter1Total']));
                this.monthlySales[x].LocationDetails[y]['Quarter3Growth'] = Library.getGrowth(Library.valueDouble(this.monthlySales[x].LocationDetails[y]['quarter3Total']), Library.valueDouble(this.monthlySales[x].LocationDetails[y]['quarter2Total']));
                this.monthlySales[x].LocationDetails[y]['Quarter4Growth'] = Library.getGrowth(Library.valueDouble(this.monthlySales[x].LocationDetails[y]['quarter4Total']), Library.valueDouble(this.monthlySales[x].LocationDetails[y]['quarter3Total']));
            }
        }
        this.getCurrentMonthShortage();
        this.getBrandTotalAndGrowth();
    }
    getCurrentMonthShortage() {
        for (var x = 0; x < this.monthlySales.length; x++) {
            for (var y = 0; y < this.monthlySales[x].LocationDetails.length; y++) {
                this.monthlySales[x].LocationDetails[y]['currentMonthShortage'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y][this.MonthSalesValue(this.currentMonthNo - 1)]) - Library.valueDouble(this.monthlySales[x].LocationDetails[y][this.MonthSalesValue(this.currentMonthNo)]);
            }
        }
    }
    getBrandTotalAndGrowth() {
        this.salesValueReport['SalesTotal'] = 0;
        for (var x = 0; x < this.monthlySales.length; x++) {
            this.monthlySales[x]['firstMonthSalesValue'] = 0;
            this.monthlySales[x]['lastMonthSalesValue'] = 0;
            for (var y = 0; y < this.monthlySales[x].LocationDetails.length; y++) {
                this.monthlySales[x]['firstMonthSalesValue'] += Library.valueDouble(this.monthlySales[x].LocationDetails[y][this.MonthSalesValue(1)]);
                this.monthlySales[x]['lastMonthSalesValue'] += Library.valueDouble(this.monthlySales[x].LocationDetails[y][this.MonthSalesValue(this.currentMonthNo - 1)]);
                this.monthlySales[x]['LocationTotal'] += this.monthlySales[x].LocationDetails[y]['currentLocationTotal'];
            }
            this.monthlySales[x]['GrowthUpto'] = Library.getGrowth(Library.valueDouble(this.monthlySales[x]['lastMonthSalesValue']), Library.valueDouble(this.monthlySales[x]['firstMonthSalesValue']));
            this.salesValueReport['SalesTotal'] += this.monthlySales[x]['LocationTotal'];
        }
        this.salesValueReport['firstMonthSalesValue'] = 0;
        this.salesValueReport['lastMonthSalesValue'] = 0;
        for (var x = 0; x < this.salesValueReport.length; x++) {
            this.salesValueReport['firstMonthSalesValue'] += Library.valueDouble(this.salesValueReport[x][this.MonthSales(1)]);
            this.salesValueReport['lastMonthSalesValue'] += Library.valueDouble(this.salesValueReport[x][this.MonthSales(this.currentMonthNo - 1)]);
        }
        this.salesValueReport['GrowthUpto'] = Library.getGrowth(Library.valueDouble(this.salesValueReport['lastMonthSalesValue']), Library.valueDouble(this.salesValueReport['firstMonthSalesValue']));
    }
    MonthSalesValue(n) {
        return ("Month" + n.toString() + "SalesValue");
    }
    MonthSales(n) {
        return ("Month" + n.toString() + "Sales");
    }
    Reset() {
        this.selectedZone = "";
        this.selectedRegion = "";
        this.selectedArea = "";
        this.selectedOA = "";
        this.monthlySales = [];
        this.LocationDetails = [];
        this.LocationIndex = -1;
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
        if (this.monthNo == 1) {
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
            this.monthlySales = [];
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
        if (locationCode == '0')
            this.LocationTitle = "National TOTAL";
        else
            this.LocationTitle = locationCode + " TOTAL";
        if (locationLevel == null || locationLevel == "" || locationCode == null || locationCode == "") {
            setTimeout("hideLoader()", 100);
            return;
        }
        this.selectedLocationLevel = locationLevel;
        this.selectedLocationCode = locationCode;
        this.salesService.getProductMonthlyValueAverage(this.selectedLocationLevel, this.selectedLocationCode)
            .subscribe(data => this.setMonthlySales(data), error => AlertMessage.Error = error);
    }
    selectBrand(brand) {
        this.selectedBrand = brand['BrandId'];
        if (!Library.isNullOrEmpty(this.selectedBrand))
            localStorage.setItem('MonthlySalesBrandID', this.selectedBrand);
    }
    getWorkingBrandID() {
        var BrandID = localStorage.getItem('MonthlySalesBrandID');
        if (BrandID != null && BrandID != undefined && BrandID != "")
            this.selectedBrand = BrandID;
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
        if (this.selectedOA != "0")
            return;
        this.dailyNationalSales = [];
        this.isDailyDetailsRightPanel = true;
        this.monthNo = 0;
        for (var x = 0; x < 12; x++) {
            if (this.months[x] == this.selectedMonth)
                this.monthNo = x;
        }
        var reportMonth = 0;
        var reportDate;
        if (MonthIndex == 0) {
            reportMonth = Library.valueInt(this.monthNo) + Library.valueInt(1);
        }
        else if (MonthIndex == -1) {
            reportMonth = Library.valueInt(this.monthNo) + Library.valueInt(0);
        }
        else if (MonthIndex == -2) {
            reportMonth = Library.valueInt(this.monthNo) + Library.valueInt(-1);
        }
        var mm = reportMonth.toString();
        if (Library.valueInt(mm) < 10)
            mm = "0" + mm;
        reportDate = this.selectedYear + "-" + mm + "-01";
        this.salesService.getProductDailyNationalSales(productid, reportDate)
            .subscribe(data => this.setDailyDetails(data), error => AlertMessage.Error = error);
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
        for (let i = 0; i < this.monthlySales.length; i++) {
            if (i == index)
                continue;
            else
                this.monthlySales[i].IsOpen = false;
        }
        this.monthlySales[index].IsOpen = !this.monthlySales[index].IsOpen;
    }
    setQuarter() {
        this.isQuarter1 = this.isQuarter2 = this.isQuarter3 = this.isQuarter4 = false;
        var currentMonth = moment().format('MMM').toLowerCase();
        if (currentMonth == 'jan' || currentMonth == 'feb' || currentMonth == 'mar')
            this.isQuarter1 = true;
        else if (currentMonth == 'apr' || currentMonth == 'may' || currentMonth == 'jun')
            this.isQuarter1 = this.isQuarter2 = true;
        else if (currentMonth == 'jul' || currentMonth == 'aug' || currentMonth == 'sep')
            this.isQuarter1 = this.isQuarter2 = this.isQuarter3 = true;
        else if (currentMonth == 'oct' || currentMonth == 'nov' || currentMonth == 'dec')
            this.isQuarter1 = this.isQuarter2 = this.isQuarter3 = this.isQuarter4 = true;
        this.calculateColspan();
    }
    selectQuarter(num) {
        if (num == 1)
            this.isQuarter1 = !this.isQuarter1;
        if (num == 2)
            this.isQuarter2 = !this.isQuarter2;
        if (num == 3)
            this.isQuarter3 = !this.isQuarter3;
        if (num == 4)
            this.isQuarter4 = !this.isQuarter4;
        this.calculateColspan();
    }
    calculateColspan() {
        if (this.isQuarter1 == true && this.isQuarter2 == true && this.isQuarter3 == true && this.isQuarter4 == true)
            this.colspan = 20;
        else if (this.isQuarter1 == true && this.isQuarter2 == true && this.isQuarter3 == true && this.isQuarter4 == false)
            this.colspan = 15;
        else if (this.isQuarter1 == true && this.isQuarter2 == true && this.isQuarter3 == false && this.isQuarter4 == true)
            this.colspan = 15;
        else if (this.isQuarter1 == true && this.isQuarter2 == true && this.isQuarter3 == false && this.isQuarter4 == false)
            this.colspan = 10;
        else if (this.isQuarter1 == true && this.isQuarter2 == false && this.isQuarter3 == true && this.isQuarter4 == true)
            this.colspan = 15;
        else if (this.isQuarter1 == true && this.isQuarter2 == false && this.isQuarter3 == true && this.isQuarter4 == false)
            this.colspan = 10;
        else if (this.isQuarter1 == true && this.isQuarter2 == false && this.isQuarter3 == false && this.isQuarter4 == true)
            this.colspan = 10;
        else if (this.isQuarter1 == true && this.isQuarter2 == false && this.isQuarter3 == false && this.isQuarter4 == false)
            this.colspan = 5;
        else if (this.isQuarter1 == false && this.isQuarter2 == true && this.isQuarter3 == true && this.isQuarter4 == true)
            this.colspan = 16;
        else if (this.isQuarter1 == false && this.isQuarter2 == true && this.isQuarter3 == true && this.isQuarter4 == false)
            this.colspan = 11;
        else if (this.isQuarter1 == false && this.isQuarter2 == true && this.isQuarter3 == false && this.isQuarter4 == true)
            this.colspan = 11;
        else if (this.isQuarter1 == false && this.isQuarter2 == true && this.isQuarter3 == false && this.isQuarter4 == false)
            this.colspan = 6;
        else if (this.isQuarter1 == false && this.isQuarter2 == false && this.isQuarter3 == true && this.isQuarter4 == true)
            this.colspan = 11;
        else if (this.isQuarter1 == false && this.isQuarter2 == false && this.isQuarter3 == true && this.isQuarter4 == false)
            this.colspan = 6;
        else if (this.isQuarter1 == false && this.isQuarter2 == false && this.isQuarter3 == false && this.isQuarter4 == true)
            this.colspan = 6;
        else if (this.isQuarter1 == false && this.isQuarter2 == false && this.isQuarter3 == false && this.isQuarter4 == false)
            this.colspan = 0;
        this.colspanSubReport = this.colspan + 4;
        this.calculateTotal();
    }
    calculateTotal() {
        if (this.isQuarter1 == true && this.isQuarter2 == true && this.isQuarter3 == true && this.isQuarter4 == true) {
            for (var x = 0; x < this.monthlySales.length; x++) {
                this.monthlySales[x]['LocationTotal'] = 0;
                for (var y = 0; y < this.monthlySales[x].LocationDetails.length; y++) {
                    this.monthlySales[x].LocationDetails[y]['currentLocationTotal'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month1SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month2SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month3SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month4SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month5SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month6SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month7SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month8SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month9SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month10SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month11SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month12SalesValue);
                    this.monthlySales[x]['LocationTotal'] += this.monthlySales[x].LocationDetails[y]['currentLocationTotal'];
                }
            }
        }
        else if (this.isQuarter1 == true && this.isQuarter2 == true && this.isQuarter3 == true && this.isQuarter4 == false) {
            for (var x = 0; x < this.monthlySales.length; x++) {
                this.monthlySales[x]['LocationTotal'] = 0;
                for (var y = 0; y < this.monthlySales[x].LocationDetails.length; y++) {
                    this.monthlySales[x].LocationDetails[y]['currentLocationTotal'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month1SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month2SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month3SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month4SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month5SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month6SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month7SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month8SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month9SalesValue);
                    this.monthlySales[x]['LocationTotal'] += this.monthlySales[x].LocationDetails[y]['currentLocationTotal'];
                }
            }
        }
        else if (this.isQuarter1 == true && this.isQuarter2 == true && this.isQuarter3 == false && this.isQuarter4 == true) {
            for (var x = 0; x < this.monthlySales.length; x++) {
                this.monthlySales[x]['LocationTotal'] = 0;
                for (var y = 0; y < this.monthlySales[x].LocationDetails.length; y++) {
                    this.monthlySales[x].LocationDetails[y]['currentLocationTotal'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month1SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month2SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month3SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month4SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month5SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month6SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month10SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month11SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month12SalesValue);
                    this.monthlySales[x]['LocationTotal'] += this.monthlySales[x].LocationDetails[y]['currentLocationTotal'];
                }
            }
        }
        else if (this.isQuarter1 == true && this.isQuarter2 == true && this.isQuarter3 == false && this.isQuarter4 == false) {
            for (var x = 0; x < this.monthlySales.length; x++) {
                this.monthlySales[x]['LocationTotal'] = 0;
                for (var y = 0; y < this.monthlySales[x].LocationDetails.length; y++) {
                    this.monthlySales[x].LocationDetails[y]['currentLocationTotal'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month1SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month2SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month3SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month4SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month5SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month6SalesValue);
                    this.monthlySales[x]['LocationTotal'] += this.monthlySales[x].LocationDetails[y]['currentLocationTotal'];
                }
            }
        }
        else if (this.isQuarter1 == true && this.isQuarter2 == false && this.isQuarter3 == true && this.isQuarter4 == true) {
            for (var x = 0; x < this.monthlySales.length; x++) {
                this.monthlySales[x]['LocationTotal'] = 0;
                for (var y = 0; y < this.monthlySales[x].LocationDetails.length; y++) {
                    this.monthlySales[x].LocationDetails[y]['currentLocationTotal'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month1SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month2SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month3SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month7SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month8SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month9SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month10SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month11SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month12SalesValue);
                    this.monthlySales[x]['LocationTotal'] += this.monthlySales[x].LocationDetails[y]['currentLocationTotal'];
                }
            }
        }
        else if (this.isQuarter1 == true && this.isQuarter2 == false && this.isQuarter3 == true && this.isQuarter4 == false) {
            for (var x = 0; x < this.monthlySales.length; x++) {
                this.monthlySales[x]['LocationTotal'] = 0;
                for (var y = 0; y < this.monthlySales[x].LocationDetails.length; y++) {
                    this.monthlySales[x].LocationDetails[y]['currentLocationTotal'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month1SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month2SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month3SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month7SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month8SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month9SalesValue);
                    this.monthlySales[x]['LocationTotal'] += this.monthlySales[x].LocationDetails[y]['currentLocationTotal'];
                }
            }
        }
        else if (this.isQuarter1 == true && this.isQuarter2 == false && this.isQuarter3 == false && this.isQuarter4 == true) {
            for (var x = 0; x < this.monthlySales.length; x++) {
                this.monthlySales[x]['LocationTotal'] = 0;
                for (var y = 0; y < this.monthlySales[x].LocationDetails.length; y++) {
                    this.monthlySales[x].LocationDetails[y]['currentLocationTotal'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month1SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month2SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month3SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month10SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month11SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month12SalesValue);
                    this.monthlySales[x]['LocationTotal'] += this.monthlySales[x].LocationDetails[y]['currentLocationTotal'];
                }
            }
        }
        else if (this.isQuarter1 == true && this.isQuarter2 == false && this.isQuarter3 == false && this.isQuarter4 == false) {
            for (var x = 0; x < this.monthlySales.length; x++) {
                this.monthlySales[x]['LocationTotal'] = 0;
                for (var y = 0; y < this.monthlySales[x].LocationDetails.length; y++) {
                    this.monthlySales[x].LocationDetails[y]['currentLocationTotal'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month1SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month2SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month3SalesValue);
                    this.monthlySales[x]['LocationTotal'] += this.monthlySales[x].LocationDetails[y]['currentLocationTotal'];
                }
            }
        }
        else if (this.isQuarter1 == false && this.isQuarter2 == true && this.isQuarter3 == true && this.isQuarter4 == true) {
            for (var x = 0; x < this.monthlySales.length; x++) {
                this.monthlySales[x]['LocationTotal'] = 0;
                for (var y = 0; y < this.monthlySales[x].LocationDetails.length; y++) {
                    this.monthlySales[x].LocationDetails[y]['currentLocationTotal'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month4SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month5SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month6SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month7SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month8SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month9SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month10SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month11SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month12SalesValue);
                    this.monthlySales[x]['LocationTotal'] += this.monthlySales[x].LocationDetails[y]['currentLocationTotal'];
                }
            }
        }
        else if (this.isQuarter1 == false && this.isQuarter2 == true && this.isQuarter3 == true && this.isQuarter4 == false) {
            for (var x = 0; x < this.monthlySales.length; x++) {
                this.monthlySales[x]['LocationTotal'] = 0;
                for (var y = 0; y < this.monthlySales[x].LocationDetails.length; y++) {
                    this.monthlySales[x].LocationDetails[y]['currentLocationTotal'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month4SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month5SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month6SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month7SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month8SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month9SalesValue);
                    this.monthlySales[x]['LocationTotal'] += this.monthlySales[x].LocationDetails[y]['currentLocationTotal'];
                }
            }
        }
        else if (this.isQuarter1 == false && this.isQuarter2 == true && this.isQuarter3 == false && this.isQuarter4 == true) {
            for (var x = 0; x < this.monthlySales.length; x++) {
                this.monthlySales[x]['LocationTotal'] = 0;
                for (var y = 0; y < this.monthlySales[x].LocationDetails.length; y++) {
                    this.monthlySales[x].LocationDetails[y]['currentLocationTotal'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month4SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month5SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month6SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month10SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month11SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month12SalesValue);
                    this.monthlySales[x]['LocationTotal'] += this.monthlySales[x].LocationDetails[y]['currentLocationTotal'];
                }
            }
        }
        else if (this.isQuarter1 == false && this.isQuarter2 == true && this.isQuarter3 == false && this.isQuarter4 == false) {
            for (var x = 0; x < this.monthlySales.length; x++) {
                this.monthlySales[x]['LocationTotal'] = 0;
                for (var y = 0; y < this.monthlySales[x].LocationDetails.length; y++) {
                    this.monthlySales[x].LocationDetails[y]['currentLocationTotal'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month4SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month5SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month6SalesValue);
                    this.monthlySales[x]['LocationTotal'] += this.monthlySales[x].LocationDetails[y]['currentLocationTotal'];
                }
            }
        }
        else if (this.isQuarter1 == false && this.isQuarter2 == false && this.isQuarter3 == true && this.isQuarter4 == true) {
            for (var x = 0; x < this.monthlySales.length; x++) {
                this.monthlySales[x]['LocationTotal'] = 0;
                for (var y = 0; y < this.monthlySales[x].LocationDetails.length; y++) {
                    this.monthlySales[x].LocationDetails[y]['currentLocationTotal'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month7SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month8SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month9SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month10SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month11SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month12SalesValue);
                    this.monthlySales[x]['LocationTotal'] += this.monthlySales[x].LocationDetails[y]['currentLocationTotal'];
                }
            }
        }
        else if (this.isQuarter1 == false && this.isQuarter2 == false && this.isQuarter3 == true && this.isQuarter4 == false) {
            for (var x = 0; x < this.monthlySales.length; x++) {
                this.monthlySales[x]['LocationTotal'] = 0;
                for (var y = 0; y < this.monthlySales[x].LocationDetails.length; y++) {
                    this.monthlySales[x].LocationDetails[y]['currentLocationTotal'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month7SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month8SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month9SalesValue);
                    this.monthlySales[x]['LocationTotal'] += this.monthlySales[x].LocationDetails[y]['currentLocationTotal'];
                }
            }
        }
        else if (this.isQuarter1 == false && this.isQuarter2 == false && this.isQuarter3 == false && this.isQuarter4 == true) {
            for (var x = 0; x < this.monthlySales.length; x++) {
                this.monthlySales[x]['LocationTotal'] = 0;
                for (var y = 0; y < this.monthlySales[x].LocationDetails.length; y++) {
                    this.monthlySales[x].LocationDetails[y]['currentLocationTotal'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month10SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month11SalesValue)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month12SalesValue);
                    this.monthlySales[x]['LocationTotal'] += this.monthlySales[x].LocationDetails[y]['currentLocationTotal'];
                }
            }
        }
        else if (this.isQuarter1 == false && this.isQuarter2 == false && this.isQuarter3 == false && this.isQuarter4 == false) {
            for (var x = 0; x < this.monthlySales.length; x++) {
                this.monthlySales[x]['LocationTotal'] = 0;
            }
        }
        this.salesValueReport['SalesTotal'] = 0;
        for (var x = 0; x < this.monthlySales.length; x++) {
            this.salesValueReport['SalesTotal'] += this.monthlySales[x]['LocationTotal'];
        }
    }
    findLocations(locationCode) {
        //if(this.selectedLocations.indexOf(locationCode)>-1) return true;
        //else return false;
        return true;
    }
    setLocationSelected(LocationIndex, SelectedLocation) {
        if (SelectedLocation.IsSelected)
            SelectedLocation.IsSelected = false;
        else
            SelectedLocation.IsSelected = true;
        this.selectLocations(LocationIndex);
    }
    selectLocations(LocationIndex) {
        this.selectedLocations = "";
        if (LocationIndex == 0) {
            for (var x = 0; x < this.zoneNames.length; x++) {
                if (this.zoneNames[x].IsSelected)
                    this.selectedLocations += this.zoneNames[x].LocationCode + ",";
            }
        }
        else if (LocationIndex == 1) {
            for (var x = 0; x < this.regionNames.length; x++) {
                if (this.regionNames[x].IsSelected)
                    this.selectedLocations += this.regionNames[x].LocationCode + ",";
            }
        }
        else if (LocationIndex == 2) {
            for (var x = 0; x < this.areaNames.length; x++) {
                if (this.areaNames[x].IsSelected)
                    this.selectedLocations += this.areaNames[x].LocationCode + ",";
            }
        }
        var tempArray = this.monthlySales;
        this.monthlySales = [];
        this.monthlySales = tempArray;
    }
    sortMonthlySales(filedName) {
        this.monthlySales = Library.sortArray(this.monthlySales, filedName);
    }
    closeProductDetails() {
        this.isQuantityDetails = false;
    }
    getProductDetails(item) {
        this.selectedBrandName = item.BrandName;
        this.isQuantityDetails = true;
        this.salesService.getProductMonthlyQuantityDetails(item.BrandId, this.selectedLocationLevel, this.selectedLocationCode)
            .subscribe(data => this.setProductMonthlyQuantityDetails(data), error => AlertMessage.Error = error);
    }
    setProductMonthlyQuantityDetails(data) {
        this.monthlySalesQuantity = data['quantityReport'];
        this.locationsQuantity = data["salesLocationEmployees"];
        for (var x = 0; x < this.monthlySalesQuantity.length; x++) {
            this.monthlySalesQuantity[x]['LocationTotal'] = 0;
            for (var y = 0; y < this.monthlySalesQuantity[x].LocationDetails.length; y++) {
                this.monthlySalesQuantity[x].LocationDetails[y]['quarter1Total'] = Library.valueDouble(this.monthlySalesQuantity[x].LocationDetails[y].Month1SalesQuantity)
                    + Library.valueDouble(this.monthlySalesQuantity[x].LocationDetails[y].Month2SalesQuantity)
                    + Library.valueDouble(this.monthlySalesQuantity[x].LocationDetails[y].Month3SalesQuantity);
                this.monthlySalesQuantity[x].LocationDetails[y]['quarter2Total'] = Library.valueDouble(this.monthlySalesQuantity[x].LocationDetails[y].Month4SalesQuantity)
                    + Library.valueDouble(this.monthlySalesQuantity[x].LocationDetails[y].Month5SalesQuantity)
                    + Library.valueDouble(this.monthlySalesQuantity[x].LocationDetails[y].Month6SalesQuantity);
                this.monthlySalesQuantity[x].LocationDetails[y]['quarter3Total'] = Library.valueDouble(this.monthlySalesQuantity[x].LocationDetails[y].Month7SalesQuantity)
                    + Library.valueDouble(this.monthlySalesQuantity[x].LocationDetails[y].Month8SalesQuantity)
                    + Library.valueDouble(this.monthlySalesQuantity[x].LocationDetails[y].Month9SalesQuantity);
                this.monthlySalesQuantity[x].LocationDetails[y]['quarter4Total'] = Library.valueDouble(this.monthlySalesQuantity[x].LocationDetails[y].Month10SalesQuantity)
                    + Library.valueDouble(this.monthlySalesQuantity[x].LocationDetails[y].Month11SalesQuantity)
                    + Library.valueDouble(this.monthlySalesQuantity[x].LocationDetails[y].Month12SalesQuantity);
                this.monthlySalesQuantity[x].LocationDetails[y]['currentLocationTotal'] = Library.valueDouble(this.monthlySalesQuantity[x].LocationDetails[y].Month1SalesQuantity)
                    + Library.valueDouble(this.monthlySalesQuantity[x].LocationDetails[y].Month2SalesQuantity)
                    + Library.valueDouble(this.monthlySalesQuantity[x].LocationDetails[y].Month3SalesQuantity)
                    + Library.valueDouble(this.monthlySalesQuantity[x].LocationDetails[y].Month4SalesQuantity)
                    + Library.valueDouble(this.monthlySalesQuantity[x].LocationDetails[y].Month5SalesQuantity)
                    + Library.valueDouble(this.monthlySalesQuantity[x].LocationDetails[y].Month6SalesQuantity)
                    + Library.valueDouble(this.monthlySalesQuantity[x].LocationDetails[y].Month7SalesQuantity)
                    + Library.valueDouble(this.monthlySalesQuantity[x].LocationDetails[y].Month8SalesQuantity)
                    + Library.valueDouble(this.monthlySalesQuantity[x].LocationDetails[y].Month9SalesQuantity)
                    + Library.valueDouble(this.monthlySalesQuantity[x].LocationDetails[y].Month10SalesQuantity)
                    + Library.valueDouble(this.monthlySalesQuantity[x].LocationDetails[y].Month11SalesQuantity)
                    + Library.valueDouble(this.monthlySalesQuantity[x].LocationDetails[y].Month12SalesQuantity);
                this.monthlySalesQuantity[x].LocationDetails[y]['Quarter2Growth'] = Library.getGrowth(Library.valueDouble(this.monthlySalesQuantity[x].LocationDetails[y]['Average2SalesQuantity']), Library.valueDouble(this.monthlySalesQuantity[x].LocationDetails[y]['Average1SalesQuantity']));
                this.monthlySalesQuantity[x].LocationDetails[y]['Quarter3Growth'] = Library.getGrowth(Library.valueDouble(this.monthlySalesQuantity[x].LocationDetails[y]['Average3SalesQuantity']), Library.valueDouble(this.monthlySalesQuantity[x].LocationDetails[y]['Average2SalesQuantity']));
                this.monthlySalesQuantity[x].LocationDetails[y]['Quarter4Growth'] = Library.getGrowth(Library.valueDouble(this.monthlySalesQuantity[x].LocationDetails[y]['Average4SalesQuantity']), Library.valueDouble(this.monthlySalesQuantity[x].LocationDetails[y]['Average3SalesQuantity']));
                this.monthlySalesQuantity[x]['LocationTotal'] += this.monthlySalesQuantity[x].LocationDetails[y]['currentLocationTotal'];
                this.monthlySales[x].LocationDetails[y]['currentMonthShortage'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y][this.MonthSalesQuantity(this.currentMonthNo - 1)]) - Library.valueDouble(this.monthlySales[x].LocationDetails[y][this.MonthSalesQuantity(this.currentMonthNo)]);
            }
        }
    }
    MonthSalesQuantity(n) {
        return ("Month" + n.toString() + "SalesQuantity");
    }
};
ProductWiseMonthlySalesValue = __decorate([
    Component({
        templateUrl: 'ProductWiseMonthlySalesValue.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, SalesService])
], ProductWiseMonthlySalesValue);
export { ProductWiseMonthlySalesValue };
// End of Main Class
//# sourceMappingURL=ProductWiseMonthlySalesValue.js.map