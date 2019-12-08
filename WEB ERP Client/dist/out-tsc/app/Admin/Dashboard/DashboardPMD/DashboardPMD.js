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
import { FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
//Service
import { UserService } from '../../../services/user.service';
import { DashboardService } from '../../../services/dashboard.service';
import { MISService } from '../../../services/mis.service';
import { InventoryService } from "../../../services/inventory.service";
import { ProductionPlanningService } from "../../../services/productionPlanning.service";
import { Departments } from '../../../classes/Departments.class';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let DashboardPMD = class DashboardPMD {
    constructor(fb, authGuard, userService, dashboardService, misService, inventoryService, planningService, router) {
        this.fb = fb;
        this.authGuard = authGuard;
        this.userService = userService;
        this.dashboardService = dashboardService;
        this.misService = misService;
        this.inventoryService = inventoryService;
        this.planningService = planningService;
        this.router = router;
        this.message = "";
        this.errors = "";
        this.isMDRightPanel = false;
        this.Remarks = "";
        this.isSupplierPanel = false;
        this.isMaterialPanel = false;
        this.departments = new Departments();
    }
    ngOnInit() {
        setTimeout("showLoader()", 100);
        this.message = this.errors = "";
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        if (this.user.department == this.departments.Information_Technology || this.user.department == this.departments.PMD) {
            this.router.navigate(['pmd/dashboard']);
        }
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
        else
            this.router.navigate(['hrms/addressbook']);
        setTimeout("hideLoader()", 2000);
        setTimeout("initJS()", 100);
    }
};
DashboardPMD = __decorate([
    Component({
        templateUrl: 'DashboardPMD.html'
    }),
    __metadata("design:paramtypes", [FormBuilder, AuthGuard, UserService, DashboardService,
        MISService, InventoryService, ProductionPlanningService, Router])
], DashboardPMD);
export { DashboardPMD };
//# sourceMappingURL=DashboardPMD.js.map