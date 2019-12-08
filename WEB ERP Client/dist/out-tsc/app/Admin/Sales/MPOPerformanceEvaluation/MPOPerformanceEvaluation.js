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
import { SalesAnalysisService } from '../../../services/salesAnalysis.service';
import { SalesSearchService } from '../../../services/salesSearch.service';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
import { Library } from "../../../library/library";
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";
let MPOPerformanceEvaluation = class MPOPerformanceEvaluation {
    constructor(userService, authGuard, salesSearch, salesService) {
        this.userService = userService;
        this.authGuard = authGuard;
        this.salesSearch = salesSearch;
        this.salesService = salesService;
        this.MPOSalesPerformanceReport = [];
        this.selectedMPOs = [];
        this.nationalGrowthAvgPercent = 238;
        this.achievementPercent = 70;
        this.growthPercent = 30;
        this.Months = [];
        this.searchText = "";
    }
    ngOnInit() {
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        for (var x = 1, i = 11; x <= 11; x++) {
            this.Months.push({
                MonthName: moment().startOf('year').add(x - 1, 'months').subtract(1, 'year').format('MMM YYYY'),
            });
        }
        //this.Months.reverse();
        this.getMPOSalesPerformance();
    }
    getMPOSalesPerformance() {
        this.selectedMPOs = [];
        this.MPOSalesPerformanceReport = [];
        this.salesService.getMPOSalesPerformance()
            .subscribe(data => this.setMPOSalesPerformance(data), error => AlertMessage.Error = error);
    }
    setMPOSalesPerformance(data) {
        this.MPOSalesPerformanceReport = data;
        this.calculateMPOSalesPerformance();
    }
    calculateMPOSalesPerformance() {
        this.calculateAvg();
        setTimeout(() => {
            this.calculateWeight();
        }, 500);
    }
    calculateAvg() {
        for (let item of this.MPOSalesPerformanceReport) {
            let AchSum = 0;
            let GthSum = 0;
            for (var i = 1; i <= 11; i++) {
                if (item['Month' + i]) {
                    AchSum += Library.valueDouble(item['Month' + i]['Achievement']);
                    GthSum += Library.valueDouble(item['Month' + i]['Growth']);
                }
            }
            item['AchievementAverage'] = Library.valueDouble(AchSum) / 11;
            item['GrowthAverage'] = Library.valueDouble(GthSum) / 11;
        }
    }
    calculateWeight() {
        AlertMessage.Warning = "";
        if (this.nationalGrowthAvgPercent <= 0) {
            AlertMessage.Warning = "National Growth Average can not be 0 or less";
            return;
        }
        if (this.achievementPercent <= 0) {
            AlertMessage.Warning = "Achievement can not be 0 or less";
            return;
        }
        if (this.growthPercent <= 0) {
            AlertMessage.Warning = "Growth can not be 0 or less";
            return;
        }
        for (let item of this.MPOSalesPerformanceReport) {
            item['Weight'] = this.getWeight(item['AchievementAverage'], item['GrowthAverage']);
        }
    }
    getWeight(AchievementAverage, GrowthAverage) {
        AchievementAverage = Library.valueDouble(AchievementAverage);
        GrowthAverage = Library.valueDouble(GrowthAverage);
        var achievement = (Library.valueDouble(this.achievementPercent) / 100) * AchievementAverage;
        var growth = (Library.valueDouble(this.growthPercent) * GrowthAverage) / Library.valueDouble(this.nationalGrowthAvgPercent);
        return (Library.valueDouble(achievement) + Library.valueDouble(growth));
    }
    selectAllEmployees(status) {
        this.selectedMPOs = [];
        if (status == 1)
            this.selectedMPOs = JSON.parse(JSON.stringify(this.MPOSalesPerformanceReport));
    }
    getSelectedEmployee(item) {
        this.selectedMPOs.push(item);
        this.selectedMPOs = Common.removeDuplicates(this.selectedMPOs, 'LocationCode');
    }
    removeMPO(indx) {
        this.selectedMPOs.splice(indx, 1);
    }
    generateMonthAchievement(n) {
        return 'Month' + n.toString() + 'Achievement';
    }
    generateMonthGrowth(n) {
        return 'Month' + n.toString() + 'Growth';
    }
    // sort
    sortMPOSalesPerformanceReport(fieldName) {
        this.MPOSalesPerformanceReport = Library.sortArray(this.MPOSalesPerformanceReport, fieldName);
    }
    sortSelectedMPOSalesPerformanceReport(fieldName) {
        this.selectedMPOs = Library.sortArray(this.selectedMPOs, fieldName);
    }
};
MPOPerformanceEvaluation = __decorate([
    Component({
        templateUrl: 'MPOPerformanceEvaluation.html',
        styles: [`
		input::-webkit-input-placeholder { 
			color: #ddd;
		}
		input::-moz-placeholder { 
			color: #ddd;
		}	
	`]
    }),
    __metadata("design:paramtypes", [UserService, AuthGuard, SalesSearchService, SalesAnalysisService])
], MPOPerformanceEvaluation);
export { MPOPerformanceEvaluation };
//# sourceMappingURL=MPOPerformanceEvaluation.js.map