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
import { AuthorizedUser } from "../../../library/AuthorizedUser";
//Service
import { UserService } from '../../../services/user.service';
import { SalesService } from '../../../services/Sales.service';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let ChemistCreditSummary = class ChemistCreditSummary {
    constructor(authGuard, userService, sales) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.sales = sales;
        this.authLevel = 0;
        this.location = "";
        this.locationlevel = "";
        this.zoneWiseCredit = [];
        this.totalChemist = 0;
        this.totalCreditAmount = 0;
        this.ZoneCreditSummary = [];
        this.RegionCreditSummary = [];
        this.AreaCreditSummary = [];
        this.TerritoryCreditSummary = [];
        this.ChemistCreditSummary = [];
        this.selectedZone = "";
        this.selectedRegion = "";
        this.selectedArea = "";
        this.selectedTerritory = "";
        // constructor
    }
    ;
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.checkUserLocationLevel();
    }
    checkUserLocationLevel() {
        this.ZoneCreditSummary = [];
        this.RegionCreditSummary = [];
        this.AreaCreditSummary = [];
        this.TerritoryCreditSummary = [];
        this.ChemistCreditSummary = [];
        this.selectedZone = "";
        this.selectedRegion = "";
        this.selectedArea = "";
        this.selectedTerritory = "";
        if (AuthorizedUser.isSalesGeneralManager(this.user) || AuthorizedUser.isSalesDeputyManager(this.user) || AuthorizedUser.isItLogin(this.user)) {
            this.loadZoneWiseCreditSummary('0');
        }
        else if (AuthorizedUser.isSalesManager(this.user)) {
            this.loadRegionWiseCreditSummary(this.user.locationcode);
        }
        else if (AuthorizedUser.isRSM(this.user)) {
            this.loadAreaWiseCreditSummary(this.user.locationcode);
        }
        else if (AuthorizedUser.isAreaManager(this.user)) {
            this.loadTerritoryWiseCreditSummary(this.user.locationcode);
        }
        else if (AuthorizedUser.isMPO(this.user)) {
            this.loadTerritoryWiseChemistDetails(this.user.locationcode);
        }
    }
    loadZoneWiseCreditSummary(ZoneID) {
        this.ZoneCreditSummary = [];
        this.RegionCreditSummary = [];
        this.AreaCreditSummary = [];
        this.TerritoryCreditSummary = [];
        this.ChemistCreditSummary = [];
        this.selectedZone = "";
        this.selectedRegion = "";
        this.selectedArea = "";
        this.selectedTerritory = "";
        this.sales.loadZoneWiseCreditSummary(ZoneID)
            .subscribe(data => this.setZoneWiseCreditSummary(data), error => AlertMessage.setErrorMessage(error));
    }
    setZoneWiseCreditSummary(data) {
        this.ZoneCreditSummary = data;
        this.ZoneCreditSummary['GrandTotalChemist'] = 0;
        this.ZoneCreditSummary['GrandTotalCreditAmount'] = 0;
        for (let item of this.ZoneCreditSummary) {
            this.ZoneCreditSummary['GrandTotalChemist'] += Library.valueInt(item['TotalChemist']);
            this.ZoneCreditSummary['GrandTotalCreditAmount'] += Library.valueInt(item['TotalCreditAmount']);
        }
    }
    loadRegionWiseCreditSummary(ZoneID) {
        this.selectedZone = ZoneID;
        this.selectedRegion = "";
        this.selectedArea = "";
        this.selectedTerritory = "";
        this.RegionCreditSummary = [];
        this.AreaCreditSummary = [];
        this.TerritoryCreditSummary = [];
        this.ChemistCreditSummary = [];
        this.sales.loadRegionWiseCreditSummary(ZoneID)
            .subscribe(data => this.setRegionWiseCreditSummary(data), error => AlertMessage.setErrorMessage(error));
    }
    setRegionWiseCreditSummary(data) {
        this.RegionCreditSummary = data;
        this.RegionCreditSummary['GrandTotalChemist'] = 0;
        this.RegionCreditSummary['GrandTotalCreditAmount'] = 0;
        for (let item of this.RegionCreditSummary) {
            this.RegionCreditSummary['GrandTotalChemist'] += Library.valueInt(item['TotalChemist']);
            this.RegionCreditSummary['GrandTotalCreditAmount'] += Library.valueInt(item['TotalCreditAmount']);
        }
        setTimeout("scrollToDiv2('divRegionCreditSummary', 100)", 100);
        setTimeout("initJS()", 100);
    }
    loadAreaWiseCreditSummary(RegionID) {
        this.selectedRegion = RegionID;
        this.selectedArea = "";
        this.selectedTerritory = "";
        this.AreaCreditSummary = [];
        this.TerritoryCreditSummary = [];
        this.ChemistCreditSummary = [];
        this.sales.loadAreaWiseCreditSummary(RegionID)
            .subscribe(data => this.setAreaWiseCreditSummary(data), error => AlertMessage.setErrorMessage(error));
    }
    setAreaWiseCreditSummary(data) {
        this.AreaCreditSummary = data;
        this.AreaCreditSummary['GrandTotalChemist'] = 0;
        this.AreaCreditSummary['GrandTotalCreditAmount'] = 0;
        for (let item of this.AreaCreditSummary) {
            this.AreaCreditSummary['GrandTotalChemist'] += Library.valueInt(item['TotalChemist']);
            this.AreaCreditSummary['GrandTotalCreditAmount'] += Library.valueInt(item['TotalCreditAmount']);
        }
        setTimeout("scrollToDiv2('divAreaCreditSummary', 100)", 100);
        setTimeout("initJS()", 100);
    }
    loadTerritoryWiseCreditSummary(AreaID) {
        this.selectedArea = AreaID;
        this.selectedTerritory = "";
        this.TerritoryCreditSummary = [];
        this.ChemistCreditSummary = [];
        this.sales.loadTerritoryWiseCreditSummary(AreaID)
            .subscribe(data => this.setTerritoryWiseCreditSummary(data), error => AlertMessage.setErrorMessage(error));
    }
    setTerritoryWiseCreditSummary(data) {
        this.TerritoryCreditSummary = data;
        this.TerritoryCreditSummary['GrandTotalChemist'] = 0;
        this.TerritoryCreditSummary['GrandTotalCreditAmount'] = 0;
        for (let item of this.TerritoryCreditSummary) {
            this.TerritoryCreditSummary['GrandTotalChemist'] += Library.valueInt(item['TotalChemist']);
            this.TerritoryCreditSummary['GrandTotalCreditAmount'] += Library.valueInt(item['TotalCreditAmount']);
        }
        setTimeout("scrollToDiv2('divTerritoryCreditSummary', 100)", 100);
        setTimeout("initJS()", 100);
    }
    loadTerritoryWiseChemistDetails(TerritoryID) {
        this.selectedTerritory = TerritoryID;
        this.ChemistCreditSummary = [];
        this.sales.loadTerritoryWiseChemistDetails(TerritoryID)
            .subscribe(data => this.setTerritoryWiseChemistDetails(data), error => AlertMessage.setErrorMessage(error));
    }
    setTerritoryWiseChemistDetails(data) {
        this.ChemistCreditSummary = data;
        this.ChemistCreditSummary['GrandTotalCreditAmount'] = 0;
        for (let item of this.ChemistCreditSummary) {
            this.ChemistCreditSummary['GrandTotalChemist'] += Library.valueInt(item['TotalChemist']);
            this.ChemistCreditSummary['GrandTotalCreditAmount'] += Library.valueInt(item['CreditAmount']);
        }
        setTimeout("scrollToDiv2('divChemistCreditSummary', 100)", 100);
        setTimeout("initJS()", 100);
    }
}; // END of Class
ChemistCreditSummary = __decorate([
    Component({
        templateUrl: 'ChemistCreditSummary.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, SalesService])
], ChemistCreditSummary);
export { ChemistCreditSummary };
//# sourceMappingURL=ChemistCreditSummary.js.map