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
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
//Service
import { UserService } from '../../../services/user.service';
import { DashboardService } from '../../../services/dashboard.service';
import { MISService } from '../../../services/mis.service';
import { WorkstationService } from '../../../services/workstation.service';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
import { Departments } from '../../../classes/Departments.class';
let DashboardIT = class DashboardIT {
    constructor(fb, http, router, authGuard, userService, dashboardService, misService, workstationService) {
        this.fb = fb;
        this.http = http;
        this.router = router;
        this.authGuard = authGuard;
        this.userService = userService;
        this.dashboardService = dashboardService;
        this.misService = misService;
        this.workstationService = workstationService;
        this.latestAPIs = [];
        this.isITPrivilege = false;
        this.departments = new Departments();
        this.hasITHardcodedAuth = false;
        this.depotSalesCollectionList = [];
        this.fromdate = "";
        this.todate = "";
        this.depotTotalSales = 0;
        this.depotTotalCollection = 0;
        this.isUserMenuHistory = false;
        this.UserMenuHistory = [];
        this.UserMenuHistoryDetails = [];
        this.UserMenuPrivileges = [];
        this.selectedEmployee = "";
        this.salesDifference = [];
        this.currMonth = "";
        this.prevMonth = "";
        this.ExceptionDetails = "";
        this.errorLogs = [];
        this.UserDeviceHistory = [];
        this.DBbackupValidation = {
            TotalBackup: 0,
            TotalServer: 0,
            BackupPercent: 0
        };
    }
    ngOnInit() {
        setTimeout("initJS()", 100);
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.currMonth = moment().format('MMM YY');
        this.prevMonth = moment().subtract(1, 'month').format('MMM YY');
        this.isUserMenuHistory = false;
        this.UserMenuHistoryDetails = [];
        this.hasITHardcodedAuth = false;
        this.depotSalesCollectionList = [];
        if (this.user['employeeid'] == 'LPL03393' || this.user['employeeid'] == 'LPL02692' || this.user['employeeid'] == 'LPL02693' || this.user['employeeid'] == 'LPL02692' || this.user['employeeid'] == 'LPL02925' || this.user['employeeid'] == 'LPL01670') {
            this.hasITHardcodedAuth = true;
            $('#datepicker').val(moment().startOf('month').format('L'));
            $('#datepicker2').val(moment().format('L'));
            this.fromdate = Library.getDatePart(moment().startOf('month').format('L'), 0);
            this.todate = Library.getDatePart(moment().format('L'), 0);
            this.getDepotWiseSalesCollection();
        }
        else {
            this.hasITHardcodedAuth = false;
        }
        if (this.user.department == this.departments.Information_Technology) {
            var employeecode = this.user['employeeid'];
            if (employeecode == "LPL02693" || employeecode == "LPL02692" || employeecode == "LPL03393" || employeecode == "LPL00039")
                this.isITPrivilege = true;
            this.getSyncEventList();
            this.getSalesSynceDataDifference();
            this.getUserMenuBrowsingHistory();
            this.getLatestAPIRequest();
        }
        else if (this.user.department == this.departments.PMD)
            this.router.navigate(['pmd/dashboard']);
        else if (this.user.department == this.departments.Admin)
            this.router.navigate(['admin/dashboard']);
        else if (this.user.department == this.departments.Sales)
            this.router.navigate(['sales/dashboard']);
        else if (this.user.department == this.departments.Commercial)
            this.router.navigate(['commercial/dashboard']);
        else if (this.user.department == this.departments.Distribution)
            this.router.navigate(['distribution/dashboard']);
        else if (this.user.department == this.departments.Human_Resource)
            this.router.navigate(['hr/dashboard']);
        else if (this.user.department == this.departments.Supply_Chain_Management)
            this.router.navigate(['commercial/dashboard']);
        else
            this.router.navigate(['hrms/addressbook']);
        this.autoRefresh();
        this.getDatabaseBackupValidation();
    }
    getDatabaseBackupValidation() {
        this.workstationService.getDatabaseBackupValidation()
            .subscribe(data => this.DBbackupValidation = Config.log(data[0]), error => AlertMessage.Error = error);
    }
    getSyncEventList() {
        this.dashboardService.loadSyncEventList()
            .subscribe(users => this.syncEvents = users, error => AlertMessage.Error = error);
        // this.dashboardService.loadDepotDayClosingStatus()
        // .subscribe(
        // 	data => this.dayClosingStatus = data
        // 	//error => AlertMessage.Error = error
        // );
        this.getDataValidation();
    }
    getSalesSynceDataDifference() {
        this.misService.getSalesSynceDataDifference()
            .subscribe(data => this.load_SD_MIS_Difference(data), error => AlertMessage.Error = error);
    }
    getDataValidation() {
        this.misService.getDataValidation()
            .subscribe(data => this.dataValidation = Config.log(data), error => AlertMessage.Error = error);
    }
    getUserMenuBrowsingHistory() {
        this.misService.getUserMenuBrowsingHistory()
            .subscribe(data => this.setBrowsingHistory(data), error => AlertMessage.Error = error);
    }
    getLatestAPIRequest() {
        this.misService.getLatestAPIRequest()
            .subscribe(data => this.latestAPIs = (data), error => AlertMessage.Error = error);
    }
    setBrowsingHistory(data) {
        var workstation = "", resulation = "";
        for (var x = 0; x < data.length; x++) {
            workstation = data[x]['DeviceDetails'];
            if (workstation == null)
                workstation = "";
            if (workstation.indexOf('iPhone') > -1)
                data[x]['OS'] = "iPhone";
            else if (workstation.indexOf('Android') > -1)
                data[x]['OS'] = "Android";
            else
                data[x]['OS'] = "Windows";
            data[x]['Resulation'] = Library.getValueByIndex(workstation.split(';')[0].split(','), 2);
        }
        this.browsingHistory = data;
        var empname = "";
        for (var x = 0; x < this.browsingHistory.length; x++) {
            if (this.browsingHistory[x]['EmployeeId'] != empname)
                empname = this.browsingHistory[x]['EmployeeId'];
            else {
                this.browsingHistory[x]['EmployeeName'] = '';
                this.browsingHistory[x]['Designation'] = '';
                this.browsingHistory[x]['Location'] = '';
            }
        }
    }
    load_SD_MIS_Difference(data) {
        var DataReport = data['DataReport'];
        this.TotalSD = DataReport['SDTOTAL'];
        this.TotalMIS = DataReport['MISTOTAL'];
        this.TotalDifference = DataReport['TOTALDIFFERENCE'];
        this.RequestStats = data['RequestStats'][0];
    }
    setITLogin(user) {
        this.userService.setITLogin(user['EmployeeId'])
            .subscribe(data => this.setLogInDetails(data), error => AlertMessage.Error = error);
    }
    setLogInDetails(data) {
        this.userService.setLoggedUserData(data);
        this.userService.getUserFavoriteMenus(data['userid'])
            .subscribe(data => this.reloadPage(data), error => AlertMessage.Error = error);
    }
    reloadPage(data) {
        localStorage.setItem('favmenu', Library.encode(data));
        setTimeout("location.reload()", 100);
    }
    syncBaseTables() {
        setTimeout("showLoader()", 100);
        this.misService.syncBaseTables()
            .subscribe(data => this.setSyncSuccess(data), error => AlertMessage.Error = error);
    }
    syncInvoiceProduct() {
        setTimeout("showLoader()", 100);
        this.misService.syncInvoiceProduct()
            .subscribe(data => this.setSyncSuccess(data), error => AlertMessage.Error = error);
    }
    setSyncSuccess(data) {
        setTimeout("hideLoader()", 100);
        this.getSalesSynceDataDifference();
    }
    navTo(url) {
        if (Library.isNullOrEmpty(url))
            return;
        this.router.navigate([url]);
    }
    loadReportByDate() {
        this.fromdate = Library.getDatePart($('#datepicker').val(), 0);
        this.todate = Library.getDatePart($('#datepicker2').val(), 0);
        this.getDepotWiseSalesCollection();
    }
    getDepotWiseSalesCollection() {
        // this.dashboardService.getDepotWiseSalesCollection(this.fromdate, this.todate)
        // .subscribe(
        // 	data => this.setDepotWiseSalesCollection(data)			
        // );		
    }
    setDepotWiseSalesCollection(data) {
        this.depotSalesCollectionList = data;
        this.depotTotalSales = 0;
        this.depotTotalCollection = 0;
        for (var x = 0; x < this.depotSalesCollectionList.length; x++) {
            this.depotTotalSales += this.depotSalesCollectionList[x].TotalSales;
            this.depotTotalCollection += this.depotSalesCollectionList[x].TotalCollection;
        }
        setTimeout("initJS()", 100);
    }
    getUserDetails(item) {
        this.isUserMenuHistory = true;
        for (var x = 0; x < this.browsingHistory.length; x++) {
            if (this.browsingHistory[x].UserID == item.UserID) {
                this.selectedEmployee = this.browsingHistory[x].EmployeeName + ", " + this.browsingHistory[x].Designation + " (" + this.browsingHistory[x].Location + ")";
                break;
            }
        }
        this.getUserBrowsingHistoryDetails(item.UserID);
        this.getUserMenuHistory(item.UserID);
        this.getUserPrivileges(item.UserID);
    }
    getUserBrowsingHistoryDetails(UserID) {
        AlertMessage.init();
        this.UserMenuHistoryDetails = [];
        this.dashboardService.getUserMenuBrowsingHistoryDetails(UserID)
            .subscribe(data => this.UserMenuHistoryDetails = (data), error => AlertMessage.setErrorMessage(error));
    }
    getUserMenuHistory(UserID) {
        AlertMessage.init();
        this.UserMenuHistory = [];
        this.dashboardService.getUserMenuBrowsingHistory(UserID)
            .subscribe(data => this.UserMenuHistory = (data), error => AlertMessage.setErrorMessage(error));
    }
    getUserPrivileges(UserID) {
        AlertMessage.init();
        this.UserMenuPrivileges = [];
        this.userService.getUserPrivileges(UserID)
            .subscribe(data => this.checkPrivileges(data), error => AlertMessage.setErrorMessage(error));
    }
    checkPrivileges(data) {
        this.UserMenuPrivileges = data;
        this.UserMenuPrivileges = this.UserMenuPrivileges.filter(r => r.HasFullAccess == true);
        for (var x = 0; x < this.UserMenuPrivileges.length; x++) {
            this.UserMenuPrivileges[x]['IsSelected'] = false;
        }
        for (var x = 0; x < this.UserMenuPrivileges.length; x++) {
            for (var y = 0; y < this.UserMenuHistoryDetails.length; y++) {
                if (this.UserMenuPrivileges[x]['MenuId'] == this.UserMenuHistoryDetails[y]['MenuID']) {
                    this.UserMenuPrivileges[x]['IsSelected'] = true;
                }
            }
        }
    }
    getTerritorySalesDifference() {
        if (this.salesDifference.length > 0)
            return;
        setTimeout("showLoader()", 100);
        this.dashboardService.getTerritorySalesDifference()
            .subscribe(data => this.setSalesReport(data), error => AlertMessage.Error = error);
    }
    setSalesReport(data) {
        this.salesDifference = (data);
        setTimeout("calculateTableTotal('tblSalesDifference')", 500);
        setTimeout("initJS()", 100);
        setTimeout("hideLoader()", 100);
    }
    setMessage(type) {
        if (type == "warning")
            AlertMessage.Warning = "Some quick example text to build on the card title and make up the bulk of the card's content";
        else
            AlertMessage.Message = "Some quick example text to build on the card title and make up the bulk of the card's content";
    }
    getErrorLogs() {
        if (this.errorLogs.length > 0)
            return;
        setTimeout("showLoader()", 100);
        this.misService.getErrorLogs()
            .subscribe(data => this.setErrorLogs(data), error => AlertMessage.Error = error);
    }
    getShortText(ExceptionDetails) {
        if (ExceptionDetails.length > 200)
            return ExceptionDetails.substr(0, 300) + " ... click to see more";
        else
            return ExceptionDetails;
    }
    setErrorLogs(data) {
        this.errorLogs = data;
        setTimeout("initJS()", 100);
        setTimeout("hideLoader()", 100);
    }
    getUserDeviceHistory(user) {
        setTimeout("showLoader()", 100);
        this.selectedEmployee = "";
        this.UserDeviceHistory = [];
        this.misService.getUserDeviceHistory(user.UserID)
            .subscribe(data => this.setUserDeviceHistory(data, user.EmployeeId), error => AlertMessage.Error = error);
    }
    setUserDeviceHistory(data, EmployeeID) {
        this.UserDeviceHistory = data;
        setTimeout(() => {
            this.selectedEmployee = EmployeeID;
        }, 100);
        setTimeout("initJS()", 100);
        setTimeout("hideLoader()", 100);
    }
    autoRefresh() {
        let hour = moment().get('hour');
        if (hour > 7 && hour < 24 && this.userService.hasAuthentication()) {
            this.getSalesSynceDataDifference();
            this.getLatestAPIRequest();
            this.getUserActiveTotal();
            this.getUserMenuBrowsingHistory();
        }
        setTimeout(() => {
            if (this.authGuard.isThisRoute("it/dashboard"))
                this.autoRefresh();
        }, 60000);
    }
    sortData(Data, fieldName) {
        Data = Library.sortArray(Data, fieldName);
    }
    getUserActiveTotal() {
        this.userService.getUserActiveTotal()
            .subscribe(data => this.UserActiveTotal = data, error => AlertMessage.Error = error);
    }
    getActiveUserList() {
        this.userService.getActiveUserList()
            .subscribe(data => this.UserActive = data, error => AlertMessage.Error = error);
    }
};
DashboardIT = __decorate([
    Component({
        templateUrl: 'dashboardIT.html'
    }),
    __metadata("design:paramtypes", [FormBuilder, HttpClient, Router, AuthGuard, UserService, DashboardService, MISService, WorkstationService])
], DashboardIT);
export { DashboardIT };
//# sourceMappingURL=dashboardIT.js.map