var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Component, ElementRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
//Service
import { UserService } from '../../services/user.service';
import { AuthGuard } from '../../authGuard.guard';
import { MenuService } from '../../services/menu.service';
import { Library } from '../../library/library';
import { Common } from '../../library/common';
import { Config } from "../../config";
import { AlertMessage } from "../../library/AlertMessage";
import { Departments } from '../../classes/Departments.class';
import { Important_Dates } from "../../classes/ImportantDates.class";
import { AuthorizedUser } from '../../library/AuthorizedUser';
let Navbar = class Navbar {
    constructor(userService, router, authGuard, menuService) {
        this.userService = userService;
        this.router = router;
        this.authGuard = authGuard;
        this.menuService = menuService;
        this.message = "";
        this.errors = "";
        this.hasAuth = false;
        this.trackNumber = "";
        this.isItLogIn = false;
        this.loggedUserName = "";
        this.numOfmenus = 0;
        this.groups = [];
        this.editMenuID = "";
        this.save = true;
        this.searchText = "";
        this.searchByCode = ""; // "PR-02055"; //"BM-00929";
        this.showPhotos = false;
        this.recipientMobile = "";
        this.recipientName = "";
        this.recipientDesignation = "";
        this.isNewMenu = false;
        this.totalNewMenu = 0;
        this.departments = new Departments();
        this.important_dates = new Important_Dates();
        this.isTagHistory = false;
        this.TagHistory = [];
        this.tagGroupName = "";
        this.TagCode = null;
        this.newYear = false;
        this.birthday = false;
        this.boishakh = false;
        this.EidUlFitr = false;
        this.EidUlAdha = false;
        this.AppName = "";
    }
    ngOnInit() {
        this.user = this.userService.getLoggedUser();
        this.SMSContent = " \n \n \n \n" + this.user.employeename + '\n' + this.user.department;
        if (this.user['isitlogin'] == true)
            this.isItLogIn = true;
        this.setName();
        this.setUserFavoriteMenu();
        this.AppName = Config.getAPI('').indexOf('42.6') == -1 ? "WEB ERP" : "TEST SERVER";
        this.AppName = "WEB ERP";
        this.getNewMenus();
        this.getNotification();
        //if(this.checkCelebrationOccation()) this.openModal.nativeElement.click();
    }
    checkCelebrationOccation() {
        this.newYear = this.birthday = this.boishakh = this.EidUlFitr = this.EidUlAdha = false;
        var dob = Library.getLength(this.user.dob);
        if (moment().format('D-M') == this.important_dates.NewYear) {
            this.newYear = true;
            return true;
        }
        else if (dob > 0 && (moment().format('D-M') == moment(this.user.dob).format('D-M'))) {
            this.birthday = true;
            return true;
        }
        else if (moment().format('D-M') == this.important_dates.PohelaBoishakh) {
            this.boishakh = true;
            return true;
        }
        else if (moment().format('D-M') == this.important_dates.Eid_ul_Fitr) {
            this.EidUlFitr = true;
            return true;
        }
        else if (moment().format('D-M') == this.important_dates.Eid_ul_Adha) {
            this.EidUlAdha = true;
            return true;
        }
    }
    getNewMenuNotification() {
        this.isNewMenu = !this.isNewMenu;
    }
    getNewMenus() {
        this.menuService.getUserPrivilegedNEWMenuList(this.user['userid'])
            .subscribe(menus => this.setNewMenuList(menus), error => this.authGuard.setErrorMessage(error));
    }
    setNewMenuList(menus) {
        this.newMenus = menus;
        this.totalNewMenu = this.newMenus.length;
        for (var i = 0; i < this.newMenus.length; i++) {
            this.newMenus[i]['link'] = Config.getSiteURL(this.newMenus[i]['Route']);
        }
    }
    setName() {
        var lname = this.user['employeename'];
        lname = lname.replace("Mr. ", "");
        lname = lname.replace("Mrs. ", "");
        lname = lname.replace("Ms. ", "");
        lname = lname.replace("Md ", "");
        lname = lname.replace("A ", "");
        lname = lname.replace("K ", "");
        lname = lname.replace("M ", "");
        var st = lname.split(' ');
        if (st.length > 2)
            this.loggedUserName = st[0] + ' ' + st[1];
        else
            this.loggedUserName = lname;
    }
    ngDoCheck() {
        if (this.favMenus == null)
            this.favMenus = Library.decode(localStorage.getItem('favmenu'));
    }
    logout() {
        this.hasAuth = false;
        // localStorage.clear();
        localStorage.setItem('token', null);
        localStorage.setItem('user', null);
        localStorage.setItem('favmenu', null);
        this.router.navigate(['/login']);
    }
    setUserFavoriteMenu() {
        this.favMenus = Library.decode(localStorage.getItem('favmenu'));
    }
    navTo(url) {
        if (Library.isNullOrEmpty(url))
            return;
        this.router.navigate([url]);
    }
    getShortForm(MenuName) {
        try {
            if (Library.isNullOrEmpty(MenuName))
                return "";
            var inx = MenuName.indexOf('Analysis');
            if (inx > -1)
                return MenuName.substr(0, inx);
            else
                return MenuName;
        }
        catch (e) {
            console.log(e.message);
        }
    }
    //////////////////////////
    getMenu() {
        //this.menuService.getWebMenu()
        this.menuService.getPrivilegedMenuList(this.user.userid)
            .subscribe(data => this.arrangeMenu(data), error => AlertMessage.Error = error);
    }
    arrangeMenu(data) {
        this.allMenu = data;
        for (var x = 0; x < this.allMenu.length; x++) {
            this.allMenu[x]['IsSelected'] = false;
        }
        for (var x = 0; x < this.allMenu.length; x++) {
            for (var y = 0; y < this.favMenus.length; y++) {
                if (this.allMenu[x].MenuName == this.favMenus[y].MenuName)
                    this.allMenu[x]['IsSelected'] = true;
            }
        }
        //console.log(this.allMenu, this.favMenus);
    }
    clearSelectedMenu() {
        for (var x = 0; x < this.allMenu.length; x++) {
            this.allMenu[x]['IsSelected'] = false;
        }
    }
    setAppMenu(index) {
        if (this.allMenu[index]['IsSelected']) {
            this.allMenu[index]['IsSelected'] = false;
            this.numOfmenus--;
        }
        else {
            this.allMenu[index]['IsSelected'] = true;
            this.numOfmenus++;
        }
        if (this.numOfmenus <= 5) {
            this.save = true;
        }
        else if (this.numOfmenus > 5) {
            this.save = false;
        }
    }
    // SAVE MENU
    saveAppMenu() {
        this.message = "";
        this.errors = "";
        if (this.save) {
            var log = [];
            for (var x = 0; x < this.allMenu.length; x++) {
                if (this.allMenu[x].IsSelected) {
                    var item = {
                        MenuID: this.allMenu[x].MenuID,
                        UserID: this.user['userid']
                    };
                    log.push(item);
                }
            }
            var data = Library.encode(log);
            this.menuService.updateFavoriteMenu(data)
                .subscribe(response => this.setSaveSuccess(response), error => this.errors = error);
        }
    }
    setSaveSuccess(res) {
        $('#btnCloseModal').click();
        this.message = "Successfully saved";
        this.router.navigate(['/login']);
    }
    isExistingMenu(MenuName) {
        var em = this.favMenus.filter(m => m.MenuName == MenuName);
        if (em != null && em.length > 0)
            return true;
        else
            return false;
    }
    // DELETE MENU
    // Phone Book ////////////////////////////////////
    getPhoneBook() {
        this.userService.getOfficeActiveEmployeesList('HO')
            .subscribe(data => this.setPhonebookResult(data), error => AlertMessage.Error = error);
    }
    setPhonebookResult(data) {
        for (var x = 0; x < data.length; x++) {
            data[x]['EmployeeName'] = this.getShortName(data[x]['EmployeeName']);
        }
        this.employees = data;
        // console.log(data);
        this.searchText = "";
        setTimeout("initJS()", 100);
    }
    searchEmployeeOnEnter(event) {
        if (event.key == "Enter")
            this.searchEmployee();
    }
    searchEmployee() {
        this.errors = "";
        this.userService.searchEmployee(this.searchText)
            .subscribe(data => this.setPhonebookResult(data), error => AlertMessage.Error = error);
    }
    setSearch(searchText) {
        this.userService.searchEmployee(searchText)
            .subscribe(data => this.setPhonebookResult(data), error => AlertMessage.Error = error);
    }
    getShortName(EmployeeName) {
        var empname = EmployeeName;
        empname = empname.replace('Mr.', '').replace('Md', '').replace('Md.', '').replace('Mrs.', '').replace('.', '').replace("Hasan", "").replace("Islam", "");
        return empname;
    }
    setPhoto() {
        this.showPhotos = !this.showPhotos;
        // console.log(this.showPhotos);
    }
    sendSMS() {
        this.errors = "";
        this.message = "Sending SMS. Please wait";
        this.userService.sendSMS(this.userShortDetails['Mobile'], this.userShortDetails['EmployeeID'], this.SMSContent, "", this.user['employeeid'])
            .subscribe(data => this.setSMSSuccess(data)
        // error => AlertMessage.Error = error
        );
    }
    setSMSSuccess(data) {
        this.SMSContent = "" + '\n \n \n \n' + this.user.employeename + '\n' + this.user.department;
        $('#closeSMS').click();
        this.message = data;
    }
    getEmployeeShortDetails() {
        this.userShortDetails = [];
        var employeeID = $('#lblEmployeeID').val();
        this.userService.getEmployeeShortDetails(employeeID)
            .subscribe(data => this.userShortDetails = data, error => AlertMessage.Error = error);
    }
    navToDashboard() {
        AuthorizedUser.navToDashboard(this.user, this.router);
    }
    getNotification() {
        var lastNotificationID = Library.valueInt(localStorage.getItem('notificationid'));
        var routePath = this.router.routerState.snapshot.url;
        if (routePath.substr(0, 1) == "/")
            routePath = routePath.substr(1);
        routePath = Library.getBase64(routePath.toString());
        this.userService.getUserLastNotification(this.user['userid'], lastNotificationID, routePath)
            .subscribe(data => this.setNotification(data), error => AlertMessage.Error = error);
    }
    setNotification(data) {
        // console.log(data);
        if (data != null && data.length > 0) {
            var lastNotificationID = Library.valueInt(localStorage.getItem('notificationid'));
            var newNotificationID = Library.valueInt(data[0]['ID']);
            if (newNotificationID > lastNotificationID) {
                localStorage.setItem('notificationid', data[0]['ID']);
                setTimeout("showNotification('" + data[0].Title + "','" + data[0].Message + "','')", 10);
            }
        }
        setTimeout(() => {
            if (this.userService.hasAuthentication())
                this.getNotification();
        }, 15000);
    }
    loadTagHistory() {
        this.isTagHistory = true;
        this.TagHistory = JSON.parse(localStorage.getItem('TagHistory')) || [];
        Array.prototype.reverse.call(this.TagHistory);
        this.TagHistory = Library.sortArray(this.TagHistory, 'GroupName');
        this.TagHistory = Common.removeDuplicates(this.TagHistory, 'KeyValue');
        var dataLength = Library.getLength(this.TagHistory);
        for (var x = 0; x < dataLength; x++)
            this.TagHistory[x]['GroupRow'] = this.TagHistory[x]['GroupName'];
        var ColumnValue = "";
        for (var x = 0; x < dataLength; x++)
            this.TagHistory[x]['GroupRow'] != ColumnValue ? ColumnValue = this.TagHistory[x]['GroupRow'] : this.TagHistory[x]['GroupRow'] = "";
    }
    showTagDetails(item) {
        this.TagCode = null;
        this.tagGroupName = "";
        setTimeout(() => {
            if (item.GroupName.toLowerCase() == 'material') {
                this.tagGroupName = 'material';
                // this.TagCode = { MaterialCode: item.KeyValue, MaterialName: item.DisplayName };
                AlertMessage.ModuleName = Common.getModuleNameFromCode(item.KeyValue);
                AlertMessage.RefCode = item.KeyValue;
            }
            else if (item.GroupName.toLowerCase() == 'supplier') {
                this.tagGroupName = 'supplier';
                AlertMessage.ModuleName = Common.getModuleNameFromCode(item.KeyValue);
                AlertMessage.RefCode = item.KeyValue;
            }
        }, 1000);
    }
    searchIt() {
        AlertMessage.ModuleName = "";
        AlertMessage.RefCode = "";
        this.searchByCode = this.searchByCode.trim();
        this.searchByCode = this.searchByCode.trim().toLocaleUpperCase();
        setTimeout(() => {
            AlertMessage.ModuleName = Common.getModuleNameFromCode(this.searchByCode);
            AlertMessage.RefCode = this.searchByCode;
        }, 1050);
    }
    switchToApp(appName) {
        localStorage.setItem('AppName', appName);
        var getUrl = window.location;
        if (Library.isNullOrEmpty(appName))
            appName = "ERP";
        // console.log(getUrl.host, appName);
        if (getUrl.hostname == "www.lplmis.com") {
            if (appName == 'MIS') {
                var baseUrl = getUrl.protocol + "//" + getUrl.host + "/";
                window.location.replace(baseUrl);
                return;
            }
            else {
                var newURL = "https://www.lplmis.com/erp/";
                window.location.replace(newURL);
                return;
            }
        }
        else {
            if (appName == 'MIS') {
                var baseUrl = getUrl.protocol + "//" + getUrl.host + "/";
                window.location.replace(baseUrl);
                return;
            }
            else {
                var baseUrl = getUrl.protocol + "//" + getUrl.host + "/";
                var newURL = baseUrl + "erp/";
                window.location.replace(newURL);
                return;
            }
        }
    }
};
__decorate([
    ViewChild('openModal', { static: true }),
    __metadata("design:type", ElementRef)
], Navbar.prototype, "openModal", void 0);
Navbar = __decorate([
    Component({
        selector: 'navbar',
        templateUrl: 'navbar.html'
    }),
    __metadata("design:paramtypes", [UserService, Router, AuthGuard, MenuService])
], Navbar);
export { Navbar };
// end of main class
//# sourceMappingURL=navbar.js.map