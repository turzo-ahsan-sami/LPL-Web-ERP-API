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
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
//Service
import { UserService } from '../../../services/user.service';
import { SalesAnalysisService } from '../../../services/salesAnalysis.service';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let EmployeeAchievementWiseSalesAnalysis = class EmployeeAchievementWiseSalesAnalysis {
    constructor(userService, salesService, authGuard) {
        this.userService = userService;
        this.salesService = salesService;
        this.authGuard = authGuard;
        this.currMonth = "";
        this.prevMonth = "";
        this.hasFullPrivilege = false;
    }
    ngOnInit() {
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.currMonth = Library.getCurrentMonthName();
        this.prevMonth = Library.getPreviousMonthName();
        $('#datepicker').val(Library.getMonthFirstDate());
        $('#datepicker2').val(Library.getTodayDate());
        //this.loadReport();
        this.salesService.getEmployeePrivilegeLocation(this.user['userid'])
            .subscribe(data => this.setPrivilegeReport(data), error => AlertMessage.Error = error);
        setTimeout("initJS()", 100);
    }
    setPrivilegeReport(data) {
        // console.log(data);
        if (data == null) {
            this.hasFullPrivilege = true;
            this.loadReport();
        }
        else {
            this.hasFullPrivilege = false;
            var locationName = data['LocationName'];
            if (locationName == 'OA') {
                this.hasFullPrivilege = true;
                this.loadReport();
            }
            else if (locationName == 'ZONE') {
                //this.loadReport();
                setTimeout("getZoneEmployeeData()", 100);
            }
            else if (locationName == 'REGION') {
                setTimeout("getRegionEmployeeData()", 100);
            }
            else if (locationName == 'AREA') {
                setTimeout("getAreaEmployeeData()", 100);
            }
        }
    }
    loadReport() {
        this.sales = null;
        var dateFrom = Library.getDatePart($('#datepicker').val(), 0);
        var dateTo = Library.getDatePart($('#datepicker2').val(), 0);
        this.salesService.getOperationalAreaAchievement(dateFrom, dateTo)
            .subscribe(data => this.sales = data, error => AlertMessage.Error = error);
        setTimeout("initJS()", 100);
    }
};
EmployeeAchievementWiseSalesAnalysis = __decorate([
    Component({
        templateUrl: 'employeeAchievementWiseSalesAnalysis.html'
    }),
    __metadata("design:paramtypes", [UserService, SalesAnalysisService, AuthGuard])
], EmployeeAchievementWiseSalesAnalysis);
export { EmployeeAchievementWiseSalesAnalysis };
//# sourceMappingURL=employeeAchievementWiseSalesAnalysis.js.map