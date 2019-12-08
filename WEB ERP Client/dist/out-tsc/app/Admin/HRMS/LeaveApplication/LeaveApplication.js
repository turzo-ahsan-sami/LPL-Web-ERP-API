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
//Service
import { UserService } from '../../../services/user.service';
import { DashboardService } from '../../../services/dashboard.service';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
import { AuthorizedUser } from '../../../library/AuthorizedUser';
let LeaveApplication = class LeaveApplication {
    constructor(authGuard, userService, dashboardService) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.dashboardService = dashboardService;
        this.message = "";
        this.errors = "";
        this.user = "";
        this.isDIC = false;
        this.officeLocations = [];
        this.selectedLocation = "";
        this.employeeList = [];
        this.selectedEmployeeID = "";
        this.url = "";
        // constructor //
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.isDIC = false;
        this.officeLocations = [];
        this.selectedLocation = "";
        this.employeeList = [];
        this.selectedEmployeeID = "";
        this.url = "";
        this.isDIC = AuthorizedUser.isDepotInCharge(this.user) || false;
        if (this.isDIC) {
            this.getOfficeEmployees(this.user.locationcode);
        }
        else if (this.user.locationcode == 'HO') {
            this.getOfficeLocations();
        }
        else {
            AlertMessage.setErrorMessage("Not Authorized");
        }
    }
    getOfficeLocations() {
        AlertMessage.clear();
        this.officeLocations = [];
        this.selectedLocation = "";
        this.employeeList = [];
        this.selectedEmployeeID = "";
        this.url = "";
        this.userService.getLocationList()
            .subscribe(data => this.setOfficeLocations(data), error => AlertMessage.Error = error);
    }
    setOfficeLocations(data) {
        this.officeLocations = data;
        for (var x = 0; x < this.officeLocations.length; x++) {
            this.officeLocations[x]['IsSelected'] = false;
            if (this.officeLocations[x]['LocationName'] == "ALL")
                this.officeLocations.pop();
        }
        if (Library.getLength(this.officeLocations) > 0)
            this.getOfficeEmployees('HO');
    }
    getOfficeEmployees(locationcode) {
        AlertMessage.clear();
        this.employeeList = [];
        this.selectedEmployeeID = "";
        this.url = "";
        if (!this.isDIC)
            this.officeLocations.forEach((item) => { (item['locationcode'] == locationcode) ? (item['IsSelected'] = true) : (item['IsSelected'] = false); });
        this.userService.getOfficeActiveEmployeesList(locationcode)
            .subscribe(data => this.setOfficeEmployees(data), error => AlertMessage.Error = error);
    }
    setOfficeEmployees(data) {
        this.employeeList = data;
        this.employeeList.map(item => item['IsSelected'] = false);
    }
    getAttendanceDetails(employee, index) {
        AlertMessage.clear();
        this.selectedEmployeeID = employee.EmployeeID;
        this.employeeList.map(item => item['IsSelected'] = false);
        employee['IsSelected'] = !employee['IsSelected'];
    }
    generateLeaveApplication() {
        if (Library.isNullOrEmpty(this.selectedEmployeeID))
            return;
        this.dashboardService.generateLeaveForm(this.selectedEmployeeID)
            .subscribe(res => this.setLeaveApplication(res), error => AlertMessage.setErrorMessage(error));
    }
    setLeaveApplication(res) {
        AlertMessage.setSuccessMessage("Leave form generated successfully. Please click the 'PRINT' button to open.");
        this.url = res;
        setTimeout(() => {
            AlertMessage.clear();
            this.onNavigate();
        }, 2000);
    }
    onNavigate() {
        window.open(this.url, "_blank");
    }
    sortEmployees(filedName) {
        this.employeeList = Library.sortArray(this.employeeList, filedName);
    }
};
LeaveApplication = __decorate([
    Component({
        templateUrl: 'LeaveApplication.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, DashboardService])
], LeaveApplication);
export { LeaveApplication };
// End of Main Class //
//# sourceMappingURL=LeaveApplication.js.map