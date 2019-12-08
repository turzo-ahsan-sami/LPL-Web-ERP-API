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
import { Library } from "../../../library/library";
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";
import { AuthorizedUser } from "../../../library/AuthorizedUser";
//Service
import { UserService } from '../../../services/user.service';
import { DashboardService } from '../../../services/dashboard.service';
import { MISService } from '../../../services/mis.service';
import { InventoryService } from "../../../services/inventory.service";
import { SupplyChainService } from "../../../services/supplychain.service";
import { ProductionPlanningService } from "../../../services/productionPlanning.service";
import { Departments } from '../../../classes/Departments.class';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let DashboardCommercial = class DashboardCommercial {
    constructor(authGuard, userService, dashboardService, scmService, misService, inventoryService, planningService, router) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.dashboardService = dashboardService;
        this.scmService = scmService;
        this.misService = misService;
        this.inventoryService = inventoryService;
        this.planningService = planningService;
        this.router = router;
        this.message = "";
        this.errors = "";
        this.isSCMEmployee = false;
        this.departments = new Departments();
        this.purchaseorderQCreport = [];
        this.TotalPO = 0;
        this.TotalPOClosable = 0;
    }
    ngOnInit() {
        AlertMessage.init();
        this.message = this.errors = "";
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        if (AuthorizedUser.isSupplyChainEmployee(this.user) || AuthorizedUser.isItLogin(this.user)) {
            this.getPurchaseOrderQCReport();
        }
        else if (this.user.department == this.departments.PMD)
            this.router.navigate(['pmd/dashboard']);
        else if (this.user.department == this.departments.Admin)
            this.router.navigate(['admin/dashboard']);
        else if (this.user.department == this.departments.Sales)
            this.router.navigate(['sales/dashboard']);
        else if (this.user.department == this.departments.Distribution)
            this.router.navigate(['distribution/dashboard']);
        else if (this.user.department == this.departments.Human_Resource)
            this.router.navigate(['hr/dashboard']);
        else if (this.user.department == this.departments.Supply_Chain_Management)
            this.router.navigate(['commercial/dashboard']);
        else
            this.router.navigate(['hrms/addressbook']);
    }
    getPurchaseOrderQCReport() {
        this.purchaseorderQCreport = [];
        this.TotalPO = 0;
        this.TotalPOClosable = 0;
        this.scmService.getPurchaseOrderQCReport()
            .subscribe(data => this.setPurchaseOrderQCReport(data), error => AlertMessage.setErrorMessage(error));
    }
    setPurchaseOrderQCReport(data) {
        this.purchaseorderQCreport = data;
        this.TotalPO = Common.calculateTotal(this.purchaseorderQCreport, 'TotalPO');
        this.TotalPOClosable = Common.calculateTotal(this.purchaseorderQCreport, 'TotalPOClosable');
    }
    // Sort 
    sortData(Data, fieldName) {
        Data = Library.sortArray(Data, fieldName);
    }
    // NEW DATA
    IsNewData(Date) {
        return Library.isNewData(Date);
    }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
};
DashboardCommercial = __decorate([
    Component({
        templateUrl: 'DashboardCommercial.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, DashboardService, SupplyChainService,
        MISService, InventoryService, ProductionPlanningService, Router])
], DashboardCommercial);
export { DashboardCommercial };
//# sourceMappingURL=DashboardCommercial.js.map