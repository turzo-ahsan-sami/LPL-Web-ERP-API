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
import { ComparativeStudyService } from "../../../services/comparativeStudy.service";
import { SupplierService } from "../../../services/supplier.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let PODetails = class PODetails {
    constructor(authGuard, userService, comparativeStudy, supplierService) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.comparativeStudy = comparativeStudy;
        this.supplierService = supplierService;
        this.POCode = '';
        this.selectedPurchasedOrderItem = null;
        this.PurchasedOrderDetails = [];
        this.TotalAmount = 0;
        this.TotalVAT = 0;
        this.TotalDiscount = 0;
        this.POAmount = 0;
        this.InWords = "";
        this.PrintDate = moment().format('dddd, DD MMM YYYY');
        // Cancel PO
        this.hasCancelAuth = false;
        this.IsCancelPO = false;
        this.ReasonToCancel = "";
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
        this.getPurchasedOrderDetails();
    }
    getPurchasedOrderDetails() {
        this.comparativeStudy.getPurchasedOrderReport(this.POCode)
            .subscribe(data => this.setPurchasedOrderDetails(data), error => AlertMessage.setErrorMessage(error));
    }
    setPurchasedOrderDetails(data) {
        this.selectedPurchasedOrderItem = data['PO'];
        this.POSupplierDetails = data['supplier'];
        this.PurchasedOrderDetails = data['PODetails'];
        this.calculate();
    }
    calculate() {
        for (let item of this.PurchasedOrderDetails) {
            item['Amount'] = Library.valueDouble(item['Qty']) * Library.valueDouble(item['Rate']);
        }
        this.TotalAmount = Common.calculateTotal(this.PurchasedOrderDetails, 'Amount');
        this.TotalVAT = Common.calculateTotal(this.PurchasedOrderDetails, 'Vat');
        this.TotalDiscount = Common.calculateTotal(this.PurchasedOrderDetails, 'Discount');
        this.POAmount = Library.valueDouble(this.TotalAmount) + Library.valueDouble(this.TotalVAT) - Library.valueDouble(this.TotalDiscount);
        this.InWords = Common.PriceInWords(this.POAmount);
    }
    openCancelPOPanel() {
        AlertMessage.clear();
        this.IsCancelPO = true;
        this.cancelEntry = {
            ID: 0,
            Code: this.POCode,
            Data: [],
            EmployeeCode: this.user.employeeid,
            Remarks: "",
        };
        setTimeout("scrollAt('', 0)", 500);
    }
    cancelPO() {
        AlertMessage.clear();
        if (Library.isNullOrEmpty(this.cancelEntry.Remarks)) {
            AlertMessage.setCustomErrorMessage('Please provide reason to cancel.');
            return;
        }
        this.comparativeStudy.cancelPurchaseOrder(this.cancelEntry.Code, this.cancelEntry.EmployeeCode, this.cancelEntry.Remarks)
            .subscribe(response => this.setCancelSucces(), error => AlertMessage.setErrorMessage(error));
    }
    setCancelSucces() {
        AlertMessage.setSuccessMessage('Successfully Canceled');
        setTimeout(() => {
            AlertMessage.clear();
            this.cancelEntry = {
                ID: 0,
                Code: "",
                Data: [],
                EmployeeCode: "",
                Remarks: "",
            };
            this.setReferenceModule('', this.POCode);
        }, 1000);
    }
    // Unlock PO 
    UnlockPO() {
        this.comparativeStudy.unlockPurchaseOrder(this.POCode, this.user.employeeid)
            .subscribe(response => this.setUnlockSucces(), error => AlertMessage.setErrorMessage(error));
    }
    setUnlockSucces() {
        AlertMessage.setSuccessMessage('Successfully unlocked');
        setTimeout(() => {
            AlertMessage.clear();
            this.setReferenceModule('', this.POCode);
        }, 1000);
    }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
    closePanel() {
        AlertMessage.ClosePanelCode = "PO";
    }
};
__decorate([
    Input(),
    __metadata("design:type", String)
], PODetails.prototype, "POCode", void 0);
PODetails = __decorate([
    Component({
        selector: 'PODetails',
        templateUrl: 'PODetails.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, ComparativeStudyService, SupplierService])
], PODetails);
export { PODetails };
//# sourceMappingURL=PODetails.js.map