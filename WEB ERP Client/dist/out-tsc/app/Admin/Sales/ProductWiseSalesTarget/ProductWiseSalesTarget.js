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
import { FormBuilder } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
import { Common } from "../../../library/common";
//Service
import { UserService } from '../../../services/user.service';
import { SalesService } from '../../../services/Sales.service';
import { ProductService } from '../../../services/product.service';
import { SalesSearchService } from '../../../services/salesSearch.service';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let ProductWiseSalesTarget = class ProductWiseSalesTarget {
    constructor(fb, authGuard, userService, productService, salesSearch, salesService, router, route) {
        this.fb = fb;
        this.authGuard = authGuard;
        this.userService = userService;
        this.productService = productService;
        this.salesSearch = salesSearch;
        this.salesService = salesService;
        this.router = router;
        this.route = route;
        this.isHeadOffice = false;
        this.isZM = false;
        this.isRM = false;
        this.isAM = false;
        this.isTM = false;
        this.selectedOA = "";
        this.selectedZone = "";
        this.selectedRegion = "";
        this.selectedArea = "";
        this.selectedTerritory = "";
        this.OAList = [];
        this.zoneNames = [];
        this.regionNames = [];
        this.areaNames = [];
        this.territoryNames = [];
        this.ParentLocationCode = "";
        this.LocationLevel = "";
        this.LocationCode = "";
        this.dateFrom = "";
        this.dateTo = "";
        this.CurrentMonth = "";
        this.LastMonth = "";
        this.salesTarget = [];
    }
    ngOnInit() {
        AlertMessage.Message = "";
        AlertMessage.Error = "";
        this.employeeID = "";
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.CurrentMonth = moment().subtract(0, 'months').format('MMM YYYY');
        this.LastMonth = moment().subtract(1, 'months').format('MMM YYYY');
        $('#datepicker').val(moment().startOf('year').format('L'));
        $('#datepicker2').val(moment().format('L'));
        this.dateFrom = Library.getDatePart($('#datepicker').val(), 0);
        this.dateTo = Library.getDatePart($('#datepicker2').val(), 0);
        this.employeeID = "0";
        this.LocationLevel = "0";
        this.LocationCode = "0";
        this.getUserAuth();
    }
    getUserAuth() {
        this.isHeadOffice = Common.isHeadOffice(this.user['locationcode']);
        this.isZM = Common.isSalesManager(this.user['locationlevel']);
        this.isRM = Common.isRSM(this.user['locationlevel']);
        this.isAM = Common.isAreaManager(this.user['locationlevel']);
        this.isTM = Common.isMPO(this.user['locationlevel']);
        if (this.isHeadOffice) {
            this.employeeID = "0";
            this.getOAList();
        }
        else if (this.isZM) {
            this.employeeID = "0";
            this.selectedOA = "0";
            this.getZones();
        }
        else if (this.isRM) {
            this.employeeID = "0";
            this.selectedZone = "0";
            this.getRegions();
        }
        else if (this.isAM) {
            this.employeeID = "0";
            this.selectedRegion = "0";
            this.getAreas();
        }
        else if (this.isTM) {
            this.employeeID = "0";
            this.selectedArea = "0";
            this.getTerritories();
        }
        else {
            this.employeeID = this.user['employeeid'];
            this.LocationLevel = "0";
            this.LocationCode = "0";
            this.getProductWiseSalesTarget();
        }
    }
    getProductWiseSalesTarget() {
        this.salesTarget = [];
        let locationID = "0";
        if (this.LocationLevel == "OA")
            locationID = this.OAList.filter(l => l.LocationCode == this.LocationCode)[0]['LocationID'];
        else if (this.LocationLevel == "ZM")
            locationID = this.zoneNames.filter(l => l.LocationCode == this.LocationCode)[0]['LocationID'];
        else if (this.LocationLevel == "RM")
            locationID = this.regionNames.filter(l => l.LocationCode == this.LocationCode)[0]['LocationID'];
        else if (this.LocationLevel == "AM")
            locationID = this.areaNames.filter(l => l.LocationCode == this.LocationCode)[0]['LocationID'];
        else if (this.LocationLevel == "TM")
            locationID = this.territoryNames.filter(l => l.LocationCode == this.LocationCode)[0]['LocationID'];
        this.salesSearch.getProductWiseSalesTarget(this.employeeID, locationID, this.LocationLevel)
            .subscribe(data => this.setProductWiseSalesTarget(data), error => AlertMessage.Error = error);
    }
    setProductWiseSalesTarget(data) {
        this.salesTarget = data;
        this.calculateTargetQtyValue();
    }
    calculateTargetQtyValue() {
        for (let item of this.salesTarget) {
            item['CurrentMonthTargetValue'] = Library.valueInt(item['CurrentMonthTargetQuantity']) * Library.valueDouble(item['TP']);
            item['LastMonthTargetValue'] = Library.valueInt(item['LastMonthTargetQuantity']) * Library.valueDouble(item['TP']);
            item['CurrentMonthSalesQty'] = Library.valueInt(item['CW1']) + Library.valueInt(item['CW2']) + Library.valueInt(item['CW3']) + Library.valueInt(item['CW4']);
            item['LastMonthSalesQty'] = Library.valueInt(item['LW1']) + Library.valueInt(item['LW2']) + Library.valueInt(item['LW3']) + Library.valueInt(item['LW4']);
        }
    }
    // LOCATIONS
    getOAList() {
        this.salesService.getSalesLocationList('OA', '0')
            .subscribe(data => this.setReport('OA', data), error => AlertMessage.Error = error);
    }
    getZones() {
        this.selectedZone = "";
        this.selectedRegion = "";
        this.selectedArea = "";
        this.LocationLevel = 'OA';
        this.LocationCode = this.selectedOA;
        this.salesService.getSalesLocationList('ZM', this.selectedOA)
            .subscribe(data => this.setReport('ZM', data), error => AlertMessage.Error = error);
    }
    getRegions() {
        this.selectedRegion = "";
        this.selectedArea = "";
        if (this.selectedZone) {
            this.LocationLevel = 'ZM';
            this.LocationCode = this.selectedZone;
        }
        else {
            this.LocationLevel = 'OA';
            this.LocationCode = this.selectedOA;
        }
        this.salesService.getSalesLocationList('RM', this.selectedZone)
            .subscribe(data => this.setReport('RM', data), error => AlertMessage.Error = error);
    }
    getAreas() {
        this.selectedArea = "";
        if (this.selectedRegion) {
            this.LocationLevel = 'RM';
            this.LocationCode = this.selectedRegion;
        }
        else {
            this.LocationLevel = 'ZM';
            this.LocationCode = this.selectedZone;
        }
        this.salesService.getSalesLocationList('AM', this.selectedRegion)
            .subscribe(data => this.setReport('AM', data), error => AlertMessage.Error = error);
    }
    getTerritories() {
        this.selectedTerritory = "";
        if (this.selectedArea) {
            this.LocationLevel = 'AM';
            this.LocationCode = this.selectedArea;
        }
        else {
            this.LocationLevel = 'RM';
            this.LocationCode = this.selectedRegion;
        }
        this.salesService.getSalesLocationList('TM', this.selectedArea)
            .subscribe(data => this.setReport('TM', data), error => AlertMessage.Error = error);
    }
    getTerritoryDetails() {
        if (this.selectedTerritory) {
            this.LocationLevel = 'TM';
            this.LocationCode = this.selectedTerritory;
        }
        else {
            this.LocationLevel = 'AM';
            this.LocationCode = this.selectedArea;
        }
    }
    setReport(LocationLevel, data) {
        if (LocationLevel == "OA") {
            this.OAList = data;
        }
        else if (LocationLevel == "ZM") {
            this.zoneNames = data;
        }
        else if (LocationLevel == "RM") {
            this.regionNames = data;
        }
        else if (LocationLevel == "AM") {
            this.areaNames = data;
        }
        else if (LocationLevel == "TM") {
            this.territoryNames = data;
        }
        this.getProductWiseSalesTarget();
    }
};
ProductWiseSalesTarget = __decorate([
    Component({
        templateUrl: 'ProductWiseSalesTarget.html'
    }),
    __metadata("design:paramtypes", [FormBuilder, AuthGuard, UserService, ProductService, SalesSearchService,
        SalesService, Router, ActivatedRoute])
], ProductWiseSalesTarget);
export { ProductWiseSalesTarget };
// End of main class
//# sourceMappingURL=ProductWiseSalesTarget.js.map