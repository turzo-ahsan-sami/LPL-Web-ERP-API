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
import { FormBuilder, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { AuthorizedUser } from "../../../library/AuthorizedUser";
import { AlertMessage } from "../../../library/AlertMessage";
//Service
import { UserService } from '../../../services/user.service';
import { MISService } from '../../../services/mis.service';
let Addressbook = class Addressbook {
    constructor(fb, http, misService, userService) {
        this.fb = fb;
        this.http = http;
        this.misService = misService;
        this.userService = userService;
        this.isIT = false;
        this.isHR = false;
        this.isMarketing = false;
        this.isSyncing = false;
        this.selectedLocationId = "";
        this.showPhoto = false;
        this.selectedDepartment = 'Both';
        this.searchText = "";
        this.SMSContent = "";
        this.selectedVacantLocationBufferEmployees = "";
        this.VacantLocationList = [];
        this.BufferEmployees = [];
        this.openedOAId = 0;
        this.openedZoneId = 0;
        this.openedRegionId = 0;
        this.openedAreaId = 0;
        this.openedTerritoryId = 0;
    }
    ngOnInit() {
        setTimeout("showLoader()", 100);
        this.user = this.userService.getLoggedUser();
        this.isIT = AuthorizedUser.isItLogin(this.user);
        this.isHR = AuthorizedUser.isHR(this.user);
        this.isMarketing = AuthorizedUser.isMarketing(this.user);
        this.selectedLocationId = this.user['locationcode'];
        this.loadLocation();
        this.getEmployees();
        this.initiateForm();
        setTimeout("initJS()", 500);
        setTimeout("hideLoader()", 1000);
    }
    initiateForm() {
        this.employeeForm = this.fb.group({
            'mobile': [null, Validators.compose([Validators.minLength(2), Validators.maxLength(50)])],
            'email': [null, Validators.compose([Validators.email, Validators.minLength(2), Validators.maxLength(50)])],
        });
    }
    loadLocation() {
        this.userService.getLocationList()
            .subscribe(data => this.setLocation(data), error => AlertMessage.Error = error);
    }
    setLocation(data) {
        this.locations = (data);
        for (let location of this.locations) {
            location['IsSelected'] = false;
        }
        setTimeout("initJS()", 500);
    }
    loadOfficeEmployees(locationid, indx) {
        this.selectedLocationId = locationid;
        for (let location of this.locations) {
            location['IsSelected'] = false;
        }
        this.locations[indx]['IsSelected'] = true;
        this.getEmployees();
    }
    getEmployees() {
        this.userService.getOfficeActiveEmployeesList(this.selectedLocationId)
            .subscribe(data => this.setEmployees(data), error => AlertMessage.Error = error);
    }
    setEmployees(data) {
        this.employees = data;
        setTimeout("initJS()", 500);
    }
    searchEmployee() {
        this.userService.searchEmployee(this.searchText)
            .subscribe(data => this.setEmployees(data), error => AlertMessage.Error = error);
        setTimeout("initJS()", 500);
        setTimeout("hideLoader()", 100);
    }
    loadUserAccount(employeeID) {
        this.employeeInfo = null;
        this.userService.getEmployee(employeeID)
            .subscribe(data => this.setUserAccount(data), error => AlertMessage.Error = error);
    }
    setUserAccount(data) {
        this.employeeInfo = data,
            setTimeout("initJS()", 500);
    }
    saveEmployee() {
        this.userService.updateUserContact(this.employeeInfo['UserID'], this.employeeInfo['EmployeeID'], this.employeeInfo['EmployeeName'], this.employeeInfo['Department'], this.employeeInfo['Designation'], this.employeeInfo['Mobile'], this.employeeInfo['Email'])
            .subscribe(data => this.setSaveSuccess(data), error => AlertMessage.Error = error);
        this.uploadEmployeeSignature(this.employeeInfo['EmployeeID']);
    }
    setSaveSuccess(res) {
        $('#btnCloseModal').click();
        AlertMessage.Message = "Successfully saved";
    }
    fileChange($event) {
        this.fileList = $event.target.files;
    }
    uploadEmployeeSignature(employeeID) {
        AlertMessage.clear();
        if (this.fileList.length > 0) {
            let formData = new FormData();
            for (var x = 0; x < this.fileList.length; x++) {
                let file = this.fileList[x];
                formData.append('uploadFile', file, file.name);
            }
            // let headers = new Headers()  
            // let options = new RequestOptions({ headers: headers });  
            let URL = Config.getAPI("image/upload/" + employeeID + "/0");
            this.http.post(URL.trim(), formData, Config.getHeaders())
                .subscribe(response => AlertMessage.Message = 'Image Uploaded Successfully', error => AlertMessage.Warning = 'Image Upload Failed');
            // this.http.post(apiUrl1, formData, options)  
            // .map(res => res.json())  
            // .catch(error => Observable.throw(error))  
            // .subscribe(  
            // 	data => this.updateSignatureInfo(data),  
            // 	error => AlertMessage.Warning = 'Image Upload Failed'  
            // )  
        }
    }
    searchEmployeeOnEnter(event) {
        if (event.key == "Enter")
            this.searchEmployee();
    }
    setSMSData(user) {
        this.SMSContent = "";
        this.getEmployeeShortDetails(user['EmployeeID']);
    }
    getEmployeeShortDetails(EmployeeID) {
        this.userShortDetails = [];
        this.userService.getEmployeeShortDetails(EmployeeID)
            .subscribe(data => this.userShortDetails = data, error => AlertMessage.Error = error);
    }
    sendSMS() {
        AlertMessage.Message = "Sending SMS. Please wait";
        this.userService.sendSMS(this.userShortDetails['Mobile'], this.userShortDetails['EmployeeID'], this.SMSContent, "", this.user['employeeid'])
            .subscribe(data => this.setSMSSuccess(data), error => AlertMessage.Warning = 'Failure to send SMS');
    }
    setSMSSuccess(data) {
        this.SMSContent = "";
        $('#closeSMSCred').click();
        AlertMessage.Message = 'SMS successfully sent';
    }
    selectDepartment(selectedDepartment) {
        this.selectedDepartment = "";
        this.selectedVacantLocationBufferEmployees = "";
        this.searchText = "";
        this.selectedDepartment = selectedDepartment;
        if (this.selectedDepartment.toLowerCase() == 'sales')
            this.getOAEmployeeList();
        else if (this.selectedDepartment.toLowerCase() == 'depot')
            this.getDepotEmployeeList();
        else if (this.selectedDepartment.toLowerCase() == 'both')
            this.getEmployees();
    }
    setSearch(searchText) {
        this.selectedDepartment = "";
        this.selectedVacantLocationBufferEmployees = "";
        this.searchText = "";
        this.searchText = searchText;
        this.selectedDepartment = 'Both';
        this.searchEmployee();
    }
    setPhoto() {
        this.showPhoto = !this.showPhoto;
    }
    VacantLocationBufferEmployees(selectedVacantLocationBufferEmployees) {
        setTimeout("showLoader()", 100);
        this.selectedDepartment = "";
        this.selectedVacantLocationBufferEmployees = "";
        this.searchText = "";
        this.selectedVacantLocationBufferEmployees = selectedVacantLocationBufferEmployees;
        if (this.selectedVacantLocationBufferEmployees == 'Vacant Locations') {
            this.userService.getVacantLocationList()
                .subscribe(data => this.setVacantLocationBufferEmployees(data), errors => AlertMessage.Error = errors);
        }
        else if (this.selectedVacantLocationBufferEmployees == 'Buffer Employees') {
            this.userService.searchEmployee("BUFFER")
                .subscribe(data => this.setVacantLocationBufferEmployees(data), error => AlertMessage.Error = error);
        }
    }
    setVacantLocationBufferEmployees(data) {
        if (this.selectedVacantLocationBufferEmployees == 'Vacant Locations')
            this.VacantLocationList = data;
        else if (this.selectedVacantLocationBufferEmployees == 'Buffer Employees')
            this.BufferEmployees = data;
        setTimeout("initJS()", 500);
        setTimeout("hideLoader()", 100);
    }
    getDepotEmployeeList() {
    }
    // SALES 
    // OA
    getOAEmployeeList() {
        setTimeout("showLoader()", 100);
        this.userService.getSalesLocationWiseEmployees('OA', '0')
            .subscribe(data => this.setOAEmployeeList(data), error => AlertMessage.Error = error);
    }
    setOAEmployeeList(data) {
        this.OAEmployees = [];
        this.ZoneEmployees = [];
        this.RegionEmployees = [];
        this.AreaEmployees = [];
        this.TerritoryEmployees = [];
        this.openedOAId = this.openedZoneId = this.openedRegionId = this.openedAreaId = 0;
        this.OAEmployees = data;
        setTimeout("initJS()", 500);
        setTimeout("hideLoader()", 100);
    }
    // ZONE
    getZoneEmployees(selectedOAEmployees) {
        setTimeout("showLoader()", 100);
        if (this.openedOAId == selectedOAEmployees['LocationID']) {
            this.openedOAId = 0;
            return;
        }
        this.openedOAId = selectedOAEmployees['LocationID'];
        this.selectedOA = selectedOAEmployees;
        this.ZoneEmployees = [];
        this.RegionEmployees = [];
        this.AreaEmployees = [];
        this.TerritoryEmployees = [];
        this.openedZoneId = this.openedRegionId = this.openedAreaId = 0;
        var oaID = "0";
        if (this.user['locationlevel'] == 'ZM') {
            this.openedOAId = 1;
            oaID = this.user['locationcode'];
        }
        else
            oaID = this.selectedOA['LocationCode'];
        this.userService.getSalesLocationWiseEmployees('ZM', oaID)
            .subscribe(data => this.setZoneEmployees(data), error => AlertMessage.Error = error);
    }
    setZoneEmployees(data) {
        this.ZoneEmployees = data;
        setTimeout("scrollToDiv2('tblZoneDetails" + this.selectedOA['LocationCode'] + "',100)", 100);
        setTimeout("hideLoader()", 100);
        setTimeout("initJS()", 500);
    }
    // REGION 
    getRegionEmployees(zone) {
        setTimeout("showLoader()", 100);
        if (this.openedZoneId == zone['LocationID']) {
            this.openedZoneId = 0;
            return;
        }
        this.openedZoneId = zone['LocationID'];
        this.selectedZone = zone;
        this.RegionEmployees = [];
        this.AreaEmployees = [];
        this.TerritoryEmployees = [];
        this.openedRegionId = this.openedAreaId = 0;
        var zoneID = "0";
        if (this.user['locationlevel'] == 'RM') {
            zoneID = this.user['locationcode'];
            this.openedZoneId = 1;
        }
        else
            zoneID = this.selectedZone['LocationCode'];
        this.userService.getSalesLocationWiseEmployees('RM', zoneID)
            .subscribe(data => this.setRegionEmployees(data), error => AlertMessage.Error = error);
    }
    setRegionEmployees(data) {
        this.RegionEmployees = data;
        this.openedZoneId = 1;
        setTimeout("scrollToDiv2('tblRegionDetails" + this.selectedZone['LocationCode'] + "',100)", 100);
        setTimeout("hideLoader()", 100);
        setTimeout("initJS()", 500);
    }
    // Area 
    getAreaEmployees(region) {
        setTimeout("showLoader()", 100);
        if (this.openedRegionId == region['LocationID']) {
            this.openedRegionId = 0;
            return;
        }
        this.openedRegionId = region['LocationID'];
        this.selectedRegion = region;
        this.AreaEmployees = [];
        this.TerritoryEmployees = [];
        this.openedAreaId = 0;
        var regionID = "0";
        if (this.user['locationlevel'] == 'AM') {
            this.openedZoneId = 0;
            this.openedRegionId = 1;
            regionID = this.user['locationcode'];
        }
        else
            regionID = this.selectedRegion['LocationCode'];
        this.userService.getSalesLocationWiseEmployees('AM', regionID)
            .subscribe(data => this.setAreaEmployees(data), error => AlertMessage.Error = error);
    }
    setAreaEmployees(data) {
        this.AreaEmployees = data;
        this.openedRegionId = 1;
        setTimeout("scrollToDiv2('tblAreaDetails" + this.selectedRegion['LocationCode'] + "',100)", 100);
        setTimeout("hideLoader()", 100);
        setTimeout("initJS()", 500);
    }
    // Territory 
    getTerritoryEmployees(area) {
        setTimeout("showLoader()", 100);
        if (this.openedAreaId == area['LocationID']) {
            this.openedAreaId = 0;
            return;
        }
        this.openedAreaId = area['LocationID'];
        this.selectedArea = area;
        this.TerritoryEmployees = [];
        var areaID = "0";
        areaID = this.selectedArea['LocationCode'];
        this.userService.getSalesLocationWiseEmployees('TM', areaID)
            .subscribe(data => this.setTerritoryEmployees(data), error => AlertMessage.Error = error);
    }
    setTerritoryEmployees(data) {
        this.TerritoryEmployees = data;
        setTimeout("scrollToDiv2('tblTerritoryDetails" + this.selectedArea['LocationCode'] + "',100)", 100);
        setTimeout("hideLoader()", 100);
        setTimeout("initJS()", 500);
    }
    sortEmployees(fieldName) {
        this.employees = Library.sortArray(this.employees, fieldName);
    }
    checkBirthday(dob) {
        if (dob == null || dob.length == 0)
            return false;
        if (moment(dob).format('D-M') == moment().format('D-M'))
            return true;
        return false;
    }
    syncData(ProcedureName) {
        this.isSyncing = true;
        this.misService.executeProcedure(ProcedureName)
            .subscribe(data => this.finishSync()
        //error => this.setError(error)
        );
    }
    finishSync() {
        this.isSyncing = false;
        AlertMessage.Message = "Completed Sync";
    }
};
Addressbook = __decorate([
    Component({
        templateUrl: 'addressbook.html'
    }),
    __metadata("design:paramtypes", [FormBuilder, HttpClient, MISService, UserService])
], Addressbook);
export { Addressbook };
//# sourceMappingURL=addressbook.js.map