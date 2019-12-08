var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Library } from "../../../../library/library";
import { SalesService } from '../../../../services/Sales.service';
let MonthlySalesComparisonSubReport = class MonthlySalesComparisonSubReport {
    constructor(salesService) {
        this.salesService = salesService;
        this.SalesData = [];
        this.YearEndSale = new EventEmitter();
        this.monthNumber = Array(12).fill(0).map((x, i) => i);
        this.monthNames = moment.monthsShort();
        this.lastYear = moment().subtract(1, 'year').format('YYYY');
        this.currYear = moment().format('YYYY');
        this.currYearTotal = 0;
        this.currYearTarget = 0;
        this.lastYearTotal = 0;
        this.yearEndSaleValue = 0;
        this.currYearMonthTotal = [];
        this.currYearMonthTarget = [];
        this.lastYearMonthTotal = [];
    }
    ngOnInit() {
        this.currYearTotal = 0;
        this.currYearTarget = 0;
        this.lastYearTotal = 0;
        this.yearEndSaleValue = 0;
        for (var x = 0; x < 12; x++) {
            this.currYearMonthTotal[x] = 0;
            this.currYearMonthTarget[x] = 0;
            this.lastYearMonthTotal[x] = 0;
        }
        for (var x = 0; x < this.SalesData.length; x++) {
            this.SalesData[x]['CurrentYearTotal'] = 0;
            this.SalesData[x]['CurrentYeartarget'] = 0;
            this.SalesData[x]['LastYearTotal'] = 0;
        }
        this.calculateMonthlyGrowth();
        this.calculateMonthlyAchievement();
        this.calculateYearlyGrowth();
        this.calculateYearTotal();
        if (this.SalesData[0].LocationLevel == 'OA') {
            this.calculateyearEndSaleValue();
        }
    }
    calculateMonthlyGrowth() {
        for (var x = 0; x < this.SalesData.length; x++) {
            this.SalesData[x]['CurrentYearMG1'] = 0;
            this.SalesData[x]['CurrentYearMG2'] = Library.getGrowth(this.SalesData[x]['CurrentYearSales2'], this.SalesData[x]['CurrentYearSales1']);
            this.SalesData[x]['CurrentYearMG3'] = Library.getGrowth(this.SalesData[x]['CurrentYearSales3'], this.SalesData[x]['CurrentYearSales2']);
            this.SalesData[x]['CurrentYearMG4'] = Library.getGrowth(this.SalesData[x]['CurrentYearSales4'], this.SalesData[x]['CurrentYearSales3']);
            this.SalesData[x]['CurrentYearMG5'] = Library.getGrowth(this.SalesData[x]['CurrentYearSales5'], this.SalesData[x]['CurrentYearSales4']);
            this.SalesData[x]['CurrentYearMG6'] = Library.getGrowth(this.SalesData[x]['CurrentYearSales6'], this.SalesData[x]['CurrentYearSales5']);
            this.SalesData[x]['CurrentYearMG7'] = Library.getGrowth(this.SalesData[x]['CurrentYearSales7'], this.SalesData[x]['CurrentYearSales6']);
            this.SalesData[x]['CurrentYearMG8'] = Library.getGrowth(this.SalesData[x]['CurrentYearSales8'], this.SalesData[x]['CurrentYearSales7']);
            this.SalesData[x]['CurrentYearMG9'] = Library.getGrowth(this.SalesData[x]['CurrentYearSales9'], this.SalesData[x]['CurrentYearSales8']);
            this.SalesData[x]['CurrentYearMG10'] = Library.getGrowth(this.SalesData[x]['CurrentYearSales10'], this.SalesData[x]['CurrentYearSales9']);
            this.SalesData[x]['CurrentYearMG11'] = Library.getGrowth(this.SalesData[x]['CurrentYearSales11'], this.SalesData[x]['CurrentYearSales10']);
            this.SalesData[x]['CurrentYearMG12'] = Library.getGrowth(this.SalesData[x]['CurrentYearSales12'], this.SalesData[x]['CurrentYearSales11']);
            this.SalesData[x]['LastYearMG1'] = 0;
            this.SalesData[x]['LastYearMG2'] = Library.getGrowth(this.SalesData[x]['LastYearSales2'], this.SalesData[x]['LastYearSales1']);
            this.SalesData[x]['LastYearMG3'] = Library.getGrowth(this.SalesData[x]['LastYearSales3'], this.SalesData[x]['LastYearSales2']);
            this.SalesData[x]['LastYearMG4'] = Library.getGrowth(this.SalesData[x]['LastYearSales4'], this.SalesData[x]['LastYearSales3']);
            this.SalesData[x]['LastYearMG5'] = Library.getGrowth(this.SalesData[x]['LastYearSales5'], this.SalesData[x]['LastYearSales4']);
            this.SalesData[x]['LastYearMG6'] = Library.getGrowth(this.SalesData[x]['LastYearSales6'], this.SalesData[x]['LastYearSales5']);
            this.SalesData[x]['LastYearMG7'] = Library.getGrowth(this.SalesData[x]['LastYearSales7'], this.SalesData[x]['LastYearSales6']);
            this.SalesData[x]['LastYearMG8'] = Library.getGrowth(this.SalesData[x]['LastYearSales8'], this.SalesData[x]['LastYearSales7']);
            this.SalesData[x]['LastYearMG9'] = Library.getGrowth(this.SalesData[x]['LastYearSales9'], this.SalesData[x]['LastYearSales8']);
            this.SalesData[x]['LastYearMG10'] = Library.getGrowth(this.SalesData[x]['LastYearSales10'], this.SalesData[x]['LastYearSales9']);
            this.SalesData[x]['LastYearMG11'] = Library.getGrowth(this.SalesData[x]['LastYearSales11'], this.SalesData[x]['LastYearSales10']);
            this.SalesData[x]['LastYearMG12'] = Library.getGrowth(this.SalesData[x]['LastYearSales12'], this.SalesData[x]['LastYearSales11']);
        }
    }
    calculateMonthlyAchievement() {
        for (var x = 0; x < this.SalesData.length; x++) {
            this.SalesData[x]['CurrentYearAch1'] = Library.getAchievement(this.SalesData[x]['CurrentYearSales1'], this.SalesData[x]['CurrentYearSalesTarget1']);
            this.SalesData[x]['CurrentYearAch2'] = Library.getAchievement(this.SalesData[x]['CurrentYearSales2'], this.SalesData[x]['CurrentYearSalesTarget2']);
            this.SalesData[x]['CurrentYearAch3'] = Library.getAchievement(this.SalesData[x]['CurrentYearSales3'], this.SalesData[x]['CurrentYearSalesTarget3']);
            this.SalesData[x]['CurrentYearAch4'] = Library.getAchievement(this.SalesData[x]['CurrentYearSales4'], this.SalesData[x]['CurrentYearSalesTarget4']);
            this.SalesData[x]['CurrentYearAch5'] = Library.getAchievement(this.SalesData[x]['CurrentYearSales5'], this.SalesData[x]['CurrentYearSalesTarget5']);
            this.SalesData[x]['CurrentYearAch6'] = Library.getAchievement(this.SalesData[x]['CurrentYearSales6'], this.SalesData[x]['CurrentYearSalesTarget6']);
            this.SalesData[x]['CurrentYearAch7'] = Library.getAchievement(this.SalesData[x]['CurrentYearSales7'], this.SalesData[x]['CurrentYearSalesTarget7']);
            this.SalesData[x]['CurrentYearAch8'] = Library.getAchievement(this.SalesData[x]['CurrentYearSales8'], this.SalesData[x]['CurrentYearSalesTarget8']);
            this.SalesData[x]['CurrentYearAch9'] = Library.getAchievement(this.SalesData[x]['CurrentYearSales9'], this.SalesData[x]['CurrentYearSalesTarget9']);
            this.SalesData[x]['CurrentYearAch10'] = Library.getAchievement(this.SalesData[x]['CurrentYearSales10'], this.SalesData[x]['CurrentYearSalesTarget10']);
            this.SalesData[x]['CurrentYearAch11'] = Library.getAchievement(this.SalesData[x]['CurrentYearSales11'], this.SalesData[x]['CurrentYearSalesTarget11']);
            this.SalesData[x]['CurrentYearAch12'] = Library.getAchievement(this.SalesData[x]['CurrentYearSales12'], this.SalesData[x]['CurrentYearSalesTarget12']);
        }
    }
    calculateYearlyGrowth() {
        for (var x = 0; x < this.SalesData.length; x++) {
            this.SalesData[x]['CurrentYearYG1'] = Library.getGrowth(this.SalesData[x]['CurrentYearSales1'], this.SalesData[x]['LastYearSales1']);
            this.SalesData[x]['CurrentYearYG2'] = Library.getGrowth(this.SalesData[x]['CurrentYearSales2'], this.SalesData[x]['LastYearSales2']);
            this.SalesData[x]['CurrentYearYG3'] = Library.getGrowth(this.SalesData[x]['CurrentYearSales3'], this.SalesData[x]['LastYearSales3']);
            this.SalesData[x]['CurrentYearYG4'] = Library.getGrowth(this.SalesData[x]['CurrentYearSales4'], this.SalesData[x]['LastYearSales4']);
            this.SalesData[x]['CurrentYearYG5'] = Library.getGrowth(this.SalesData[x]['CurrentYearSales5'], this.SalesData[x]['LastYearSales5']);
            this.SalesData[x]['CurrentYearYG6'] = Library.getGrowth(this.SalesData[x]['CurrentYearSales6'], this.SalesData[x]['LastYearSales6']);
            this.SalesData[x]['CurrentYearYG7'] = Library.getGrowth(this.SalesData[x]['CurrentYearSales7'], this.SalesData[x]['LastYearSales7']);
            this.SalesData[x]['CurrentYearYG8'] = Library.getGrowth(this.SalesData[x]['CurrentYearSales8'], this.SalesData[x]['LastYearSales8']);
            this.SalesData[x]['CurrentYearYG9'] = Library.getGrowth(this.SalesData[x]['CurrentYearSales9'], this.SalesData[x]['LastYearSales9']);
            this.SalesData[x]['CurrentYearYG10'] = Library.getGrowth(this.SalesData[x]['CurrentYearSales10'], this.SalesData[x]['LastYearSales10']);
            this.SalesData[x]['CurrentYearYG11'] = Library.getGrowth(this.SalesData[x]['CurrentYearSales11'], this.SalesData[x]['LastYearSales11']);
            this.SalesData[x]['CurrentYearYG12'] = Library.getGrowth(this.SalesData[x]['CurrentYearSales12'], this.SalesData[x]['LastYearSales12']);
        }
    }
    calculateYearTotal() {
        for (var x = 0; x < this.SalesData.length; x++) {
            // Current Year Total Target
            this.SalesData[x]['CurrentYearTarget'] = Library.valueInt(this.SalesData[x]['CurrentYearSalesTarget1'])
                + Library.valueInt(this.SalesData[x]['CurrentYearSalesTarget2'])
                + Library.valueInt(this.SalesData[x]['CurrentYearSalesTarget3'])
                + Library.valueInt(this.SalesData[x]['CurrentYearSalesTarget4'])
                + Library.valueInt(this.SalesData[x]['CurrentYearSalesTarget5'])
                + Library.valueInt(this.SalesData[x]['CurrentYearSalesTarget6'])
                + Library.valueInt(this.SalesData[x]['CurrentYearSalesTarget7'])
                + Library.valueInt(this.SalesData[x]['CurrentYearSalesTarget8'])
                + Library.valueInt(this.SalesData[x]['CurrentYearSalesTarget9'])
                + Library.valueInt(this.SalesData[x]['CurrentYearSalesTarget10'])
                + Library.valueInt(this.SalesData[x]['CurrentYearSalesTarget11'])
                + Library.valueInt(this.SalesData[x]['CurrentYearSalesTarget12']);
            // Current Year total Sales
            this.SalesData[x]['CurrentYearTotal'] = Library.valueInt(this.SalesData[x]['CurrentYearSales1'])
                + Library.valueInt(this.SalesData[x]['CurrentYearSales2'])
                + Library.valueInt(this.SalesData[x]['CurrentYearSales3'])
                + Library.valueInt(this.SalesData[x]['CurrentYearSales4'])
                + Library.valueInt(this.SalesData[x]['CurrentYearSales5'])
                + Library.valueInt(this.SalesData[x]['CurrentYearSales6'])
                + Library.valueInt(this.SalesData[x]['CurrentYearSales7'])
                + Library.valueInt(this.SalesData[x]['CurrentYearSales8'])
                + Library.valueInt(this.SalesData[x]['CurrentYearSales9'])
                + Library.valueInt(this.SalesData[x]['CurrentYearSales10'])
                + Library.valueInt(this.SalesData[x]['CurrentYearSales11'])
                + Library.valueInt(this.SalesData[x]['CurrentYearSales12']);
            // Last Year Total Sales
            this.SalesData[x]['LastYearTotal'] = Library.valueInt(this.SalesData[x]['LastYearSales1'])
                + Library.valueInt(this.SalesData[x]['LastYearSales2'])
                + Library.valueInt(this.SalesData[x]['LastYearSales3'])
                + Library.valueInt(this.SalesData[x]['LastYearSales4'])
                + Library.valueInt(this.SalesData[x]['LastYearSales5'])
                + Library.valueInt(this.SalesData[x]['LastYearSales6'])
                + Library.valueInt(this.SalesData[x]['LastYearSales7'])
                + Library.valueInt(this.SalesData[x]['LastYearSales8'])
                + Library.valueInt(this.SalesData[x]['LastYearSales9'])
                + Library.valueInt(this.SalesData[x]['LastYearSales10'])
                + Library.valueInt(this.SalesData[x]['LastYearSales11'])
                + Library.valueInt(this.SalesData[x]['LastYearSales12']);
            this.SalesData[x]['CurrentYearTotalYG'] = Library.getGrowth(this.SalesData[x]['CurrentYearTotal'], this.SalesData[x]['LastYearTotal']);
            this.SalesData[x]['CurrentYearTotalAch'] = Library.getAchievement(this.SalesData[x]['CurrentYearTotal'], this.SalesData[x]['CurrentYearTarget']);
        }
        this.currYearTotal = 0;
        this.currYearTarget = 0;
        this.lastYearTotal = 0;
        for (var x = 0; x < 12; x++)
            this.currYearMonthTotal[x] = this.lastYearMonthTotal[x] = 0;
        // Monthly Total Value, Yearwise
        for (var x = 0; x < this.SalesData.length; x++) {
            this.currYearTotal += this.SalesData[x]['CurrentYearTotal'];
            this.currYearTarget += this.SalesData[x]['CurrentYearTarget'];
            this.lastYearTotal += this.SalesData[x]['LastYearTotal'];
            // Current Year
            this.currYearMonthTotal[0] += Library.valueInt(this.SalesData[x]['CurrentYearSales1']);
            this.currYearMonthTotal[1] += Library.valueInt(this.SalesData[x]['CurrentYearSales2']);
            this.currYearMonthTotal[2] += Library.valueInt(this.SalesData[x]['CurrentYearSales3']);
            this.currYearMonthTotal[3] += Library.valueInt(this.SalesData[x]['CurrentYearSales4']);
            this.currYearMonthTotal[4] += Library.valueInt(this.SalesData[x]['CurrentYearSales5']);
            this.currYearMonthTotal[5] += Library.valueInt(this.SalesData[x]['CurrentYearSales6']);
            this.currYearMonthTotal[6] += Library.valueInt(this.SalesData[x]['CurrentYearSales7']);
            this.currYearMonthTotal[7] += Library.valueInt(this.SalesData[x]['CurrentYearSales8']);
            this.currYearMonthTotal[8] += Library.valueInt(this.SalesData[x]['CurrentYearSales9']);
            this.currYearMonthTotal[9] += Library.valueInt(this.SalesData[x]['CurrentYearSales10']);
            this.currYearMonthTotal[10] += Library.valueInt(this.SalesData[x]['CurrentYearSales11']);
            this.currYearMonthTotal[11] += Library.valueInt(this.SalesData[x]['CurrentYearSales12']);
            // Last Year
            this.lastYearMonthTotal[0] += Library.valueInt(this.SalesData[x]['LastYearSales1']);
            this.lastYearMonthTotal[1] += Library.valueInt(this.SalesData[x]['LastYearSales2']);
            this.lastYearMonthTotal[2] += Library.valueInt(this.SalesData[x]['LastYearSales3']);
            this.lastYearMonthTotal[3] += Library.valueInt(this.SalesData[x]['LastYearSales4']);
            this.lastYearMonthTotal[4] += Library.valueInt(this.SalesData[x]['LastYearSales5']);
            this.lastYearMonthTotal[5] += Library.valueInt(this.SalesData[x]['LastYearSales6']);
            this.lastYearMonthTotal[6] += Library.valueInt(this.SalesData[x]['LastYearSales7']);
            this.lastYearMonthTotal[7] += Library.valueInt(this.SalesData[x]['LastYearSales8']);
            this.lastYearMonthTotal[8] += Library.valueInt(this.SalesData[x]['LastYearSales9']);
            this.lastYearMonthTotal[9] += Library.valueInt(this.SalesData[x]['LastYearSales10']);
            this.lastYearMonthTotal[10] += Library.valueInt(this.SalesData[x]['LastYearSales11']);
            this.lastYearMonthTotal[11] += Library.valueInt(this.SalesData[x]['LastYearSales12']);
        }
    }
    calculateyearEndSaleValue() {
        this.today = moment();
        this.startOfYear = moment().startOf('year');
        this.endOfYear = moment().endOf('year');
        this.daysDifference = Math.ceil(moment.duration(this.today.diff(this.startOfYear)).asDays());
        this.totalDaysInYear = Math.ceil(moment.duration(this.endOfYear.diff(this.startOfYear)).asDays());
        this.yearEndSaleValue = 0;
        this.yearEndSaleValue = Library.valueInt(Library.valueInt(this.currYearTotal) * (Library.valueInt(this.totalDaysInYear) / Library.valueInt(this.daysDifference)));
        this.salesService.setYearEndSale(this.yearEndSaleValue);
        //this.setYearEndSaleValue();
    }
    setYearEndSaleValue() {
        this.YearEndSale.emit(this.yearEndSaleValue);
    }
};
__decorate([
    Input(),
    __metadata("design:type", Array)
], MonthlySalesComparisonSubReport.prototype, "SalesData", void 0);
__decorate([
    Input(),
    __metadata("design:type", Number)
], MonthlySalesComparisonSubReport.prototype, "minimumACHPercent", void 0);
__decorate([
    Output(),
    __metadata("design:type", EventEmitter)
], MonthlySalesComparisonSubReport.prototype, "YearEndSale", void 0);
MonthlySalesComparisonSubReport = __decorate([
    Component({
        selector: 'MonthlySalesComparisonSubReport',
        templateUrl: 'monthlySalesComparisonSubReport.html'
    }),
    __metadata("design:paramtypes", [SalesService])
], MonthlySalesComparisonSubReport);
export { MonthlySalesComparisonSubReport };
//# sourceMappingURL=monthlySalesComparisonSubReport.js.map