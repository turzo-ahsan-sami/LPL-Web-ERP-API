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
let ProductWiseMonthlySalesQuantity = class ProductWiseMonthlySalesQuantity {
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
        this.currentMonthNo = 0;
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
        this.selectedProduct = "";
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
        this.LocationIndex = 0;
    }
    ngOnInit() {
        AlertMessage.Message = "";
        AlertMessage.Error = "";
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
        this.salesService.getProductMonthlyQuantityAverage(this.selectedLocationLevel, this.selectedLocationCode)
            .subscribe(data => this.setMonthlySales(data), error => AlertMessage.Error = error);
    }
    setMonthlySales(data) {
        this.monthlySales = data['quantityReport'];
        this.locations = data["salesLocationEmployees"];
        this.LocationDetails = this.monthlySales[0]["LocationDetails"];
        this.monthlySales[0]['LocationDetails'][0].IsSelected = false;
        this.salesValueReport = data['salesValueReport'];
        // console.log(this.locations);
        // console.log(this.LocationDetails);
        for (var x = 0; x < this.monthlySales.length; x++) {
            this.monthlySales[x]['LocationTotal'] = 0;
            for (var y = 0; y < this.monthlySales[x].LocationDetails.length; y++) {
                this.monthlySales[x].LocationDetails[y]['quarter1Total'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month1SalesQuantity)
                    + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month2SalesQuantity)
                    + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month3SalesQuantity);
                this.monthlySales[x].LocationDetails[y]['quarter2Total'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month4SalesQuantity)
                    + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month5SalesQuantity)
                    + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month6SalesQuantity);
                this.monthlySales[x].LocationDetails[y]['quarter3Total'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month7SalesQuantity)
                    + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month8SalesQuantity)
                    + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month9SalesQuantity);
                this.monthlySales[x].LocationDetails[y]['quarter4Total'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month10SalesQuantity)
                    + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month11SalesQuantity)
                    + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month12SalesQuantity);
                this.monthlySales[x].LocationDetails[y]['currentLocationTotal'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month1SalesQuantity)
                    + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month2SalesQuantity)
                    + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month3SalesQuantity)
                    + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month4SalesQuantity)
                    + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month5SalesQuantity)
                    + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month6SalesQuantity)
                    + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month7SalesQuantity)
                    + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month8SalesQuantity)
                    + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month9SalesQuantity)
                    + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month10SalesQuantity)
                    + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month11SalesQuantity)
                    + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month12SalesQuantity);
                this.monthlySales[x].LocationDetails[y]['Quarter2Growth'] = Library.getGrowth(Library.valueDouble(this.monthlySales[x].LocationDetails[y]['Average2SalesQuantity']), Library.valueDouble(this.monthlySales[x].LocationDetails[y]['Average1SalesQuantity']));
                this.monthlySales[x].LocationDetails[y]['Quarter3Growth'] = Library.getGrowth(Library.valueDouble(this.monthlySales[x].LocationDetails[y]['Average3SalesQuantity']), Library.valueDouble(this.monthlySales[x].LocationDetails[y]['Average2SalesQuantity']));
                this.monthlySales[x].LocationDetails[y]['Quarter4Growth'] = Library.getGrowth(Library.valueDouble(this.monthlySales[x].LocationDetails[y]['Average4SalesQuantity']), Library.valueDouble(this.monthlySales[x].LocationDetails[y]['Average3SalesQuantity']));
                this.monthlySales[x]['LocationTotal'] += this.monthlySales[x].LocationDetails[y]['currentLocationTotal'];
            }
        }
        this.salesValueReport['locationTotal'] = 0;
        for (var x = 0; x < this.salesValueReport.length; x++) {
            this.salesValueReport[x]['Quarter2Growth'] = Library.getGrowth(Library.valueDouble(this.salesValueReport[x]['Quarter2SalesAverage']), Library.valueDouble(this.salesValueReport[x]['Quarter1SalesAverage']));
            this.salesValueReport[x]['Quarter3Growth'] = Library.getGrowth(Library.valueDouble(this.salesValueReport[x]['Quarter3SalesAverage']), Library.valueDouble(this.salesValueReport[x]['Quarter2SalesAverage']));
            this.salesValueReport[x]['Quarter4Growth'] = Library.getGrowth(Library.valueDouble(this.salesValueReport[x]['Quarter4SalesAverage']), Library.valueDouble(this.salesValueReport[x]['Quarter3SalesAverage']));
            this.salesValueReport[x]['Quarter1TotalSales'] = Library.valueDouble(this.salesValueReport[x].Month1Sales)
                + Library.valueDouble(this.salesValueReport[x].Month2Sales)
                + Library.valueDouble(this.salesValueReport[x].Month3Sales);
            this.salesValueReport[x]['Quarter2TotalSales'] = Library.valueDouble(this.salesValueReport[x].Month4Sales)
                + Library.valueDouble(this.salesValueReport[x].Month5Sales)
                + Library.valueDouble(this.salesValueReport[x].Month6Sales);
            this.salesValueReport[x]['Quarter3TotalSales'] = Library.valueDouble(this.salesValueReport[x].Month7Sales)
                + Library.valueDouble(this.salesValueReport[x].Month8Sales)
                + Library.valueDouble(this.salesValueReport[x].Month9Sales);
            this.salesValueReport[x]['Quarter4TotalSales'] = Library.valueDouble(this.salesValueReport[x].Month10Sales)
                + Library.valueDouble(this.salesValueReport[x].Month11Sales)
                + Library.valueDouble(this.salesValueReport[x].Month12Sales);
            this.salesValueReport[x]['MonthTotalSales'] = Library.valueDouble(this.salesValueReport[x]['Quarter1TotalSales'])
                + Library.valueDouble(this.salesValueReport[x]['Quarter2TotalSales'])
                + Library.valueDouble(this.salesValueReport[x]['Quarter3TotalSales'])
                + Library.valueDouble(this.salesValueReport[x]['Quarter4TotalSales']);
            this.salesValueReport['locationTotal'] += this.salesValueReport[x]['MonthTotalSales'];
        }
        this.getCurrentMonthShortage();
    }
    getCurrentMonthShortage() {
        for (var x = 0; x < this.monthlySales.length; x++) {
            for (var y = 0; y < this.monthlySales[x].LocationDetails.length; y++) {
                this.monthlySales[x].LocationDetails[y]['currentMonthShortage'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y][this.MonthSalesQuantity(this.currentMonthNo - 1)]) - Library.valueDouble(this.monthlySales[x].LocationDetails[y][this.MonthSalesQuantity(this.currentMonthNo)]);
            }
        }
    }
    MonthSalesQuantity(n) {
        return ("Month" + n.toString() + "SalesQuantity");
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
        this.salesService.getProductMonthlyQuantityAverage(locationLevel, locationCode)
            .subscribe(data => this.setMonthlySales(data), error => AlertMessage.Error = error);
    }
    selectProduct(product) {
        this.selectedProduct = product['ProductID'];
        if (!Library.isNullOrEmpty(this.selectedProduct))
            localStorage.setItem('MonthlySalesProductID', this.selectedProduct);
    }
    getWorkingProductID() {
        var productID = localStorage.getItem('MonthlySalesProductID');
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
        this.calculateTotal();
    }
    calculateTotal() {
        if (this.isQuarter1 == true && this.isQuarter2 == true && this.isQuarter3 == true && this.isQuarter4 == true) {
            for (var x = 0; x < this.monthlySales.length; x++) {
                this.monthlySales[x]['LocationTotal'] = 0;
                for (var y = 0; y < this.monthlySales[x].LocationDetails.length; y++) {
                    this.monthlySales[x].LocationDetails[y]['currentLocationTotal'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month1SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month2SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month3SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month4SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month5SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month6SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month7SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month8SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month9SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month10SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month11SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month12SalesQuantity);
                    this.monthlySales[x]['LocationTotal'] += this.monthlySales[x].LocationDetails[y]['currentLocationTotal'];
                }
            }
        }
        else if (this.isQuarter1 == true && this.isQuarter2 == true && this.isQuarter3 == true && this.isQuarter4 == false) {
            for (var x = 0; x < this.monthlySales.length; x++) {
                this.monthlySales[x]['LocationTotal'] = 0;
                for (var y = 0; y < this.monthlySales[x].LocationDetails.length; y++) {
                    this.monthlySales[x].LocationDetails[y]['currentLocationTotal'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month1SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month2SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month3SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month4SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month5SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month6SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month7SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month8SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month9SalesQuantity);
                    this.monthlySales[x]['LocationTotal'] += this.monthlySales[x].LocationDetails[y]['currentLocationTotal'];
                }
            }
        }
        else if (this.isQuarter1 == true && this.isQuarter2 == true && this.isQuarter3 == false && this.isQuarter4 == true) {
            for (var x = 0; x < this.monthlySales.length; x++) {
                this.monthlySales[x]['LocationTotal'] = 0;
                for (var y = 0; y < this.monthlySales[x].LocationDetails.length; y++) {
                    this.monthlySales[x].LocationDetails[y]['currentLocationTotal'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month1SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month2SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month3SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month4SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month5SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month6SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month10SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month11SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month12SalesQuantity);
                    this.monthlySales[x]['LocationTotal'] += this.monthlySales[x].LocationDetails[y]['currentLocationTotal'];
                }
            }
        }
        else if (this.isQuarter1 == true && this.isQuarter2 == true && this.isQuarter3 == false && this.isQuarter4 == false) {
            for (var x = 0; x < this.monthlySales.length; x++) {
                this.monthlySales[x]['LocationTotal'] = 0;
                for (var y = 0; y < this.monthlySales[x].LocationDetails.length; y++) {
                    this.monthlySales[x].LocationDetails[y]['currentLocationTotal'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month1SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month2SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month3SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month4SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month5SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month6SalesQuantity);
                    this.monthlySales[x]['LocationTotal'] += this.monthlySales[x].LocationDetails[y]['currentLocationTotal'];
                }
            }
        }
        else if (this.isQuarter1 == true && this.isQuarter2 == false && this.isQuarter3 == true && this.isQuarter4 == true) {
            for (var x = 0; x < this.monthlySales.length; x++) {
                this.monthlySales[x]['LocationTotal'] = 0;
                for (var y = 0; y < this.monthlySales[x].LocationDetails.length; y++) {
                    this.monthlySales[x].LocationDetails[y]['currentLocationTotal'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month1SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month2SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month3SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month7SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month8SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month9SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month10SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month11SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month12SalesQuantity);
                    this.monthlySales[x]['LocationTotal'] += this.monthlySales[x].LocationDetails[y]['currentLocationTotal'];
                }
            }
        }
        else if (this.isQuarter1 == true && this.isQuarter2 == false && this.isQuarter3 == true && this.isQuarter4 == false) {
            for (var x = 0; x < this.monthlySales.length; x++) {
                this.monthlySales[x]['LocationTotal'] = 0;
                for (var y = 0; y < this.monthlySales[x].LocationDetails.length; y++) {
                    this.monthlySales[x].LocationDetails[y]['currentLocationTotal'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month1SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month2SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month3SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month7SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month8SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month9SalesQuantity);
                    this.monthlySales[x]['LocationTotal'] += this.monthlySales[x].LocationDetails[y]['currentLocationTotal'];
                }
            }
        }
        else if (this.isQuarter1 == true && this.isQuarter2 == false && this.isQuarter3 == false && this.isQuarter4 == true) {
            for (var x = 0; x < this.monthlySales.length; x++) {
                this.monthlySales[x]['LocationTotal'] = 0;
                for (var y = 0; y < this.monthlySales[x].LocationDetails.length; y++) {
                    this.monthlySales[x].LocationDetails[y]['currentLocationTotal'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month1SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month2SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month3SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month10SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month11SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month12SalesQuantity);
                    this.monthlySales[x]['LocationTotal'] += this.monthlySales[x].LocationDetails[y]['currentLocationTotal'];
                }
            }
        }
        else if (this.isQuarter1 == true && this.isQuarter2 == false && this.isQuarter3 == false && this.isQuarter4 == false) {
            for (var x = 0; x < this.monthlySales.length; x++) {
                this.monthlySales[x]['LocationTotal'] = 0;
                for (var y = 0; y < this.monthlySales[x].LocationDetails.length; y++) {
                    this.monthlySales[x].LocationDetails[y]['currentLocationTotal'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month1SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month2SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month3SalesQuantity);
                    this.monthlySales[x]['LocationTotal'] += this.monthlySales[x].LocationDetails[y]['currentLocationTotal'];
                }
            }
        }
        else if (this.isQuarter1 == false && this.isQuarter2 == true && this.isQuarter3 == true && this.isQuarter4 == true) {
            for (var x = 0; x < this.monthlySales.length; x++) {
                this.monthlySales[x]['LocationTotal'] = 0;
                for (var y = 0; y < this.monthlySales[x].LocationDetails.length; y++) {
                    this.monthlySales[x].LocationDetails[y]['currentLocationTotal'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month4SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month5SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month6SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month7SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month8SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month9SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month10SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month11SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month12SalesQuantity);
                    this.monthlySales[x]['LocationTotal'] += this.monthlySales[x].LocationDetails[y]['currentLocationTotal'];
                }
            }
        }
        else if (this.isQuarter1 == false && this.isQuarter2 == true && this.isQuarter3 == true && this.isQuarter4 == false) {
            for (var x = 0; x < this.monthlySales.length; x++) {
                this.monthlySales[x]['LocationTotal'] = 0;
                for (var y = 0; y < this.monthlySales[x].LocationDetails.length; y++) {
                    this.monthlySales[x].LocationDetails[y]['currentLocationTotal'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month4SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month5SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month6SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month7SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month8SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month9SalesQuantity);
                    this.monthlySales[x]['LocationTotal'] += this.monthlySales[x].LocationDetails[y]['currentLocationTotal'];
                }
            }
        }
        else if (this.isQuarter1 == false && this.isQuarter2 == true && this.isQuarter3 == false && this.isQuarter4 == true) {
            for (var x = 0; x < this.monthlySales.length; x++) {
                this.monthlySales[x]['LocationTotal'] = 0;
                for (var y = 0; y < this.monthlySales[x].LocationDetails.length; y++) {
                    this.monthlySales[x].LocationDetails[y]['currentLocationTotal'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month4SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month5SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month6SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month10SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month11SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month12SalesQuantity);
                    this.monthlySales[x]['LocationTotal'] += this.monthlySales[x].LocationDetails[y]['currentLocationTotal'];
                }
            }
        }
        else if (this.isQuarter1 == false && this.isQuarter2 == true && this.isQuarter3 == false && this.isQuarter4 == false) {
            for (var x = 0; x < this.monthlySales.length; x++) {
                this.monthlySales[x]['LocationTotal'] = 0;
                for (var y = 0; y < this.monthlySales[x].LocationDetails.length; y++) {
                    this.monthlySales[x].LocationDetails[y]['currentLocationTotal'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month4SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month5SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month6SalesQuantity);
                    this.monthlySales[x]['LocationTotal'] += this.monthlySales[x].LocationDetails[y]['currentLocationTotal'];
                }
            }
        }
        else if (this.isQuarter1 == false && this.isQuarter2 == false && this.isQuarter3 == true && this.isQuarter4 == true) {
            for (var x = 0; x < this.monthlySales.length; x++) {
                this.monthlySales[x]['LocationTotal'] = 0;
                for (var y = 0; y < this.monthlySales[x].LocationDetails.length; y++) {
                    this.monthlySales[x].LocationDetails[y]['currentLocationTotal'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month7SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month8SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month9SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month10SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month11SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month12SalesQuantity);
                    this.monthlySales[x]['LocationTotal'] += this.monthlySales[x].LocationDetails[y]['currentLocationTotal'];
                }
            }
        }
        else if (this.isQuarter1 == false && this.isQuarter2 == false && this.isQuarter3 == true && this.isQuarter4 == false) {
            for (var x = 0; x < this.monthlySales.length; x++) {
                this.monthlySales[x]['LocationTotal'] = 0;
                for (var y = 0; y < this.monthlySales[x].LocationDetails.length; y++) {
                    this.monthlySales[x].LocationDetails[y]['currentLocationTotal'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month7SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month8SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month9SalesQuantity);
                    this.monthlySales[x]['LocationTotal'] += this.monthlySales[x].LocationDetails[y]['currentLocationTotal'];
                }
            }
        }
        else if (this.isQuarter1 == false && this.isQuarter2 == false && this.isQuarter3 == false && this.isQuarter4 == true) {
            for (var x = 0; x < this.monthlySales.length; x++) {
                this.monthlySales[x]['LocationTotal'] = 0;
                for (var y = 0; y < this.monthlySales[x].LocationDetails.length; y++) {
                    this.monthlySales[x].LocationDetails[y]['currentLocationTotal'] = Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month10SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month11SalesQuantity)
                        + Library.valueDouble(this.monthlySales[x].LocationDetails[y].Month12SalesQuantity);
                    this.monthlySales[x]['LocationTotal'] += this.monthlySales[x].LocationDetails[y]['currentLocationTotal'];
                }
            }
        }
        else if (this.isQuarter1 == false && this.isQuarter2 == false && this.isQuarter3 == false && this.isQuarter4 == false) {
            for (var x = 0; x < this.monthlySales.length; x++) {
                this.monthlySales[x]['LocationTotal'] = 0;
            }
        }
    }
    findLocations(locationCode) {
        if (this.selectedLocations.indexOf(locationCode) > -1)
            return true;
        else
            return false;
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
};
ProductWiseMonthlySalesQuantity = __decorate([
    Component({
        templateUrl: 'ProductWiseMonthlySalesQuantity.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, SalesService])
], ProductWiseMonthlySalesQuantity);
export { ProductWiseMonthlySalesQuantity };
// End of Main Class
//# sourceMappingURL=ProductWiseMonthlySalesQuantity.js.map