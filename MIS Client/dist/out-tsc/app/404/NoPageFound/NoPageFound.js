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
//Service
import { UserService } from '../../services/user.service';
import { Departments } from '../../classes/Departments.class';
let NoPageFound = class NoPageFound {
    constructor(userService, router) {
        this.userService = userService;
        this.router = router;
        this.hasAuth = false;
        this.departments = new Departments();
    }
    ngOnInit() {
        this.user = this.userService.getLoggedUser();
        this.hasAuth = this.userService.hasAuthentication();
        // Checking Route
        var routePath = this.router.routerState.snapshot.url;
        console.log(routePath);
        if (routePath.indexOf('/inventory/') > -1) {
            window.location.replace("https://www.lplmis.com/erp/#/" + routePath);
        }
    }
    navToDashboard() {
        if (this.user.department == this.departments.Information_Technology)
            this.router.navigate(['it/dashboard']);
        else if (this.user.department == this.departments.PMD)
            this.router.navigate(['pmd/dashboard']);
        else if (this.user.department == this.departments.Admin)
            this.router.navigate(['admin/dashboard']);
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
        else if (this.user.department == this.departments.Production)
            this.router.navigate(['ppic/dashboard']);
        else
            this.router.navigate(['hrms/addressbook']);
    }
    navToLogin() {
        this.router.navigate(['/login']);
    }
};
NoPageFound = __decorate([
    Component({
        templateUrl: 'noPageFound.html'
    }),
    __metadata("design:paramtypes", [UserService, Router])
], NoPageFound);
export { NoPageFound };
//# sourceMappingURL=NoPageFound.js.map