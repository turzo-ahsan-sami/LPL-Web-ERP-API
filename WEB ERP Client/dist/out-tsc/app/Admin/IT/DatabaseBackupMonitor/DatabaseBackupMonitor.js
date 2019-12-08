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
import { Router } from '@angular/router';
import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
//Service
import { WorkstationService } from '../../../services/workstation.service';
import { UserService } from '../../../services/user.service';
let DatabaseBackupMonitor = class DatabaseBackupMonitor {
    constructor(router, authGuard, workstationService, userService) {
        this.router = router;
        this.authGuard = authGuard;
        this.workstationService = workstationService;
        this.userService = userService;
        this.DBConfigList = [];
        this.selectedDB = null;
        this.DBBackupLog = [];
        this.today = moment().format(Common.SQLDateFormat);
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.getDatabaseBackupConfigList();
    }
    saveDatabaseBackupConfigList() {
        AlertMessage.clear();
        var dbConfigList = [];
        for (let item of this.DBConfigList) {
            var dbconfig = {
                'ID': item['ID'],
                'LocalBackupDir': item['LocalBackupDir'],
                'CentralBackupDir': item['CentralBackupDir'],
                'AppUpdateDir': item['AppUpdateDir'],
                'IsBackupActive': item['IsBackupActive'],
                'FirstBackupTime': item['FirstBackupTime'],
                'SecondBackupTime': item['SecondBackupTime'],
                'DatabaseList': item['DatabaseList'],
                'OrderNo': item['OrderNo']
            };
            dbConfigList.push(dbconfig);
        }
        console.log(dbConfigList);
        var encodedData = Library.encode(dbConfigList);
        if (Library.isNullOrEmpty(encodedData))
            return;
        this.workstationService.saveDatabaseBackupConfig(encodedData, this.user.employeeid)
            .subscribe(response => { AlertMessage.setUpdateSuccess(); setTimeout(() => { AlertMessage.clear(); this.getDatabaseBackupConfigList(); }, 1000); }, error => AlertMessage.setErrorMessage(error));
    }
    getDatabaseBackupConfigList() {
        AlertMessage.clear();
        this.DBConfigList = [];
        this.selectedDB = null;
        this.DBBackupLog = [];
        this.workstationService.getDatabaseBackupConfigList()
            .subscribe(data => {
            this.DBConfigList = data;
            if (Library.getLength(data) == 0)
                return;
            data.forEach(item => { item['CurrentAppVersion'] = Library.isNullOrEmpty(item['CurrentAppVersion']) ? '0' : item['CurrentAppVersion']; item['AppVersionInInt'] = Library.valueInt(item['CurrentAppVersion'].replace(/\./g, "")); });
            this.maxAppversion = data[0]['AppVersionInInt'];
            data.forEach(item => { this.maxAppversion = item['AppVersionInInt'] > this.maxAppversion ? item['AppVersionInInt'] : this.maxAppversion; });
        }, error => AlertMessage.setErrorMessage(error));
    }
    getDatabaseBackupLog(selectedDB) {
        AlertMessage.clear();
        this.selectedDB = selectedDB;
        this.DBBackupLog = [];
        var ipaddress = Library.encode(this.selectedDB.IPAddress);
        this.workstationService.getDatabaseBackupLog(ipaddress)
            .subscribe(data => this.DBBackupLog = Config.log(data), error => AlertMessage.setErrorMessage(error));
    }
    checkInput(item, bt) {
        if (bt == 1) {
            if (item.FirstBackupTime.length == 2) {
                if (item.FirstBackupTime.indexOf(':') == -1)
                    item.FirstBackupTime = item.FirstBackupTime + ":";
            }
        }
        if (bt == 2) {
            if (item.SecondBackupTime.length == 2) {
                if (item.SecondBackupTime.indexOf(':') == -1)
                    item.SecondBackupTime = item.SecondBackupTime + ":";
            }
        }
    }
    sortData(Data, fieldName) { Data = Library.sortArray(Data, fieldName); }
};
DatabaseBackupMonitor = __decorate([
    Component({
        templateUrl: 'DatabaseBackupMonitor.html'
    }),
    __metadata("design:paramtypes", [Router, AuthGuard, WorkstationService, UserService])
], DatabaseBackupMonitor);
export { DatabaseBackupMonitor };
//# sourceMappingURL=DatabaseBackupMonitor.js.map