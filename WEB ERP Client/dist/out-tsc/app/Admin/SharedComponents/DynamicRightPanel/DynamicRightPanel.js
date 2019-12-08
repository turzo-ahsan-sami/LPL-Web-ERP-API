var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Component, Input } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { Library } from "../../../library/library";
//Service
import { UserService } from '../../../services/user.service';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let DynamicRightPanel = class DynamicRightPanel {
    constructor(authGuard, userService, sanitizer) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.sanitizer = sanitizer;
        this.DataArray = [];
    }
    ngOnInit() {
        setTimeout("showLoader()", 100);
        this.user = this.userService.getLoggedUser();
        this.DataArray = this.DynamicArray;
        this.DataKeys = Object.keys(this.DataArray[0]);
        this.formatDate();
        setTimeout("initJS()", 100);
        setTimeout("hideLoader()", 1000);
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
__decorate([
    Input(),
    __metadata("design:type", Array)
], DynamicRightPanel.prototype, "DynamicArray", void 0);
__decorate([
    Input(),
    __metadata("design:type", Array)
], DynamicRightPanel.prototype, "DynamicArrayName", void 0);
DynamicRightPanel = __decorate([
    Component({
        selector: 'DynamicRightPanel',
        templateUrl: 'DynamicRightPanel.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, DomSanitizer])
], DynamicRightPanel);
export { DynamicRightPanel };
//# sourceMappingURL=DynamicRightPanel.js.map