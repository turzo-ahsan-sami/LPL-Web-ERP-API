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
import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
//Service
import { UserService } from '../../../services/user.service';
let EmployeeSignatures = class EmployeeSignatures {
    constructor(userService, authGuard) {
        this.userService = userService;
        this.authGuard = authGuard;
        this.message = "";
        this.errors = "";
        this.singleDisplay = false;
        this.showHView = false;
        this.showSubReport = false;
        this.ParentLocationID = "";
        this.ParentLocationName = "";
        this.LocationOrderNo = 0;
        this.searchLocationID = "";
    }
    ngOnInit() {
        this.user = this.userService.getLoggedUser();
        this.selectedLocationId = this.user['locationcode'];
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.loadLocation();
        if (this.selectedLocationId.length > 0)
            this.loadOfficeEmployees();
        setTimeout("initJS()", 1000);
    }
    loadLocation() {
        this.userService.getLocationList()
            .subscribe(data => this.locations = (data), error => AlertMessage.Error = error);
    }
    loadOfficeEmployees() {
        this.userService.getOfficeActiveEmployeesListWithImages(this.selectedLocationId)
            .subscribe(data => this.employees = data, error => AlertMessage.Error = error);
    }
    loadSalesManagerEmployees() {
        this.showHView = false;
        this.userService.loadSalesManagerEmployees()
            .subscribe(data => this.setData(data), error => AlertMessage.Error = error);
    }
    setData(data) {
        this.salesManagerEmployees = data;
        this.salesManagerEmployees[0].IsOpen = true;
    }
    loadUsers() {
        this.salesManagerEmployees = null;
        this.showHView = false;
        this.singleDisplay = false;
        this.loadOfficeEmployees();
    }
    getSignature(employee) {
        this.selectedEmp = employee;
        this.singleDisplay = true;
        this.salesManagerEmployees = null;
    }
    showAll() {
        this.singleDisplay = false;
    }
    setOpen(index) {
        this.salesManagerEmployees[index].IsOpen = !this.salesManagerEmployees[index].IsOpen;
    }
    // HView
    loadOperationAreaEmployees() {
        this.showHView = true;
        this.userService.loadLocationWiseEmployees(0, "0")
            .subscribe(data => this.hViewEmployees = (data), error => AlertMessage.Error = error);
    }
    loadHVSub(emp) {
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
    loadEmployeeByLocationCode() {
        if (Library.isNullOrEmpty(this.searchLocationID))
            return;
        this.userService.getEmployeeByLocationCode(this.searchLocationID)
            .subscribe(data => this.locationEmployees = Config.log(data), error => AlertMessage.Error = error);
    }
    searchEmployeeOnEnter(event) {
        if (event.key == "Enter")
            this.loadEmployeeByLocationCode();
    }
};
EmployeeSignatures = __decorate([
    Component({
        templateUrl: 'EmployeeSignatures.html'
    }),
    __metadata("design:paramtypes", [UserService, AuthGuard])
], EmployeeSignatures);
export { EmployeeSignatures };
//# sourceMappingURL=EmployeeSignatures.js.map