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
let ComponentQuarantineDetails = class ComponentQuarantineDetails {
    constructor(authGuard, userService, sharedService) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.sharedService = sharedService;
        this.MaterialName = '';
        this.FreeStock = 0;
        this.totalReceiveQty = 0;
        this.totalPassedQty = 0;
    }
    ngOnInit() {
        setTimeout("showLoader()", 100);
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.QuarantineQuantityDetails = [];
        this.MaterialName = '';
        this.totalReceiveQty = 0;
        this.totalPassedQty = 0;
        this.getQuarantineQtyDetails();
        setTimeout("initJS()", 100);
    }
    getQuarantineQtyDetails() {
        this.QuarantineQuantityDetails = [];
        this.sharedService.getQuarantineDetails("0", this.MaterialCode)
            .subscribe(data => this.setQuarantineQtyDetails(data), error => AlertMessage.Error = error);
    }
    setQuarantineQtyDetails(data) {
        this.MaterialName = data[0]['MaterialName'];
        this.QuarantineQuantityDetails = (data);
        for (var x = 0; x < this.QuarantineQuantityDetails.length; x++) {
            this.totalReceiveQty += this.QuarantineQuantityDetails[x]['ReceiveQty'];
            this.totalPassedQty += this.QuarantineQuantityDetails[x]['PassedQty'];
        }
        setTimeout("initJS()", 100);
        setTimeout("hideLoader()", 500);
    }
    /// Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
    closePanel() {
        AlertMessage.ClosePanelCode = "QD";
    }
};
__decorate([
    Input(),
    __metadata("design:type", String)
], ComponentQuarantineDetails.prototype, "MaterialCode", void 0);
ComponentQuarantineDetails = __decorate([
    Component({
        selector: 'QuarantineDetails',
        templateUrl: 'componentQuarantineDetails.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, SharedComponentServiceService])
], ComponentQuarantineDetails);
export { ComponentQuarantineDetails };
//# sourceMappingURL=componentQuarantineDetails.js.map