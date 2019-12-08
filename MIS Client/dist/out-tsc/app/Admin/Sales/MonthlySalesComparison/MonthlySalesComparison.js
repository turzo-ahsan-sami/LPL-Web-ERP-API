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
import { Router, ActivatedRoute } from '@angular/router';
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
//Service
import { UserService } from '../../../services/user.service';
import { SalesService } from '../../../services/Sales.service';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let MonthlySalesComparison = class MonthlySalesComparison {
    constructor(fb, authGuard, userService, salesService, router, route) {
        this.fb = fb;
        this.authGuard = authGuard;
        this.userService = userService;
        this.salesService = salesService;
        this.router = router;
        this.route = route;
        this.fromDate = "";
        this.toDate = "";
        this.minimumACHPercent = 50;
        this.monthlySalesComparison = [];
        this.oaMonthlySalesComparison = [];
        this.zoneMonthlySalesComparison = [];
        this.regionMonthlySalesComparison = [];
        this.areaMonthlySalesComparison = [];
        this.territoryMonthlySalesComparison = [];
    }
    ngOnInit() {
        AlertMessage.Message = "";
        AlertMessage.Error = "";
        this.employeeID = "";
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.employeeID = this.user['employeeid'];
        var today = new Date();
        $('#DateRange').val(moment(today).startOf('year').format('L') + " - " + moment(today).format('L'));
        this.fromDate = Library.getDatePart($('#DateRange').val(), 0);
        this.toDate = Library.getDatePart($('#DateRange').val(), 1);
        this.getMonthlySalesComparisonData();
        setTimeout(() => { this.getYearEndSale(); }, 2000);
    }
    //////////////////////////////////////////////////////////
    getMonthlySalesComparisonData() {
        setTimeout("showLoader()", 100);
        this.monthlySalesComparison = [];
        this.oaMonthlySalesComparison = [];
        this.zoneMonthlySalesComparison = [];
        this.regionMonthlySalesComparison = [];
        this.areaMonthlySalesComparison = [];
        this.territoryMonthlySalesComparison = [];
        this.fromDate = Library.getDatePart($('#DateRange').val(), 0);
        this.toDate = Library.getDatePart($('#DateRange').val(), 1);
        this.salesService.getMonthlySalesComparisonData(this.employeeID, this.fromDate, this.toDate)
            .subscribe(data => this.setMonthlySalesComparisonData(data), error => AlertMessage.Error = error);
    }
    setMonthlySalesComparisonData(data) {
        this.monthlySalesComparison = JSON.parse(JSON.stringify(data));
        this.oaMonthlySalesComparison = JSON.parse(JSON.stringify(this.monthlySalesComparison.filter(r => r.LocationLevel === 'OA')));
        this.zoneMonthlySalesComparison = JSON.parse(JSON.stringify(this.monthlySalesComparison.filter(r => r.LocationLevel === 'ZM')));
        this.regionMonthlySalesComparison = JSON.parse(JSON.stringify(this.monthlySalesComparison.filter(r => r.LocationLevel === 'RM')));
        this.areaMonthlySalesComparison = JSON.parse(JSON.stringify(this.monthlySalesComparison.filter(r => r.LocationLevel === 'AM')));
        this.territoryMonthlySalesComparison = JSON.parse(JSON.stringify(this.monthlySalesComparison.filter(r => r.LocationLevel === 'TM')));
    }
    getYearEndSale() {
        this.yearEndSaleValue = this.salesService.getYearEndSale();
    }
};
MonthlySalesComparison = __decorate([
    Component({
        selector: 'MonthlySalesComparison',
        templateUrl: 'MonthlySalesComparison.html'
    }),
    __metadata("design:paramtypes", [FormBuilder, AuthGuard, UserService,
        SalesService, Router, ActivatedRoute])
], MonthlySalesComparison);
export { MonthlySalesComparison };
// End of Main Class
//# sourceMappingURL=MonthlySalesComparison.js.map