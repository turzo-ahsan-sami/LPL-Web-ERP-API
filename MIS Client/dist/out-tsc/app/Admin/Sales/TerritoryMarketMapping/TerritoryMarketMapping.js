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
import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
import { CommonDataEntryClass } from "../../../classes/CommonDataEntry.class";
//Service
import { UserService } from '../../../services/user.service';
import { SalesAnalysisService } from '../../../services/salesAnalysis.service';
import { SalesMarketService } from '../../../services/salesMarket.service';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let TerritoryMarketMapping = class TerritoryMarketMapping {
    constructor(userService, salesService, authGuard, marketService) {
        this.userService = userService;
        this.salesService = salesService;
        this.authGuard = authGuard;
        this.marketService = marketService;
        this.allData = 0;
        this.openedOAId = 0;
        this.openedZoneId = 0;
        this.openedRegionId = 0;
        this.openedAreaId = 0;
        this.openedTerritoryId = 0;
        this.newMarketName = "";
        this.isNewmarket = false;
        this.searchMarket = "";
        this.selectedLocation = null;
        this.salesLocationMarketList = [];
        this.CommonDataEntryClass = new CommonDataEntryClass();
        this.isMarketSaved = true;
        this.isApproved = true;
        this.selectedDistrict = "";
        this.DistrictList = [];
        this.selectedUpazila = "";
        this.UpazilaList = [];
        this.newUpazilaName = "";
        this.isNewUpazilaEntry = false;
        this.selectedThana = "";
        this.ThanaList = [];
        this.newThanaName = "";
        this.isNewThanaEntry = false;
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
    }
    ngOnInit() {
        if (this.user.locationlevel == "" || this.user.locationlevel == "OA") {
            this.allData = 1;
            this.getDailySalesOAWise();
        }
        else if (this.user.locationlevel == "ZM") {
            this.getDailySalesZoneWise();
        }
        else if (this.user.locationlevel == "RM") {
            this.getDailySalesRegionWise();
        }
        else if (this.user.locationlevel == "AM") {
            this.getDailySalesAreaWise();
        }
        this.getDistrictList();
    }
    getDailySalesOAWise() {
        AlertMessage.clear();
        this.closeRightPanel();
        this.OASales = this.zoneSales = this.regionSales = this.areaSales = this.territorySales = null;
        this.openedOAId = this.openedZoneId = this.openedRegionId = this.openedAreaId = 0;
        this.salesService.getEmployeeWiseMarketReport(this.user['employeeid'], 'OA', '0')
            .subscribe(data => this.OASales = data, error => AlertMessage.Error = error);
        setTimeout("calculateTableTotal('tblOA')", 500);
    }
    getZoneSales(selectedOASales) {
        AlertMessage.clear();
        this.closeRightPanel();
        if (this.openedOAId == selectedOASales['LocationID']) {
            this.openedOAId = 0;
            return;
        }
        this.openedOAId = selectedOASales['LocationID'];
        this.selectedOA = selectedOASales;
        this.getDailySalesZoneWise();
    }
    getDailySalesZoneWise() {
        this.zoneSales = this.regionSales = this.areaSales = this.territorySales = null;
        this.openedZoneId = this.openedRegionId = this.openedAreaId = 0;
        var oaID = "0";
        if (this.user['locationlevel'] == 'ZM') {
            this.openedOAId = 1;
            oaID = this.user['locationcode'];
        }
        else
            oaID = this.selectedOA['LocationCode'];
        this.salesService.getEmployeeWiseMarketReport(this.user['employeeid'], 'ZM', oaID)
            .subscribe(data => this.zoneSales = data, error => AlertMessage.Error = error);
        if (this.user.locationlevel == "OA")
            setTimeout("scrollToDiv2('tblZoneDetails" + this.selectedOA['LocationCode'] + "',100)", 100);
    }
    getRegionSales(zone) {
        AlertMessage.clear();
        this.closeRightPanel();
        if (this.openedZoneId == zone['LocationID']) {
            this.openedZoneId = 0;
            return;
        }
        this.openedZoneId = zone['LocationID'];
        this.selectedZone = zone;
        this.getDailySalesRegionWise();
    }
    getDailySalesRegionWise() {
        this.regionSales = this.areaSales = this.territorySales = null;
        this.openedRegionId = this.openedAreaId = 0;
        var zoneID = "0";
        if (this.user['locationlevel'] == 'RM') {
            zoneID = this.user['locationcode'];
            this.openedZoneId = 1;
        }
        else
            zoneID = this.selectedZone['LocationCode'];
        this.salesService.getEmployeeWiseMarketReport(this.user['employeeid'], 'RM', zoneID)
            .subscribe(data => { this.regionSales = data; this.openedZoneId = 1; }, error => AlertMessage.Error = error);
        if (this.user.locationlevel == "OA" || this.user.locationlevel == "ZM")
            setTimeout("scrollToDiv2('tblRegionDetails" + this.selectedZone['LocationCode'] + "',100)", 100);
    }
    getAreaSales(region) {
        AlertMessage.clear();
        this.closeRightPanel();
        if (this.openedRegionId == region['LocationID']) {
            this.openedRegionId = 0;
            return;
        }
        this.openedRegionId = region['LocationID'];
        this.selectedRegion = region;
        this.getDailySalesAreaWise();
    }
    getDailySalesAreaWise() {
        this.areaSales = this.territorySales = null;
        this.openedAreaId = 0;
        var regionID = "0";
        if (this.user['locationlevel'] == 'AM') {
            this.openedZoneId = 0;
            this.openedRegionId = 1;
            regionID = this.user['locationcode'];
        }
        else
            regionID = this.selectedRegion['LocationCode'];
        this.salesService.getEmployeeWiseMarketReport(this.user['employeeid'], 'AM', regionID)
            .subscribe(data => { this.areaSales = data; this.openedRegionId = 1; }, error => AlertMessage.Error = error);
        if (this.user.locationlevel == "OA" || this.user.locationlevel == "ZM" || this.user.locationlevel == "RM")
            setTimeout("scrollToDiv2('tblAreaDetails" + this.selectedRegion['LocationCode'] + "',100)", 100);
    }
    getTerritorySales(area) {
        AlertMessage.clear();
        this.closeRightPanel();
        if (this.openedAreaId == area['LocationID']) {
            this.openedAreaId = 0;
            return;
        }
        this.openedAreaId = area['LocationID'];
        this.selectedArea = area;
        this.getDailySalesTerritoryWise();
    }
    getDailySalesTerritoryWise() {
        this.territorySales = null;
        var areaID = "0";
        areaID = this.selectedArea['LocationCode'];
        this.salesService.getEmployeeWiseMarketReport(this.user['employeeid'], 'TM', areaID)
            .subscribe(data => this.territorySales = data, error => AlertMessage.Error = error);
        if (this.user.locationlevel == "OA" || this.user.locationlevel == "ZM" || this.user.locationlevel == "RM" || this.user.locationlevel == "AM")
            setTimeout("scrollToDiv2('tblTerritoryDetails" + this.selectedArea['LocationCode'] + "',100)", 100);
    }
    loadMarketList(selectedTerritory) {
        AlertMessage.clear();
        this.closeRightPanel();
        this.selectedTerritory = selectedTerritory;
        this.newMarketName = "";
        this.isNewmarket = false;
        this.selectedDistrict = "";
        this.UpazilaList = [];
        this.selectedUpazila = "";
        this.newUpazilaName = "";
        this.isNewUpazilaEntry = false;
        this.selectedThana = "";
        this.ThanaList = [];
        this.newThanaName = "";
        this.isNewThanaEntry = false;
        this.salesService.getTerritoryWiseMarketList(this.selectedTerritory.LocationCode)
            .subscribe(data => this.setMarketList(data), error => AlertMessage.Error = error);
    }
    setMarketList(data) {
        this.marketList = data;
        this.marketList.forEach(item => item['editMarketName'] = false);
    }
    saveSalesMarketInTerritory() {
        if (Library.isNullOrEmpty(this.newMarketName)) {
            AlertMessage.Warning = "Please enter market name.";
            return;
        }
        this.isMarketSaved = false;
        this.salesService.saveSalesMarketInTerritory(this.ID, this.newMarketName, this.selectedTerritory.LocationCode, this.user['employeeid'])
            .subscribe(response => {
            AlertMessage.setSuccessMessage("Saved successfully");
            setTimeout(() => { this.loadMarketList(this.selectedTerritory); this.isMarketSaved = true; }, 500);
        }, error => AlertMessage.Error = error);
    }
    deleteMarketInTerritory(deleteLocation = 'TM') {
        this.salesService.deleteMarketInTerritory(this.ID, this.user['employeeid'])
            .subscribe(response => {
            AlertMessage.setSuccessMessage("Delete successful");
            setTimeout(() => {
                if (deleteLocation == 'TM')
                    this.loadMarketList(this.selectedTerritory);
                else
                    this.getEmployeeWiseMarketList(this.selectedLocation, this.selectedLocationLevel);
            }, 500);
        }, error => AlertMessage.Error = error);
    }
    approveSalesMarket() {
        if (Library.isNullOrEmpty(this.ID))
            return;
        this.salesService.approveSalesMarket(this.ID, this.user['employeeid'])
            .subscribe(response => {
            AlertMessage.setSuccessMessage("Successfully approved");
            setTimeout(() => {
                this.getEmployeeWiseMarketList(this.selectedLocation, this.selectedLocationLevel);
            }, 500);
        }, error => AlertMessage.Error = error);
    }
    approveAllSalesMarket() {
        if (Library.getLength(this.salesLocationMarketList) == 0)
            return;
        var code = "";
        this.salesLocationMarketList.forEach(item => code += item['MarketID'] + ',');
        this.salesService.approveAllSalesMarket(code, this.user['employeeid'])
            .subscribe(response => {
            AlertMessage.setSuccessMessage("Successfully approved");
            setTimeout(() => {
                this.getEmployeeWiseMarketList(this.selectedLocation, this.selectedLocationLevel);
            }, 500);
        }, error => AlertMessage.Error = error);
    }
    getEmployeeWiseMarketList(item, locationlevel = '0') {
        AlertMessage.clear();
        this.closeRightPanel();
        this.selectedLocation = item;
        this.selectedLocationLevel = locationlevel;
        if (Library.isNullOrEmpty(this.selectedLocation.EmployeeID) || Library.isNullOrEmpty(this.selectedLocation.LocationCode))
            return;
        this.salesService.getEmployeeWiseMarketList(this.selectedLocation.EmployeeID, locationlevel, this.selectedLocation.LocationCode)
            .subscribe(data => this.salesLocationMarketList = Config.log(data), error => AlertMessage.Error = error);
    }
    sortData(Data, filedName) {
        Data = Library.sortArray(Data, filedName);
    }
    closeRightPanel() {
        this.selectedLocation = null;
        this.selectedTerritory = null;
        this.marketList = [];
        this.salesLocationMarketList = [];
        this.isNewmarket = false;
        this.newMarketName = '';
    }
    AddOrEditMarket(id, marketname, district, upazila, thana) {
        this.isMarketSaved = true;
        this.ID = id;
        this.isNewmarket = true;
        this.newMarketName = marketname;
        // this.getDistrictList(); 
        this.isNewUpazilaEntry = false;
        this.isNewThanaEntry = false;
        // this.selectedDistrict = district;
        // this.selectedUpazila = upazila;
        // this.selectedThana = thana;
    }
    getDistrictList() {
        // this.selectedDistrict = "";
        // this.selectedUpazila = "";
        // this.selectedThana = "";
        this.marketService.getDistrictList()
            .subscribe(data => this.DistrictList = (data), error => AlertMessage.Error = error);
    }
    getUpazilaList() {
        // this.selectedUpazila = "";
        this.marketService.getUpazilaList(this.selectedDistrict)
            .subscribe(data => this.UpazilaList = (data), error => AlertMessage.Error = error);
    }
    getThanaList() {
        // this.selectedThana = "";
        this.marketService.getThanaList(this.selectedDistrict)
            .subscribe(data => this.ThanaList = (data), error => AlertMessage.Error = error);
    }
    saveSalesMarket() {
        if (Library.isNullOrEmpty(this.newMarketName)) {
            AlertMessage.Warning = "Please enter market name.";
            return;
        }
        if (this.isNewUpazilaEntry) {
            if (Library.isNullOrEmpty(this.newUpazilaName)) {
                AlertMessage.Warning = "Please enter upazila name.";
                return;
            }
            this.selectedUpazila = '0';
            if (this.UpazilaList.some(r => (r.UpazilaName.toLowerCase() == this.newUpazilaName.toLowerCase()))) {
                AlertMessage.Warning = "Upazila already exists";
                return;
            }
        }
        if (this.isNewThanaEntry) {
            if (Library.isNullOrEmpty(this.newThanaName)) {
                AlertMessage.Warning = "Please enter thana name.";
                return;
            }
            this.selectedThana = '0';
            if (this.ThanaList.some(r => (r.ThanaName.toLowerCase() == this.newThanaName.toLowerCase()))) {
                AlertMessage.Warning = "Thana already exists";
                return;
            }
        }
        this.isMarketSaved = false;
        var newMarket = {
            ID: this.ID,
            MarketName: this.newMarketName.trim(),
            ThanaID: this.selectedThana,
            ThanaName: this.newThanaName.trim(),
            UpazilaID: this.selectedUpazila,
            UpazilaName: this.newUpazilaName.trim(),
            DistrictID: this.selectedDistrict,
            TerritoryID: this.selectedTerritory.LocationCode,
            EmployeeID: this.user['employeeid']
        };
        this.marketService.saveSalesMarket(newMarket)
            .subscribe(response => this.setSaveSuccess(), error => AlertMessage.Error = error);
    }
    setSaveSuccess() {
        AlertMessage.setSuccessMessage("Saved successfully");
        this.getUpazilaList();
        this.getThanaList();
        setTimeout(() => {
            this.isMarketSaved = true;
            if (this.ID == '0') {
                this.isNewThanaEntry = false;
                this.newThanaName = "";
                this.isNewUpazilaEntry = false;
                this.newUpazilaName = "";
                this.newMarketName = "";
            }
            else {
                this.isNewmarket = false;
                this.loadMarketList(this.selectedTerritory);
            }
        }, 1000);
    }
    clearEntryForm() {
        this.newMarketName = "";
        this.isNewmarket = false;
        // this.DistrictList = [];
        // this.selectedDistrict = "";
        this.UpazilaList = [];
        this.selectedUpazila = "";
        this.newUpazilaName = "";
        this.isNewUpazilaEntry = false;
        this.selectedThana = "";
        this.ThanaList = [];
        this.newThanaName = "";
        this.isNewThanaEntry = false;
    }
}; // END of MAIN CLASS
TerritoryMarketMapping = __decorate([
    Component({
        templateUrl: 'TerritoryMarketMapping.html'
    }),
    __metadata("design:paramtypes", [UserService, SalesAnalysisService, AuthGuard, SalesMarketService])
], TerritoryMarketMapping);
export { TerritoryMarketMapping };
//# sourceMappingURL=TerritoryMarketMapping.js.map