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
import { Common } from "../../../library/common";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
//Service
import { UserService } from '../../../services/user.service';
import { AttendanceService } from "../../../services/attendance.service";
let ManualAttendanceEntry = class ManualAttendanceEntry {
    constructor(authGuard, userService, attendanceService) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.attendanceService = attendanceService;
        this.login = "";
        this.logout = "";
        this.reason = "";
        this.showOffice = false;
        this.tab = 1;
        this.entryActiveClass = "active";
        this.reportActiveClass = "";
        this.fromDate = moment().startOf('month').format(Common.SQLDateFormat);
        this.toDate = moment().format(Common.SQLDateFormat);
        this.rightPanel = false;
        this.officeEmployeeAttendanceList = [];
        this.IndividualAttendanceEmployees = [];
        this.individualEmployeeLogin = "8:30";
        this.individualEmployeeLogout = "17:30";
        this.individualEmployeeReason = "";
        this.individualEmployeeFromDate = moment().format(Common.SQLDateFormat);
        this.individualEmployeeToDate = moment().startOf('month').format(Common.SQLDateFormat);
        this.individualEmployeeAbsentStatus = false;
        this.individualAttendanceEntryHistory = [];
        this.individualAttendanceEntryDetails = [];
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        if (this.user['locationcode'] == 'HO') {
            this.showOffice = true;
            this.loadLocation();
        }
        this.attendanceDate = moment().format(Common.SQLDateFormat);
        this.getAttendanceEntryEmployeeList();
    }
    getAttendanceEntryEmployeeList() {
        AlertMessage.clear();
        this.login = this.logout = "";
        this.AttendanceEntry = [];
        this.attendanceService.getAttendanceEntryEmployeeList(this.user['usercode'], this.attendanceDate)
            .subscribe(data => this.setAttendanceLogForm(data), error => AlertMessage.setErrorMessage(error));
    }
    setAttendanceLogForm(data) {
        try {
            let rows = data.length;
            var lastDepartment = "", department = "", D = "";
            this.AttendanceEntry = [];
            for (let x = 0; x < rows; x++) {
                department = data[x]['Department'];
                let login = Library.get24HoursFormatFromAmPm(data[x]['LoginTime']);
                let logout = Library.get24HoursFormatFromAmPm(data[x]['LogoutTime']);
                let duration = Library.getDurationFromTime(login, logout);
                let item = {
                    "department": department,
                    "designation": data[x]['Designation'],
                    "employeeid": data[x]['EmployeeID'],
                    "employeename": data[x]['EmployeeName'],
                    "absent": data[x]['IsAbsent'],
                    "login": login,
                    "logout": logout,
                    "duration": duration,
                    "reason": data[x]['Reason'],
                    "profileimagename": data[x]["Profileimagename"]
                };
                this.AttendanceEntry.push(item);
            }
            var dept = "";
            for (var x = 0; x < this.AttendanceEntry.length; x++) {
                if (this.AttendanceEntry[x]['department'] != dept)
                    dept = this.AttendanceEntry[x]['department'];
                else
                    this.AttendanceEntry[x]['department'] = '';
            }
            this.IndividualAttendanceEmployees = Common.jsonData(this.AttendanceEntry);
            this.IndividualAttendanceEmployees.map(item => item['IsSelected'] = false);
        }
        catch (e) {
            console.log(e.message);
        }
    }
    loadReport() {
        if (this.showOffice)
            this.loadOfficeAttendanceReport(this.selectedLocationId);
        else
            this.getAttendanceEntryEmployeeList();
    }
    // SAVE ATTENDANCE DATA
    saveAttendance() {
        var log = [];
        let rows = this.AttendanceEntry.length;
        var attendanceDate = this.attendanceDate;
        for (let x = 0; x < rows; x++) {
            this.AttendanceEntry[x].logout = Library.getProperTimeFormat(this.AttendanceEntry[x].logout.trim());
            this.AttendanceEntry[x].login = Library.getProperTimeFormat(this.AttendanceEntry[x].login.trim());
            // Removing invalid data
            if (this.AttendanceEntry[x].logout == "::" || this.AttendanceEntry[x].logout == ":" || this.AttendanceEntry[x].logout == "0:" || this.AttendanceEntry[x].logout == ":0" || this.AttendanceEntry[x].logout == "0:0")
                this.AttendanceEntry[x].logout = '';
            if (this.AttendanceEntry[x].login == "::" || this.AttendanceEntry[x].login == ":" || this.AttendanceEntry[x].login == "0:" || this.AttendanceEntry[x].login == ":0" || this.AttendanceEntry[x].login == "0:0")
                this.AttendanceEntry[x].login = '';
            if (this.AttendanceEntry[x].absent == false) {
                if (this.AttendanceEntry[x].logout.indexOf("::") > -1) {
                    AlertMessage.Warning = "Save failed. Invalid time format. Please enter valid time format or leave empty";
                    return;
                }
                if (!Library.isValid24HoursFormat(this.AttendanceEntry[x].login) || !Library.isValid24HoursFormat(this.AttendanceEntry[x].logout)) {
                    AlertMessage.Warning = "Invalid time entry. Please enter valid time. Employee: " + this.AttendanceEntry[x].employeeid + ", " + this.AttendanceEntry[x].employeename;
                    return;
                }
            }
            var item = {
                attendancedate: attendanceDate,
                employeeid: this.AttendanceEntry[x].employeeid,
                isabsent: this.AttendanceEntry[x].absent,
                logintime: this.AttendanceEntry[x].login,
                logouttime: this.AttendanceEntry[x].logout,
                reason: this.AttendanceEntry[x].reason
            };
            log.push(item);
        }
        console.log(log);
        for (let item of log) {
            if (Library.isNullOrEmpty(item.logintime)) {
                AlertMessage.setCustomErrorMessage('Log in time can not be empty');
                return;
            }
            if (Library.isNullOrEmpty(item.logouttime)) {
                AlertMessage.setCustomErrorMessage('Log out time can not be empty');
                return;
            }
        }
        var data = Library.encode(log);
        AlertMessage.clear();
        this.attendanceService.saveManualAttendance(attendanceDate, data, this.user['employeeid'])
            .subscribe(response => this.setSaveSuccess(response), error => AlertMessage.setErrorMessage(error));
    }
    setSaveSuccess(response) {
        AlertMessage.setSuccessMessage(response);
        setTimeout(() => {
            AlertMessage.clear();
        }, 1000);
    }
    /// ----------
    changeAbsentReason(index) {
        if (this.AttendanceEntry[index].reason != "Absent")
            this.AttendanceEntry[index].reason = "Absent";
        else
            this.AttendanceEntry[index].reason = "Manual Entry";
    }
    changeLogIn() {
        let rows = this.AttendanceEntry.length;
        if (this.login.length == 2) {
            if (this.login.indexOf(':') == -1)
                this.login = this.login + ":";
        }
        for (let x = 0; x < rows; x++) {
            this.AttendanceEntry[x].login = this.login;
            this.AttendanceEntry[x].logout = this.logout;
        }
    }
    changeLogOut() {
        let rows = this.AttendanceEntry.length;
        if (this.logout.length == 2) {
            if (this.logout.indexOf(':') == -1)
                this.logout = this.logout + ":";
        }
        for (let x = 0; x < rows; x++) {
            this.AttendanceEntry[x].logout = this.logout;
            this.AttendanceEntry[x].duration = Library.getDurationFromTime(this.AttendanceEntry[x].login, this.AttendanceEntry[x].logout);
        }
    }
    changeReason() {
        let rows = this.AttendanceEntry.length;
        for (let x = 0; x < rows; x++) {
            this.AttendanceEntry[x].reason = this.reason;
        }
    }
    loadLocation() {
        AlertMessage.clear();
        this.userService.getLocationList()
            .subscribe(data => this.setLocation(data), error => AlertMessage.setErrorMessage(error));
    }
    setLocation(data) {
        this.locations = data;
        this.locations.map(item => item['IsSelected'] = false);
        for (var x = 0; x < this.locations.length; x++) {
            if (this.locations[x].LocationID == this.user['locationcode']) {
                this.selectedLocationId = this.locations[x].LocationID;
                this.locations[x].IsSelected = true;
            }
        }
        AlertMessage.clear();
        var attendancedate = this.attendanceDate;
        if (Library.isNullOrEmpty(attendancedate))
            attendancedate = moment().format(Common.SQLDateFormat);
        this.attendanceService.getOfficeAttendanceEntryEmployeeList(this.selectedLocationId, attendancedate)
            .subscribe(data => this.setAttendanceLogForm(data), error => AlertMessage.setErrorMessage(error));
    }
    // Monthly Attendance Report
    loadOfficeAttendanceReport(locationID) {
        AlertMessage.clear();
        this.selectedLocationId = locationID;
        for (var x = 0; x < this.locations.length; x++) {
            this.locations[x]['IsSelected'] = false;
        }
        for (var x = 0; x < this.locations.length; x++) {
            if (this.locations[x].LocationID == this.selectedLocationId) {
                this.locations[x]['IsSelected'] = true;
            }
        }
        this.AttendanceEntry = [];
        this.officeMonthlyAttendanceDetails = [];
        this.employeeMonthlyAttendanceDetails = [];
        if (this.tab == 1 || this.tab == 4 || this.tab == 5) {
            if (Library.isNullOrEmpty(this.attendanceDate))
                this.attendanceDate = moment().format(Common.SQLDateFormat);
            this.attendanceService.getOfficeAttendanceEntryEmployeeList(this.selectedLocationId, this.attendanceDate)
                .subscribe(data => this.setAttendanceLogForm(data), error => AlertMessage.setErrorMessage(error));
        }
        else if (this.tab == 3) {
            this.officeMonthlyAttendanceReport();
        }
    }
    officeMonthlyAttendanceReport() {
        AlertMessage.clear();
        if (Library.isNullOrEmpty(this.fromDate))
            this.fromDate = moment().startOf('month').format(Common.SQLDateFormat);
        if (Library.isNullOrEmpty(this.toDate))
            this.toDate = moment().format(Common.SQLDateFormat);
        if (this.fromDate > this.toDate) {
            AlertMessage.setCustomErrorMessage('Invalid date range');
            this.fromDate = moment().startOf('month').format(Common.SQLDateFormat);
            this.toDate = moment().format(Common.SQLDateFormat);
            return;
        }
        this.attendanceService.getMonthlyAttendanceReport(this.selectedLocationId, this.fromDate, this.toDate)
            .subscribe(data => this.officeMonthlyAttendanceDetails = (data), error => AlertMessage.setErrorMessage(error));
    }
    employeeMonthlyAttendance(user) {
        AlertMessage.clear();
        this.employeeMonthlyAttendanceDetails = [];
        if (this.tab == 1 || this.tab == 4) {
            this.officeEmployeeID = user.employeeid;
            this.officeEmployeeName = user.employeename;
            this.officeEmployeePhoto = user.profileimagename;
        }
        else if (this.tab == 3) {
            this.officeEmployeeID = user.EmployeeID;
            this.officeEmployeeName = user.EmployeeName;
            this.officeEmployeePhoto = user.ProfileImagename;
        }
        this.rightPanel = true;
        if (Library.isNullOrEmpty(this.fromDate))
            this.fromDate = moment().startOf('month').format(Common.SQLDateFormat);
        if (Library.isNullOrEmpty(this.toDate))
            this.toDate = moment().format(Common.SQLDateFormat);
        if (this.fromDate > this.toDate) {
            AlertMessage.setCustomErrorMessage('Invalid date range');
            this.fromDate = moment().startOf('month').format(Common.SQLDateFormat);
            this.toDate = moment().format(Common.SQLDateFormat);
            return;
        }
        this.attendanceService.getemployeeMonthlyAttendance(this.officeEmployeeID, this.fromDate, this.toDate)
            .subscribe(data => this.employeeMonthlyAttendanceDetails = (data), error => AlertMessage.setErrorMessage(error));
    }
    selectAllEmployee(status) {
        for (let x = 0; x < this.AttendanceEntry.length; x++) {
            if (status == 1)
                this.AttendanceEntry[x].isSelected = true;
            else if (status == 0)
                this.AttendanceEntry[x].isSelected = false;
        }
    }
    selectEmployee(index) {
        this.AttendanceEntry[index].isSelected = !this.AttendanceEntry[index].isSelected;
    }
    ManualAttendanceEmployeeSave() {
        var log = [];
        for (let x = 0; x < this.AttendanceEntry.length; x++) {
            // var selectionStatus = 0;
            // if(this.AttendanceEntry[x].isSelected) selectionStatus = 1;			
            var item = {
                EmployeeCode: this.AttendanceEntry[x].employeeid,
                SelectionStatus: this.AttendanceEntry[x].isSelected
            };
            log.push(item);
        }
        var data = Library.encode(log);
        AlertMessage.clear();
        this.attendanceService.ManualAttendanceEmployeeSave(data, this.user['employeeid'])
            .subscribe(response => this.SaveSuccess(response), error => AlertMessage.setErrorMessage(error));
    }
    SaveSuccess(response) {
        AlertMessage.setSuccessMessage(response);
    }
    whichTab(n) {
        this.tab = n;
        if (n == 1 || n == 4 || n == 5) {
            this.loadReport();
        }
        // else if(n == 2){
        // 	this.getAttendanceEntryEmployeeList();
        // }
        else if (n == 3) {
            if (this.user['locationcode'] == 'HO') {
                this.officeMonthlyAttendanceReport();
            }
            else {
                this.selectedLocationId = this.user['locationcode'];
                this.officeMonthlyAttendanceReport();
            }
        }
    }
    // Save Individual Employee Attendance
    selectEmployeeForIndividualAttendance(employee, indx) {
        this.SelectedEmployee = employee;
        this.IndividualAttendanceEmployees.map(item => item['IsSelected'] = false);
        this.IndividualAttendanceEmployees[indx]['IsSelected'] = true;
        var fromdate = Library.getDatePart(moment().subtract(2, 'months').format('L'));
        var todate = Library.getDatePart(moment().format('L'));
        this.individualAttendanceEntryDetails = [];
        AlertMessage.clear();
        this.attendanceService.getemployeeMonthlyAttendance(employee.employeeid, fromdate, todate)
            .subscribe(data => this.setIndividualAttendanceEntryHistory(data), error => AlertMessage.setErrorMessage(error));
    }
    setIndividualAttendanceEntryHistory(data) {
        Library.sortArrayDesc(data, 'AttendanceDate');
        this.individualAttendanceEntryDetails = (data);
    }
    changeIndividualLogIn() {
        if (this.individualEmployeeLogin.length == 2) {
            if (this.individualEmployeeLogin.indexOf(':') == -1)
                this.individualEmployeeLogin = this.individualEmployeeLogin + ":" + '00';
        }
        if (this.individualEmployeeLogout.length == 2) {
            if (this.individualEmployeeLogout.indexOf(':') == -1)
                this.individualEmployeeLogout = this.individualEmployeeLogout + ":" + '00';
        }
    }
    IndividualEmployeeAbsentStatus() {
        this.individualEmployeeAbsentStatus = !this.individualEmployeeAbsentStatus;
    }
    SaveIndividualEmployeeAttendance() {
        if (this.individualEmployeeReason.length > 0) {
            AlertMessage.clear();
            this.attendanceService.SaveIndividualAttendances(this.SelectedEmployee.employeeid, this.individualEmployeeFromDate, this.individualEmployeeToDate, this.individualEmployeeReason, this.individualEmployeeLogin, this.individualEmployeeLogout, this.individualEmployeeAbsentStatus, this.user['employeeid'])
                .subscribe(response => AlertMessage.setSuccessMessage(JSON.stringify(response)), error => AlertMessage.setErrorMessage(error));
        }
        else {
            AlertMessage.Warning = "Reason Can Not Be Empty";
        }
    }
};
ManualAttendanceEntry = __decorate([
    Component({
        templateUrl: 'manualAttendanceEntry.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, AttendanceService])
], ManualAttendanceEntry);
export { ManualAttendanceEntry };
// End of Main Class
//# sourceMappingURL=manualAttendanceEntry.js.map