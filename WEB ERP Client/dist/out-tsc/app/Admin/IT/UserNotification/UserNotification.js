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
import { AlertMessage } from "../../../library/AlertMessage";
//Service
import { UserService } from '../../../services/user.service';
import { DashboardService } from '../../../services/dashboard.service';
import { MISService } from '../../../services/mis.service';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let UserNotification = class UserNotification {
    constructor(router, authGuard, userService, dashboardService, misService) {
        this.router = router;
        this.authGuard = authGuard;
        this.userService = userService;
        this.dashboardService = dashboardService;
        this.misService = misService;
        this.message = "";
        this.errors = "";
        this.Notifications = [];
        this.Users = [];
        this.isNewNotification = false;
        this.searchText = "";
        this.MessageTitle = "";
        this.MessageContent = "";
        this.MessageURL = "";
        this.SelectedEmployees = "";
    }
    ngOnInit() {
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        setTimeout("initJS()", 100);
    }
    getNotifications() {
    }
    setNotifications(data) {
    }
    sendNewNotification() {
        this.isNewNotification = !this.isNewNotification;
        if (this.isNewNotification)
            this.getPhoneBook();
    }
    getPhoneBook() {
        this.userService.getOfficeActiveEmployeesList('HO')
            .subscribe(data => this.setPhonebookResult(data), error => AlertMessage.Error = error);
    }
    setPhonebookResult(data) {
        this.employees = data;
        this.searchText = "";
        setTimeout("initJS()", 100);
    }
    searchEmployeeOnEnter(event) {
        if (event.key == "Enter")
            this.searchEmployee();
    }
    searchEmployee() {
        this.errors = "";
        this.userService.searchEmployee(this.searchText)
            .subscribe(data => this.setPhonebookResult(data), error => AlertMessage.Error = error);
    }
    selectEmployee(user) {
        this.SelectedEmployees = "";
        for (var x = 0; x < this.employees.length; x++) {
            if (this.employees[x].EmployeeID == user.EmployeeID)
                this.employees[x].IsSelected = !this.employees[x].IsSelected;
            if (this.employees[x].IsSelected)
                this.SelectedEmployees += this.employees[x].EmployeeID + ",";
        }
        console.log(this.SelectedEmployees);
    }
};
UserNotification = __decorate([
    Component({
        templateUrl: 'UserNotification.html'
    }),
    __metadata("design:paramtypes", [Router, AuthGuard, UserService, DashboardService, MISService])
], UserNotification);
export { UserNotification };
//# sourceMappingURL=UserNotification.js.map