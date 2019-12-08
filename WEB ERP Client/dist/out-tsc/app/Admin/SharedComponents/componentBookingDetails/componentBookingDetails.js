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
import { SharedComponentServiceService } from "../../../services/sharedComponentService.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let ComponentBookingDetails = class ComponentBookingDetails {
    constructor(authGuard, userService, sharedService) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.sharedService = sharedService;
        this.MaterialName = '';
        this.totalStdQty = 0;
        this.totalIssueQty = 0;
        this.totalBookingQty = 0;
    }
    ngOnInit() {
        setTimeout("showLoader()", 100);
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.BookingQuantityDetails = [];
        this.MaterialName = '';
        this.getBookingQtyDetails();
        setTimeout("initJS()", 100);
    }
    getBookingQtyDetails() {
        this.BookingQuantityDetails = [];
        this.totalStdQty = 0;
        this.totalIssueQty = 0;
        this.totalBookingQty = 0;
        this.sharedService.getBookingDetails("0", this.MaterialCode)
            .subscribe(data => this.setBookingQtyDetails(data), error => AlertMessage.Error = error);
    }
    setBookingQtyDetails(data) {
        this.MaterialName = data[0]['MaterialName'];
        this.BookingQuantityDetails = (data);
        for (var x = 0; x < this.BookingQuantityDetails.length; x++) {
            this.totalStdQty += this.BookingQuantityDetails[x]['StdQty'];
            this.totalIssueQty += this.BookingQuantityDetails[x]['IssueQty'];
            this.totalBookingQty += this.BookingQuantityDetails[x]['BookingQty'];
        }
        setTimeout("initJS()", 100);
        setTimeout("hideLoader()", 500);
    }
    /// Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
    closePanel() {
        AlertMessage.ClosePanelCode = "BD";
    }
};
__decorate([
    Input(),
    __metadata("design:type", String)
], ComponentBookingDetails.prototype, "MaterialCode", void 0);
ComponentBookingDetails = __decorate([
    Component({
        selector: 'BookingDetails',
        templateUrl: 'componentBookingDetails.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, SharedComponentServiceService])
], ComponentBookingDetails);
export { ComponentBookingDetails };
//# sourceMappingURL=componentBookingDetails.js.map