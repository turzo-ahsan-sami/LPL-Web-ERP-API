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
import { AuthorizedUser } from "../../../library/AuthorizedUser";
//Service
import { UserService } from '../../../services/user.service';
import { SharedComponentServiceService } from "../../../services/sharedComponentService.service";
import { InventoryService } from "../../../services/inventory.service";
import { BillService } from "../../../services/bill.service";
import { MaterialService } from "../../../services/material.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let BillReport = class BillReport {
    constructor(authGuard, userService, sharedService, inventoryService, materialService, billService) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.sharedService = sharedService;
        this.inventoryService = inventoryService;
        this.materialService = materialService;
        this.billService = billService;
        this.BillCode = '';
        this.Bill = null;
        this.BillDetails = [];
        this.Supplier = null;
        this.billcalculation = {
            'totalBillAmount': 0,
            'totalVATAmount': 0,
            'totalDiscount': 0,
            'Total': 0,
            'GrandTotal': 0,
            'NetTotal': 0,
        };
        // userPermission: any;
        // Request for correction
        this.isAccountsManager = false;
        this.isRequestForCorrection = false;
        this.requestForCorrectionEntry = {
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
        // this.userPermission = Config.getPermission();
        this.isAccountsManager = AuthorizedUser.isAccountsManager(this.user) || AuthorizedUser.isItLogin(this.user);
        this.loadBillDetails();
    }
    loadBillDetails() {
        this.BillDetails = [];
        if (Library.isNullOrEmpty(this.BillCode))
            return;
        this.billService.getBillReport(this.BillCode)
            .subscribe(data => this.setBillDetails(data), error => AlertMessage.setErrorMessage(error));
    }
    setBillDetails(data) {
        console.log(data);
        this.Bill = data['Bill'];
        this.BillDetails = data['BillDetails'];
        this.Supplier = data['Supplier'];
        this.calculateBillTotal();
    }
    calculateBillTotal() {
        this.billcalculation = {
            'totalBillAmount': 0,
            'totalVATAmount': 0,
            'totalDiscount': 0,
            'Total': 0,
            'GrandTotal': 0,
            'NetTotal': 0,
        };
        for (let item of this.BillDetails) {
            this.billcalculation.totalBillAmount += Library.valueDouble(item['BillAmount']);
            this.billcalculation.totalVATAmount += Library.valueDouble(item['VatAmt']);
            this.billcalculation.totalDiscount += Library.valueDouble(0);
        }
        this.billcalculation.Total = Library.valueDouble(this.billcalculation.totalBillAmount) + Library.valueDouble(this.billcalculation.totalVATAmount) - Library.valueDouble(this.billcalculation.totalDiscount);
        this.billcalculation.GrandTotal = Library.valueDouble(this.billcalculation.Total) + Library.valueDouble(this.Bill.CarryingCharge) + Library.valueDouble(this.Bill.LoadingCharge) + Library.valueDouble(this.Bill.OtherCharge);
        this.billcalculation.NetTotal = Library.valueDouble(this.billcalculation.GrandTotal) - Library.valueDouble(this.Bill.AdvancePaid);
    }
    closePanel() {
        AlertMessage.ClosePanelCode = "BR";
    }
    // REQUEST for correction
    loadRequestForCorrectionPanel() {
        AlertMessage.clear();
        this.isRequestForCorrection = true;
        this.requestForCorrectionEntry = {
            ID: 0,
            Code: "",
            Data: [],
            EmployeeCode: "",
            Remarks: "",
        };
        this.requestForCorrectionEntry.Code = this.BillCode;
        this.requestForCorrectionEntry.EmployeeCode = this.user.employeeid;
        setTimeout("scrollAt('', 0)", 500);
    }
    RequestForCorrection() {
        if (Library.isNullOrEmpty(this.requestForCorrectionEntry.Remarks)) {
            AlertMessage.Warning = "Please provide reason";
            return;
        }
        this.billService.requestForCorrectionBill(this.requestForCorrectionEntry.Code, this.requestForCorrectionEntry.EmployeeCode, this.requestForCorrectionEntry.Remarks)
            .subscribe(response => this.setRequestForCorrectionSuccess(), error => AlertMessage.setErrorMessage(error));
    }
    setRequestForCorrectionSuccess() {
        AlertMessage.setSuccessMessage("Request Successful.");
        this.isRequestForCorrection = false;
        setTimeout(() => {
            AlertMessage.clear();
            this.requestForCorrectionEntry = {
                ID: 0,
                Code: "",
                Data: [],
                EmployeeCode: "",
                Remarks: "",
            };
            this.closePanel();
        }, 1000);
    }
};
__decorate([
    Input(),
    __metadata("design:type", String)
], BillReport.prototype, "BillCode", void 0);
BillReport = __decorate([
    Component({
        selector: 'BillReport',
        templateUrl: 'BillReport.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, SharedComponentServiceService, InventoryService, MaterialService, BillService])
], BillReport);
export { BillReport };
//# sourceMappingURL=BillReport.js.map