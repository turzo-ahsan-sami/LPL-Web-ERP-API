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
import { Router } from '@angular/router';
import { Library } from "../../library/library";
import { AlertMessage } from "../../library/AlertMessage";
//Service
import { UserService } from '../../services/user.service';
import { MenuService } from '../../services/menu.service';
import { SalesOrderService } from "../../services/salesOrder.service";
//Guard
import { AuthGuard } from '../../authGuard.guard';
let Dashboard = class Dashboard {
    constructor(fb, authGuard, salesOrderService, userService, menuService, router) {
        this.fb = fb;
        this.authGuard = authGuard;
        this.salesOrderService = salesOrderService;
        this.userService = userService;
        this.menuService = menuService;
        this.router = router;
        this.message = "";
        this.errors = "";
        this.barChartValues = "";
        this.pieChartValues = "";
        this.showProgress = false;
    }
    ngOnInit() {
        this.user = this.userService.getLoggedUser();
        this.initiateForm();
        setTimeout("initJS()", 100);
        this.orderDate = Library.getTodayDate();
        $('#datePicker').val(this.orderDate);
        this.autoLoadData();
    }
    initiateForm() {
        var m = new Date().getMonth() + 1;
        var month = m.toString();
        if (m < 10)
            month = "0" + m.toString();
        this.reportForm = this.fb.group({
            'year': [new Date().getFullYear(), Validators.required],
            'month': [month, Validators.required],
        });
        this.userService.getSalesReport(new Date().getFullYear(), new Date().getMonth() + 1)
            .subscribe(response => this.loadReport(response), error => AlertMessage.Error = error);
    }
    getAllUser() {
        this.userService.getAllUser()
            .subscribe(users => this.users = users, error => AlertMessage.Error = error);
    }
    loadSalesOrder() {
        if (this.salesOrders == null)
            this.loadSalesOrderReport();
    }
    loadSalesOrderReport() {
        this.orderDate = $('#datePicker').val();
        var reportDate = Library.convertToMySqlDate(this.orderDate);
        this.salesOrderService.getRegionWiseSalesOrder(reportDate)
            .subscribe(apps => this.salesOrders = apps, error => AlertMessage.Error = error);
        setTimeout("calculateData()", 2000);
    }
    viewUserDetails(user) {
        this.router.navigate(['/login']);
    }
    showReport(r) {
        this.userService.getSalesReport(r.year, r.month)
            .subscribe(response => this.loadReport(response), error => AlertMessage.Error = error);
    }
    loadReport(res) {
        var vl = "";
        vl = res.split('?');
        this.pieChartValues = vl[0];
        this.barChartValues = vl[1];
        $('#divShowPieChart').click();
        $('#divShowBarChart').click();
    }
    loadChartReport() {
        this.userService.getSalesReport(this.reportForm.value['year'], this.reportForm.value['month'])
            .subscribe(response => this.loadReport(response), error => AlertMessage.Error = error);
    }
    autoLoadData() {
        setTimeout("showProgress()", 100);
        this.salesOrderService.getTodaysSummary()
            .subscribe(data => this.setAutoLoadData(data), error => AlertMessage.Error = error);
    }
    setAutoLoadData(data) {
        if (Library.isNullOrEmpty(data))
            return;
        this.summary = data[0];
        this.autoUpdateTime = new Date().toString().slice(16, 21); // ("hh:mm");
        setTimeout("hideProgress()", 2000);
    }
};
Dashboard = __decorate([
    Component({
        templateUrl: 'dashboard.html'
    }),
    __metadata("design:paramtypes", [FormBuilder, AuthGuard, SalesOrderService, UserService, MenuService, Router])
], Dashboard);
export { Dashboard };
//# sourceMappingURL=dashboard.js.map