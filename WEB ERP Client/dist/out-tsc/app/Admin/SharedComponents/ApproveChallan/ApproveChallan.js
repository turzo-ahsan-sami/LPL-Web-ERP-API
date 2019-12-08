var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { AlertMessage } from "../../../library/AlertMessage";
import { InventoryService } from "../../../services/inventory.service";
import { ChallanService } from "../../../services/challan.service";
import { UserService } from '../../../services/user.service';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let ApproveChallan = class ApproveChallan {
    constructor(authGuard, userService, inventoryService, challanService) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.inventoryService = inventoryService;
        this.challanService = challanService;
        this.initialized = new EventEmitter();
        this.ChallanDetails = [];
        this.challanApprovalRemarks = "";
    }
    ngOnInit() {
        this.user = this.userService.getLoggedUser();
        this.getChallanDetails();
    }
    getChallanDetails() {
        this.ChallanDetails = [];
        this.challanService.getChallanDetails(this.Challan.ChallanID)
            .subscribe(data => this.ChallanDetails = data, error => AlertMessage.Error = error);
    }
    approveChallans() {
        this.challanService.approveChallans(this.Challan.ChallanID, this.challanApprovalRemarks, this.user['userid'], this.Challan.LocationID)
            .subscribe(response => this.challanApproveSuccess(response), error => AlertMessage.Error = error);
    }
    challanApproveSuccess(res) {
        AlertMessage.setApproveSuccess(res);
        setTimeout(() => {
            this.initialized.emit(true);
            this.ChallanDetails = [];
            AlertMessage.clear();
        }, 1000);
    }
};
__decorate([
    Input(),
    __metadata("design:type", Object)
], ApproveChallan.prototype, "Challan", void 0);
__decorate([
    Input(),
    __metadata("design:type", Boolean)
], ApproveChallan.prototype, "ShowApproval", void 0);
__decorate([
    Output(),
    __metadata("design:type", EventEmitter)
], ApproveChallan.prototype, "initialized", void 0);
ApproveChallan = __decorate([
    Component({
        selector: 'ApproveChallan',
        templateUrl: 'ApproveChallan.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, InventoryService, ChallanService])
], ApproveChallan);
export { ApproveChallan };
//# sourceMappingURL=ApproveChallan.js.map