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
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";
import { AuthorizedUser } from '../../../library/AuthorizedUser';
//Service
import { UserService } from '../../../services/user.service';
import { SalesService } from '../../../services/Sales.service';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let DoctorTerritoryMapping = class DoctorTerritoryMapping {
    constructor(authGuard, userService, salesService) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.salesService = salesService;
        this.doctorTerritoryMap = [];
        this.unassignedDoctorList = [];
        this.unassignedDoctorListTemp = [];
        this.selectedTerritory = null;
        this.searchDoctor = "";
        this.showAll = true;
        this.filterParameters = {
            byCode: '',
            byDoctor: '',
            byDegree: '',
            bySpeciality: '',
            byDesignation: '',
            byChamber: ''
        };
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
    }
    ngOnInit() {
        AlertMessage.init();
        this.clear();
        this.getDoctorTerritoryMap();
    }
    getDoctorTerritoryMap() {
        AlertMessage.clear();
        this.doctorTerritoryMap = [];
        var employeeid = "0";
        if (AuthorizedUser.isSalesManager(this.user) || AuthorizedUser.isRSM(this.user) || AuthorizedUser.isAreaManager(this.user))
            employeeid = this.user.employeeid;
        this.salesService.getDoctorTerritoryMap(employeeid)
            .subscribe(data => this.setDoctorTerritoryMap(data), error => AlertMessage.Error = error);
    }
    setDoctorTerritoryMap(data) {
        this.doctorTerritoryMap = data;
        this.doctorTerritoryMap.forEach(item => item['IsSelected'] = false);
    }
    loadDoctorsPanel(item) {
        this.clear();
        this.searchDoctor = "";
        this.doctorTerritoryMap.forEach(item => item['IsSelected'] = false);
        item['IsSelected'] = true;
        this.selectedTerritory = item;
    }
    getAllUnassignedDoctorList() {
        this.clear();
        this.searchDoctor = "";
        this.showAll = true;
        this.unassignedDoctorList = [];
        this.salesService.getUnassignedDoctorList(this.selectedTerritory.TerritoryID)
            .subscribe(data => this.setUnassignedDoctorList(data), error => AlertMessage.Error = error);
    }
    getDoctorsBySearch() {
        this.clear();
        this.showAll = false;
        this.unassignedDoctorList = [];
        console.log(this.searchDoctor);
        if (Library.isNullOrEmpty(this.searchDoctor))
            return;
        var searchtext = btoa(this.searchDoctor);
        this.salesService.getDoctorsBySearch(searchtext)
            .subscribe(data => this.setUnassignedDoctorList(data), error => AlertMessage.Error = error);
    }
    setUnassignedDoctorList(data) {
        this.unassignedDoctorList = data;
        this.unassignedDoctorList.forEach(item => item['IsSelected'] = false);
        this.unassignedDoctorList = Library.sortArrayAsc(this.unassignedDoctorList, 'DoctorName');
        this.unassignedDoctorListTemp = JSON.parse(JSON.stringify(this.unassignedDoctorList));
    }
    updateDoctorinTerritory() {
        AlertMessage.clear();
        var selectedDoctors = "";
        this.unassignedDoctorList.forEach(item => { if (item['IsSelected'])
            selectedDoctors += item['DoctorCode'] + ','; });
        if (Library.isNullOrZero(selectedDoctors)) {
            AlertMessage.Warning = "Please select a doctor.";
            return;
        }
        this.salesService.updateDoctorinTerritory(selectedDoctors, this.selectedTerritory.TerritoryID, this.user.employeeid)
            .subscribe(response => {
            AlertMessage.setDeleteSuccess();
            setTimeout(() => { this.selectedTerritory = null; this.clear(); this.getDoctorTerritoryMap(); }, 500);
        }, error => AlertMessage.Error = error);
    }
    deleteDoctorFromTerritory(item) {
        AlertMessage.clear();
        if (Library.isNullOrEmpty(item['TerritoryID']))
            return;
        if (Library.isNullOrEmpty(item['DoctorCode']))
            return;
        this.salesService.deleteDoctorFromTerritory(item.TerritoryID, item.DoctorCode, this.user.employeeid)
            .subscribe(response => {
            AlertMessage.setDeleteSuccess();
            setTimeout(() => { this.selectedTerritory = null; this.clear(); this.getDoctorTerritoryMap(); }, 500);
        }, error => AlertMessage.Error = error);
    }
    filterUnassignedDoctors() {
        this.unassignedDoctorList = JSON.parse(JSON.stringify(this.unassignedDoctorListTemp));
        if (!Library.isNullOrEmptyInput(this.filterParameters.byCode))
            this.unassignedDoctorList = Common.SearchFilter(this.unassignedDoctorList, this.filterParameters.byCode);
        if (!Library.isNullOrEmptyInput(this.filterParameters.byDoctor))
            this.unassignedDoctorList = Common.SearchFilter(this.unassignedDoctorList, this.filterParameters.byDoctor);
        if (!Library.isNullOrEmptyInput(this.filterParameters.byDegree))
            this.unassignedDoctorList = Common.SearchFilter(this.unassignedDoctorList, this.filterParameters.byDegree);
        if (!Library.isNullOrEmptyInput(this.filterParameters.bySpeciality))
            this.unassignedDoctorList = Common.SearchFilter(this.unassignedDoctorList, this.filterParameters.bySpeciality);
        if (!Library.isNullOrEmptyInput(this.filterParameters.byDesignation))
            this.unassignedDoctorList = Common.SearchFilter(this.unassignedDoctorList, this.filterParameters.byDesignation);
        if (!Library.isNullOrEmptyInput(this.filterParameters.byChamber))
            this.unassignedDoctorList = Common.SearchFilter(this.unassignedDoctorList, this.filterParameters.byChamber);
    }
    clear() {
        AlertMessage.clear();
        this.unassignedDoctorList = [];
        this.unassignedDoctorListTemp = [];
        this.filterParameters = {
            byCode: '',
            byDoctor: '',
            byDegree: '',
            bySpeciality: '',
            byDesignation: '',
            byChamber: ''
        };
    }
    sortData(Data, fieldName) {
        Data = Library.sortArray(Data, fieldName);
    }
}; // End of Main Class
DoctorTerritoryMapping = __decorate([
    Component({
        templateUrl: 'DoctorTerritoryMapping.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, SalesService])
], DoctorTerritoryMapping);
export { DoctorTerritoryMapping };
//# sourceMappingURL=DoctorTerritoryMapping.js.map