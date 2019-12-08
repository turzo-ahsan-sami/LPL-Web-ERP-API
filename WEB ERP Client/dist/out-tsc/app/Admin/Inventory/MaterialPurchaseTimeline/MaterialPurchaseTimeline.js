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
import { Common } from "../../../library/common";
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
//Service
import { UserService } from '../../../services/user.service';
import { MaterialService } from '../../../services/material.service';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let MaterialPurchaseTimeline = class MaterialPurchaseTimeline {
    constructor(authGuard, userService, materialService) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.materialService = materialService;
        this.materialPurchaseHistory = [];
        this.filterMaterialPurchaseHistory = [];
        this.selectedMaterial = null;
        this.searchText = "";
        this.purchaseLocation = "";
        this.purchaseStep = "";
        // Shared Components
        this.ProfileSupplier = null;
        this.subReportName = "";
        this.ProfileMaterial = null;
        this.latestGRN = [];
        this.latestPO = [];
        this.latestLC = [];
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        //this.getMaterialPurchaseTimeline();
        this.getMaterialLatestEvents();
    }
    getMaterialPurchaseTimeline() {
        AlertMessage.clear();
        this.materialPurchaseHistory = [];
        this.materialService.getMaterialPurchaseTimeline()
            .subscribe(data => this.setMaterialPurchaseTimeline(data), error => AlertMessage.setErrorMessage(error));
    }
    setMaterialPurchaseTimeline(data) {
        this.materialPurchaseHistory = (data);
        this.filterMaterialPurchaseHistory = (data);
    }
    getMaterialLatestEvents() {
        AlertMessage.clear();
        this.materialPurchaseHistory = [];
        this.materialService.getMaterialLatestEvents()
            .subscribe(data => this.setLatestEvent(data), error => AlertMessage.setErrorMessage(error));
    }
    setLatestEvent(data) {
        this.latestPO = data['PurchaseOrder'];
        this.latestLC = data['LetterOfCredit'];
        this.latestGRN = data['GRN'];
    }
    setPurchaseLocation(purchaseLocation) {
        this.purchaseLocation = purchaseLocation;
    }
    setPurchaseStep(purchaseStep) {
        this.purchaseLocation = '';
        this.purchaseStep = purchaseStep;
        this.setFilter();
    }
    setSearchByMaterial(searchtext) {
        this.searchText = searchtext;
        this.setFilter();
    }
    setFilter() {
        this.materialPurchaseHistory = JSON.parse(JSON.stringify(this.filterMaterialPurchaseHistory));
        if (this.searchText != '') {
            this.materialPurchaseHistory = Common.SearchFilter(this.materialPurchaseHistory, this.searchText);
        }
        if (this.purchaseStep != '') {
            if (this.purchaseStep == 'GRN')
                this.materialPurchaseHistory = this.materialPurchaseHistory.filter(r => r.GRN != null);
            else if (this.purchaseStep == 'GRNApproval')
                this.materialPurchaseHistory = this.materialPurchaseHistory.filter(r => r.GRNApproval != null);
            else if (this.purchaseStep == 'QCCheckIn')
                this.materialPurchaseHistory = this.materialPurchaseHistory.filter(r => r.QCCheckIn != null);
            else if (this.purchaseStep == 'QCCheckOut')
                this.materialPurchaseHistory = this.materialPurchaseHistory.filter(r => r.QCCheckOut != null);
        }
    }
    // sort
    sortMaterialPurchaseHistory(fieldName) {
        this.materialPurchaseHistory = Library.sortArray(this.materialPurchaseHistory, fieldName);
    }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
    // NEW DATA
    IsNewData(Date) {
        return Library.isNewData(Date);
    }
};
MaterialPurchaseTimeline = __decorate([
    Component({
        templateUrl: 'MaterialPurchaseTimeline.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, MaterialService])
], MaterialPurchaseTimeline);
export { MaterialPurchaseTimeline };
//# sourceMappingURL=MaterialPurchaseTimeline.js.map