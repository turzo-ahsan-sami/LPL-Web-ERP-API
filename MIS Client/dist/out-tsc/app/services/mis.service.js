var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable } from '@angular/core';
import 'rxjs/add/operator/map';
import { MasterService } from './masterService';
let MISService = class MISService {
    constructor(masterService) {
        this.masterService = masterService;
    }
    getSalesSynceDataDifference() { return this.masterService.get("mis/data/correction/report"); }
    getDepotLocationMapping() { return this.masterService.get("depot/location/mapping"); }
    getRegionList() { return this.masterService.get("sales/location/list/region"); }
    saveRegionMapping(userid, depotlocationid, data) {
        return this.masterService.post("location/depot/mapping/create/" + depotlocationid + "/" + userid, {
            data: data
        });
    }
    deleteRegion(depotlocationid, regionid) { return this.masterService.delete("location/depot/mapping/delete/" + depotlocationid + "/" + regionid); }
    getDataValidation() { return this.masterService.get("maintenance/data/validation"); }
    getUserMenuBrowsingHistory() { return this.masterService.get("maintenance/user/menu/browsing/history"); }
    getLatestAPIRequest() { return this.masterService.get("maintenance/api/latest"); }
    syncBaseTables() { return this.masterService.get("maintenance/sync/base/tables"); }
    syncInvoiceProduct() { return this.masterService.get("maintenance/sync/invoice/product"); }
    executeProcedure(ProcedureName) { return this.masterService.get("it/mis/sync/data/" + ProcedureName); }
    getMISServerRunningQueries() { return this.masterService.get("it/mis/server/running/queries"); }
    getERPServerRunningQueries() { return this.masterService.get("it/erp/server/running/queries"); }
    getMISDatabaseInfo() { return this.masterService.get("it/mis/database/file/details"); }
    killServerSession(ServerName, SessionID) { return this.masterService.get("maintenance/session/kill/" + ServerName + "/" + SessionID); }
    saveErrorLogs(EmployeeID, ErrorTitle, ErrorDetails, Route) {
        return this.masterService.post("maintenance/save/error/log", {
            ReportedByID: EmployeeID,
            ExceptionTitle: ErrorTitle,
            ExceptionDetails: ErrorDetails,
            Route: Route
        });
    }
    getErrorLogs() { return this.masterService.get("maintenance/error/log"); }
    generateAnException() { return this.masterService.get("it/test/an/exception"); }
    // Global Report
    getGlobalReport(token, datefrom, dateto) { return this.masterService.get("global/report/" + token + "/" + datefrom + "/" + dateto); }
    // Schedule Email
    SaveNewEmailSchedule(ScheduleID, ScheduleName, EmailSubject, EmailContent, URL, TagName, EmailRecipients, IsDaily, IsWeekly, IsMonthly, Satureday, Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Hour1, Hour2, Hour3, CreatedByID) {
        return this.masterService.post("maintenance/email/scheduler/save", {
            ScheduleID: ScheduleID,
            ScheduleName: ScheduleName,
            EmailSubject: EmailSubject,
            EmailContent: EmailContent,
            URL: URL,
            TagName: TagName,
            EmailRecipients: EmailRecipients,
            IsDaily: IsDaily,
            IsWeekly: IsWeekly,
            IsMonthly: IsMonthly,
            Satureday: Satureday,
            Sunday: Sunday,
            Monday: Monday,
            Tuesday: Tuesday,
            Wednesday: Wednesday,
            Thursday: Thursday,
            Friday: Friday,
            Hour1: Hour1,
            Hour2: Hour2,
            Hour3: Hour3,
            CreatedByID: CreatedByID
        });
    }
    getScheduledEmails() { return this.masterService.get("maintenance/email/schedule/list"); }
    deleteScheduledEmail(ScheduleID) { return this.masterService.delete("/maintenance/email/schedule/delete/" + ScheduleID); }
    getUserDeviceHistory(userid) { return this.masterService.get("maintenance/user/device/history/" + userid); }
    checkNewGRN() { return this.masterService.post("inventory/material/latest/grn/email", {}); }
    getSalesDifferenceDetails() { return this.masterService.get("sales/difference/details"); }
    // DB Backup Monitor
    getWorkstationList() { return this.masterService.get("workstation/list"); }
    getDatabaseBackupConfigList() { return this.masterService.get("maintenance/database/backup/config/list"); }
    getDatabaseBackupLog(ipaddress) { return this.masterService.get("maintenance/database/backup/log/list/" + ipaddress); }
    getDatabaseBackupValidation() { return this.masterService.get("maintenance/database/backup/data/validation"); }
    saveDatabaseBackupConfig(Data, EmployeeID) {
        return this.masterService.post(" maintenance/database/backup/config/save", { Data: Data, EmployeeID: EmployeeID });
    }
};
MISService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [MasterService])
], MISService);
export { MISService };
//# sourceMappingURL=mis.service.js.map