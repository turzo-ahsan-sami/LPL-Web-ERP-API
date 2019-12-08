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
import { FormBuilder, } from '@angular/forms';
import { Library } from "../../../library/library";
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";
//Service
import { UserService } from '../../../services/user.service';
import { InventoryService } from "../../../services/inventory.service";
import { ChallanService } from "../../../services/challan.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let ChallanApproval = class ChallanApproval {
    constructor(fb, authGuard, inventoryService, userService, challanService) {
        this.fb = fb;
        this.authGuard = authGuard;
        this.inventoryService = inventoryService;
        this.userService = userService;
        this.challanService = challanService;
        this.status = 0;
        this.selectedLocation = "";
        this.locations = [];
        this.totalChallans = [0, 0, 0, 0, 0];
        this.SelectedChallan = null;
        this.isRequestedChallans = false;
        this.SelectedChallanDetails = [];
        this.challanRequestReason = "";
        this.challanApprovalRemarks = "";
        this.isChildInitialized = false;
        this.initiateForm();
    }
    initiateForm() {
        this.depotIssueForm = this.fb.group({
            'remarks': [null],
        });
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.selectedLocation = 'ALL';
        this.clear();
        this.getLocations();
        this.loadChallans(0);
    }
    initializeDatepicker(e) {
        this.isChildInitialized = e;
        if (this.isChildInitialized)
            this.loadChallans(0);
    }
    clear() {
        this.challansRequested = [];
        this.challansPending = [];
        this.challansApprovedToday = [];
        this.challansApproved = [];
        this.AllChallans = [];
    }
    getLocations() {
        this.userService.getLocationList()
            .subscribe(data => this.locations = (data), error => AlertMessage.setErrorMessage(error));
    }
    loadChallans(status) {
        this.status = status;
        if (status == 0) {
            this.challanService.getRequestedChallan('0')
                .subscribe(data => this.setChallans(data), error => AlertMessage.Error = error);
        }
        else if (status == 1) {
            this.challanService.getPendingChallan('0')
                .subscribe(data => this.setChallans(data), error => AlertMessage.Error = error);
        }
        else if (status == 2) {
            this.challanService.getChallanApproved("0")
                .subscribe(data => this.setChallans(data), error => AlertMessage.Error = error);
        }
        else if (status == 3) {
            this.challanService.getChallanApproved("0")
                .subscribe(data => this.setChallans(data), error => AlertMessage.Error = error);
        }
        else if (status == 4) {
            this.challanService.getAllChallans("0")
                .subscribe(data => this.setChallans(data), error => AlertMessage.Error = error);
        }
    }
    setChallans(data) {
        if (this.status == 0) {
            this.challansRequested = data;
            if (data.length > 0)
                setTimeout("setTitleBlink('" + data.length + " Challan(s) requested')", 10);
            this.totalChallans[0] = this.challansRequested.length;
        }
        else if (this.status == 1) {
            this.challansPending = data;
            this.totalChallans[1] = this.challansPending.length;
        }
        else if (this.status == 2) {
            let temp = data;
            var date = Library.getTodayDate();
            date = Library.convertToMySqlDate(date);
            for (var x = 0; x < temp.length; x++) {
                var res = temp[x]['ApprovedOn'].split("T");
                temp[x]['ApprovalDate'] = res[0];
            }
            this.challansApprovedToday = temp.filter(r => r.ApprovalDate == date);
            this.totalChallans[2] = this.challansApprovedToday.length;
        }
        else if (this.status == 3) {
            this.tempchallansApproved = this.challansApproved = data;
            this.totalChallans[3] = this.challansApproved.length;
        }
        else if (this.status == 4) {
            this.tempAllChallans = this.AllChallans = data;
            this.totalChallans[4] = this.AllChallans.length;
        }
    }
    filterChallans() {
        if (this.selectedLocation == 'ALL') {
            this.challansApproved = this.tempchallansApproved;
            this.AllChallans = this.tempAllChallans;
        }
        else if (this.status == 3) {
            this.challansApproved = this.tempchallansApproved;
            this.challansApproved = Library.setDataFilter(this.challansApproved, 'IssueTo', this.selectedLocation);
        }
        else if (this.status == 4) {
            this.AllChallans = this.tempAllChallans;
            this.AllChallans = Library.setDataFilter(this.AllChallans, 'LocationID', this.selectedLocation);
        }
    }
    getChallanDetails(Challan) {
        this.SelectedChallan = null;
        setTimeout(() => {
            this.SelectedChallan = Challan;
        }, 500);
    }
    IsNewData(ApprovedOn) {
        return Library.isNewData(ApprovedOn);
    }
    sortChallansRequested(filedName) {
        this.challansRequested = Library.sortArray(this.challansRequested, filedName);
    }
    sortPendingChallans(filedName) {
        this.challansPending = Library.sortArray(this.challansPending, filedName);
    }
    sortChallansApprovedToday(filedName) {
        this.challansApprovedToday = Library.sortArray(this.challansApprovedToday, filedName);
    }
    sortApprovedChallans(filedName) {
        this.challansApproved = Library.sortArray(this.challansApproved, filedName);
    }
    sortAllChallans(filedName) {
        this.AllChallans = Library.sortArray(this.AllChallans, filedName);
    }
    // Shared Component
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
};
ChallanApproval = __decorate([
    Component({
        templateUrl: 'challanApproval.html'
    }),
    __metadata("design:paramtypes", [FormBuilder, AuthGuard, InventoryService, UserService, ChallanService])
], ChallanApproval);
export { ChallanApproval };
//# sourceMappingURL=challanApproval.js.map