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
import { Common } from "../../../library/common";
let DateRangeControl = class DateRangeControl {
    constructor() {
        this.initialized = new EventEmitter();
        this.fromdate = new EventEmitter();
        this.todate = new EventEmitter();
        this.ReportDateRangeType = 'currentMonth';
        this.currentMonth = moment().format('MMM,YY');
        this.lastMonth = moment().subtract(1, 'month').format('MMM,YY');
        this.lastYear = moment().subtract(1, 'year').format('YYYY');
        this.thisYear = moment().format('YYYY');
        this.FromDate = "";
        this.ToDate = "";
    }
    ngOnInit() {
        // console.log(this.ReportDateRangeType);
        this.setReportDateRangeType(this.ReportDateRangeType);
    }
    setReportDateRangeType(selection) {
        this.ReportDateRangeType = selection;
        var fromdate = Common.getDateRange(selection);
        var todate = Common.getDateRange('todate');
        if (selection == 'lastYear')
            todate = moment().subtract(1, 'years').endOf('year').format(Common.SQLDateFormat);
        if (selection == 'thisYear')
            todate = moment().format(Common.SQLDateFormat);
        if (selection == 'lastMonth')
            todate = moment().subtract(1, 'month').endOf('month').format(Common.SQLDateFormat);
        // $('#datepicker3').val(fromdate);
        // $('#datepicker4').val(todate);
        this.FromDate = moment(fromdate).format(Common.SQLDateFormat);
        this.ToDate = moment(todate).format(Common.SQLDateFormat);
        this.loadReportByDate();
    }
    loadReportByDate() {
        // var FromDate = Library.getDatePart($('#datepicker3').val(), 0);
        // var ToDate = Library.getDatePart($('#datepicker4').val(), 0);
        var FromDate = moment(this.FromDate).format(Common.SQLDateFormat);
        var ToDate = moment(this.ToDate).format(Common.SQLDateFormat);
        // console.log(FromDate, FromDate.length);
        if (FromDate.length < 10)
            return;
        this.fromdate.emit(FromDate);
        this.todate.emit(ToDate);
        this.initialized.emit(true);
    }
};
__decorate([
    Input(),
    __metadata("design:type", String)
], DateRangeControl.prototype, "DateRangeType", void 0);
__decorate([
    Output(),
    __metadata("design:type", EventEmitter)
], DateRangeControl.prototype, "initialized", void 0);
__decorate([
    Output(),
    __metadata("design:type", EventEmitter)
], DateRangeControl.prototype, "fromdate", void 0);
__decorate([
    Output(),
    __metadata("design:type", EventEmitter)
], DateRangeControl.prototype, "todate", void 0);
__decorate([
    Input(),
    __metadata("design:type", String)
], DateRangeControl.prototype, "ReportDateRangeType", void 0);
DateRangeControl = __decorate([
    Component({
        selector: 'DateRangeControl',
        templateUrl: 'DateRangeControl.html'
    }),
    __metadata("design:paramtypes", [])
], DateRangeControl);
export { DateRangeControl };
//# sourceMappingURL=DateRangeControl.js.map