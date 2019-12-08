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
let AttendanceService = class AttendanceService {
    constructor(masterService) {
        this.masterService = masterService;
    }
    saveManualAttendance(AttendanceDate, Data, createdby) { return this.masterService.post("/hrms/attendance/create/", { AttendanceDate: AttendanceDate, Data: Data, createdby: createdby }); }
    getAttendanceEntryEmployeeList(usercode, attendancedate) { return this.masterService.get("/attendance/employee/list/" + usercode + "/" + attendancedate); }
    getOfficeAttendanceEntryEmployeeList(locationid, attendancedate) { return this.masterService.get("/attendance/office/employee/list/" + locationid + "/" + attendancedate); }
    getMyAttendanceReport(employeeid, fromdate, todate) { return this.masterService.get("employee/attendance/details/" + employeeid + "/" + fromdate + "/" + todate); }
    getAttendanceReport(date) { return this.masterService.get("/employee/attendance/day/report/" + date); }
    getMonthlyAttendanceReport(locationid, datefrom, dateto) { return this.masterService.get("office/attendance/report/" + locationid + "/" + datefrom + "/" + dateto); }
    getemployeeMonthlyAttendance(employeeid, datefrom, dateto) { return this.masterService.get("employee/attendance/report/" + employeeid + "/" + datefrom + "/" + dateto); }
    getEmployeeMonthlyAttendanceReport(employeeid, fromdate, todate) { return this.masterService.get("employee/monthly/attendance/report/" + employeeid + "/" + fromdate + "/" + todate); }
    ManualAttendanceEmployeeSave(Data, CreatedBy) { return this.masterService.post("/hrms/manual/attendance/employee/save/", { Data: Data, CreatedBy: CreatedBy }); }
    SaveIndividualAttendances(EmployeeID, DateFrom, DateTo, Reason, LogIn, LogOut, IsAbsent, CreatedByID) {
        return this.masterService.post("employee/attendance/manual/create", {
            EmployeeID: EmployeeID,
            DateFrom: DateFrom,
            DateTo: DateTo,
            Reason: Reason,
            LogIn: LogIn,
            LogOut: LogOut,
            CreatedByID: CreatedByID,
            IsAbsent: IsAbsent
        });
    }
    getManualAttendanceDetails(employeeid) { return this.masterService.get("employee/manual/attendance/details/" + employeeid); }
    getEmployeeAttendanceDetails(employeeid, fromdate, todate) { return this.masterService.get("employee/attendance/details/" + employeeid + "/" + fromdate + "/" + todate); }
};
AttendanceService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [MasterService])
], AttendanceService);
export { AttendanceService };
//# sourceMappingURL=attendance.service.js.map