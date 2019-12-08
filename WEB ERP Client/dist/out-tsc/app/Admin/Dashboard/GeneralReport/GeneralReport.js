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
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer } from '@angular/platform-browser';
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
//Service
import { UserService } from '../../../services/user.service';
import { MISService } from '../../../services/mis.service';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let GeneralReport = class GeneralReport {
    constructor(activatedRoute, authGuard, userService, misService, sanitizer) {
        this.activatedRoute = activatedRoute;
        this.authGuard = authGuard;
        this.userService = userService;
        this.misService = misService;
        this.sanitizer = sanitizer;
        this.TOKEN = "";
        this.dateFrom = "";
        this.dateTo = "";
        this.DataArray = [];
        this.searchText = "";
        this.activatedRoute.queryParams.subscribe(params => {
            this.TOKEN = params['token'].trim();
        });
    }
    ngOnInit() {
        this.user = this.userService.getLoggedUser();
        this.dateFrom = "0";
        this.dateTo = "0";
        $('#datepicker').val(moment().startOf('month').format('L'));
        $('#datepicker2').val(moment().format('L'));
        this.getData();
        setTimeout("initJS()", 100);
    }
    loadReportByDate() {
        this.dateFrom = Library.getDatePart($('#datepicker').val(), 0);
        this.dateTo = Library.getDatePart($('#datepicker2').val(), 0);
        this.getData();
    }
    getData() {
        if (Library.isNullOrEmpty(this.TOKEN))
            return;
        this.DataArray = [];
        this.misService.getGlobalReport(this.TOKEN, this.dateFrom, this.dateTo)
            .subscribe(data => this.setData(data), error => AlertMessage.Error = error);
    }
    setData(data) {
        this.DataArray = data;
        this.DataKeys = Object.keys(this.DataArray[0]);
        this.formatDate();
        setTimeout("initJS()", 100);
    }
    getTableHeader(PropertyName) {
        if (PropertyName) {
            var keyName = PropertyName.toString().split(/(.*[a-z])(?=[A-Z])/);
            if (keyName)
                return keyName.join(" ");
            else
                return keyName;
        }
    }
    formatDate() {
        for (var item of this.DataArray) {
            for (var key of this.DataKeys) {
                if (item[key]) {
                    if (this.isDate(item[key])) {
                        item[key] = (moment(item[key]).format('DD MMM YY'));
                    }
                }
            }
        }
    }
    isDate(item) {
        if (item)
            return moment(item, moment.ISO_8601, true).isValid();
    }
    objectType(item) {
        if (item)
            return (typeof item);
    }
    getCellStyle(item) {
        if (item) {
            var style;
            if (this.objectType(item) == 'number') {
                style = `text-align: right`;
            }
            else if (this.objectType(item) == 'string') {
                style = `text-align: left`;
            }
            return this.sanitizer.bypassSecurityTrustStyle(style);
        }
    }
    sortData(fieldName) {
        this.DataArray = Library.sortArray(this.DataArray, fieldName);
    }
};
GeneralReport = __decorate([
    Component({
        templateUrl: 'GeneralReport.html'
    }),
    __metadata("design:paramtypes", [ActivatedRoute, AuthGuard, UserService, MISService, DomSanitizer])
], GeneralReport);
export { GeneralReport };
//# sourceMappingURL=GeneralReport.js.map