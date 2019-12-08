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
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
import { Common } from "../../../library/common";
import { AuthorizedUser } from "../../../library/AuthorizedUser";
//Service
import { UserService } from '../../../services/user.service';
import { LCService } from '../../../services/lc.service';
import { SharedComponentServiceService } from "../../../services/sharedComponentService.service";
import { ComparativeStudyService } from "../../../services/comparativeStudy.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let LCReport = class LCReport {
    constructor(authGuard, userService, sharedService, lcService, comparativeStudy) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.sharedService = sharedService;
        this.lcService = lcService;
        this.comparativeStudy = comparativeStudy;
        this.LC = null;
        this.LCDetails = [];
        this.totalAmount = 0;
        // Cancel LC
        this.hasCancelAuth = false;
        this.IsCancelLC = false;
        this.cancelEntry = {
            ID: 0,
            Code: "",
            Data: [],
            EmployeeCode: "",
            Remarks: "",
        };
        // Close LC
        this.IsCloseLC = false;
        this.closeEntry = {
            ID: 0,
            Code: "",
            Data: [],
            EmployeeCode: "",
            Remarks: "",
        };
    }
    ngOnInit() {
        setTimeout("showLoader()", 100);
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.hasCancelAuth = AuthorizedUser.isItLogin(this.user) || AuthorizedUser.isCommercialManager(this.user);
        this.getLCReport();
        setTimeout("initJS()", 100);
    }
    getLCReport() {
        this.lcService.getLCReport(this.LCCode)
            .subscribe(data => this.setLCReport(data), error => AlertMessage.setErrorMessage(error));
    }
    setLCReport(data) {
        this.LC = data['LC'];
        this.LCDetails = data['LCDetails'];
        this.calculateAmount();
    }
    calculateAmount() {
        this.totalAmount = 0;
        for (let item of this.LCDetails) {
            item['Amount'] = Library.valueDouble(item['Quantity']) * Library.valueDouble(item['Rate']);
            this.totalAmount += Library.valueDouble(item['Amount']);
        }
    }
    // Cancel LC
    openCancelLCPanel() {
        AlertMessage.clear();
        this.IsCancelLC = true;
        this.cancelEntry = {
            ID: 0,
            Code: this.LCCode,
            Data: [],
            EmployeeCode: this.user.employeeid,
            Remarks: "",
        };
        setTimeout("scrollAt('', 0)", 500);
    }
    cancelLC() {
        AlertMessage.clear();
        if (Library.isNullOrEmpty(this.cancelEntry.Remarks)) {
            AlertMessage.setCustomErrorMessage('Please provide reason to cancel.');
            return;
        }
        this.comparativeStudy.cancelLC(this.cancelEntry.Code, this.cancelEntry.EmployeeCode, this.cancelEntry.Remarks)
            .subscribe(response => this.setCancelSucces(), error => AlertMessage.setErrorMessage(error));
    }
    setCancelSucces() {
        AlertMessage.setSuccessMessage("Successfully Canceled LC");
        setTimeout(() => {
            AlertMessage.clear();
            this.cancelEntry = {
                ID: 0,
                Code: "",
                Data: [],
                EmployeeCode: "",
                Remarks: "",
            };
            this.setReferenceModule('', this.LCCode);
        }, 1000);
    }
    // Close LC
    openCloseLCPanel() {
        AlertMessage.clear();
        this.IsCloseLC = true;
        this.closeEntry = {
            ID: 0,
            Code: this.LCCode,
            Data: [],
            EmployeeCode: this.user.employeeid,
            Remarks: "",
        };
        setTimeout("scrollAt('', 0)", 500);
    }
    closeLC() {
        AlertMessage.clear();
        if (Library.isNullOrEmpty(this.closeEntry.Remarks)) {
            AlertMessage.setCustomErrorMessage('Please provide LC closing remarks.');
            return;
        }
        this.comparativeStudy.closeLC(this.closeEntry.Code, this.closeEntry.EmployeeCode, this.closeEntry.Remarks)
            .subscribe(response => this.setCloseSucces(), error => AlertMessage.setErrorMessage(error));
    }
    setCloseSucces() {
        AlertMessage.setSuccessMessage("Successfully Closed LC");
        setTimeout(() => {
            AlertMessage.clear();
            this.closeEntry = {
                ID: 0,
                Code: "",
                Data: [],
                EmployeeCode: "",
                Remarks: "",
            };
            this.setReferenceModule('', this.LCCode);
        }, 1000);
    }
    // Unlock LC 
    UnlockLC() {
        this.comparativeStudy.unlockPurchaseOrder(this.LCCode, this.user.employeeid)
            .subscribe(response => this.setUnlockSucces(), error => AlertMessage.setErrorMessage(error));
    }
    setUnlockSucces() {
        AlertMessage.setSuccessMessage('Successfully unlocked');
        setTimeout(() => {
            AlertMessage.clear();
            this.setReferenceModule('', this.LCCode);
        }, 1000);
    }
    /// Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
    closePanel() {
        AlertMessage.ClosePanelCode = "LC";
    }
};
__decorate([
    Input(),
    __metadata("design:type", String)
], LCReport.prototype, "LCCode", void 0);
LCReport = __decorate([
    Component({
        selector: 'LCReport',
        templateUrl: 'LCReport.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, SharedComponentServiceService, LCService, ComparativeStudyService])
], LCReport);
export { LCReport };
//# sourceMappingURL=LCReport.js.map