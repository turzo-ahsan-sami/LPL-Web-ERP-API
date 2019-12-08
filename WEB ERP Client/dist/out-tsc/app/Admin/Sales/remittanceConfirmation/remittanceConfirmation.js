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
import { Library } from "../../../library/library";
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";
//Service
import { UserService } from '../../../services/user.service';
import { SalesReportService } from '../../../services/salesReport.service';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let RemittanceConfirmation = class RemittanceConfirmation {
    constructor(authGuard, userService, remittanceService) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.remittanceService = remittanceService;
        this.selectedLocation = "ALL";
        this.totalInstrumentAmountPending = 0;
        this.totalInstrumentAmountApproved = 0;
        this.selectedTab = 0;
        this.searchText = "";
        this.currentDate = moment().format('YYYY-DD-MM');
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.selectedLocation = "ALL";
        this.clear();
        this.loadLocations();
        setTimeout(() => { this.getPendingRemittances(); }, 100);
        setTimeout("initJS()", 100);
    }
    getDatePickerValues(e, status) {
        (status == 1) ? this.fromDate = e : this.toDate = e;
        if (Library.isNullOrEmpty(this.fromDate) || Library.isNullOrEmpty(this.toDate))
            return;
        this.loadRemittancesByDate();
    }
    clear() {
        AlertMessage.clear();
        this.PendingRemittances = [];
        this.filteredPendingRemittances = [];
        this.ApprovedRemittances = [];
        this.filteredApprovedRemittances = [];
    }
    loadLocations() {
        AlertMessage.clear();
        this.userService.getLocationList()
            .subscribe(data => this.setLocations(data), error => AlertMessage.setErrorMessage(error));
    }
    setLocations(data) {
        this.locations = (data);
    }
    // Pending Remittances
    getPendingRemittances() {
        this.clear();
        this.selectedTab = 0;
        this.remittanceService.getPendingremittance()
            .subscribe(data => this.setPendingRemittances(data), error => AlertMessage.setErrorMessage(error));
    }
    setPendingRemittances(data) {
        this.PendingRemittances = JSON.parse(JSON.stringify(data));
        this.filteredPendingRemittances = JSON.parse(JSON.stringify(data));
        this.filterPendingRemittances();
    }
    calculateTotalPendingRemittances() {
        this.totalInstrumentAmountPending = Common.calculateTotal(this.filteredPendingRemittances, 'InstrumentAmount');
    }
    // Approved Remittances
    getApprovedRemittances() {
        this.clear();
        this.selectedTab = 1;
        // this.fromDate = Library.getDatePart($('#datepicker').val(), 0);
        // this.toDate = Library.getDatePart($('#datepicker2').val(), 0);
        this.remittanceService.getremittanceApproved(this.fromDate, this.toDate)
            .subscribe(data => this.setApprovedRemittances(data), error => AlertMessage.setErrorMessage(error));
    }
    setApprovedRemittances(data) {
        this.ApprovedRemittances = JSON.parse(JSON.stringify(data));
        this.filteredApprovedRemittances = JSON.parse(JSON.stringify(data));
        this.filterApprovedRemittances();
    }
    calculateTotalApprovedRemittances() {
        this.totalInstrumentAmountApproved = Common.calculateTotal(this.filteredApprovedRemittances, 'InstrumentAmount');
    }
    // Filter
    loadRemittancesByDate() {
        // this.fromDate = Library.getDatePart($('#datepicker').val(), 0);
        // this.toDate = Library.getDatePart($('#datepicker2').val(), 0);
        if (this.selectedTab == 0)
            this.filterPendingRemittances();
        else if (this.selectedTab == 1)
            this.getApprovedRemittances();
    }
    loadRemittancesByLocation() {
        this.filterRemittances();
    }
    filterRemittances() {
        if (this.selectedTab == 0)
            this.filterPendingRemittances();
        else if (this.selectedTab == 1)
            this.filterApprovedRemittances();
    }
    filterPendingRemittances() {
        this.filteredPendingRemittances = JSON.parse(JSON.stringify(this.PendingRemittances));
        if (this.selectedLocation != "ALL") {
            this.filteredPendingRemittances = JSON.parse(JSON.stringify(this.PendingRemittances.filter(r => r.Location == this.selectedLocation)));
        }
        setTimeout(() => { this.calculateTotalPendingRemittances(); }, 100);
    }
    filterApprovedRemittances() {
        this.filteredApprovedRemittances = JSON.parse(JSON.stringify(this.ApprovedRemittances));
        if (this.selectedLocation != "ALL") {
            this.filteredApprovedRemittances = JSON.parse(JSON.stringify(this.ApprovedRemittances.filter(r => (r.Location == this.selectedLocation))));
        }
        this.filteredApprovedRemittances = JSON.parse(JSON.stringify(this.filteredApprovedRemittances.filter(r => ((r.DepositDate.substring(0, 10) >= this.fromDate)
            &&
                (r.DepositDate.substring(0, 10) <= this.toDate)))));
        setTimeout(() => { this.calculateTotalApprovedRemittances(); }, 100);
    }
    // Approve Pending Remittances
    isApproved(indx) {
        this.filteredPendingRemittances[indx].RemittanceConfirmed = !this.filteredPendingRemittances[indx].RemittanceConfirmed;
    }
    approveRemittance() {
        if (Library.getLength(this.filteredPendingRemittances) == 0)
            return;
        var log = [];
        for (let remittance of this.filteredPendingRemittances) {
            if (remittance.RemittanceConfirmed) {
                if (Library.isNullOrEmpty(remittance.VoucherDate))
                    remittance.VoucherDate = moment().format('L');
                var item = {
                    DepositID: remittance.DepositID,
                    SerialNumber: remittance.SLNo,
                    DepositSlipNumber: remittance.DepositSlipNumber,
                    VoucherDate: Library.convertToMySqlDate(remittance.VoucherDate),
                    ConfirmationRemarks: remittance.ConfirmationRemarks
                };
                log.push(item);
            }
        }
        var data = Library.encode(log);
        this.remittanceService.approveRemittance(data, this.user['employeeid'])
            .subscribe(response => this.setSaveSuccess(), error => AlertMessage.setErrorMessage(error));
    }
    setSaveSuccess() {
        AlertMessage.setSuccessMessage();
        setTimeout(() => {
            AlertMessage.clear();
            this.getPendingRemittances();
        }, 1000);
    }
    setSearch() {
        if (this.selectedTab == 0) {
            this.filteredPendingRemittances = Common.SearchFilter(this.PendingRemittances, this.searchText);
            this.calculateTotalPendingRemittances();
        }
        else if (this.selectedTab == 1) {
            this.filteredApprovedRemittances = Common.SearchFilter(this.ApprovedRemittances, this.searchText);
            this.calculateTotalApprovedRemittances();
        }
    }
}; // End of main controller
RemittanceConfirmation = __decorate([
    Component({
        templateUrl: 'remittanceConfirmation.html'
    }),
    __metadata("design:paramtypes", [AuthGuard,
        UserService,
        SalesReportService])
], RemittanceConfirmation);
export { RemittanceConfirmation };
//# sourceMappingURL=remittanceConfirmation.js.map