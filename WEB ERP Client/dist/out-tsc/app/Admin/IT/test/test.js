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
import { FormBuilder, Validators } from '@angular/forms';
import { Library } from "../../../library/library";
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";
//Service
import { UserService } from '../../../services/user.service';
import { DashboardService } from '../../../services/dashboard.service';
import { MISService } from '../../../services/mis.service';
import { ProductService } from '../../../services/product.service';
import { MaterialService } from '../../../services/material.service';
import { ComparativeStudyService } from "../../../services/comparativeStudy.service";
import { DepotService } from "../../../services/depot.service";
import { HttpClient, HttpHeaders } from '@angular/common/http';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let Test = class Test {
    constructor(fb, http, authGuard, userService, dashboardService, misService, productService, materialService, comparativeStudy, depotService) {
        this.http = http;
        this.authGuard = authGuard;
        this.userService = userService;
        this.dashboardService = dashboardService;
        this.misService = misService;
        this.productService = productService;
        this.materialService = materialService;
        this.comparativeStudy = comparativeStudy;
        this.depotService = depotService;
        this.message = "No Default Message"; // test comment from irfan // another test comment // test 3
        this.user = null;
        this.studentList = [
            { "ID": 1, StudentName: "Mark Otto", Department: "CSE", CGPA: 3.5, isOpen: false },
            { "ID": 2, StudentName: "Steven Smith", Department: "BBA", CGPA: 2.56, isOpen: false },
            { "ID": 3, StudentName: "Sam Phan", Department: "Pharma", CGPA: 3.4, isOpen: false },
            { "ID": 4, StudentName: "Will Smith", Department: "Law", CGPA: 3.65, isOpen: false }
        ];
        this.selectedTab = 0;
        this.dateFrom = "";
        this.dateTo = "";
        this.ReportDateRangeType = 'currentMonth';
        this.currentMonth = moment().format('MMM,YY');
        this.materialSource = '';
        this.productionLocation = '';
        this.materialType = '';
        this.productPriorityList = [];
        this.productPriority = '';
        this.materialTypes = [];
        this.materialCategories = [];
        this.showFilter = false;
        this.filterCategoryName = "";
        this.filterMaterialType = "";
        this.filterSourceType = 0;
        this.filterData = [];
        this.Data = [];
        this.studentList1 = [];
        this.studentList2 = [];
        this.studentList3 = [];
        this.selectedStudent = null;
        this.studentDetails = [];
        this.PurchasedOrderList = [];
        this.selectedLocation = "";
        this.locations = [];
        // shared components
        this.ProfileSupplier = null;
        this.subReportName = "";
        this.ProfileMaterial = null;
        this.depotCollection = [];
        this.fromdate = moment().startOf('month').format(Common.SQLDateFormat);
        this.todate = moment().format(Common.SQLDateFormat);
        this.totalSales = 0;
        this.totalCollection = 0;
        this.httpOptions = {
            headers: new HttpHeaders({
                'X-Requested-With': 'XMLHttpRequest',
                'Content-Type': 'application/json'
            })
        };
        this.complexForm = fb.group({
            'firstName': [null, Validators.required],
            'lastName': [null, Validators.compose([Validators.required, Validators.minLength(5), Validators.maxLength(10)])],
            'gender': [null, Validators.required],
            'hiking': false,
            'running': false,
            'swimming': false
        });
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        // this.authGuard.hasUserThisMenuPrivilege(this.user);
        // TEST COMMENT in IT TEST
        // another test comment for azure
        $('#datepicker').val(moment().startOf('month').format('L'));
        $('#datepicker2').val(moment().format('L'));
        this.loadProductPriorityList();
        this.getMaterialTypes();
        this.getMaterialCategories();
        this.loadPurchasedOrders();
        this.loadLocations();
        this.getTab1Data();
        setTimeout("initJS()", 1000);
        this.http.get('https://jsonplaceholder.typicode.com/users', this.httpOptions).subscribe(data => console.log(data), error => console.log(error));
        // this.http.get('http://localhost:8888/api/get/students', this.httpOptions).subscribe(data => console.log(data), error => console.log(error) );
    }
    onNotify(e) {
        this.message = "I am notified!!";
    }
    showSubReport(index) {
        this.studentList[index].isOpen = !this.studentList[index].isOpen;
    }
    generateServerError() {
        this.misService.generateAnException()
            .subscribe(
        //data => this.se(data),
        error => AlertMessage.Error = error);
    }
    // LOCATIONS
    loadLocations() {
        this.userService.getLocationList()
            .subscribe(data => this.setLocations(data), error => AlertMessage.setErrorMessage(error));
    }
    setLocations(data) {
        //this.selectedLocation = "ALL";
        this.locations = (data);
    }
    selectLocation(id) {
        console.log(this.locations.length, id);
        //console.log(this.selectedLocation);
    }
    getTab1Data() {
        this.selectedTab = 1;
        this.studentList1 =
            [
                { ID: 1, StudentName: "Rahim", Department: "BSC. CSE", CGPA: 3.5, isOpen: false },
                { ID: 2, StudentName: "Karim", Department: "MSC. CSE", CGPA: 2.56, isOpen: false }
            ];
    }
    getTab2Data() {
        this.selectedTab = 2;
        this.studentList2 =
            [
                { ID: 3, StudentName: "Kamal", Department: "BSC. ETE", CGPA: 3.5, isOpen: false },
                { ID: 4, StudentName: "Jamal", Department: "MSC. EEE", CGPA: 2.56, isOpen: false }
            ];
    }
    getTab3Data() {
        this.selectedTab = 3;
        this.studentList3 =
            [
                { ID: 3, StudentName: "Habul", Department: "BBA", CGPA: 3.5, isOpen: false },
                { ID: 4, StudentName: "Babul", Department: "MBA", CGPA: 2.56, isOpen: false }
            ];
    }
    // SORT
    sortData(Data, fieldName) {
        Data = Library.sortArray(Data, fieldName);
    }
    getStudentDetails(item) {
        this.selectedStudent = item;
    }
    setReportDateRangeType(selection) {
        this.ReportDateRangeType = selection;
        var fromdate = Common.getDateRange(selection);
        var todate = Common.getDateRange('todate');
        $('#datepicker').val(fromdate);
        $('#datepicker2').val(todate);
        this.loadReportByDate();
    }
    loadReportByDate() {
        this.dateFrom = Library.getDatePart($('#datepicker').val(), 0);
        this.dateTo = Library.getDatePart($('#datepicker2').val(), 0);
    }
    setSource(selection) {
        this.materialSource = selection;
    }
    setProductionLocation(selection) {
        this.productionLocation = selection;
    }
    loadProductPriorityList() {
        this.productService.getProductPriorityList()
            .subscribe(data => this.productPriorityList = data, error => AlertMessage.setErrorMessage(error));
    }
    getMaterialTypes() {
        this.materialService.getMaterialTypes()
            .subscribe(data => this.setMaterialTypes(data), error => AlertMessage.setErrorMessage(error));
    }
    setMaterialTypes(data) {
        this.materialTypes = data;
        for (let item of this.materialTypes) {
            item['IsSelected'] = false;
        }
    }
    getMaterialCategories() {
        this.materialService.getMaterialCategories()
            .subscribe(data => this.setMaterialCategories(data), error => AlertMessage.setErrorMessage(error));
    }
    setMaterialCategories(data) {
        this.materialCategories = data;
        for (let item of this.materialCategories) {
            item['IsSelected'] = false;
        }
    }
    setProductPriority(selection) {
        this.productPriority = selection;
    }
    setSearch(selection) {
        this.materialType = selection;
    }
    setFilter(FilterSection, FilterValue) {
        this.showFilter = true;
        this.filterData = this.Data;
        // Material Types
        if (FilterSection == 0)
            this.filterSourceType = Library.valueInt(FilterValue);
        if (this.filterSourceType > 0) {
            let sourceType = "";
            if (this.filterSourceType == 1)
                sourceType = "Local";
            else if (this.filterSourceType == 2)
                sourceType = "Import";
            else if (this.filterSourceType == 3)
                sourceType = "Local/Import";
            this.filterData = JSON.parse(JSON.stringify(this.filterData.filter(r => r.SourceType === sourceType)));
        }
        // Material Types
        if (FilterSection == 1)
            this.filterMaterialType = FilterValue;
        if (this.filterMaterialType != "") {
            this.filterData = JSON.parse(JSON.stringify(this.filterData.filter(r => r.MaterialType === this.filterMaterialType)));
        }
        // Category
        if (FilterSection == 2)
            this.filterCategoryName = FilterValue;
        if (this.filterCategoryName != "") {
            this.filterData = JSON.parse(JSON.stringify(this.filterData.filter(r => r.MaterialCategory === this.filterCategoryName)));
        }
    }
    loadPurchasedOrders() {
        this.dateFrom = Library.getDatePart($('#datepicker').val(), 0);
        this.dateTo = Library.getDatePart($('#datepicker2').val(), 0);
        this.comparativeStudy.getPurchasedOrderList(this.dateFrom, this.dateTo)
            .subscribe(data => this.setPurchasedOrders(data), error => AlertMessage.setErrorMessage(error));
    }
    setPurchasedOrders(data) {
        if (Library.getLength(data) == 0) {
            setTimeout("hideLoader()", 100);
            return;
        }
        this.PurchasedOrderList = data;
        this.PurchasedOrderList['TotalPOAmount'] = 0;
        for (let item of this.PurchasedOrderList) {
            item.IsOpen = false;
            this.PurchasedOrderList['TotalPOAmount'] += item['TotalPOAmount'];
        }
    }
    // NEW DATA
    IsNewData(Date) {
        return Library.isNewData(Date);
    }
    // Shared components //
    // Material Profile
    getMaterialProfile(item) {
        this.subReportName = "";
        this.ProfileMaterial = item;
        setTimeout(() => { this.subReportName = 'MaterialProfile'; }, 500);
    }
    // supplier profile
    getSupplierProfile(SupplierCode) {
        this.ProfileSupplier = null;
        setTimeout(() => { this.ProfileSupplier = { SupplierCode: SupplierCode }; }, 500);
    }
    // Collection
    getDepotCollection() {
        AlertMessage.clear();
        console.log(this.fromdate, this.todate);
        this.depotCollection = [];
        if (this.user.employeeid == 'LPL02692' || this.user.employeeid == 'LPL02693' || this.user.employeeid == 'LPL03393') {
            this.depotService.getDepotCollection(this.fromdate, this.todate)
                .subscribe(data => {
                this.depotCollection = data;
                this.totalSales = 0;
                this.totalCollection = 0;
                setTimeout(() => {
                    for (let item of this.depotCollection) {
                        this.totalSales += Library.valueInt(item['TotalSales']);
                        this.totalCollection += Library.valueInt(item['TotalCollection']);
                    }
                }, 500);
            }, error => AlertMessage.setErrorMessage(error));
        }
    }
    submitForm(value) {
        console.log('Reactive Form Data: ');
        console.log(value);
    }
};
Test = __decorate([
    Component({
        templateUrl: 'test.html'
    }),
    __metadata("design:paramtypes", [FormBuilder, HttpClient, AuthGuard, UserService, DashboardService, MISService, ProductService, MaterialService, ComparativeStudyService, DepotService])
], Test);
export { Test };
//# sourceMappingURL=test.js.map