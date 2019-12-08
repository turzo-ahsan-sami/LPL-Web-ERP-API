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
import { AuthorizedUser } from "../../../library/AuthorizedUser";
//Service
import { UserService } from '../../../services/user.service';
import { DashboardService } from '../../../services/dashboard.service';
import { Departments } from '../../../classes/Departments.class';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let DashboardAccount = class DashboardAccount {
    constructor(router, authGuard, userService, dashboardService) {
        this.router = router;
        this.authGuard = authGuard;
        this.userService = userService;
        this.dashboardService = dashboardService;
        this.departments = new Departments();
        this.isAccountEmployee = false;
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.isAccountEmployee = AuthorizedUser.isAccountsDepartment(this.user) || AuthorizedUser.isItLogin(this.user);
        if (!this.isAccountEmployee) {
            if (this.user.department == this.departments.PMD)
                this.router.navigate(['pmd/dashboard']);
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
        }
    }
};
DashboardAccount = __decorate([
    Component({
        templateUrl: 'DashboardAccount.html'
    }),
    __metadata("design:paramtypes", [Router, AuthGuard, UserService, DashboardService])
], DashboardAccount);
export { DashboardAccount };
//# sourceMappingURL=DashboardAccount.js.map