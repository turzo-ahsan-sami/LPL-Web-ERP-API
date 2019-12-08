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
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
//Service
import { UserService } from '../../../services/user.service';
import { DashboardService } from '../../../services/dashboard.service';
import { MISService } from '../../../services/mis.service';
import { InventoryService } from "../../../services/inventory.service";
import { ChallanService } from "../../../services/challan.service";
import { ProductionPlanningService } from "../../../services/productionPlanning.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let DashboardDistribution = class DashboardDistribution {
    constructor(fb, authGuard, userService, dashboardService, misService, inventoryService, planningService, challanService) {
        this.fb = fb;
        this.authGuard = authGuard;
        this.userService = userService;
        this.dashboardService = dashboardService;
        this.misService = misService;
        this.inventoryService = inventoryService;
        this.planningService = planningService;
        this.challanService = challanService;
        this.message = "";
        this.errors = "";
        this.locationCode = '0';
        this.challansRequested = [];
        this.challanApprovalRemarks = "";
        this.isRequestedChallans = false;
        this.selectedChallanDetails = [];
        this.SelectedChallan = null;
        this.isDistributionManager = false;
        this.isChildInitialized = false;
    }
    ngOnInit() {
        this.message = this.errors = "";
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.locationCode = this.user.locationcode;
        if (this.locationCode == 'HO') {
            if (this.user['employeeid'] == "LPL02917")
                this.isDistributionManager = true;
            this.locationCode = '0';
        }
        this.challansRequested = [];
        this.loadRequestedChllans();
        setTimeout("initJS()", 100);
    }
    initializeDatepicker(e) {
        this.isChildInitialized = e;
        if (this.isChildInitialized)
            this.loadRequestedChllans();
    }
    loadRequestedChllans() {
        if (this.isDistributionManager == false)
            return;
        this.challansRequested = [];
        this.challanService.getRequestedChallan(this.locationCode)
            .subscribe(data => this.challansRequested = data, error => AlertMessage.Error = error);
    }
    approveChallans() {
        this.challanService.approveChallans(this.SelectedChallan.ChallanID, this.challanApprovalRemarks, this.user['userid'], this.SelectedChallan.LocationID)
            .subscribe(response => this.setSaveSuccess(response), error => AlertMessage.Error = error);
    }
    setSaveSuccess(res) {
        AlertMessage.Message = "Successfully approved";
        setTimeout(() => {
            this.isRequestedChallans = false;
            this.loadRequestedChllans();
        }, 1000);
    }
    getChallanDetails(Challan) {
        this.SelectedChallan = null;
        setTimeout(() => {
            this.SelectedChallan = Challan;
        }, 500);
    }
    IsNewData(ApprovedOn) {
        return Library.isNewData(ApprovedOn);
    }
    sortChallansRequested(filedName) {
        this.challansRequested = Library.sortArray(this.challansRequested, filedName);
    }
};
DashboardDistribution = __decorate([
    Component({
        templateUrl: 'DashboardDistribution.html'
    }),
    __metadata("design:paramtypes", [FormBuilder, AuthGuard, UserService, DashboardService,
        MISService, InventoryService, ProductionPlanningService, ChallanService])
], DashboardDistribution);
export { DashboardDistribution };
//# sourceMappingURL=DashboardDistribution.js.map