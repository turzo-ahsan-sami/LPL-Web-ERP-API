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
import { InventoryService } from "../../../services/inventory.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let SampleStockSummary = class SampleStockSummary {
    constructor(authGuard, userService, inventoryService) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.inventoryService = inventoryService;
        this.printDate = moment().format('DD MMM YYYY');
        this.numberOfMonths = 6;
        this.monthNames = Common.generateNextMonths(this.numberOfMonths);
        this.SampleStockSummary = [];
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.getSampleStockSummary();
    }
    getSampleStockSummary() {
        AlertMessage.clear();
        this.SampleStockSummary = [];
        this.inventoryService.getSampleStockSummary()
            .subscribe(data => this.setSampleStockSummary(data), error => AlertMessage.setErrorMessage(error));
    }
    setSampleStockSummary(data) {
        console.log(data);
        this.SampleStockSummary = data;
        this.calculateForecastTotal(this.SampleStockSummary);
        Common.setGroupRow(this.SampleStockSummary, 'BrandName');
    }
    calculateForecastTotal(SampleStockSummary) {
        for (let sample of SampleStockSummary) {
            sample['forecastTotal'] = 0;
            for (var i = 1; i <= this.numberOfMonths; i++) {
                sample['forecastTotal'] += Library.valueInt(sample[this.getForecastQuantity(i)]);
            }
        }
    }
    sortSampleStockSummary(filedName) {
        this.SampleStockSummary = Library.sortArray(this.SampleStockSummary, filedName);
    }
    getReqQty(i) {
        if (i < 2)
            return "";
        var paramName = 'RequiredQuantity' + i.toString();
        return paramName;
    }
    getForecastQuantity(i) {
        var paramName = 'ForecastMonth' + i.toString();
        return paramName;
    }
    getAllocationQuantity(i) {
        var paramName = 'AllocationQuantity' + i.toString();
        return paramName;
    }
    getDisptachedQuantity(i) {
        var paramName = 'DisptachedQuantity' + i.toString();
        return paramName;
    }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
};
SampleStockSummary = __decorate([
    Component({
        templateUrl: 'SampleStockSummary.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, InventoryService])
], SampleStockSummary);
export { SampleStockSummary };
//# sourceMappingURL=SampleStockSummary.js.map