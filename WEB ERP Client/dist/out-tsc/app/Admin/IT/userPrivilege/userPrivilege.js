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
import { Router } from '@angular/router';
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
//Service
import { UserService } from '../../../services/user.service';
import { MenuService } from '../../../services/menu.service';
let UserPrivilege = class UserPrivilege {
    constructor(router, userService, authGuard, menuService) {
        this.router = router;
        this.userService = userService;
        this.authGuard = authGuard;
        this.menuService = menuService;
        this.message = "";
        this.errors = "";
        this.IsaddMultiplePrivileges = false;
        this.MultipleEmployees = [];
        this.employeeOffice = "";
        this.searchText = "";
        this.searchUser = "";
        this.searchMenu = "";
    }
    ngOnInit() {
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.selectedLocationId = 'ALL';
        this.loadDepartments();
        this.loadLocations();
        this.loadEmployeeInfo("Office", "Head Office");
        this.employeeName = this.user['employeename'];
        this.selectedUserId = this.user['userid'];
        this.userService.getUserPrivileges(this.user['userid'])
            .subscribe(data => this.setUserPrivileges(data), error => AlertMessage.Error = error);
        setTimeout("initJS()", 1000);
    }
    loadDepartments() {
        this.message = this.errors = "";
        this.userService.getDepartmentList()
            .subscribe(data => this.departments = (data), error => AlertMessage.Error = error);
        setTimeout("initJS()", 100);
    }
    loadLocations() {
        this.userService.getLocationList()
            .subscribe(data => this.locations = (data), error => AlertMessage.Error = error);
        setTimeout("initJS()", 100);
    }
    getDepartmentEmployees(departmentname) {
        for (var x = 0; x < this.locations.length; x++) {
            this.locations[x]['IsSelected'] = false;
        }
        for (var x = 0; x < this.departments.length; x++) {
            this.departments[x]['IsSelected'] = false;
        }
        for (var x = 0; x < this.departments.length; x++) {
            if (this.departments[x].DepartmentName == departmentname) {
                this.departments[x]['IsSelected'] = true;
            }
        }
        this.loadEmployeeInfo("Department", departmentname);
    }
    loadEmployeeInfo(searchType, searchValue) {
        this.message = this.errors = "";
        this.userService.loadEmployeeInfo(searchType, searchValue)
            .subscribe(data => this.employees = (data), error => AlertMessage.Error = error);
        setTimeout("initJS()", 100);
    }
    getUserPrivileges(user) {
        this.message = "";
        this.errors = "";
        this.privileges = [];
        this.employeeName = user['EmployeeName'];
        this.selectedUserId = user.UserId;
        this.userService.getUserPrivileges(this.selectedUserId)
            .subscribe(data => this.setUserPrivileges(data), error => AlertMessage.Error = error);
    }
    setUserPrivileges(data) {
        this.privileges = data;
        this.privileges['totalPrivilegedMenus'] = 0;
        for (var item of this.privileges) {
            if (item['HasFullAccess'])
                this.privileges['totalPrivilegedMenus']++;
        }
        setTimeout("initJS()", 1000);
    }
    getOfficeEmployees(location) {
        for (var x = 0; x < this.departments.length; x++) {
            this.departments[x]['IsSelected'] = false;
        }
        for (var x = 0; x < this.locations.length; x++) {
            this.locations[x]['IsSelected'] = false;
        }
        for (var x = 0; x < this.locations.length; x++) {
            if (this.locations[x].LocationName == location.LocationName) {
                this.locations[x]['IsSelected'] = true;
            }
        }
        this.loadEmployeeInfo("Office", location.LocationName);
    }
    setPrivilege(menu, indx) {
        var details = "";
        AlertMessage.clear();
        if (Library.isNullOrEmpty(this.selectedUserId)) {
            AlertMessage.setWarningMessage("Please select an user");
            return;
        }
        for (var x = 0; x < this.privileges.length; x++) {
            if (this.privileges[x].MenuID == menu.MenuID) {
                var userAction = false;
                if (indx == 0)
                    this.privileges[x].HasInsert = userAction = !this.privileges[x].HasInsert;
                else if (indx == 1)
                    this.privileges[x].HasUpdate = userAction = !this.privileges[x].HasUpdate;
                else if (indx == 2)
                    this.privileges[x].HasDelete = userAction = !this.privileges[x].HasDelete;
                else if (indx == 3)
                    this.privileges[x].HasPrint = userAction = !this.privileges[x].HasPrint;
                else if (indx == 4)
                    this.privileges[x].HasFullAccess = userAction = !this.privileges[x].HasFullAccess;
                details = this.selectedUserId + ";" + this.privileges[x].MenuID + ";" + indx + ";" + userAction + ";" + this.user['userid'];
                break;
            }
        }
        if (details.length > 0) {
            this.userService.saveUserPrivilege(details)
                .subscribe(response => AlertMessage.setSuccessMessage(), error => AlertMessage.setErrorMessage(error));
        }
    }
    // Menu wise user privilege
    getMenuPrivilegedUser(menu) {
        this.selectedMenu = menu;
        this.errors = this.message = "";
        this.privilegedUsers = null;
        this.selectedMenuID = this.selectedMenu.MenuID;
        this.selectedMenuName = this.selectedMenu.MenuName;
        this.menuService.getMenuPrivilegedUser(this.selectedMenu.MenuID)
            .subscribe(data => this.privilegedUsers = data, error => AlertMessage.Error = error);
        if (this.IsaddMultiplePrivileges) {
            this.addMultiplePrivileges(this.employeeOffice);
        }
    }
    deletePrivilege(privilege) {
        this.errors = this.message = "";
        this.menuService.deleteUserPrivilege(this.selectedMenuID, privilege['UserID'])
            .subscribe(data => this.deletePrivilegeSuccess(privilege), error => AlertMessage.Error = error);
    }
    deletePrivilegeSuccess(privilege) {
        this.message = "Successfully removed user privilege";
        for (var x = 0; x < this.privilegedUsers.length; x++) {
            if (this.privilegedUsers[x]['UserID'] == privilege['UserID']) {
                this.privilegedUsers.splice(x, 1);
                break;
            }
        }
    }
    // add Sales privileges
    addMultiplePrivileges(employeeOffice) {
        this.employeeOffice = employeeOffice;
        this.IsaddMultiplePrivileges = true;
        this.MultipleEmployees = [];
        this.userService.searchEmployee(this.employeeOffice)
            .subscribe(data => this.setSearchEmployees(data), error => AlertMessage.Error = error);
    }
    setSearchEmployees(data) {
        // this.searchText = "";
        this.MultipleEmployees = (data);
        for (var x = 0; x < this.MultipleEmployees.length; x++) {
            this.MultipleEmployees[x]['IsSelected'] = false;
        }
        for (var x = 0; x < this.MultipleEmployees.length; x++) {
            for (var y = 0; y < this.privilegedUsers.length; y++) {
                if (this.MultipleEmployees[x].EmployeeID == this.privilegedUsers[y].EmployeeID)
                    this.MultipleEmployees[x]['IsSelected'] = true;
            }
        }
    }
    selectMultipleEmployees(item, index) {
        this.MultipleEmployees[index]['IsSelected'] = !this.MultipleEmployees[index]['IsSelected'];
    }
    setMultiplePrivileges() {
        var selectedEmployees = "";
        for (var x = 0; x < this.MultipleEmployees.length; x++) {
            if (this.MultipleEmployees[x]['IsSelected']) {
                selectedEmployees += this.MultipleEmployees[x].UserID + ",";
            }
        }
        this.userService.setMultipleUserPrivileges(this.selectedMenuID, selectedEmployees, this.user.userid)
            .subscribe(response => this.setSaveSuccess(), error => this.errors = error);
    }
    selectAllorClear(number) {
        if (number == 1) {
            for (var x = 0; x < this.MultipleEmployees.length; x++) {
                if (this.MultipleEmployees[x].UserID == null)
                    this.MultipleEmployees[x]['IsSelected'] = false;
                else
                    this.MultipleEmployees[x]['IsSelected'] = true;
            }
        }
        else if (number == 0) {
            for (var x = 0; x < this.MultipleEmployees.length; x++) {
                this.MultipleEmployees[x]['IsSelected'] = false;
            }
        }
    }
    setSaveSuccess() {
        this.message = "Saved Successfully";
        setTimeout(() => {
            this.IsaddMultiplePrivileges = false;
            this.menuService.getMenuPrivilegedUser(this.selectedMenuID)
                .subscribe(data => this.privilegedUsers = data, error => AlertMessage.Error = error);
        }, 100);
    }
    navTo() {
        var url = this.selectedMenu.Route;
        if (Library.isNullOrEmpty(url))
            return;
        this.router.navigate([url]);
    }
    setITLogin(user) {
        this.userService.setITLogin(user['EmployeeID'])
            .subscribe(data => this.setLogInDetails(data), error => AlertMessage.Error = error);
    }
    setLogInDetails(data) {
        this.userService.setLoggedUserData(data);
        this.userService.getUserFavoriteMenus(data['userid'])
            .subscribe(data => this.reloadPage(data), error => AlertMessage.Error = error);
    }
    reloadPage(data) {
        localStorage.setItem('favmenu', Library.encode(data));
        setTimeout("location.reload()", 100);
    }
    searchEmployeeOnEnter(event) {
        if (event.key == "Enter")
            this.searchEmployee();
    }
    searchEmployee() {
        this.errors = "";
        this.userService.searchEmployee(this.searchText)
            .subscribe(data => this.setSearchEmployees(data), error => AlertMessage.Error = error);
    }
};
UserPrivilege = __decorate([
    Component({
        templateUrl: 'userPrivilege.html'
    }),
    __metadata("design:paramtypes", [Router, UserService, AuthGuard, MenuService])
], UserPrivilege);
export { UserPrivilege };
// End of Main Class
//# sourceMappingURL=userPrivilege.js.map