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
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";
//Service
import { UserService } from '../../../services/user.service';
import { ProductionPlanningService } from "../../../services/productionPlanning.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let MasterProductionSchedule = class MasterProductionSchedule {
    constructor(authGuard, planningService, userService) {
        this.authGuard = authGuard;
        this.planningService = planningService;
        this.userService = userService;
        this.MPSCode = "";
        this.ScheduleDate = "";
        this.ShortagePercent = 0;
        this.twoMonthAgoMonthName = "";
        this.lastMonthName = "";
        this.nextMonthName = "";
        this.nextNextMonthName = "";
        this.currentMonthName = "";
        this.month3Name = "";
        this.subReportName = "";
        this.ProfileMaterial = null;
    }
    ngOnInit() {
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.twoMonthAgoMonthName = moment().subtract(2, 'months').format('MMM,YY');
        this.lastMonthName = moment().subtract(1, 'months').format('MMM,YY');
        this.currentMonthName = moment().format('MMM,YY');
        this.nextMonthName = moment().add(1, 'months').format('MMM,YY');
        this.nextNextMonthName = moment().subtract(2, 'months').format('MMM,YY');
        this.month3Name = moment().subtract(3, 'months').format('MMM,YY');
        this.mpsDetails = false;
        this.getProductionPlanningSchedule();
    }
    getProductionPlanningSchedule() {
        AlertMessage.init();
        this.planningService.getProductionPlanningSchedule()
            .subscribe(data => this.setProductReport(data), error => AlertMessage.setErrorMessage(error));
    }
    setProductReport(data) {
        this.scheduleList = data;
        this.getProductionScheduleDetails(0);
    }
    getProductionScheduleDetails(index) {
        AlertMessage.clear();
        var mpsID = this.scheduleList[index].MPSID;
        this.MPSCode = this.scheduleList[index].MPSCode;
        this.ScheduleDate = this.scheduleList[index].ScheduleDate;
        this.ShortagePercent = this.scheduleList[index].ShortagePercent;
        this.products = null;
        this.planningService.getProductionPlanningScheduleDetails(mpsID)
            .subscribe(data => this.setPSDetails(data), error => AlertMessage.setErrorMessage(error));
        this.getProductMaterialAvailableReport(this.scheduleList[index].MPSCode);
    }
    getProductMaterialAvailableReport(MPSCode) {
        AlertMessage.clear();
        this.materials = null;
        this.planningService.getProductMaterialAvailableReport(MPSCode)
            .subscribe(data => this.setMaterialReport(data), error => AlertMessage.setErrorMessage(error));
    }
    setMaterialReport(data) {
        this.materials = data; // data['materials'];
        this.positiveMaterials = this.materials.filter(m => m.TotalAvailableQuantity > 0); // data['positiveMaterial'];
        this.negativeMaterials = this.materials.filter(m => m.TotalAvailableQuantity <= 0); //data['negativeMaterial'];		
    }
    setPSDetails(data) {
        this.products = data;
        setTimeout("calculateTableTotal('tblOA')", 500);
    }
    showMaterialReport(index) {
        this.products[index].IsOpen = !this.products[index].IsOpen;
    }
    MPS(num) {
        if (num == 1)
            this.mpsDetails = true;
        else if (num == 0)
            this.mpsDetails = false;
    }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
};
MasterProductionSchedule = __decorate([
    Component({
        templateUrl: 'MasterProductionSchedule.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, ProductionPlanningService, UserService])
], MasterProductionSchedule);
export { MasterProductionSchedule };
//# sourceMappingURL=MasterProductionSchedule.js.map