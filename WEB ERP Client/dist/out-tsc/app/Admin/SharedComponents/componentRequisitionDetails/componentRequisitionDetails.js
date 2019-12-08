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
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";
//Service
import { UserService } from '../../../services/user.service';
import { ProductionPlanningService } from "../../../services/productionPlanning.service";
import { InventoryService } from "../../../services/inventory.service";
import { SharedComponentServiceService } from "../../../services/sharedComponentService.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let ComponentRequisitionDetails = class ComponentRequisitionDetails {
    constructor(authGuard, userService, inventoryService, planningService, sharedService) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.inventoryService = inventoryService;
        this.planningService = planningService;
        this.sharedService = sharedService;
        this.message = "";
        this.errors = "";
        this.RequisitionQuantityDetails = [];
        this.POQuantityDetails = [];
        this.MaterialName = '';
        this.totalOrderQty = 0;
        this.totalQty = 0;
    }
    ngOnInit() {
        this.message = this.errors = "";
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.RequisitionQuantityDetails = [];
        this.POQuantityDetails = [];
        this.MaterialName = '';
        this.totalOrderQty = 0;
        this.totalQty = 0;
        this.getRequisitionQtyDetails();
        setTimeout("initJS()", 100);
    }
    getRequisitionQtyDetails() {
        this.RequisitionQuantityDetails = [];
        this.sharedService.getRequisitionDetails(this.MaterialCode)
            .subscribe(data => this.setRequisitionQtyDetails(data), error => AlertMessage.Error = error);
    }
    setRequisitionQtyDetails(data) {
        this.MaterialName = data[0]['MaterialName'];
        this.RequisitionQuantityDetails = (data);
        for (var x = 0; x < this.RequisitionQuantityDetails.length; x++) {
            this.totalOrderQty += this.RequisitionQuantityDetails[x]['OrderQty'];
            this.totalQty += this.RequisitionQuantityDetails[x]['Qty'];
        }
        setTimeout("initJS()", 100);
    }
    /// Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
    closePanel() {
        AlertMessage.ClosePanelCode = "RD";
    }
};
__decorate([
    Input(),
    __metadata("design:type", String)
], ComponentRequisitionDetails.prototype, "MaterialCode", void 0);
ComponentRequisitionDetails = __decorate([
    Component({
        selector: 'RequisitionDetails',
        templateUrl: 'componentRequisitionDetails.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, InventoryService, ProductionPlanningService, SharedComponentServiceService])
], ComponentRequisitionDetails);
export { ComponentRequisitionDetails };
//# sourceMappingURL=componentRequisitionDetails.js.map