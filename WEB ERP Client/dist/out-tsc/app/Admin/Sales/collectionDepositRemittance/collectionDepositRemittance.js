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
import { FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
//Service
import { UserService } from '../../../services/user.service';
import { SalesReportService } from '../../../services/salesReport.service';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let CollectionDepositRemittance = class CollectionDepositRemittance {
    constructor(fb, authGuard, userService, remittanceService, router) {
        this.fb = fb;
        this.authGuard = authGuard;
        this.userService = userService;
        this.remittanceService = remittanceService;
        this.router = router;
        this.showOffice = false;
        this.dmo = "";
        this.selectedLocation = "";
        this.locations = [];
        this.dateFrom = "";
        this.dateTo = "";
        this.activeAllTAB = "active";
        this.activeApprovedTAB = "";
        this.activePendingTAB = "";
        this.allCollection = [];
        this.filteredCollection = [];
        this.remittanceCollection = [];
        this.totalCollAmount = 0;
        this.totalDepoAmount = 0;
    }
    ngOnInit() {
        this.user = this.userService.getLoggedUser();
        this.loadLocation();
        this.selectedLocation = 'ALL';
        $('#datepicker').val(moment().subtract(7, 'days').format('L'));
        $('#datepicker2').val(moment().format('L'));
        this.dateFrom = Library.getDatePart($('#datepicker').val(), 0);
        this.dateTo = Library.getDatePart($('#datepicker2').val(), 0);
        this.activeAllTAB = "active";
        this.activeApprovedTAB = "";
        this.activePendingTAB = "";
        this.allCollection = [];
        this.filteredCollection = [];
        this.remittanceCollection = [];
        this.totalCollAmount = 0;
        this.totalDepoAmount = 0;
        var _loc = this.user.usercode.split("_");
        this.dmo = this.user.locationcode;
        var _dmo = _loc[1];
        if (_dmo == null) {
            this.showOffice = true;
            this.loadLocation();
            this.getRemittanceCollection(1);
        }
        else {
            this.getRemittanceCollection(0);
        }
    }
    ///////////////////////////////////////////////////////////////////////////////////
    loadLocation() {
        this.userService.getLocationList()
            .subscribe(data => this.locations = (data), error => AlertMessage.Error = error);
    }
    ///////////////////////////////////////////////////////////////////////////////////
    getRemittanceCollection(status) {
        this.remittanceService.getRemittanceCollection()
            .subscribe(data => this.setRemittanceCollection(data, status), error => AlertMessage.Error = error);
    }
    ///////////////////////////////////////////////////////////////////////////////////
    setRemittanceCollection(data, status) {
        this.allCollection = [];
        this.filteredCollection = [];
        this.remittanceCollection = [];
        this.allCollection = JSON.parse(JSON.stringify(data));
        this.filteredCollection = JSON.parse(JSON.stringify(data));
        this.remittanceCollection = JSON.parse(JSON.stringify(data));
        if (status == 1) {
            this.filteredCollection = JSON.parse(JSON.stringify(this.filteredCollection));
        }
        else if (status == 0) {
            this.filteredCollection = JSON.parse(JSON.stringify(this.filteredCollection.filter(r => r.DepotID === this.dmo)));
        }
        this.remittanceCollection = JSON.parse(JSON.stringify(this.filteredCollection));
        this.mergeSameCollection();
        this.calcualteTotal();
    }
    calcualteTotal() {
        this.totalCollAmount = this.totalDepoAmount = 0;
        for (var x = 0; x < this.remittanceCollection.length; x++) {
            this.totalCollAmount += Library.valueInt(this.remittanceCollection[x].collectionAmt);
            this.totalDepoAmount += Library.valueInt(this.remittanceCollection[x].DepositAmount);
        }
    }
    // Load tab()
    loadTab(tabname) {
        this.dateFrom = Library.getDatePart($('#datepicker').val(), 0);
        this.dateTo = Library.getDatePart($('#datepicker2').val(), 0);
        this.filteredCollection = JSON.parse(JSON.stringify(this.allCollection));
        if (tabname == 'all') {
            this.activeAllTAB = "active";
            this.activeApprovedTAB = "";
            this.activePendingTAB = "";
            this.filteredCollection = JSON.parse(JSON.stringify(this.allCollection));
        }
        else if (tabname == 'approved') {
            this.activeAllTAB = "";
            this.activeApprovedTAB = "active";
            this.activePendingTAB = "";
            this.filteredCollection = JSON.parse(JSON.stringify(this.filteredCollection.filter(r => (r.RemitanceConfirmed === true))));
        }
        else if (tabname == 'pending') {
            this.activeAllTAB = "";
            this.activeApprovedTAB = "";
            this.activePendingTAB = "active";
            this.filteredCollection = JSON.parse(JSON.stringify(this.filteredCollection.filter(r => (r.RemitanceConfirmed != true))));
        }
        if (this.selectedLocation != 'ALL') {
            this.filteredCollection = JSON.parse(JSON.stringify(this.filteredCollection.filter(r => (r.DepotID === this.selectedLocation))));
        }
        this.filteredCollection = JSON.parse(JSON.stringify(this.filteredCollection.filter(r => (r.ReceivedDate.substring(0, 10) >= this.dateFrom) &&
            (r.ReceivedDate.substring(0, 10) <= this.dateTo))));
        this.remittanceCollection = JSON.parse(JSON.stringify(this.filteredCollection));
        this.mergeSameCollection();
        this.calcualteTotal();
    }
    // End of load tab()
    mergeSameCollection() {
        var ReceivedDate = "";
        var DepotID = "";
        var PaymentMode = "";
        for (var x = 0; x < this.remittanceCollection.length; x++) {
            if (this.remittanceCollection[x]['ReceivedDate'] != ReceivedDate || this.remittanceCollection[x]['DepotID'] != DepotID || this.remittanceCollection[x]['PaymentMode'] != PaymentMode) {
                ReceivedDate = this.remittanceCollection[x]['ReceivedDate'];
                DepotID = this.remittanceCollection[x]['DepotID'];
                PaymentMode = this.remittanceCollection[x]['PaymentMode'];
            }
            else {
                this.remittanceCollection[x]['ReceivedDate'] = '';
                this.remittanceCollection[x]['DepotID'] = '';
                this.remittanceCollection[x]['PaymentMode'] = '';
                this.remittanceCollection[x]['collectionAmt'] = '';
                this.remittanceCollection[x]['BankName'] = '';
                this.remittanceCollection[x]['DepositDate'] = '';
                this.remittanceCollection[x]['DepositType'] = '';
            }
        }
    }
    loadReport() {
        this.dateFrom = Library.getDatePart($('#datepicker').val(), 0);
        this.dateTo = Library.getDatePart($('#datepicker2').val(), 0);
        this.filteredCollection = JSON.parse(JSON.stringify(this.allCollection));
        if (this.selectedLocation === 'ALL') {
            this.filteredCollection = JSON.parse(JSON.stringify(this.allCollection));
            if (this.activeAllTAB == 'active') {
                this.filteredCollection = JSON.parse(JSON.stringify(this.allCollection));
            }
            else if (this.activeApprovedTAB == 'active') {
                this.filteredCollection = JSON.parse(JSON.stringify(this.filteredCollection.filter(r => (r.RemitanceConfirmed === true))));
            }
            else if (this.activePendingTAB == 'active') {
                this.filteredCollection = JSON.parse(JSON.stringify(this.filteredCollection.filter(r => (r.RemitanceConfirmed != true))));
            }
            this.filteredCollection = JSON.parse(JSON.stringify(this.filteredCollection.filter(r => (r.ReceivedDate.substring(0, 10) >= this.dateFrom) &&
                (r.ReceivedDate.substring(0, 10) <= this.dateTo))));
        }
        else if (this.selectedLocation != 'ALL') {
            this.filteredCollection = JSON.parse(JSON.stringify(this.allCollection));
            if (this.activeAllTAB == 'active') {
                this.filteredCollection = JSON.parse(JSON.stringify(this.allCollection));
            }
            else if (this.activeApprovedTAB == 'active') {
                this.filteredCollection = JSON.parse(JSON.stringify(this.filteredCollection.filter(r => (r.RemitanceConfirmed === true))));
            }
            else if (this.activePendingTAB == 'active') {
                this.filteredCollection = JSON.parse(JSON.stringify(this.filteredCollection.filter(r => (r.RemitanceConfirmed != true))));
            }
            this.filteredCollection = JSON.parse(JSON.stringify(this.filteredCollection.filter(r => (r.ReceivedDate.substring(0, 10) >= this.dateFrom) &&
                (r.ReceivedDate.substring(0, 10) <= this.dateTo))));
            this.filteredCollection = JSON.parse(JSON.stringify(this.filteredCollection.filter(r => (r.DepotID === this.selectedLocation))));
        }
        this.remittanceCollection = JSON.parse(JSON.stringify(this.filteredCollection));
        this.mergeSameCollection();
        this.calcualteTotal();
    }
    ////////////////////////////////////////////
    sortRemittances(filedName) {
        this.remittanceCollection = Library.sortArray(this.remittanceCollection, filedName);
    }
}; // End of main
CollectionDepositRemittance = __decorate([
    Component({
        templateUrl: 'collectionDepositRemittance.html'
    }),
    __metadata("design:paramtypes", [FormBuilder,
        AuthGuard,
        UserService,
        SalesReportService,
        Router])
], CollectionDepositRemittance);
export { CollectionDepositRemittance };
//# sourceMappingURL=collectionDepositRemittance.js.map