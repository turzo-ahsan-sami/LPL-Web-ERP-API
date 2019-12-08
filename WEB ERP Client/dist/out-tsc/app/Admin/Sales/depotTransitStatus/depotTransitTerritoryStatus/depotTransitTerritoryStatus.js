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
import { Library } from "../../../../library/library";
import { AlertMessage } from "../../../../library/AlertMessage";
//Service
import { UserService } from '../../../../services/user.service';
import { SalesReportService } from '../../../../services/salesReport.service';
//Guard
import { AuthGuard } from '../../../../authGuard.guard';
let DepotTransitTerritoryStatus = class DepotTransitTerritoryStatus {
    constructor(userService, salesService, authGuard) {
        this.userService = userService;
        this.salesService = salesService;
        this.authGuard = authGuard;
        this.totalAmount = 0;
    }
    ngOnInit() {
        this.loadDepotTransitTerritoryStatus();
    }
    loadDepotTransitTerritoryStatus() {
        this.territoryTransits = null;
        this.salesService.getDeportTransitTerritoryStatus(this.DepotID, this.DeliveryAssistantID)
            .subscribe(data => this.setReport(data), error => AlertMessage.Error = error);
    }
    setReport(data) {
        // console.log(data);
        for (var x = 0; x < data.length; x++)
            this.totalAmount += Library.valueDouble(data[x].NoOfInvoice);
        this.territoryTransits = data;
        // setTimeout("calculateData()",200);
        setTimeout("initJS()", 100);
    }
    showAllocationReport(index) {
        this.territoryTransits[index].IsOpen = !this.territoryTransits[index].IsOpen;
    }
};
__decorate([
    Input(),
    __metadata("design:type", String)
], DepotTransitTerritoryStatus.prototype, "DepotID", void 0);
__decorate([
    Input(),
    __metadata("design:type", String)
], DepotTransitTerritoryStatus.prototype, "DeliveryAssistantID", void 0);
__decorate([
    Input(),
    __metadata("design:type", String)
], DepotTransitTerritoryStatus.prototype, "EmployeeName", void 0);
DepotTransitTerritoryStatus = __decorate([
    Component({
        selector: 'DepotTransitTerritoryStatus',
        templateUrl: 'depotTransitTerritoryStatus.html'
    }),
    __metadata("design:paramtypes", [UserService, SalesReportService, AuthGuard])
], DepotTransitTerritoryStatus);
export { DepotTransitTerritoryStatus };
//# sourceMappingURL=depotTransitTerritoryStatus.js.map