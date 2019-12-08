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
import { AuthorizedUser } from '../../../library/AuthorizedUser';
//Service
import { UserService } from '../../../services/user.service';
import { FourPService } from '../../../services/fourP.service';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let FourPPrescriptionAnalysis = class FourPPrescriptionAnalysis {
    constructor(userService, authGuard, fourPService) {
        this.userService = userService;
        this.authGuard = authGuard;
        this.fourPService = fourPService;
        this.IsManagingDirector = false;
        this.IsPMDManager = false;
        this.IsSalesManager = false;
        this.tabCode = 'generic';
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
    }
    ngDoCheck() {
    }
    ngOnInit() {
        AlertMessage.clear();
        this.IsManagingDirector = AuthorizedUser.isManagingDirector(this.user);
        this.IsPMDManager = AuthorizedUser.isPMDManager(this.user) || AuthorizedUser.isPMDAssistantManager(this.user);
        this.IsSalesManager = AuthorizedUser.isSalesGeneralManager(this.user) || AuthorizedUser.isSalesDeputyManager(this.user);
    }
    loadGenericWiseReport() {
        this.tabCode = 'generic';
    }
    loadDoctorWiseReport() {
        this.tabCode = 'doctor';
    }
}; // END of MAIN CLASS
FourPPrescriptionAnalysis = __decorate([
    Component({
        templateUrl: 'FourPPrescriptionAnalysis.html'
    }),
    __metadata("design:paramtypes", [UserService, AuthGuard, FourPService])
], FourPPrescriptionAnalysis);
export { FourPPrescriptionAnalysis };
//# sourceMappingURL=FourPPrescriptionAnalysis.js.map