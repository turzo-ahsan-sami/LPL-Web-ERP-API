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
//Service
import { UserService } from '../../../services/user.service';
import { BillService } from "../../../services/bill.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let JournalVoucher = class JournalVoucher {
    constructor(authGuard, userService, billService) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.billService = billService;
        this.VoucherID = "";
        // Journal Voucher
        this.selectedBillforJV = null;
        this.JournalVoucherDetails = [];
        this.isJVDetails = false;
        this.IsCreateJournalVoucher = false;
    }
    ngOnInit() {
        setTimeout("showLoader()", 100);
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.loadJournalVoucher(this.VoucherID);
        setTimeout("initJS()", 100);
    }
    loadJournalVoucher(voucherCode) {
        AlertMessage.clear();
        this.JournalVoucherDetails = [];
        this.isJVDetails = false;
        this.IsCreateJournalVoucher = false;
        if (Library.isNullOrEmpty(voucherCode)) {
            AlertMessage.Warning = "Voucher has not been created";
            return;
        }
        this.billService.getJournalVoucherReport(voucherCode)
            .subscribe(data => this.setJournalVoucher(data), error => AlertMessage.setErrorMessage(error));
    }
    setJournalVoucher(data) {
        AlertMessage.clear();
        this.JournalVoucherDetails = data;
        this.isJVDetails = true;
        setTimeout("calculateTableTotal('tblVoucherDetails')", 100);
        setTimeout("calculateTableTotal('tblGRNTransaction')", 100);
        setTimeout("calculateTableTotal('tblBILLTransaction')", 100);
        setTimeout("calculateTableTotal('tblVATTransaction')", 100);
        if (Library.getLength(this.JournalVoucherDetails['BillTransaction']) == 0)
            return;
        this.JournalVoucherDetails['VoucherMaster']['Amount'] = 0;
        this.JournalVoucherDetails['BillTransaction'].forEach(item => {
            this.JournalVoucherDetails['VoucherMaster']['Amount'] += Library.valueInt(item['Credit']);
        });
    }
    closePanel() {
        AlertMessage.ClosePanelCode = "JV";
    }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
};
__decorate([
    Input(),
    __metadata("design:type", String)
], JournalVoucher.prototype, "VoucherID", void 0);
JournalVoucher = __decorate([
    Component({
        selector: 'JournalVoucher',
        templateUrl: 'JournalVoucher.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, BillService])
], JournalVoucher);
export { JournalVoucher };
//# sourceMappingURL=JournalVoucher.js.map