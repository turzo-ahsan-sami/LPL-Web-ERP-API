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
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";
//Service
import { UserService } from '../../../services/user.service';
import { ProductionPlanningService } from "../../../services/productionPlanning.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let ProductBatchSchedule = class ProductBatchSchedule {
    constructor(authGuard, planningService, userService) {
        this.authGuard = authGuard;
        this.planningService = planningService;
        this.userService = userService;
        this.month1TotalQty = 0;
        this.month2TotalQty = 0;
        this.month3TotalQty = 0;
        this.month4TotalQty = 0;
        this.month5TotalQty = 0;
        this.month6TotalQty = 0;
        this.grandTotalQty = 0;
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.MonthTitle1 = Library.getMonth(0);
        this.MonthTitle2 = Library.getMonth(1);
        this.MonthTitle3 = Library.getMonth(2);
        this.MonthTitle4 = Library.getMonth(3);
        this.MonthTitle5 = Library.getMonth(4);
        this.MonthTitle6 = Library.getMonth(5);
        this.getProductBatchSchedule();
        setTimeout(() => { this.getBatchScheduleMonthlyQuantity(); }, 500);
    }
    getProductBatchSchedule() {
        AlertMessage.clear();
        this.planningService.getProductBatchSchedule()
            .subscribe(data => this.setProductBatchSchedule(data), error => AlertMessage.setErrorMessage(error));
    }
    setProductBatchSchedule(data) {
        for (var x = 0; x < data.length; x++) {
            data[x]['totalQty'] = 0;
        }
        this.products = data;
        for (var x = 0; x < data.length; x++) {
            if (data[x].Month1[0] != null)
                this.products[x]['totalQty'] += Library.valueInt(data[x].Month1[0].ScheduleQuantity);
            if (data[x].Month2[0] != null)
                this.products[x]['totalQty'] += Library.valueInt(data[x].Month2[0].ScheduleQuantity);
            if (data[x].Month3[0] != null)
                this.products[x]['totalQty'] += Library.valueInt(data[x].Month3[0].ScheduleQuantity);
            if (data[x].Month4[0] != null)
                this.products[x]['totalQty'] += Library.valueInt(data[x].Month4[0].ScheduleQuantity);
            if (data[x].Month5[0] != null)
                this.products[x]['totalQty'] += Library.valueInt(data[x].Month5[0].ScheduleQuantity);
            if (data[x].Month6[0] != null)
                this.products[x]['totalQty'] += Library.valueInt(data[x].Month6[0].ScheduleQuantity);
        }
        this.grandTotalQty = 0;
        for (var x = 0; x < this.products.length; x++) {
            this.grandTotalQty += this.products[x]['totalQty'];
        }
        this.month1TotalQty = 0;
        this.month2TotalQty = 0;
        this.month3TotalQty = 0;
        this.month4TotalQty = 0;
        this.month5TotalQty = 0;
        this.month6TotalQty = 0;
        for (var x = 0; x < data.length; x++) {
            for (var y = 0; y < data[x].Month1.length; y++) {
                this.month1TotalQty += data[x].Month1[y].ScheduleQuantity;
            }
        }
        for (var x = 0; x < data.length; x++) {
            for (var y = 0; y < data[x].Month2.length; y++) {
                this.month2TotalQty += data[x].Month2[y].ScheduleQuantity;
            }
        }
        for (var x = 0; x < data.length; x++) {
            for (var y = 0; y < data[x].Month3.length; y++) {
                this.month3TotalQty += data[x].Month3[y].ScheduleQuantity;
            }
        }
        for (var x = 0; x < data.length; x++) {
            for (var y = 0; y < data[x].Month4.length; y++) {
                this.month4TotalQty += data[x].Month4[y].ScheduleQuantity;
            }
        }
        for (var x = 0; x < data.length; x++) {
            for (var y = 0; y < data[x].Month5.length; y++) {
                this.month5TotalQty += data[x].Month5[y].ScheduleQuantity;
            }
        }
        for (var x = 0; x < data.length; x++) {
            for (var y = 0; y < data[x].Month6.length; y++) {
                this.month6TotalQty += data[x].Month6[y].ScheduleQuantity;
            }
        }
    }
    getBatchScheduleMonthlyQuantity() {
        AlertMessage.clear();
        this.planningService.getPPICBatchScheduleMonthlyQuantity()
            .subscribe(data => this.setBatchScheduleMonthlyQunatity(data), error => AlertMessage.setErrorMessage(error));
    }
    setBatchScheduleMonthlyQunatity(data) {
        this.batchMonthly = (data);
    }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
};
ProductBatchSchedule = __decorate([
    Component({
        templateUrl: 'ProductBatchSchedule.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, ProductionPlanningService, UserService])
], ProductBatchSchedule);
export { ProductBatchSchedule };
//# sourceMappingURL=ProductBatchSchedule.js.map