var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Component, Input } from '@angular/core';
import { AlertMessage } from "../../../library/AlertMessage";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
//Service
import { UserService } from '../../../services/user.service';
let EmployeeProfileCard = class EmployeeProfileCard {
    constructor(userService, authGuard) {
        this.userService = userService;
        this.authGuard = authGuard;
        this.EmployeeList = [];
    }
    ngOnInit() {
        setTimeout("showLoader()", 100);
        this.EmployeeList = [];
        this.getEmployees();
        setTimeout("initJS()", 1000);
    }
    getEmployees() {
        this.userService.getOfficeActiveEmployeesList('ALL')
            .subscribe(data => this.setEmployees(data), error => AlertMessage.Error = error);
    }
    setEmployees(data) {
        this.EmployeeList = data;
        this.EmployeeList = this.EmployeeList.filter(r => r.EmployeeID == this.EmployeeID);
        console.log(this.EmployeeList);
        setTimeout("initJS()", 1000);
        setTimeout("hideLoader()", 1000);
    }
};
__decorate([
    Input(),
    __metadata("design:type", String)
], EmployeeProfileCard.prototype, "EmployeeID", void 0);
EmployeeProfileCard = __decorate([
    Component({
        selector: 'EmployeeProfileCard',
        templateUrl: 'EmployeeProfileCard.html'
    }),
    __metadata("design:paramtypes", [UserService, AuthGuard])
], EmployeeProfileCard);
export { EmployeeProfileCard };
//# sourceMappingURL=EmployeeProfileCard.js.map