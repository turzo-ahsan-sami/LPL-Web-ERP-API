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
import { Config } from "../../../../config";
import { Library } from "../../../../library/library";
import { AlertMessage } from "../../../../library/AlertMessage";
//Service
import { UserService } from '../../../../services/user.service';
let SubLocationView = class SubLocationView {
    constructor(userService) {
        this.userService = userService;
        this.ParentLocationID = "";
        this.message = "";
        this.errors = "";
        this.showSubReport = false;
        this.ParentLocationName = "";
        this.levelNo = 0;
    }
    ngOnInit() {
        this.loadLocationWiseEmployees();
    }
    loadLocationWiseEmployees() {
        if (this.LocationOrderNo > 4)
            return;
        this.userService.loadLocationWiseSalesEmployees(this.LocationOrderNo, this.ParentLocationID)
            .subscribe(data => this.employees = Config.log(data), error => AlertMessage.Error = error);
    }
    ngOnChanges(changes) {
        this.loadLocationWiseEmployees();
    }
    loadSub(emp) {
        this.ParentLocationID = emp['LocationID'];
        this.ParentLocationName = emp['LocationName'];
        if (this.showSubReport) {
            this.showSubReport = false;
            this.setSubReport();
            return;
        }
        this.showSubReport = true;
    }
    setSubReport() {
        this.timer = setTimeout(() => this.showSubReport = true, 100);
    }
    getMonthTitle(YearNo, MonthNo) {
        return Library.getFullMonthName(MonthNo).substr(0, 3) + " " + YearNo.toString().substr(2);
    }
};
__decorate([
    Input(),
    __metadata("design:type", String)
], SubLocationView.prototype, "ParentLocationID", void 0);
__decorate([
    Input(),
    __metadata("design:type", Number)
], SubLocationView.prototype, "LocationOrderNo", void 0);
SubLocationView = __decorate([
    Component({
        selector: 'SubLocationView',
        templateUrl: 'SubLocationView.html'
    }),
    __metadata("design:paramtypes", [UserService])
], SubLocationView);
export { SubLocationView };
//# sourceMappingURL=SubLocationView.js.map