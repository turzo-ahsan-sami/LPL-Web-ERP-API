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
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";
//Service
import { UserService } from '../../../services/user.service';
import { AttendanceService } from '../../../services/attendance.service';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let AttendanceReport = class AttendanceReport {
    constructor(authGuard, userService, attendanceService) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.attendanceService = attendanceService;
        this.message = "";
        this.errors = "";
        this.employees = [];
        this.attendances = [];
        this.absentEmployees = [];
        this.totalEmployees = 0;
        this.totalPresent = 0;
        this.totalAbsent = 0;
        this.tabNo = 1;
        this.selectedEmployee = null;
        this.EmployeeAttendanceDetails = [];
        this.employeeMonthlyAttendanceReport = [];
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.date = moment().format(Common.SQLDateFormat);
        this.fromDate = moment().startOf('month').format(Common.SQLDateFormat);
        this.toDate = moment().format(Common.SQLDateFormat);
        this.employees = [];
        this.attendances = [];
        this.absentEmployees = [];
        this.totalEmployees = 0;
        this.totalPresent = 0;
        this.totalAbsent = 0;
        this.loadEmployeeInfo("HO");
        // this.loadAttendanceReport();		
    }
    loadEmployeeInfo(LocationId) {
        AlertMessage.clear();
        this.employees = [];
        this.totalEmployees = 0;
        this.userService.getOfficeActiveEmployeesList(LocationId)
            .subscribe(data => { this.employees = data; this.totalEmployees = this.employees.length; this.loadAttendanceReport(); }, error => AlertMessage.Error = error);
    }
    // loadReportbyDate(){
    // 	if(this.tabNo == 1){
    // 		this.totalPresent = 0;
    // 		this.attendances = [];
    // 		this.loadAttendanceReport();
    // 	}
    // 	else if(this.tabNo == 2) {
    // 		this.totalAbsent = 0;
    // 		this.absentEmployees = [];
    // 		this.loadAttendanceReport();
    // 		this.loadAbsent();
    // 	}
    // }
    loadAttendanceReport() {
        AlertMessage.clear();
        if (Library.isNullOrEmpty(this.date))
            this.date = moment().subtract(1, 'days').format(Common.SQLDateFormat);
        this.attendances = [];
        this.totalPresent = 0;
        this.absentEmployees = [];
        this.totalAbsent = 0;
        this.attendanceService.getAttendanceReport(this.date)
            .subscribe(data => this.setAttendances(data), error => AlertMessage.Error = error);
    }
    setAttendances(data) {
        console.log(data);
        for (let item of data) {
            if (item.LogIn == item.LogOut)
                item.Duration = "";
            else {
                var duration = moment.duration(moment.utc(item.LogOut).diff(moment.utc(item.LogIn)));
                item.Duration = moment.utc(+duration).format('hh:mm');
                if (item.Duration == "00:00")
                    item.Duration = "";
            }
        }
        this.attendances = data;
        this.totalPresent = this.attendances.length;
        Common.setGroupRow(this.attendances, 'Department');
        var flag;
        for (let employee of this.employees) {
            flag = 0;
            for (var y = 0; y < this.attendances.length; y++) {
                if (employee['EmployeeID'] == this.attendances[y]['EmployeeID'])
                    flag = 1;
            }
            if (flag == 0) {
                this.absentEmployees.push({
                    EmployeeID: employee['EmployeeID'],
                    EmployeeName: employee['EmployeeName'],
                    Designation: employee['Designation'],
                    Department: employee['Department'],
                    UserId: employee['UserId']
                });
            }
        }
        this.totalAbsent = this.absentEmployees.length;
        Common.setGroupRow(this.absentEmployees, 'Department');
    }
    getEmployeeAttendanceDetails(employee) {
        AlertMessage.clear();
        this.selectedEmployee = (employee);
        this.attendanceService.getEmployeeAttendanceDetails(this.selectedEmployee['EmployeeID'], this.fromDate, this.toDate)
            .subscribe(data => this.setEmployeeAttendanceDetails(data), error => AlertMessage.setErrorMessage(error));
    }
    setEmployeeAttendanceDetails(data) {
        this.EmployeeAttendanceDetails = data;
        for (let i = 0; i < this.EmployeeAttendanceDetails.length; i++) {
            var start = moment.utc(this.EmployeeAttendanceDetails[i].INTIME);
            var end = moment.utc(this.EmployeeAttendanceDetails[i].OUTTIME);
            var d = moment.duration(end.diff(start));
            this.EmployeeAttendanceDetails[i].DTime = moment.utc(+d).format('hh : mm');
        }
        this.getEmployeeMonthlyAttendanceReport();
    }
    getEmployeeMonthlyAttendanceReport() {
        AlertMessage.clear();
        this.employeeMonthlyAttendanceReport = [];
        this.attendanceService.getEmployeeMonthlyAttendanceReport(this.selectedEmployee['EmployeeID'], this.fromDate, this.toDate)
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
};
AttendanceReport = __decorate([
    Component({
        templateUrl: 'AttendanceReport.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, AttendanceService])
], AttendanceReport);
export { AttendanceReport };
// END of MAIN CLASS //
//# sourceMappingURL=AttendanceReport.js.map