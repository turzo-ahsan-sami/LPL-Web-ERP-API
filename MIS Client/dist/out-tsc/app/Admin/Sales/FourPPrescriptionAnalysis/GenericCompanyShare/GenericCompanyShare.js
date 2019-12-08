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
import { Library } from "../../../../library/library";
import { AlertMessage } from "../../../../library/AlertMessage";
import { AuthorizedUser } from "../../../../library/AuthorizedUser";
//Service
import { UserService } from '../../../../services/user.service';
import { FourPService } from '../../../../services/fourP.service';
//Guard
import { AuthGuard } from '../../../../authGuard.guard';
let GenericCompanyShare = class GenericCompanyShare {
    constructor(userService, authGuard, fourPService) {
        this.userService = userService;
        this.authGuard = authGuard;
        this.fourPService = fourPService;
        this.IsManagingDirector = false;
        this.IsPMDManager = false;
        this.IsSalesManager = false;
        this.genericCompanyShareHeader = [];
        this.genericCompanyShare = [];
        this.filtergenericCompanyShare = [];
        this.isLabaid = false;
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
    }
    ngOnInit() {
        AlertMessage.clear();
        this.IsManagingDirector = AuthorizedUser.isManagingDirector(this.user);
        this.IsPMDManager = AuthorizedUser.isPMDManager(this.user) || AuthorizedUser.isPMDAssistantManager(this.user);
        this.IsSalesManager = AuthorizedUser.isSalesGeneralManager(this.user) || AuthorizedUser.isSalesDeputyManager(this.user);
        this.loadReport();
    }
    ngAfterViewInit() {
        this.loadReport();
    }
    loadReport() {
        this.getFourPCycleDates();
    }
    getFourPCycleDates() {
        AlertMessage.clear();
        this.fourPService.getFourPCycleDates()
            .subscribe(data => this.setFourPCycleDates(data), error => AlertMessage.Error = error);
    }
    setFourPCycleDates(data) {
        this.months = data['Months'];
        this.years = data['Years'];
        this.selectedMonth = this.months[this.months.length - 1]['MonthNo'];
        this.selectedYear = this.years[this.years.length - 1];
        this.getFourPCycles();
    }
    selectMonth(monthno) {
        this.selectedMonth = monthno;
        this.getFourPCycles();
    }
    selectYear(yearno) {
        this.selectedYear = yearno;
        this.getFourPCycles();
    }
    selectCycle(cycleid) {
        this.selectedCycle = cycleid;
        this.getGenericCompanyShare();
    }
    getFourPCycles() {
        AlertMessage.clear();
        this.fourPService.getFourPCycles(this.selectedYear, this.selectedMonth)
            .subscribe(data => this.setFourPCycles(data), error => AlertMessage.Error = error);
    }
    setFourPCycles(data) {
        if (Library.getLength(data) == 0)
            return;
        this.cycles = (data);
        this.selectedCycle = this.cycles[this.cycles.length - 1]['CycleID'];
        this.getGenericCompanyShare();
    }
    // generic
    getGenericCompanyShare() {
        AlertMessage.clear();
        this.genericCompanyShare = [];
        this.fourPService.getGenericCompanyShare(this.selectedYear, this.selectedMonth, this.selectedCycle)
            .subscribe(data => this.setGenericCompanyShare(data), error => AlertMessage.Error = error);
    }
    setGenericCompanyShare(data) {
        this.genericCompanyShareHeader = data['Header'];
        this.genericCompanyShare = data['report'];
    }
    // Others
    SortData(Data, fieldName) { Data = Library.sortArray(Data, fieldName); }
};
GenericCompanyShare = __decorate([
    Component({
        selector: 'GenericCompanyShare',
        templateUrl: 'GenericCompanyShare.html'
    }),
    __metadata("design:paramtypes", [UserService, AuthGuard, FourPService])
], GenericCompanyShare);
export { GenericCompanyShare };
//# sourceMappingURL=GenericCompanyShare.js.map