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
import { Config } from "../../../../config";
import { Library } from "../../../../library/library";
import { AlertMessage } from "../../../../library/AlertMessage";
//Service
import { UserService } from '../../../../services/user.service';
import { SalesReportService } from '../../../../services/salesReport.service';
//Guard
import { AuthGuard } from '../../../../authGuard.guard';
let DepotTransitAllocationDetails = class DepotTransitAllocationDetails {
    constructor(userService, salesService, authGuard) {
        this.userService = userService;
        this.salesService = salesService;
        this.authGuard = authGuard;
        this.totalAmount = 0;
    }
    ngOnInit() {
        this.loadDepotTransitAllocationDetails();
    }
    loadDepotTransitAllocationDetails() {
        this.allocationDetails = null;
        this.salesService.getDepotTransitAllocationDetails(this.AllocationID)
            .subscribe(data => this.setReport(data), error => AlertMessage.Error = error);
    }
    setReport(data) {
        // console.log(data);
        for (var x = 0; x < data.length; x++)
            this.totalAmount += Library.valueDouble(data[x].InvoiceAmount);
        this.allocationDetails = Config.log(data);
        // setTimeout("calculateData()",200);
        setTimeout("initJS()", 100);
    }
};
__decorate([
    Input(),
    __metadata("design:type", String)
], DepotTransitAllocationDetails.prototype, "AllocationID", void 0);
DepotTransitAllocationDetails = __decorate([
    Component({
        selector: 'DepotTransitAllocationDetails',
        templateUrl: 'depotTransitAllocationDetails.html'
    }),
    __metadata("design:paramtypes", [UserService, SalesReportService, AuthGuard])
], DepotTransitAllocationDetails);
export { DepotTransitAllocationDetails };
//# sourceMappingURL=depotTransitAllocationDetails.js.map