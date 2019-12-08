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
//Guard
import { AuthGuard } from '../../../authGuard.guard';
//Service
import { UserService } from '../../../services/user.service';
let OrganizationalChart = class OrganizationalChart {
    constructor(userService, authGuard) {
        this.userService = userService;
        this.authGuard = authGuard;
        this.message = "";
        this.errors = "";
        this.showSubReport = false;
        this.ParentLocationID = "";
        this.ParentLocationName = "";
        this.LocationOrderNo = 0;
    }
    ngOnInit() {
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.loadOperationAreaEmployees();
    }
    loadOperationAreaEmployees() {
        this.userService.loadLocationWiseSalesEmployees(0, "0")
            .subscribe(data => this.setData(data), error => AlertMessage.Error = error);
    }
    setData(data) {
        this.employees = data;
        this.employees[0].IsOpen = true;
    }
    loadSub(emp) {
        this.ParentLocationID = emp['LocationID'];
        this.ParentLocationName = emp['LocationName'];
        if (this.showSubReport) {
            this.showSubReport = false;
            this.setSubReport();
            return;
        }
        this.showSubReport = true;
    }
    setSubReport() {
        this.timer = setTimeout(() => this.showSubReport = true, 100);
    }
    getMonthTitle(YearNo, MonthNo) {
        return Library.getFullMonthName(MonthNo).substr(0, 3) + " " + YearNo.toString().substr(2);
    }
};
OrganizationalChart = __decorate([
    Component({
        templateUrl: 'OrganizationalChart.html'
    }),
    __metadata("design:paramtypes", [UserService, AuthGuard])
], OrganizationalChart);
export { OrganizationalChart };
//# sourceMappingURL=OrganizationalChart.js.map