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
import { InventoryService } from "../../../services/inventory.service";
import { ComparativeStudyService } from "../../../services/comparativeStudy.service";
import { SupplierService } from "../../../services/supplier.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let QuotationDetails = class QuotationDetails {
    constructor(authGuard, inventoryService, userService, comparativeStudy, supplierService) {
        this.authGuard = authGuard;
        this.inventoryService = inventoryService;
        this.userService = userService;
        this.comparativeStudy = comparativeStudy;
        this.supplierService = supplierService;
        this.QuotationDetails = [];
        this.QuotationMaterials = [];
        // Cancel CS
        this.hasCancelAuth = false;
        this.IsCancel = false;
        this.cancelEntry = {
            ID: 0,
            Code: "",
            Data: [],
            EmployeeCode: "",
            Remarks: "",
        };
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.hasCancelAuth = AuthorizedUser.isItLogin(this.user) || AuthorizedUser.isCommercialManager(this.user);
        this.getQuotationMaterials();
        //this.getQuotationDetails();
    }
    getQuotationMaterials() {
        this.QuotationMaterials = [];
        this.comparativeStudy.getQuotationMaterialListByCode(this.QuotationCode)
            .subscribe(data => this.setQuotationMaterials(data), error => AlertMessage.setErrorMessage(error));
    }
    setQuotationMaterials(data) {
        this.QuotationMaterials = data;
        this.getQuotationDetails();
    }
    getQuotationDetails() {
        this.QuotationDetails = [];
        var ReceiveStatus = 0;
        this.comparativeStudy.getQuotationDetailsByCode(this.QuotationCode, ReceiveStatus)
            .subscribe(data => this.setQuotationDetails(data), error => AlertMessage.setErrorMessage(error));
    }
    setQuotationDetails(data) {
        this.QuotationDetails = data;
    }
    openCancelQuotationPanel() {
        AlertMessage.clear();
        this.IsCancel = true;
        this.cancelEntry = {
            ID: 0,
            Code: this.QuotationCode,
            Data: [],
            EmployeeCode: this.user.employeeid,
            Remarks: "",
        };
        setTimeout("scrollAt('', 0)", 500);
    }
    cancelQuotation() {
        AlertMessage.clear();
        if (Library.isNullOrEmpty(this.cancelEntry.Remarks)) {
            AlertMessage.setCustomErrorMessage('Please provide reason to cancel.');
            return;
        }
        var sourceType = this.cancelEntry.Code.indexOf('-I-') > 0 ? 'import' : 'local';
        if (sourceType == 'local') {
            this.comparativeStudy.cancelQuotationLocal(this.cancelEntry.Code, this.cancelEntry.EmployeeCode, this.cancelEntry.Remarks)
                .subscribe(response => this.setCancelSucces(), error => AlertMessage.setErrorMessage(error));
        }
        else if (sourceType == 'import') {
            this.comparativeStudy.cancelQuotationImport(this.cancelEntry.Code, this.cancelEntry.EmployeeCode, this.cancelEntry.Remarks)
                .subscribe(response => this.setCancelSucces(), error => AlertMessage.setErrorMessage(error));
        }
    }
    setCancelSucces() {
        AlertMessage.setSuccessMessage();
        setTimeout(() => {
            AlertMessage.clear();
            this.cancelEntry = {
                ID: 0,
                Code: "",
                Data: [],
                EmployeeCode: "",
                Remarks: "",
            };
            this.setReferenceModule('', this.QuotationCode);
        }, 1000);
    }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
    closePanel() {
        AlertMessage.ClosePanelCode = "QR";
    }
};
__decorate([
    Input(),
    __metadata("design:type", String)
], QuotationDetails.prototype, "QuotationCode", void 0);
QuotationDetails = __decorate([
    Component({
        selector: 'QuotationDetails',
        templateUrl: 'QuotationDetails.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, InventoryService, UserService, ComparativeStudyService, SupplierService])
], QuotationDetails);
export { QuotationDetails };
//# sourceMappingURL=QuotationDetails.js.map