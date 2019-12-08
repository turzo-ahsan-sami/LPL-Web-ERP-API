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
import { SalesService } from '../../../services/Sales.service';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
import { Common } from '../../../library/common';
let SalesDueReport = class SalesDueReport {
    constructor(authGuard, userService, salesService) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.salesService = salesService;
        this.dueList = [];
        this.dueListTemp = [];
        this.totalAmountDue = 0;
        this.totalCashDue = 0;
        this.totalCreditDue = 0;
        this.totalOverDueAmount = 0;
        this.isDepot = 0; // 0 : depotsduelist 2: regionsduelist
        this.location = 'ALL';
        this.dueDetailsList = [];
        this.dueDetailsListFilter = [];
        this.length = [0, 0, 0, 0];
        this.active = ["active", "", "", ""];
        this.totalSAmount = 0;
        this.totalAmountPaid = 0;
        this.totalReturnValue = 0;
        this.totalAmountDueDetails = 0;
        this.isActiveDepot = "active";
        this.isActiveRegion = "";
        this.rightPanel = false;
        this.clickAmt = 0;
        this.clickOverdue = 0;
        // constructor
    }
    ngOnInit() {
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.rightPanel = false;
        this.dueList = [];
        this.dueListTemp = [];
        this.totalAmountDue = 0;
        this.totalOverDueAmount = 0;
        this.isDepot = 1;
        this.isActiveDepot = "active";
        this.isActiveRegion = "";
        // this.fromDate = moment().subtract(1,'year').startOf('year').format(Common.SQLDateFormat);
        this.fromDate = "2013-01-01";
        this.toDate = moment().format(Common.SQLDateFormat);
        this.getDueReport('depot');
    }
    // END of ngOnInit //
    displayTab(tabNo) {
        this.rightPanel = false;
        this.dueList = null;
        this.totalAmountDue = 0;
        this.totalCashDue = 0;
        this.totalCreditDue = 0;
        this.totalOverDueAmount = 0;
        this.isDepot = tabNo;
        if (this.isDepot == 1) {
            this.isActiveDepot = "active";
            this.isActiveRegion = "";
            this.getDueReport('depot');
        }
        else if (this.isDepot == 2) {
            this.isActiveDepot = "";
            this.isActiveRegion = "active";
            this.getDueReport('region');
        }
    }
    loadReportbyDate() {
        this.rightPanel = false;
        this.dueList = [];
        this.totalAmountDue = 0;
        this.totalCashDue = 0;
        this.totalCreditDue = 0;
        this.totalOverDueAmount = 0;
        if (this.isDepot == 1)
            this.getDueReport('depot');
        else if (this.isDepot == 2)
            this.getDueReport('region');
    }
    getDueReport(locationlevel) {
        AlertMessage.clear();
        this.salesService.getDueList(locationlevel, this.fromDate, this.toDate)
            .subscribe(data => this.setDueReport(data), error => AlertMessage.Error = error);
    }
    setDueReport(data) {
        this.totalAmountDue = 0;
        this.totalOverDueAmount = 0;
        this.totalCashDue = 0;
        this.totalCreditDue = 0;
        this.dueListTemp = data;
        if (this.user.locationlevel == 'RM' || this.user.locationlevel == 'AM') {
            if (this.isDepot == 1)
                this.dueList = this.dueListTemp.filter(r => (r.DepotID == this.user['depotcode']));
            else if (this.isDepot == 2)
                this.dueList = this.dueListTemp.filter(r => (r.RegionID == this.user['locationcode']));
        }
        else {
            this.dueList = this.dueListTemp;
        }
        for (var x = 0; x < this.dueList.length; x++) {
            this.totalAmountDue += this.dueList[x].AmountDue;
            this.totalCashDue += this.dueList[x].CashDue;
            this.totalCreditDue += this.dueList[x].CreditDueAmount;
            this.totalOverDueAmount += this.dueList[x].CreditOverDueAmount;
        }
    }
    //////////	Right Panel ////////////////
    loadDueDetails(location, locationname, indx) {
        AlertMessage.clear();
        this.rightPanel = true;
        this.length = [0, 0, 0, 0];
        this.active = ["active", "", "", ""];
        this.dueDetailsList = null;
        this.dueDetailsListFilter = null;
        this.totalSAmount = 0;
        this.totalAmountPaid = 0;
        this.totalReturnValue = 0;
        this.totalAmountDueDetails = 0;
        this.location = location;
        this.locationname = locationname;
        if (indx == 1)
            this.getDueDetails('depot', this.location);
        if (indx == 2)
            this.getDueDetails('region', this.location);
    }
    getDueDetails(locationlevel, locationid) {
        this.salesService.getDueDetails(locationlevel, locationid, this.fromDate, this.toDate)
            .subscribe(data => this.loadDueDetailsList(data), error => AlertMessage.Error = error);
    }
    loadDueDetailsList(data) {
        this.length = [0, 0, 0, 0];
        this.active = ["active", "", "", ""];
        this.dueDetailsList = data;
        this.dueDetailsListFilter = data;
        this.length[0] = this.dueDetailsList.length;
        this.totalSAmount = 0;
        this.totalAmountPaid = 0;
        this.totalReturnValue = 0;
        this.totalAmountDueDetails = 0;
        for (var x = 0; x < this.dueDetailsList.length; x++) {
            this.totalSAmount += this.dueDetailsList[x].SAmount;
            this.totalAmountPaid += this.dueDetailsList[x].AmountPaid;
            this.totalReturnValue += this.dueDetailsList[x].ReturnValue;
            this.totalAmountDueDetails += this.dueDetailsList[x].AmountDue;
        }
    }
    dueDetailTab(tabNo) {
        if (tabNo == 1) {
            this.dueDetailsList = this.dueDetailsListFilter;
            this.length[0] = this.dueDetailsList.length;
            this.active = ["active", "", "", ""];
        }
        else if (tabNo == 2) {
            this.dueDetailsList = this.dueDetailsListFilter.filter(r => r.InvoiceType == "Cash");
            this.length[1] = this.dueDetailsList.length;
            this.active = ["", "active", "", ""];
        }
        else if (tabNo == 3) {
            this.dueDetailsList = this.dueDetailsListFilter.filter(r => (r.InvoiceType == "Credit" || r.InvoiceType == "Short Term Credit"));
            this.length[2] = this.dueDetailsList.length;
            this.active = ["", "", "active", ""];
        }
        else if (tabNo == 4) {
            this.dueDetailsList = this.dueDetailsListFilter.filter(r => (r.OverdueAge > 0));
            this.length[3] = this.dueDetailsList.length;
            this.active = ["", "", "", "active"];
        }
        this.totalSAmount = 0;
        this.totalAmountPaid = 0;
        this.totalReturnValue = 0;
        this.totalAmountDueDetails = 0;
        for (var x = 0; x < this.dueDetailsList.length; x++) {
            this.totalSAmount += this.dueDetailsList[x].SAmount;
            this.totalAmountPaid += this.dueDetailsList[x].AmountPaid;
            this.totalReturnValue += this.dueDetailsList[x].ReturnValue;
            this.totalAmountDueDetails += this.dueDetailsList[x].AmountDue;
        }
    }
    // SORTING
    sortData(Data, fieldName) {
        Data = Library.sortArray(Data, fieldName);
    }
};
SalesDueReport = __decorate([
    Component({
        templateUrl: 'salesDueReport.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, SalesService])
], SalesDueReport);
export { SalesDueReport };
// END of SALES_DUE_REPORT
//# sourceMappingURL=salesDueReport.js.map