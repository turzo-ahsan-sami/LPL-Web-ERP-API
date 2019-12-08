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
import { AuthorizedUser } from "../../../library/AuthorizedUser";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
//Service
import { UserService } from '../../../services/user.service';
import { AttendanceService } from "../../../services/attendance.service";
import { DashboardService } from "../../../services/dashboard.service";
let MyAttendanceReport = class MyAttendanceReport {
    constructor(authGuard, userService, attendanceService, dashboardService) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.attendanceService = attendanceService;
        this.dashboardService = dashboardService;
        this.message = "";
        this.errors = "";
        this.attendances = [];
        this.tempAtt = [];
        this.currentTime = "";
        this.reason = "";
        this.showOffice = false;
        this.employeeMonthlyAttendanceReport = [];
        this.hasAuth = true;
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.employeeid = this.user.employeeid;
        this.hasAuth = !AuthorizedUser.isHeadOffice(this.user);
    }
    getDatePickerValues(e, status) {
        if (status == 1)
            this.fromDate = e;
        else if (status == 2)
            this.toDate = e;
        if (Library.isNullOrEmpty(this.fromDate) || Library.isNullOrEmpty(this.toDate))
            return;
        if (status == 2) {
            this.getAttendanceDetails();
            this.getEmployeeMonthlyAttendanceReport();
        }
    }
    getAttendanceDetails() {
        this.attendances = [];
        this.attendanceService.getMyAttendanceReport(this.employeeid, this.fromDate, this.toDate)
            .subscribe(data => this.loaddata(data), error => AlertMessage.Error = error);
    }
    loaddata(data) {
        this.attendances = data;
        this.employeeID = this.attendances[0].EmployeeID;
        this.employeeName = this.attendances[0].EmployeeName;
        this.department = this.attendances[0].Department;
        this.designation = this.attendances[0].Designation;
        this.totalPresent = 0;
        this.totalAbsent = 0;
        this.totalOffDay = 0;
        this.totalLate = 0;
        this.totalLatePresent = 0;
        this.totalLeave = 0;
        for (let i = 0; i < this.attendances.length; i++) {
            var start = moment.utc(this.attendances[i].INTIME);
            var end = moment.utc(this.attendances[i].OUTTIME);
            var d = moment.duration(end.diff(start));
            this.attendances[i].DTime = moment.utc(+d).format('hh : mm');
            if (this.attendances[i].AttStatus === 'P')
                this.totalPresent++;
            if (this.attendances[i].AttStatus === 'A')
                this.totalAbsent++;
            if (this.attendances[i].AttStatus === 'OF')
                this.totalOffDay++;
            if (this.attendances[i].AttStatus === 'L')
                this.totalLate++;
            if (this.attendances[i].AttStatus === 'PL')
                this.totalLatePresent++;
            if (this.attendances[i].AttStatus === 'LE')
                this.totalLeave++;
        }
    }
    getEmployeeMonthlyAttendanceReport() {
        this.employeeMonthlyAttendanceReport = [];
        this.attendanceService.getEmployeeMonthlyAttendanceReport(this.employeeid, this.fromDate, this.toDate)
            .subscribe(data => this.setEmployeeMonthlyAttendanceReport(data), error => AlertMessage.Error = error);
    }
    setEmployeeMonthlyAttendanceReport(data) {
        for (var x = 0; x < data.length; x++) {
            var d = Library.valueInt(data[x].Duration);
            if (d == 0)
                data[x].Duration = '00 : 00';
            else
                data[x].Duration = moment.utc().startOf('day').add(d, 'minutes').format('hh : mm');
        }
        this.employeeMonthlyAttendanceReport = data;
    }
    generateLeaveApplication() {
        this.dashboardService.generateLeaveForm(this.user.employeeid)
            .subscribe(res => this.setLeaveApplication(res), error => AlertMessage.Error = error);
    }
    setLeaveApplication(res) {
        this.message = "Leave form generated successfully.";
        console.log(res);
        setTimeout(() => {
            this.message = "";
            window.open(res, "_blank");
        }, 1000);
    }
};
MyAttendanceReport = __decorate([
    Component({
        selector: 'MyAttendanceReport',
        templateUrl: 'MyAttendanceReport.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, AttendanceService, DashboardService])
], MyAttendanceReport);
export { MyAttendanceReport };
//# sourceMappingURL=MyAttendanceReport.js.map