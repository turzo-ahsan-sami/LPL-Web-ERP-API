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
//Service
import { UserService } from '../../../services/user.service';
import { MISService } from '../../../services/mis.service';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let DepotSalesLocationMapping = class DepotSalesLocationMapping {
    constructor(authGuard, userService, misService) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.misService = misService;
        this.message = "";
        this.errors = "";
        this.DepotList = [];
        this.DepotLocationID = "";
        this.regionsList = [];
        this.selectedRegion = [0];
        this.selectedRegions = "";
        this.isRegionList = false;
    }
    ngOnInit() {
        this.message = "";
        this.errors = "";
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        $('#datePicker').val(Library.getMonthFirstDate());
        $('#datePicker2').val(Library.getTodayDate());
        this.getDepotLocationMapping();
        setTimeout("initJS()", 100);
    }
    //////////////////////////////////////////////////////
    getDepotLocationMapping() {
        this.message = "";
        this.errors = "";
        this.misService.getDepotLocationMapping()
            .subscribe(data => this.setDepotList(Config.log(data)), error => AlertMessage.Error = error);
    }
    setDepotList(data) {
        var LocationCode = "";
        var LocationName = "";
        for (var x = 0; x < data.length; x++) {
            if ((data[x]['LocationCode'] != LocationCode) && (data[x]['LocationName'] != LocationName)) {
                LocationName = data[x]['LocationName'];
            }
            else {
                data[x]['LocationName'] = '';
            }
        }
        for (var x = 0; x < data.length; x++) {
            this.selectedRegion[x] = 0;
        }
        for (var x = 0; x < data.length; x++) {
            if (data[x].RegionID != null)
                this.selectedRegion.push(data[x].RegionID);
        }
        this.DepotList = data;
    }
    loadRegionList(depot) {
        this.isRegionList = true;
        this.selectedDepot = depot;
        this.DepotLocationID = depot.DepotLocationID;
        this.misService.getRegionList()
            .subscribe(data => this.setRegionList(data), error => AlertMessage.Error = error);
    }
    setRegionList(data) {
        this.regionsList = data;
        this.selectedRegions = "";
        for (var x = 0; x < this.DepotList.length; x++) {
            if (this.DepotList[x]['LocationCode'] == this.selectedDepot['LocationCode']) {
                this.selectedRegions += this.DepotList[x]['RegionCode'] + ",";
            }
        }
        for (var x = 0; x < this.regionsList.length; x++) {
            if (this.selectedRegions.indexOf(this.regionsList[x]['LocationCode']) > -1) {
                this.regionsList[x]['IsSelected'] = true;
            }
        }
    }
    setRegion(index) {
        if (this.regionsList[index]['IsSelected']) {
            this.regionsList[index]['IsSelected'] = false;
        }
        else
            this.regionsList[index]['IsSelected'] = true;
    }
    saveRegions() {
        var log = [];
        for (var x = 0; x < this.regionsList.length; x++) {
            if (this.regionsList[x].IsSelected == true) {
                var item = {
                    RegionID: this.regionsList[x].LocationID,
                };
                log.push(item);
            }
        }
        var data = Library.encode(log);
        this.misService.saveRegionMapping(this.user.userid, this.DepotLocationID, data).subscribe(response => this.regionSaveSuccess(), error => this.errors = error);
    }
    regionSaveSuccess() {
        $('#btnCloseModal').click();
        this.message = "Successfully saved";
        this.getDepotLocationMapping();
    }
    deleteRegion(depotlocationid, regionid) {
        for (var x = 0; x < this.selectedRegion.length; x++) {
            if (this.selectedRegion[x] == regionid)
                this.selectedRegion[x] = 0;
        }
        this.misService.deleteRegion(depotlocationid, regionid)
            .subscribe(response => { this.getDepotLocationMapping(), this.message = "Successfully Deleted"; }, error => this.errors = error);
    }
}; // End of Main Class
DepotSalesLocationMapping = __decorate([
    Component({
        templateUrl: 'DepotSalesLocationMapping.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, MISService])
], DepotSalesLocationMapping);
export { DepotSalesLocationMapping };
//# sourceMappingURL=DepotSalesLocationMapping.js.map