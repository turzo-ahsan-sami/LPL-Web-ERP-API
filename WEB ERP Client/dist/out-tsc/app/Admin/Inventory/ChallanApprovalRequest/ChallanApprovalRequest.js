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
import { ChallanService } from "../../../services/challan.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let ChallanApprovalRequest = class ChallanApprovalRequest {
    constructor(authGuard, inventoryService, userService, challanService) {
        this.authGuard = authGuard;
        this.inventoryService = inventoryService;
        this.userService = userService;
        this.challanService = challanService;
        this.isDMO = false;
        this.locationCode = '0';
        this.challansPending = [];
        this.challansRequested = [];
        this.challansApproved = [];
        this.tab = "Pending";
        this.isRequestedChallans = false;
        this.selectedChallanDetails = [];
        this.challanRequestReason = "";
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.locationCode = this.user.locationcode;
        if (this.locationCode == 'HO')
            this.locationCode = '0';
        this.challansPending = [];
        this.challansRequested = [];
        this.challansApproved = [];
        this.loadPendingChallanAutoAfter10Minutes();
        setTimeout("initJS()", 100);
    }
    loadPendingChallans() {
        this.tab = "Pending";
        this.challansPending = [];
        this.challanService.getPendingChallan(this.locationCode)
            .subscribe(data => this.challansPending = data, error => AlertMessage.setErrorMessage(error));
    }
    openChallanDetails(item) {
        this.challanRequestReason = "";
        this.selectedChallanDetails = [];
        this.isRequestedChallans = true;
        this.selectedChallan = item;
        this.challanService.getChallanDetails(this.selectedChallan.ChallanID)
            .subscribe(data => this.selectedChallanDetails = data, error => AlertMessage.setErrorMessage(error));
    }
    requestChallans() {
        if (this.challanRequestReason == "") {
            AlertMessage.Warning = "Remarks is required";
        }
        else {
            this.challanService.requestChallans(this.selectedChallan.ChallanID, this.challanRequestReason, this.user['employeeid'])
                .subscribe(response => this.setSaveSuccess(), error => AlertMessage.setErrorMessage(error));
        }
    }
    setSaveSuccess() {
        AlertMessage.setSuccessMessage();
        setTimeout(() => {
            AlertMessage.clear();
            this.isRequestedChallans = false;
            this.loadPendingChallans();
        }, 1000);
    }
    loadRequestedChallans() {
        this.tab = "Requested";
        this.challansRequested = [];
        this.challanService.getRequestedChallan(this.locationCode)
            .subscribe(data => this.challansRequested = data, error => AlertMessage.setErrorMessage(error));
    }
    loadApprovedChallans() {
        this.tab = "Approved";
        this.challansApproved = [];
        this.challanService.getChallanApproved(this.locationCode)
            .subscribe(data => this.challansApproved = data, error => AlertMessage.setErrorMessage(error));
    }
    IsNewData(ApprovedOn) {
        return Library.isNewData(ApprovedOn);
    }
    sortChallansPending(filedName) {
        this.challansPending = Library.sortArray(this.challansPending, filedName);
    }
    sortChallansRequested(filedName) {
        this.challansRequested = Library.sortArray(this.challansRequested, filedName);
    }
    sortChallansApproved(filedName) {
        this.challansApproved = Library.sortArray(this.challansApproved, filedName);
    }
    loadPendingChallanAutoAfter10Minutes() {
        this.loadPendingChallans();
        setTimeout(() => {
            this.loadPendingChallanAutoAfter10Minutes();
        }, 600000);
    }
    // Shared Component
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
};
ChallanApprovalRequest = __decorate([
    Component({
        templateUrl: 'ChallanApprovalRequest.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, InventoryService, UserService, ChallanService])
], ChallanApprovalRequest);
export { ChallanApprovalRequest };
//# sourceMappingURL=ChallanApprovalRequest.js.map