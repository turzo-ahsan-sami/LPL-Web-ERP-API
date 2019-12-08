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
//Service
import { UserService } from '../../../services/user.service';
import { DashboardService } from '../../../services/dashboard.service';
import { MISService } from '../../../services/mis.service';
import { InventoryService } from "../../../services/inventory.service";
import { ProductionPlanningService } from "../../../services/productionPlanning.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let DashboardHR = class DashboardHR {
    constructor(fb, authGuard, userService, dashboardService, misService, inventoryService, planningService) {
        this.fb = fb;
        this.authGuard = authGuard;
        this.userService = userService;
        this.dashboardService = dashboardService;
        this.misService = misService;
        this.inventoryService = inventoryService;
        this.planningService = planningService;
        this.message = "";
        this.errors = "";
        this.isMDRightPanel = false;
        this.Remarks = "";
        this.isSupplierPanel = false;
        this.isMaterialPanel = false;
    }
    ngOnInit() {
        setTimeout("showLoader()", 100);
        this.message = this.errors = "";
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        setTimeout("hideLoader()", 2000);
        setTimeout("initJS()", 100);
    }
};
DashboardHR = __decorate([
    Component({
        templateUrl: 'DashboardHR.html'
    }),
    __metadata("design:paramtypes", [FormBuilder, AuthGuard, UserService, DashboardService,
        MISService, InventoryService, ProductionPlanningService])
], DashboardHR);
export { DashboardHR };
//# sourceMappingURL=DashboardHR.js.map