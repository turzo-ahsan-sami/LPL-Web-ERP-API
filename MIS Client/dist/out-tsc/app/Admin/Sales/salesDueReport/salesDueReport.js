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
import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";
//Service
import { UserService } from '../../../services/user.service';
import { SalesService } from '../../../services/Sales.service';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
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
        this.fromDate = "0";
        this.toDate = "0";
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
        // Filter
        this.AMList = [];
        this.selectedAM = "";
        this.TerritoryList = [];
        this.selectedTerritory = "";
        this.AllData = [];
        this.userPermission = null;
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
    }
    ngOnInit() {
        // this.user = this.userService.getLoggedUser();
        // this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.rightPanel = false;
        this.dueList = [];
        this.dueListTemp = [];
        this.totalAmountDue = 0;
        this.totalOverDueAmount = 0;
        this.isDepot = 1;
        this.isActiveDepot = "active";
        this.isActiveRegion = "";
        $('#datepicker').val(moment().subtract(1, 'years').startOf('year').format(Common.SQLDateFormat));
        $('#datepicker2').val(moment().subtract(1, 'day').format(Common.SQLDateFormat));
        this.fromDate = Library.getDatePart($('#datepicker').val(), 0);
        this.toDate = Library.getDatePart($('#datepicker2').val(), 0);
        this.DepotSummary = {
            'Header': null,
            'Report': null
        };
        this.RegionSummary = {
            'Header': null,
            'Report': null
        };
        this.getDueReport('depot');
    }
    // END of ngOnInit //
    ngDoCheck() {
        this.userPermission = Config.getPermission();
    }
    displayTab(tabNo) {
        this.rightPanel = false;
        this.dueList = null;
        this.totalAmountDue = 0;
        this.totalCashDue = 0;
        this.totalCreditDue = 0;
        this.totalOverDueAmount = 0;
        this.isDepot = tabNo;
        if (this.isDepot == 1)
            this.getDueReport('depot');
        else if (this.isDepot == 2)
            this.getDueReport('region');
        else if (this.isDepot == 3)
            this.getDepotDueSummary();
        else if (this.isDepot == 4)
            this.getRegionDueSummary();
        else if (this.isDepot == 5)
            this.getLabaidSalesDue();
    }
    loadReportbyDate() {
        this.rightPanel = false;
        this.dueList = [];
        this.totalAmountDue = 0;
        this.totalCashDue = 0;
        this.totalCreditDue = 0;
        this.totalOverDueAmount = 0;
        this.fromDate = Library.getDatePart($('#datepicker').val(), 0);
        this.toDate = Library.getDatePart($('#datepicker2').val(), 0);
        if (this.isDepot == 1)
            this.getDueReport('depot');
        else if (this.isDepot == 2)
            this.getDueReport('region');
        else if (this.isDepot == 3)
            this.getDepotDueSummary();
        else if (this.isDepot == 4)
            this.getRegionDueSummary();
        else if (this.isDepot == 5)
            this.getLabaidSalesDue();
    }
    getDueReport(locationlevel) {
        setTimeout("showLoader()", 100);
        this.salesService.getDueList(this.user.employeeid, locationlevel, this.fromDate, this.toDate)
            .subscribe(data => this.setDueReport(data), error => AlertMessage.Error = error);
    }
    setDueReport(data) {
        this.totalAmountDue = 0;
        this.totalOverDueAmount = 0;
        this.totalCashDue = 0;
        this.totalCreditDue = 0;
        this.dueListTemp = JSON.parse(JSON.stringify(data));
        if (this.user.locationlevel == 'RM' || this.user.locationlevel == 'AM') {
            if (this.isDepot == 1)
                this.dueList = JSON.parse(JSON.stringify(this.dueListTemp.filter(r => (r.DepotID == this.user['depotcode']))));
            else if (this.isDepot == 2)
                this.dueList = JSON.parse(JSON.stringify(this.dueListTemp.filter(r => (r.RegionID == this.user['locationcode']))));
        }
        else {
            this.dueList = JSON.parse(JSON.stringify(this.dueListTemp));
        }
        for (var x = 0; x < this.dueList.length; x++) {
            this.totalAmountDue += this.dueList[x].AmountDue;
            this.totalCashDue += this.dueList[x].CashDue;
            this.totalCreditDue += this.dueList[x].CreditDueAmount;
            this.totalOverDueAmount += this.dueList[x].CreditOverDueAmount;
        }
    }
    //////////	Right Panel ////////////////
    loadIssueDetails(location, locationname, indx) {
        AlertMessage.clear();
        this.AMList = [];
        this.TerritoryList = [];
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
    // getDepotsDueDetails(location){
    // 	this.salesService.getDueDetails(this.user.employeeid, 'depot', this.fromDate, this.toDate)
    // 	.subscribe(
    // 		data =>  this.loadDueDetailsList(data),
    // 		error => AlertMessage.Error = error
    // 	);
    // }
    getDueDetails(locationlevel, locationid) {
        this.salesService.getDueDetails(locationlevel, locationid, this.fromDate, this.toDate)
            .subscribe(data => this.setDueDetails(data), error => AlertMessage.Error = error);
    }
    setDueDetails(data) {
        this.length = [0, 0, 0, 0];
        this.active = ["active", "", "", ""];
        data.forEach(item => {
            if (!Library.isNullOrEmpty(item['Amid'])) {
                this.AMList.push({
                    'Amid': item['Amid'],
                    'AMName': item['AMName'],
                });
            }
            if (!Library.isNullOrEmpty(item['TerritoryID'])) {
                this.TerritoryList.push({
                    'TerritoryID': item['TerritoryID'],
                    'TerritoryName': item['TerritoryName'],
                });
            }
        });
        this.sortData(this.AMList, 'Amid');
        this.sortData(this.TerritoryList, 'TerritoryID');
        this.AMList = this.removeDuplicates(this.AMList, 'Amid');
        this.TerritoryList = this.removeDuplicates(this.TerritoryList, 'TerritoryID');
        this.AllData = JSON.parse(JSON.stringify(data));
        this.dueDetailsList = JSON.parse(JSON.stringify(data));
        this.dueDetailsListFilter = JSON.parse(JSON.stringify(data));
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
        this.dueDetailsListFilter = JSON.parse(JSON.stringify(this.AllData));
        if (tabNo == 1) {
            this.dueDetailsList = JSON.parse(JSON.stringify(this.dueDetailsListFilter));
            this.length[0] = this.dueDetailsList.length;
            this.active = ["active", "", "", ""];
        }
        else if (tabNo == 2) {
            this.dueDetailsList = JSON.parse(JSON.stringify(this.dueDetailsListFilter.filter(r => r.InvoiceType == "Cash")));
            this.length[1] = this.dueDetailsList.length;
            this.active = ["", "active", "", ""];
        }
        else if (tabNo == 3) {
            this.dueDetailsList = JSON.parse(JSON.stringify(this.dueDetailsListFilter.filter(r => (r.InvoiceType == "Credit" || r.InvoiceType == "Short Term Credit"))));
            this.length[2] = this.dueDetailsList.length;
            this.active = ["", "", "active", ""];
        }
        else if (tabNo == 4) {
            this.dueDetailsList = JSON.parse(JSON.stringify(this.dueDetailsListFilter.filter(r => (r.OverdueAge > 0))));
            this.length[3] = this.dueDetailsList.length;
            this.active = ["", "", "", "active"];
        }
        // this.totalSAmount = 0;
        // this.totalAmountPaid = 0;
        // this.totalReturnValue = 0;
        // this.totalAmountDueDetails = 0;
        // for(var x=0; x<this.dueDetailsList.length; x++){
        // 	this.totalSAmount += this.dueDetailsList[x].SAmount;
        // 	this.totalAmountPaid += this.dueDetailsList[x].AmountPaid;
        // 	this.totalReturnValue += this.dueDetailsList[x].ReturnValue;
        // 	this.totalAmountDueDetails += this.dueDetailsList[x].AmountDue;
        // }
        this.filterData();
    }
    filterByAM(selectedAM) {
        if (Library.isNullOrEmpty(selectedAM))
            return;
        this.selectedAM = selectedAM;
        this.dueDetailsList = JSON.parse(JSON.stringify(this.AllData));
        this.filterData();
    }
    filterByTerritory(selectedTerritory) {
        if (Library.isNullOrEmpty(selectedTerritory))
            return;
        this.selectedTerritory = selectedTerritory;
        this.dueDetailsList = JSON.parse(JSON.stringify(this.AllData));
        this.filterData();
    }
    filterData() {
        if (this.selectedAM == '0' && this.selectedTerritory == '0') {
            this.calculateTotal();
            return;
        }
        ;
        if (!Library.isNullOrEmpty(this.selectedTerritory) && this.selectedTerritory != '0') {
            this.dueDetailsList = this.dueDetailsList.filter(r => r.TerritoryID == this.selectedTerritory);
        }
        if (!Library.isNullOrEmpty(this.selectedAM) && this.selectedAM != '0') {
            this.dueDetailsList = this.dueDetailsList.filter(r => r.Amid == this.selectedAM);
        }
        this.calculateTotal();
    }
    calculateTotal() {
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
    // Sales Due Summary
    getDepotDueSummary() {
        AlertMessage.init();
        this.DepotSummary = [];
        this.salesService.getDepotDueSummary(this.fromDate, this.toDate)
            .subscribe(data => this.setDepotSummary(data), error => AlertMessage.Error = error);
    }
    setDepotSummary(data) {
        this.DepotSummary = data;
        for (let item of this.DepotSummary['Report']) {
            for (let j = 0; j < this.DepotSummary['Header'].length; j++) {
                if (Library.isNuLLorUndefined(item['Month' + (j + 1)]))
                    item['Month' + (j + 1)] = { 'CashDueAmount': 0, 'CreditDueAmount': 0, 'CreditOverDueAmount': 0 };
            }
        }
        setTimeout("calculateTableTotal('tblDepotSummary')", 300);
    }
    getRegionDueSummary() {
        AlertMessage.init();
        this.RegionSummary = [];
        this.salesService.getRegionDueSummary(this.fromDate, this.toDate)
            .subscribe(data => this.setRegionSummary(data), error => AlertMessage.Error = error);
    }
    setRegionSummary(data) {
        this.RegionSummary = data;
        for (let item of this.RegionSummary['Report']) {
            for (let j = 0; j < this.RegionSummary['Header'].length; j++) {
                if (Library.isNuLLorUndefined(item['Month' + (j + 1)]))
                    item['Month' + (j + 1)] = { 'CashDueAmount': 0, 'CreditDueAmount': 0, 'CreditOverDueAmount': 0 };
            }
        }
        setTimeout("calculateTableTotal('tblRegionSummary')", 300);
    }
    getLabaidSalesDue() {
        AlertMessage.init();
        this.LabaidSalesDue = [];
        this.salesService.getLabaidSalesDue(this.fromDate, this.toDate)
            .subscribe(data => this.setLabaidSalesDue(data), error => AlertMessage.Error = error);
    }
    setLabaidSalesDue(data) {
        this.LabaidSalesDue = data;
        for (let item of this.LabaidSalesDue['Report']) {
            for (let j = 0; j < this.LabaidSalesDue['Header'].length; j++) {
                if (Library.isNuLLorUndefined(item['Month' + (j + 1)]))
                    item['Month' + (j + 1)] = { 'Amount': 0 };
            }
        }
        setTimeout("calculateTableTotal('tblLabaidSummary')", 200);
    }
    // SORTING
    sortData(Data, fieldName) {
        Data = Library.sortArray(Data, fieldName);
    }
    removeDuplicates(arr, property) {
        return arr.filter((item, position, filtered) => filtered.map(r => r[property]).indexOf(item[property]) === position);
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