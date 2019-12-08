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
import { MaterialService } from "../../../services/material.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let MaterialProfile = class MaterialProfile {
    constructor(authGuard, userService, materialService) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.materialService = materialService;
        this.hasEditAuth = false;
        this.isEdit = false;
        this.MaterialName = '';
        this.FreeStock = 0;
        this.QuarantineQuantity = 0;
        this.RequisitionQuantity = 0;
        this.BookingQuantity = 0;
        this.ActualFreeStock = 0;
        this.freeStockDetails = [];
        this.productionFloorStock = [];
        this.materialDetails = null;
        this.productDetails = [];
        this.quarantineQuantity = [];
        this.requisitionQuantity = [];
        this.purchaseHistory = [];
        this.requisitions = [];
        this.canceledRequisitions = [];
        this.purchaseEvents = [];
        this.totalAvailableQty = 0;
        this.totalScheduleQuantity = 0;
        this.totalStandardQuantity = 0;
        this.totalBookingQuantity = 0;
        this.totalRequiredQuantity = 0;
        this.totalNoofBatchInProcess = 0;
        this.totalNoofBatchInRelease = 0;
        this.UOM = '';
        this.currentMonth = '';
        this.actualQualifiedBatch = 0;
    }
    ngOnInit() {
        setTimeout("showLoader()", 100);
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.hasEditAuth = false || AuthorizedUser.isSupplyChainEmployee(this.user) || AuthorizedUser.isItLogin(this.user);
        this.freeStockDetails = [];
        this.materialDetails = null;
        this.productDetails = [];
        this.quarantineQuantity = [];
        this.requisitionQuantity = [];
        this.MaterialName = '';
        this.FreeStock = 0;
        this.QuarantineQuantity = 0;
        this.RequisitionQuantity = 0;
        this.BookingQuantity = 0;
        this.ActualFreeStock = 0;
        this.totalAvailableQty = 0;
        this.totalScheduleQuantity = 0;
        this.totalStandardQuantity = 0;
        this.totalBookingQuantity = 0;
        this.totalRequiredQuantity = 0;
        this.actualQualifiedBatch = 0;
        this.currentMonth = moment().format('MMM YY');
        this.getMaterialProfile();
        setTimeout("initJS()", 100);
    }
    getMaterialProfile() {
        this.freeStockDetails = [];
        this.materialDetails = null;
        this.productDetails = [];
        this.quarantineQuantity = [];
        this.requisitionQuantity = [];
        this.materialService.getMaterialProfile(this.MaterialCode)
            .subscribe(data => this.setProfileDetails(data), error => AlertMessage.Error = error);
        this.MaterialCode = "";
    }
    setProfileDetails(data) {
        // console.log(data);
        this.materialDetails = data['material'][0];
        this.freeStockDetails = data['freeStock'];
        this.productionFloorStock = data['productionFloorStock'];
        this.purchaseEvents = data['purchaseEvents'];
        this.productDetails = data['productDetails'];
        this.quarantineQuantity = data['quarantineQuantity'];
        this.requisitionQuantity = data['requisition'];
        this.purchaseHistory = data['purchaseHistory'];
        this.requisitions = data['requisitions'];
        this.canceledRequisitions = data['canceledRequisitions'];
        this.UOM = data['material'][0]['UOM'];
        console.log(this.productDetails);
        if (this.materialDetails.VersionNo)
            this.MaterialName = this.materialDetails.MaterialName + " | ver. " + this.materialDetails.VersionNo;
        else
            this.MaterialName = this.materialDetails.MaterialName;
        this.MaterialCode = this.materialDetails.MaterialCode;
        Common.setTagHistory('Material', this.materialDetails.MaterialName, this.materialDetails.MaterialCode);
        this.calculateDaysBetweenPurchaseEvents();
        this.calculateTotal();
        //var productDetailsLength = Library.getLength(this.productDetails);
        //if(productDetailsLength == 0) AlertMessage.Warning = "No Product Details Found"; 
        setTimeout("initJS()", 100);
        setTimeout("hideLoader()", 100);
        this.MaterialCode = "";
        // console.log(this.canceledRequisitions);
    }
    calculateDaysBetweenPurchaseEvents() {
        var getLength = Library.getLength(this.purchaseEvents);
        for (var x = 0; x < getLength; x++) {
            if (x > 0)
                this.purchaseEvents[x]['DaysBetweenEvents'] = Common.DifferenceBetweenDates(this.purchaseEvents[x - 1]['CreatedOn'], this.purchaseEvents[x]['CreatedOn']) + ' Days';
        }
    }
    calculateTotal() {
        this.totalAvailableQty = 0;
        this.totalStandardQuantity = 0;
        this.totalScheduleQuantity = 0;
        this.totalRequiredQuantity = 0;
        this.totalBookingQuantity = 0;
        this.QuarantineQuantity = 0;
        this.RequisitionQuantity = 0;
        this.actualQualifiedBatch = 0;
        this.totalNoofBatchInProcess = 0;
        this.totalNoofBatchInRelease = 0;
        if (Library.getLength(this.quarantineQuantity) > 0)
            this.QuarantineQuantity = this.quarantineQuantity[0]['QuarantineQty'];
        // Free Stock Details Total
        var freeStockDetailsLength = Library.getLength(this.freeStockDetails);
        for (var x = 0; x < freeStockDetailsLength; x++) {
            this.totalAvailableQty += this.freeStockDetails[x]['AvailableQty'];
        }
        // Product Details Total
        var productDetailsLength = Library.getLength(this.productDetails);
        for (var x = 0; x < productDetailsLength; x++) {
            this.productDetails[x]['RequiredQuantity'] = Library.valueDouble(this.productDetails[x]['StandardQuantity']) + Library.valueDouble(this.productDetails[x]['ScheduleQuantity']);
            this.totalScheduleQuantity += this.productDetails[x]['ScheduleQuantity'];
            this.totalStandardQuantity += this.productDetails[x]['StandardQuantity'];
            this.totalBookingQuantity += this.productDetails[x]['BookingQuantity'];
            this.totalNoofBatchInProcess += this.productDetails[x]['NoofBatchInProcess'];
            this.totalNoofBatchInRelease += this.productDetails[x]['NoofBatchInRelease'];
        }
        this.totalRequiredQuantity = Library.valueDouble(this.totalScheduleQuantity) + Library.valueDouble(this.totalStandardQuantity);
        this.ActualFreeStock = (Library.valueDouble(this.totalAvailableQty) + Library.valueDouble(this.QuarantineQuantity)) - Library.valueDouble(this.totalBookingQuantity);
        for (var x = 0; x < this.requisitionQuantity.length; x++) {
            this.RequisitionQuantity += this.requisitionQuantity[x]['Qty'];
        }
        // actual qualified batch
        if (this.ActualFreeStock < this.totalStandardQuantity)
            this.actualQualifiedBatch = 0;
        else if (this.ActualFreeStock > this.totalStandardQuantity)
            this.actualQualifiedBatch = Math.floor(Library.valueDouble(this.ActualFreeStock) / Library.valueDouble(this.totalStandardQuantity));
        // Production Floor Stock Details Total
        var productionFloorStockLength = Library.getLength(this.productionFloorStock);
        for (var x = 0; x < productionFloorStockLength; x++) {
            this.productionFloorStock[0]['totalHandoverQty'] += this.productionFloorStock[x]['HandoverQty'];
            this.productionFloorStock[0]['totalIssueqty'] += this.productionFloorStock[x]['Issueqty'];
        }
    }
    editMaterialProfile() {
        this.isEdit = !this.isEdit;
    }
    setMaterialSource(selection) {
        this.materialDetails.Source = selection;
    }
    updateInventoryMaterial() {
        this.materialService.updateInventoryMaterial(this.materialDetails.MaterialCode, this.materialDetails.MOQ, this.materialDetails.MSL, this.materialDetails.MaterialGrade, this.materialDetails.Source, this.materialDetails.ShortSpec, this.user['employeeid'])
            .subscribe(res => this.setUpdateSuccess(), error => AlertMessage.setErrorMessage(error));
    }
    setUpdateSuccess() {
        AlertMessage.setUpdateSuccess();
        setTimeout(() => {
            AlertMessage.clear();
            this.getMaterialProfile();
        }, 1000);
    }
    getVersionNo(VersionNo) {
        if (!Library.isNullOrEmpty(VersionNo))
            return "| Version: " + VersionNo;
    }
    getMaterialGrade(MaterialGrade) {
        if (!Library.isNullOrEmpty(MaterialGrade))
            return "| Grade: " + MaterialGrade;
    }
    IsNewData(ApprovedOn) {
        return Library.isNewData(ApprovedOn);
    }
    // supplier profile
    getSupplierProfile(SupplierCode) {
        this.ProfileSupplier = null;
        setTimeout(() => {
            this.ProfileSupplier = { SupplierCode: SupplierCode };
        }, 500);
    }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
    closePanel() {
        AlertMessage.ClosePanelCode = "MP";
    }
    sortData(Data, fieldName) {
        Data = Library.sortArray(Data, fieldName);
    }
};
__decorate([
    Input(),
    __metadata("design:type", String)
], MaterialProfile.prototype, "MaterialCode", void 0);
MaterialProfile = __decorate([
    Component({
        selector: 'MaterialProfile',
        templateUrl: 'MaterialProfile.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, MaterialService])
], MaterialProfile);
export { MaterialProfile };
//# sourceMappingURL=MaterialProfile.js.map