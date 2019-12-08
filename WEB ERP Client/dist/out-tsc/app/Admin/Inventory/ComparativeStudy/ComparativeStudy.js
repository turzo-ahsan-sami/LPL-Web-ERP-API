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
import { AlertMessage } from "../../../library/AlertMessage";
//Service
import { UserService } from '../../../services/user.service';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let ComparativeStudy = class ComparativeStudy {
    constructor(authGuard, userService) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.HasLocalAuth = false;
        this.HasImportAuth = false;
        this.QuotationSource = "";
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.checkUserAuthorization();
    }
    checkUserAuthorization() {
        this.HasLocalAuth = true;
        this.HasImportAuth = true;
        this.QuotationSource = "Local";
        // if(AuthorizedUser.isItLogin(this.user)) {
        // 	this.HasLocalAuth = true;
        // 	this.HasImportAuth = true;
        // 	this.QuotationSource = "Local";
        // }
        // else if(AuthorizedUser.isCommercialManager(this.user) || AuthorizedUser.isPMDManager(this.user)) {
        // 	this.HasLocalAuth = true;
        // 	this.HasImportAuth = true;
        // 	this.QuotationSource = "Import";
        // }
        // else //if(AuthorizedUser.isCommercialAsistantManager(this.user)) {
        // {	this.HasLocalAuth = true;
        // 	this.HasImportAuth = false;
        // 	this.QuotationSource = "Local";
        // }
    }
    setQuotationSource(quotationsource) {
        this.QuotationSource = quotationsource;
    }
};
ComparativeStudy = __decorate([
    Component({
        templateUrl: 'ComparativeStudy.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService])
], ComparativeStudy);
export { ComparativeStudy };
// end of ComparativeStudy class
//# sourceMappingURL=ComparativeStudy.js.map