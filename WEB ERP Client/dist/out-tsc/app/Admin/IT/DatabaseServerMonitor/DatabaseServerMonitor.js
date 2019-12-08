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
import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
//Service
import { UserService } from '../../../services/user.service';
import { DashboardService } from '../../../services/dashboard.service';
import { MISService } from '../../../services/mis.service';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let DatabaseServerMonitor = class DatabaseServerMonitor {
    constructor(fb, router, authGuard, userService, dashboardService, misService) {
        this.fb = fb;
        this.router = router;
        this.authGuard = authGuard;
        this.userService = userService;
        this.dashboardService = dashboardService;
        this.misService = misService;
        this.message = "";
        this.errors = "";
        this.isSyncing = false;
        this.procedureName = "";
        this.QueryText = "";
        this.unidentifiedterritorySales = [];
    }
    ngOnInit() {
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.getUnidentifiedterritorySales();
        this.reload();
    }
    getUnidentifiedterritorySales() {
        AlertMessage.clear();
        this.unidentifiedterritorySales = [];
        this.misService.getSalesDifferenceDetails()
            .subscribe(data => {
            this.unidentifiedterritorySales = (data);
            this.unidentifiedterritorySales['totalSTotalTP'] = 0;
            this.unidentifiedterritorySales.forEach(item => this.unidentifiedterritorySales['totalSTotalTP'] += item['STotalTP']);
        }, error => AlertMessage.setErrorMessage(error));
    }
    getMISServerRunningQueries() {
        this.misService.getMISServerRunningQueries()
            .subscribe(data => this.MISServerRunningQueries = Config.log(data), error => AlertMessage.Error = error);
    }
    getERPServerRunningQueries() {
        this.misService.getERPServerRunningQueries()
            .subscribe(data => this.setReport(data), error => AlertMessage.Error = error);
    }
    setReport(data) {
        this.ERPServerRunningQueries = data;
        // setTimeout("hideLoader()",100);
    }
    reload() {
        // setTimeout("showLoader()",100);
        this.getMISServerRunningQueries();
        this.getERPServerRunningQueries();
        this.getMISDatabaseInfo();
    }
    syncData(ProcedureName) {
        this.isSyncing = true;
        this.procedureName = ProcedureName;
        setTimeout("showLoader()", 100);
        this.misService.executeProcedure(ProcedureName)
            .subscribe(data => this.setSyncResult(data), error => this.setError(error));
        setTimeout(() => {
            this.reload();
        }, 1000);
    }
    setSyncResult(data) {
        this.isSyncing = false;
        setTimeout("hideLoader()", 100);
        this.message = data;
    }
    setError(error) {
        AlertMessage.Error = error;
        this.isSyncing = false;
    }
    getMISDatabaseInfo() {
        this.misService.getMISDatabaseInfo()
            .subscribe(data => this.MISDatabaseInfo = (data), error => AlertMessage.Error = error);
    }
    getShortText(QueryText) {
        if (QueryText.length > 200)
            return QueryText.substr(0, 200) + " ... click to see more";
        else
            return QueryText;
    }
    killThisSession(ServerName, SessionID) {
        this.misService.killServerSession(ServerName, SessionID)
            .subscribe(data => AlertMessage.Message = (data), error => AlertMessage.Error = error);
    }
    getWeight(AchievementAverage, GrowthAverage) {
        AchievementAverage = Library.valueDouble(AchievementAverage);
        GrowthAverage = Library.valueDouble(GrowthAverage);
        var achievement = (70 / 100) * AchievementAverage;
        var growth = (30 * GrowthAverage) / 125;
        return achievement + growth;
    }
    setSync() {
        if (this.isSyncing)
            this.isSyncing = false;
        else
            this.isSyncing = true;
    }
};
DatabaseServerMonitor = __decorate([
    Component({
        templateUrl: 'DatabaseServerMonitor.html'
    }),
    __metadata("design:paramtypes", [FormBuilder, Router, AuthGuard, UserService, DashboardService, MISService])
], DatabaseServerMonitor);
export { DatabaseServerMonitor };
//# sourceMappingURL=DatabaseServerMonitor.js.map