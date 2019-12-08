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
import { ProductService } from '../../../services/product.service';
import { SalesSearchService } from '../../../services/salesSearch.service';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
import { Config } from '../../../config';
let SalesCustomReport = class SalesCustomReport {
    constructor(authGuard, userService, productService, salesSearch, salesService) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.productService = productService;
        this.salesSearch = salesSearch;
        this.salesService = salesService;
        this.ReportFor = "product";
        this.ReportType = "monthly";
        this.ReportDataType = "valuequantity";
        this.ReportDateRangeType = "year";
        this.ReportViewType = "AllProduct";
        this.dateFrom = "";
        this.dateTo = "";
        this.monthNames = moment.monthsShort();
        this.currentMonth = moment().format('MMMM');
        this.Brands = [];
        this.Products = [];
        this.SalesNational = [];
        this.SalesNationalByProduct = [];
        this.OAList = [];
        this.zoneNames = [];
        this.regionNames = [];
        this.areaNames = [];
        this.territoryNames = [];
        this.selectedOA = "";
        this.selectedZone = "";
        this.selectedRegion = "";
        this.selectedArea = "";
        this.selectedBrandId = 0;
        this.selectedProductId = 0;
        this.COL_SPAN = 8;
        this.reportMonthly = [];
        this.reportWeekly = [];
        this.reportDaily = [];
        this.locationDetails = [];
        this.LocationLevel = "";
        this.ParentLocationCode = "";
        this.locationFilterType = "Sales";
    }
    ngOnInit() {
        AlertMessage.Message = "";
        AlertMessage.Error = "";
        this.employeeID = "";
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.getBrandOrProducts(this.ReportFor);
        this.getOAList();
        this.employeeID = this.user['employeeid'];
    }
    getDatePickerValues(e, status) {
        (status == 1) ? this.dateFrom = e : this.dateTo = e;
        if (Library.isNullOrEmpty(this.dateFrom) || Library.isNullOrEmpty(this.dateTo))
            return;
        this.loadReport();
    }
    // LOAD REPORT
    loadReport() {
        // Location Selection
        this.selectLocation();
        // Loading data according to report type
        if (this.ReportType == "monthly" && this.locationFilterType == 'Sales') {
            this.salesSearch.getSalesMonthly(this.selectedBrandId, this.selectedProductId, this.LocationLevel, this.ParentLocationCode, this.dateFrom, this.dateTo)
                .subscribe(data => this.setSalesData(data), error => AlertMessage.Error = error);
        }
        else if (this.locationFilterType == 'National') {
            if (this.ReportViewType == 'ProductIndividual') {
                this.selectedProductId = 0;
                this.selectedBrandId = 0;
                if (this.ReportFor == 'product')
                    this.selectedProductId = -1;
                else
                    this.selectedBrandId = -1;
                var reportDataType = 0;
                if (this.ReportDataType == 'quantity')
                    reportDataType = 1;
                this.salesSearch.getSalesNationalByProduct(this.selectedBrandId, this.selectedProductId, this.dateFrom, this.dateTo, reportDataType)
                    .subscribe(data => this.setSalesData(data), error => AlertMessage.Error = error);
            }
            else {
                this.salesSearch.getSalesNational(this.selectedBrandId, this.selectedProductId, this.dateFrom, this.dateTo)
                    .subscribe(data => this.setSalesData(data), error => AlertMessage.Error = error);
            }
        }
        // else if(this.ReportType=="weekly"){
        // }
        // else if(this.ReportType=="daily"){
        // }
    }
    setSalesData(data) {
        if (this.ReportType == "monthly" && this.locationFilterType == 'Sales') {
            this.reportMonthly = (data);
            this.locationDetails = this.reportMonthly[0].LocationDetails;
            var ParentLocationCode = "";
            for (var x = 0; x < this.reportMonthly.length; x++) {
                if (this.reportMonthly[x]['ParentLocationCode'] != ParentLocationCode) {
                    ParentLocationCode = this.reportMonthly[x]['ParentLocationCode'];
                }
                else {
                    this.reportMonthly[x]['ParentLocationCode'] = '';
                    this.reportMonthly[x]['ParentLocationName'] = '';
                }
            }
            if (this.LocationLevel == 'AM' || this.LocationLevel == 'TM') {
                var RegionCode = "";
                for (var x = 0; x < this.reportMonthly.length; x++) {
                    if (this.reportMonthly[x]['RegionCode'] != RegionCode) {
                        RegionCode = this.reportMonthly[x]['RegionCode'];
                    }
                    else {
                        this.reportMonthly[x]['RegionName'] = '';
                        this.reportMonthly[x]['RegionCode'] = '';
                    }
                }
            }
            for (var x = 0; x < this.reportMonthly.length; x++) {
                for (var y = 0; y < (this.reportMonthly[x].LocationDetails.length - 1); y++) {
                    this.reportMonthly[x].LocationDetails[y]['Growth'] = this.getGrowth(Library.valueDouble(this.reportMonthly[x].LocationDetails[y]['TotalSales']), Library.valueDouble(this.reportMonthly[x].LocationDetails[y + 1]['TotalSales']));
                }
            }
        }
        else if (this.locationFilterType == 'National') {
            if (this.ReportViewType == "ProductIndividual")
                this.SalesNationalByProduct = Config.log(data);
            else
                this.SalesNational = Config.log(data);
        }
        this.calculateTotalofReportMonthly();
        setTimeout("calculateTableTotal('tblReportMonthly')", 100);
    }
    calculateTotalofReportMonthly() {
        this.reportMonthly['GrandTotalQuantity'] = 0;
        this.reportMonthly['GrandTotalValue'] = 0;
        for (let item of this.reportMonthly) {
            item['totalMonthlyQuantity'] = 0;
            item['totalMonthlyValue'] = 0;
            if (item['LocationDetails']) {
                for (let locationdetails of item['LocationDetails']) {
                    item['totalMonthlyQuantity'] += Library.valueInt(locationdetails['SoldQuantity']);
                    item['totalMonthlyValue'] += Library.valueInt(locationdetails['TotalSales']);
                }
            }
            this.reportMonthly['GrandTotalQuantity'] += Library.valueInt(item['totalMonthlyQuantity']);
            this.reportMonthly['GrandTotalValue'] += Library.valueInt(item['totalMonthlyValue']);
        }
    }
    setReport(LocationLevel, data) {
        this.LocationLevel = LocationLevel;
        if (LocationLevel == "OA") {
            this.OAList = data;
        }
        else if (LocationLevel == "ZM") {
            this.zoneNames = data;
        }
        else if (LocationLevel == "RM") {
            this.regionNames = data;
        }
        else if (LocationLevel == "AM") {
            this.areaNames = data;
        }
    }
    selectLocation() {
        if (this.LocationLevel == "OA")
            this.ParentLocationCode = "0";
        else if (this.LocationLevel == "ZM")
            this.ParentLocationCode = this.selectedOA;
        else if (this.LocationLevel == "RM")
            this.ParentLocationCode = this.selectedZone;
        else if (this.LocationLevel == "AM")
            this.ParentLocationCode = this.selectedRegion;
        else if (this.LocationLevel == "TM")
            this.ParentLocationCode = this.selectedArea;
        if (this.selectedArea == "0") {
            this.LocationLevel = "AM";
            this.ParentLocationCode = "0";
        }
        else if (this.selectedRegion == "0") {
            this.LocationLevel = "RM";
            this.ParentLocationCode = "0";
        }
        else if (this.selectedZone == "0") {
            this.LocationLevel = "ZM";
            this.ParentLocationCode = "0";
        }
        /// Individual 
        if (this.selectedArea.length > 1) {
            this.LocationLevel = "TM";
            this.ParentLocationCode = this.selectedArea;
        }
        else if (this.selectedRegion.length > 1) {
            this.LocationLevel = "AM";
            this.ParentLocationCode = this.selectedRegion;
        }
        else if (this.selectedZone.length > 1) {
            this.LocationLevel = "RM";
            this.ParentLocationCode = this.selectedZone;
        }
        else if (this.selectedOA.length > 1) {
            this.LocationLevel = "ZM";
            this.ParentLocationCode = this.selectedOA;
        }
    }
    // LOCATIONS
    getOAList() {
        this.salesService.getSalesLocationList('OA', '0')
            .subscribe(data => this.setReport('OA', data), error => AlertMessage.Error = error);
    }
    getZones() {
        this.selectedZone = "";
        this.selectedRegion = "";
        this.selectedArea = "";
        this.salesService.getSalesLocationList('ZM', this.selectedOA)
            .subscribe(data => this.setReport('ZM', data), error => AlertMessage.Error = error);
    }
    getRegions() {
        this.selectedRegion = "";
        this.selectedArea = "";
        this.salesService.getSalesLocationList('RM', this.selectedZone)
            .subscribe(data => this.setReport('RM', data), error => AlertMessage.Error = error);
    }
    getAreas() {
        this.selectedArea = "";
        this.salesService.getSalesLocationList('AM', this.selectedRegion)
            .subscribe(data => this.setReport('AM', data), error => AlertMessage.Error = error);
    }
    setReportType(selection) {
        this.ReportType = selection;
    }
    setLocationFilterType(locationFilterType) {
        this.locationFilterType = locationFilterType;
    }
    setReportDateRangeType(selection) {
        this.ReportDateRangeType = selection;
        if (this.ReportDateRangeType == 'year') {
            $('#datepicker').val(moment().startOf('year').format('L'));
            $('#datepicker2').val(moment().format('L'));
        }
        else if (this.ReportDateRangeType == 'sixMonths') {
            $('#datepicker').val(moment().subtract(5, 'months').date(1).format('L'));
            $('#datepicker2').val(moment().format('L'));
        }
        else if (this.ReportDateRangeType == 'threeMonths') {
            $('#datepicker').val(moment().subtract(2, 'months').date(1).format('L'));
            $('#datepicker2').val(moment().format('L'));
        }
        else if (this.ReportDateRangeType == 'currentMonth') {
            $('#datepicker').val(moment().startOf('month').format('L'));
            $('#datepicker2').val(moment().format('L'));
        }
        this.loadReport();
    }
    setReportDataType(selection) {
        this.ReportDataType = selection;
        if (this.ReportDataType == 'quantity')
            this.COL_SPAN = 2;
        else if (this.ReportDataType == 'value')
            this.COL_SPAN = 5;
        else
            this.COL_SPAN = 7;
        setTimeout("calculateTableTotal('tblReportMonthly')", 100);
        this.loadReport();
    }
    selectBrand(brandid) {
        this.selectedProductId = 0;
        if (this.selectedBrandId == brandid)
            this.selectedBrandId = 0;
        else
            this.selectedBrandId = brandid;
        this.setReportDataType("value");
        this.loadReport();
    }
    selectProduct(productid) {
        this.selectedBrandId = 0;
        if (this.selectedProductId == productid)
            this.selectedProductId = 0;
        else
            this.selectedProductId = productid;
        this.loadReport();
    }
    setReportViewType(ViewType) {
        this.ReportViewType = ViewType;
        if (this.ReportViewType == 'AllProduct') {
            this.selectedBrandId = 0;
            this.selectedProductId = 0;
        }
    }
    // ------------------------------------------------------------------------------------------------
    getBrandOrProducts(selection) {
        this.ReportFor = selection;
        if (this.ReportFor == '') {
            this.selectedBrandId = 0;
            this.selectedProductId = 0;
        }
        if (this.ReportFor == "brand" && this.Brands.length == 0) {
            this.productService.getBrandList()
                .subscribe(data => this.Brands = Library.sortArrayAsc(data, 'BrandName'), error => AlertMessage.Error = error);
        }
        else if (this.Products.length == 0) {
            this.productService.getProductList()
                .subscribe(data => this.Products = Library.sortArrayAsc(data, 'ProductName'), error => AlertMessage.Error = error);
        }
    }
    // sorting
    sortMonthlyReport(fieldname) {
        this.reportMonthly = Library.sortArray(this.reportMonthly, fieldname);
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
    sortData(Data, fieldName) {
        Data = Library.sortArray(Data, fieldName);
    }
};
SalesCustomReport = __decorate([
    Component({
        templateUrl: 'SalesCustomReport.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, ProductService, SalesSearchService, SalesService])
], SalesCustomReport);
export { SalesCustomReport };
// End Of Main Class
//# sourceMappingURL=SalesCustomReport.js.map