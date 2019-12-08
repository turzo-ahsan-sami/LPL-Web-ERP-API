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
//Service
import { UserService } from '../../../services/user.service';
import { SalesSearchService } from '../../../services/salesSearch.service';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
let AchievementWiseMPOSales = class AchievementWiseMPOSales {
    constructor(userService, salesSearch, authGuard) {
        this.userService = userService;
        this.salesSearch = salesSearch;
        this.authGuard = authGuard;
        this.dateFrom = "2018-10-01";
        this.dateTo = "2018-10-31";
        this.selectedEmployeeID = "0";
        this.achievementStart = 0;
        this.achievementEnd = 50;
        this.month1 = "";
        this.month2 = "";
        this.month3 = "";
        this.month4 = "";
        this.month5 = "";
        this.month6 = "";
    }
    ngOnInit() {
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.month1 = moment().subtract(0, 'month').format('MMM YY');
        this.month2 = moment().subtract(1, 'month').format('MMM YY');
        this.month3 = moment().subtract(2, 'month').format('MMM YY');
        this.month4 = moment().subtract(3, 'month').format('MMM YY');
        this.month5 = moment().subtract(4, 'month').format('MMM YY');
        this.month6 = moment().subtract(5, 'month').format('MMM YY');
        this.getAchievementWiseMPOReport();
    }
    loadReport() {
        this.getAchievementWiseMPOReport();
    }
    getAchievementWiseMPOReport() {
        this.salesSearch.getAchievementWiseMPOReport(this.selectedEmployeeID, this.dateFrom, this.dateTo, this.achievementStart, this.achievementEnd)
            .subscribe(data => this.setMPOSalesReport(data), error => AlertMessage.Error = error);
    }
    setMPOSalesReport(data) {
        this.mpoSales = data;
        var totalSalesMonth = 0;
        for (var x = 0; x < this.mpoSales.length; x++) {
            totalSalesMonth = 0;
            if (Library.valueDouble(this.mpoSales[x]['Month1Sales']) > 0)
                totalSalesMonth++;
            if (Library.valueDouble(this.mpoSales[x]['Month2Sales']) > 0)
                totalSalesMonth++;
            if (Library.valueDouble(this.mpoSales[x]['Month3Sales']) > 0)
                totalSalesMonth++;
            if (Library.valueDouble(this.mpoSales[x]['Month4Sales']) > 0)
                totalSalesMonth++;
            if (Library.valueDouble(this.mpoSales[x]['Month5Sales']) > 0)
                totalSalesMonth++;
            if (Library.valueDouble(this.mpoSales[x]['Month6Sales']) > 0)
                totalSalesMonth++;
            if (totalSalesMonth > 0) {
                this.mpoSales[x]['AchievementAverage'] = (Library.valueDouble(this.mpoSales[x]['Month1Achievement']) +
                    Library.valueDouble(this.mpoSales[x]['Month2Achievement']) +
                    Library.valueDouble(this.mpoSales[x]['Month3Achievement']) +
                    Library.valueDouble(this.mpoSales[x]['Month4Achievement']) +
                    Library.valueDouble(this.mpoSales[x]['Month5Achievement']) +
                    Library.valueDouble(this.mpoSales[x]['Month6Achievement'])) / totalSalesMonth;
            }
            else {
                this.mpoSales[x]['AchievementAverage'] = 999;
            }
        }
        this.mpoSales = Library.sortArrayAsc(this.mpoSales, 'AchievementAverage');
    }
    sortArray(Data, filedName) {
        Data = Library.sortArray(Data, filedName);
    }
};
AchievementWiseMPOSales = __decorate([
    Component({
        templateUrl: 'AchievementWiseMPOSales.html'
    }),
    __metadata("design:paramtypes", [UserService, SalesSearchService, AuthGuard])
], AchievementWiseMPOSales);
export { AchievementWiseMPOSales };
//# sourceMappingURL=AchievementWiseMPOSales.js.map