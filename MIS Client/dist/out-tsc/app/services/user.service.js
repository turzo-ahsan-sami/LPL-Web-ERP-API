var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs/Observable';
import 'rxjs/add/operator/map';
import 'rxjs/add/operator/catch';
import 'rxjs/add/observable/throw';
import { Config } from "../config";
import { Library } from "../library/library";
import { User } from "../classes/user";
import { MasterService } from './masterService';
let UserService = class UserService {
    constructor(http, masterService) {
        this.http = http;
        this.masterService = masterService;
    }
    saveUser(firstname, lastname, email, mobile, password, usertypeid, areaid, address) {
        return this.masterService.post("/user/create", {
            firstname: firstname,
            lastname: lastname,
            email: email,
            mobile: mobile,
            password: password,
            usertypeid: usertypeid,
            areaid: areaid,
            address: address
        });
    }
    updateUser(userid, firstname, lastname, email, mobile, usertypeid, areaid, address) {
        return this.masterService.post("/user/update/" + userid, {
            firstname: firstname,
            lastname: lastname,
            email: email,
            mobile: mobile,
            usertypeid: usertypeid,
            areaid: areaid,
            address: address
        });
    }
    saveClientUser(firstname, lastname, email, mobile, password, usertypeid, areaid, companyname, address) {
        return this.masterService.post("/client/user/create", {
            firstname: firstname,
            lastname: lastname,
            email: email,
            mobile: mobile,
            password: password,
            usertypeid: usertypeid,
            areaid: areaid,
            companyname: companyname,
            address: address
        });
    }
    changeUserPassword(userid, currentpassword, newpassword) {
        return this.masterService.post("user/changepassword", {
            userid: userid,
            currentpassword: currentpassword,
            newpassword: newpassword,
        });
    }
    signIn(usercode, password, logDetails) {
        Library.setLogout();
        let params = {
            ClientId: logDetails,
            grant_type: Config.GRANT_TYPE,
            username: usercode,
            password: password
        };
        // Encodes the parameters.  
        let body = Library.encodeParams(params);
        return this.masterService.login("token", body);
    }
    setToken(res) {
        this.setLoggedUserData(res);
        localStorage.setItem('token', res['access_token']);
    }
    getToken() { return localStorage.getItem('token'); }
    getLoggedUser() {
        var user = localStorage.getItem('user');
        if (user == null || user == undefined || user === "undefined")
            return null;
        return Library.decode(user);
    }
    deleteUser(userid) { return this.masterService.delete('user/' + userid); }
    updateLog(userid, GUID, DeviceInfo, LocationInfo) {
        return this.masterService.post('update/client/details', {
            UserID: userid,
            GUID: GUID,
            DeviceInfo: DeviceInfo,
            LocationInfo: LocationInfo
        });
    }
    // GET ALL TBLUSER
    getAllUser() { return this.masterService.get('user/'); }
    getUser(userid) { return this.masterService.get('user/' + userid); }
    getUserByType(userTypeId) { return this.masterService.get('user/type/' + userTypeId); }
    getSalesReport(year, month) { return this.masterService.get('sales/report/' + year + "/" + month); }
    getDepartmentList() { return this.masterService.get('employee/department/list'); }
    getLocationList() { return this.masterService.get('office/location/list'); }
    getOfficeActiveEmployeesList(locationID) { return this.masterService.get('employee/list/' + locationID); }
    getOfficeActiveEmployeesListWithImages(locationID) { return this.masterService.get('employee/images/list/' + locationID); }
    getEmployee(employeeID) { return this.masterService.get('employee/' + employeeID); }
    getEmployeeShortDetails(employeeID) { return this.masterService.get('user/short/details/' + employeeID); }
    getEmployeeByLocationCode(locationID) { return this.masterService.get('location/code/wise/employee/list/' + locationID); }
    searchEmployee(searchText) { return this.masterService.get('employee/search/' + searchText); }
    getEmployeesNoUser() { return this.masterService.get("sales/employee/has/nouseraccount"); }
    getUserPrivileges(userid) { return this.masterService.get('user/privilege/list/' + userid); }
    getUserFavoriteMenus(userid) { return this.masterService.get('user/favorite/menu/' + userid); }
    // SAVE USER PRIVILEGE
    saveUserPrivilege(PrivilegeDetails) {
        return this.masterService.post("/user/privilege/create", { privilegedetails: PrivilegeDetails });
    }
    updateUserContact(userid, employeeid, employeename, department, designation, mobile, email) {
        return this.masterService.post("/employee", {
            userid: userid,
            employeeid: employeeid,
            employeename: employeename,
            department: department,
            designation: designation,
            mobile: mobile,
            email: email
        });
    }
    hasAuthentication() {
        const token = this.getToken();
        if (token != undefined && token.length > 15)
            return true;
        else
            return false;
    }
    errorHandler(error) { return Observable.throw(error || "Server Error"); }
    setLoggedUserData(res) {
        var user = new User();
        user.userid = res['userid'];
        user.employeeid = res['employeeid'];
        user.firstname = res['firstname'];
        user.employeename = res['employeename'];
        user.usercode = res['usercode'];
        user.depotcode = res['depotcode'];
        user.locationcode = res['locationcode'];
        user.locationlevel = res['locationlevel'];
        user.locationname = res['locationname'];
        user.department = res['department'];
        user.designation = res['designation'];
        user.email = res['email'];
        user.profileimagename = res['profileimagename'];
        user.signaturefilename = res['signaturefilename'];
        user.isitlogin = res['isitlogin'];
        user.dob = res['dob'];
        localStorage.setItem("user", Library.encode(user));
    }
    loadEmployeeInfo(searchType, searchValue) {
        searchValue = Library.encode(searchValue);
        return this.masterService.get('user/info/active/' + searchType + "/" + searchValue);
    }
    loadSalesManagerEmployees() { return this.masterService.get('sales/manager/employee/list'); }
    loadSalesEmployees() { return this.masterService.get('sales/employee/list'); }
    loadLocationWiseEmployees(LocationOrderNo, ParentLocationID) { return this.masterService.get('location/wise/employee/list/' + LocationOrderNo + "/" + ParentLocationID); }
    loadLocationWiseSalesEmployees(LocationOrderNo, ParentLocationID) { return this.masterService.get('sales/manager/organizational/chart/' + LocationOrderNo + "/" + ParentLocationID); }
    updateUserPassword(userid, currentpassword, newpassword) {
        return this.masterService.post("user/password/change/" + userid + "/" + currentpassword + "/" + newpassword, {});
    }
    updatePasswordRegistry(userid, emailpassword) {
        return this.masterService.post('user/email/password/change/' + userid, {
            Email: "",
            EmailPassword: emailpassword
        });
    }
    sendSMS(RecipientMobileNo, RecipientEmployeeID, SMSContent, Reason, SenderEmployeeID) {
        return this.masterService.post('user/sms/send', {
            RecipientMobileNo: RecipientMobileNo,
            RecipientEmployeeID: RecipientEmployeeID,
            SMSContent: SMSContent,
            Reason: Reason,
            SenderEmployeeID: SenderEmployeeID
        });
    }
    ///////////////////////////////////////
    ///////////     File Upload Method
    //////////////////////////////////////
    uploadSignature(formData, userid) {
        const signature = formData;
        const userID = userid;
        return this.http.post(Config.getAPI(""), {
            signature: signature,
            userID: userID
        }, Config.getHeaders());
    }
    hasUserThisMenuPrivilege(UserId, Route) {
        return this.masterService.post("user/privilege/check/", {
            UserID: UserId,
            Route: Route
        });
    }
    // Password Registry
    getPasswordRegistry(EmployeeCode) { return this.masterService.get('employee/password/registry/' + EmployeeCode); }
    setITLogin(EmployeeCode) { return this.masterService.get('it/login/' + EmployeeCode); }
    setMultipleUserPrivileges(MenuID, UserIds, CreatedById) {
        return this.masterService.post("user/privilege/create/multiple", {
            MenuID: MenuID,
            UserIds: UserIds,
            CreatedById: CreatedById
        });
    }
    saveCreateNewUser(UserCode, Password, EmployeeID, CreatedById) {
        return this.masterService.post("user/create/new", {
            UserCode: UserCode,
            Password: Password,
            EmployeeID: EmployeeID,
            CreatedById: CreatedById
        });
    }
    checkUserThisMenuPrivilege(UserId, Route) {
        return this.masterService.post("user/privilege/check/", {
            UserID: UserId,
            Route: Route
        });
    }
    getUserLastNotification(UserID, LastNotificationID, ActivatedRoute) { return this.masterService.get('user/last/notification/' + UserID + "/" + LastNotificationID + "/" + ActivatedRoute); }
    getVacantLocationList() { return this.masterService.get("location/vacant/list"); }
    getSalesLocationWiseEmployees(LocationLevel, ParentLocationCode) { return this.masterService.get("location/employee/" + LocationLevel + "/" + ParentLocationCode); }
    getSalesEmployeesLocationWise(LocationLevel, ParentLocationCode) { return this.masterService.get("location/list/" + LocationLevel + "/" + ParentLocationCode); }
    getSearchResult(EmployeeCode, SearchText) { return this.masterService.get("search/result/" + EmployeeCode + "/" + btoa(SearchText)); }
};
UserService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [HttpClient, MasterService])
], UserService);
export { UserService };
//# sourceMappingURL=user.service.js.map