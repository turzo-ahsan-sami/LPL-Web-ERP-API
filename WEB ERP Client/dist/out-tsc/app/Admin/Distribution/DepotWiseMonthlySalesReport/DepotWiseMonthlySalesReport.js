var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Component } from "@angular/core";
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
import { Common } from "../../../library/common";
//Service
import { UserService } from "../../../services/user.service";
import { DepotService } from "../../../services/depot.service";
//Guard
import { AuthGuard } from "../../../authGuard.guard";
let DepotWiseMonthlySalesReport = class DepotWiseMonthlySalesReport {
    constructor(userService, depotService, authGuard) {
        this.userService = userService;
        this.depotService = depotService;
        this.authGuard = authGuard;
        this.fromDate = moment().startOf('month').format(Common.SQLDateFormat);
        this.toDate = moment().format(Common.SQLDateFormat);
        this.depotSalesReport = [];
        this.totalCurrentMonthUpto = 0;
        this.totalLastMonthUpto = 0;
        this.totalLastYearCurrentMonthUpto = 0;
        this.totalLastMonthTotal = 0;
        this.totalLastYearLastMonthTotal = 0;
        this.totalLastYearCurrentMonthTotal = 0;
        this.CurrentMonth = "";
        this.LastMonth = "";
        this.LastYearCurrentMonth = "";
        this.LastYearLastMonth = "";
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
    }
    getDatePickerValues(e, status) {
        (status == 1) ? this.fromDate = e : this.toDate = e;
        if (Library.isNullOrEmpty(this.fromDate) || Library.isNullOrEmpty(this.toDate))
            return;
        if (status == 2)
            this.getDepotMonthlySalesReport();
    }
    getDepotMonthlySalesReport() {
        this.clear();
        this.depotService.getDepotMonthlySalesReport(this.fromDate, this.toDate)
            .subscribe(data => this.setDepotMonthlySalesReport(data), error => AlertMessage.Error = error);
    }
    setDepotMonthlySalesReport(data) {
        this.CurrentMonth = moment(this.fromDate).format('MMM, YY');
        this.LastMonth = moment(this.fromDate).subtract(1, 'month').format('MMM, YY');
        this.LastYearCurrentMonth = moment(this.fromDate).subtract(1, 'year').format('MMM, YY');
        this.LastYearLastMonth = moment(this.fromDate).subtract(1, 'year').subtract(1, 'month').format('MMM, YY');
        this.depotSalesReport = data;
        this.calculateTotal();
    }
    calculateTotal() {
        this.totalCurrentMonthUpto = 0;
        this.totalLastMonthUpto = 0;
        this.totalLastYearCurrentMonthUpto = 0;
        this.totalLastMonthTotal = 0;
        this.totalLastYearLastMonthTotal = 0;
        this.totalLastYearCurrentMonthTotal = 0;
        for (let item of this.depotSalesReport) {
            this.totalCurrentMonthUpto += Library.valueInt(item['CurrentMonthUpto']);
            this.totalLastMonthUpto += Library.valueInt(item['LastMonthUpto']);
            this.totalLastYearCurrentMonthUpto += Library.valueInt(item['LastYearCurrentMonthUpto']);
            this.totalLastMonthTotal += Library.valueInt(item['LastMonthTotal']);
            this.totalLastYearLastMonthTotal += Library.valueInt(item['LastYearLastMonthTotal']);
            this.totalLastYearCurrentMonthTotal += Library.valueInt(item['LastYearCurrentMonthTotal']);
        }
    }
    clear() {
        this.depotSalesReport = [];
        this.totalCurrentMonthUpto = 0;
        this.totalLastMonthUpto = 0;
        this.totalLastYearCurrentMonthUpto = 0;
        this.totalLastMonthTotal = 0;
        this.totalLastYearLastMonthTotal = 0;
        this.totalLastYearCurrentMonthTotal = 0;
    }
    sortData(Data, fieldName) {
        Data = Library.sortArray(Data, fieldName);
    }
};
DepotWiseMonthlySalesReport = __decorate([
    Component({
        templateUrl: 'DepotWiseMonthlySalesReport.html'
    }),
    __metadata("design:paramtypes", [UserService, DepotService, AuthGuard])
], DepotWiseMonthlySalesReport);
export { DepotWiseMonthlySalesReport };
// end of main class
//# sourceMappingURL=DepotWiseMonthlySalesReport.js.map