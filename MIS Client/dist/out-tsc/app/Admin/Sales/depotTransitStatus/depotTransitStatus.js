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
import { AlertMessage } from "../../../library/AlertMessage";
//Service
import { UserService } from '../../../services/user.service';
import { SalesReportService } from '../../../services/salesReport.service';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let DepotTransitStatus = class DepotTransitStatus {
    constructor(userService, salesService, authGuard) {
        this.userService = userService;
        this.salesService = salesService;
        this.authGuard = authGuard;
        this.totalAmount = 0;
        this.totalInvoice = 0;
        this.totalAllocation = 0;
        this.totalCashInvoice = 0;
        this.totalCashInvoiceValue = 0;
        this.totalCreditInvoice = 0;
        this.totalCreditInvoiceValue = 0;
    }
    ngOnInit() {
        setTimeout("showLoader()", 100);
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.loadLocation();
        this.loadDepotTransitStatusPending();
        setTimeout("initJS()", 100);
        setTimeout("hideLoader()", 100);
    }
    loadDepotTransitStatusPending() {
        this.AllDepotTransits = this.filteredDepotTransits = null;
        this.salesService.getDeportTransitStatusPending()
            .subscribe(data => this.setReport(data), error => AlertMessage.Error = error);
    }
    setReport(data) {
        this.totalAllocation = 0;
        this.totalInvoice = 0;
        this.totalAmount = 0;
        this.totalCashInvoice = 0;
        this.totalCashInvoiceValue = 0;
        this.totalCreditInvoice = 0;
        this.totalCreditInvoiceValue = 0;
        for (var x = 0; x < data.length; x++) {
            this.totalAllocation += Library.valueDouble(data[x].NoOfAllocation);
            this.totalInvoice += Library.valueDouble(data[x].NoOfInvoice);
            this.totalAmount += Library.valueDouble(data[x].TransitAmount);
            this.totalCashInvoice += Library.valueDouble(data[x].NoOfCashInvoice);
            this.totalCashInvoiceValue += Library.valueDouble(data[x].CashInvoiceValue);
            this.totalCreditInvoice += Library.valueDouble(data[x].NoOfCreditInvoice);
            this.totalCreditInvoiceValue += Library.valueDouble(data[x].CreditInvoiceValue);
        }
        this.AllDepotTransits = this.filteredDepotTransits = data;
        setTimeout("initJS()", 100);
        // setTimeout("calculateData()",200);
    }
    showTerritoryReport(index) {
        this.filteredDepotTransits[index].IsOpen = !this.filteredDepotTransits[index].IsOpen;
        // console.log(this.depotTransits[index].IsOpen);
    }
    loadLocation() {
        this.userService.getLocationList()
            .subscribe(data => this.locations = (data), error => AlertMessage.Error = error);
    }
    showFilterReport() {
        if (this.selectedLocationId != "ALL")
            this.filteredDepotTransits = this.AllDepotTransits.filter(d => d.DepotID == this.selectedLocationId);
        else
            this.filteredDepotTransits = this.AllDepotTransits;
        this.totalAllocation = 0;
        this.totalInvoice = 0;
        this.totalAmount = 0;
        this.totalCashInvoice = 0;
        this.totalCashInvoiceValue = 0;
        this.totalCreditInvoice = 0;
        this.totalCreditInvoiceValue = 0;
        for (var x = 0; x < this.filteredDepotTransits.length; x++) {
            this.totalAllocation += Library.valueDouble(this.filteredDepotTransits[x].NoOfAllocation);
            this.totalInvoice += Library.valueDouble(this.filteredDepotTransits[x].NoOfInvoice);
            this.totalAmount += Library.valueDouble(this.filteredDepotTransits[x].TransitAmount);
            this.totalCashInvoice += Library.valueDouble(this.filteredDepotTransits[x].NoOfCashInvoice);
            this.totalCashInvoiceValue += Library.valueDouble(this.filteredDepotTransits[x].CashInvoiceValue);
            this.totalCreditInvoice += Library.valueDouble(this.filteredDepotTransits[x].NoOfCreditInvoice);
            this.totalCreditInvoiceValue += Library.valueDouble(this.filteredDepotTransits[x].CreditInvoiceValue);
        }
    }
};
DepotTransitStatus = __decorate([
    Component({
        templateUrl: 'depotTransitStatus.html'
    }),
    __metadata("design:paramtypes", [UserService, SalesReportService, AuthGuard])
], DepotTransitStatus);
export { DepotTransitStatus };
//# sourceMappingURL=depotTransitStatus.js.map