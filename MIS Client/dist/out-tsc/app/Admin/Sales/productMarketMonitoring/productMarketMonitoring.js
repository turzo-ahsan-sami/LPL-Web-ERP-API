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
import { AlertMessage } from "../../../library/AlertMessage";
import { Library } from "../../../library/library";
//Service
import { UserService } from '../../../services/user.service';
import { SalesReportService } from '../../../services/salesReport.service';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let ProductMarketMonitoring = class ProductMarketMonitoring {
    constructor(userService, salesService, authGuard) {
        this.userService = userService;
        this.salesService = salesService;
        this.authGuard = authGuard;
        this.currMonth = "";
        this.prevMonth = "";
        this.currMonthYesterday = "";
        this.prevMonthPreviousDay = "";
    }
    ngOnInit() {
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.currMonth = moment().format('L');
        this.prevMonth = moment().subtract(1, 'months').format('L');
        this.currMonthYesterday = moment().subtract(1, 'day').format('L');
        this.prevMonthPreviousDay = moment().subtract(1, 'months').subtract(1, 'day').format('L');
        this.loadReport();
    }
    loadReport() {
        this.salesService.getProductMarketMonitoring()
            .subscribe(data => this.setReport(data['salesReport']), error => AlertMessage.Error = error);
    }
    setReport(data) {
        this.productSales = [];
        for (let item of data) {
            if (!Library.isNullOrEmpty(item.TargetQty))
                this.productSales.push(item);
        }
        for (let item of data) {
            if (Library.isNullOrEmpty(item.TargetQty))
                this.productSales.push(item);
        }
        if (Library.getLength(this.productSales) == 0)
            return;
        setTimeout("calculateTableTotal('tblProductMonitoring')", 200);
    }
    sortData(Data, fieldName) { Data = Library.sortArray(Data, fieldName); }
};
ProductMarketMonitoring = __decorate([
    Component({
        templateUrl: 'productMarketMonitoring.html'
    }),
    __metadata("design:paramtypes", [UserService, SalesReportService, AuthGuard])
], ProductMarketMonitoring);
export { ProductMarketMonitoring };
//# sourceMappingURL=productMarketMonitoring.js.map