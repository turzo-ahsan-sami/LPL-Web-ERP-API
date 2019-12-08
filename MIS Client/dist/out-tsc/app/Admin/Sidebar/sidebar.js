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
import { MenuService } from '../../services/menu.service';
import { AlertMessage } from "../../library/AlertMessage";
//Guard
import { AuthGuard } from '../../authGuard.guard';
//Service
import { UserService } from '../../services/user.service';
import { SalesService } from '../../services/Sales.service';
import { Library } from '../../library/library';
import { AuthorizedUser } from '../../library/AuthorizedUser';
let Sidebar = class Sidebar {
    constructor(router, menuService, salesService, userService, authGuard) {
        this.router = router;
        this.menuService = menuService;
        this.salesService = salesService;
        this.userService = userService;
        this.authGuard = authGuard;
        this.isSalesEmployee = false;
        this.searchText = "";
        this.showPhotos = false;
        this.loggedUserName = "";
        this.achievement = 0;
    }
    ngOnInit() {
        this.user = this.userService.getLoggedUser();
        this.getMenuList();
        this.isSalesEmployee = AuthorizedUser.isSalesDepartment(this.user) && AuthorizedUser.isAreaManager(this.user);
        if (AuthorizedUser.isSalesDepartment(this.user) || this.user['employeeid'] == 'LPL02913')
            this.getEmployeeSalesShortDetails();
        this.setName();
    }
    getMenuList() {
        this.menuService.getUserPrivilegedMenuList(this.user['userid'])
            .subscribe(menus => this.setMenuList(menus), error => this.authGuard.setErrorMessage(error));
    }
    setMenuList(menus) {
        this.menus = menus;
        for (var x = 0; x < this.menus.length; x++) {
            for (var y = 0; y < this.menus[x].ParentMenu.length; y++) {
                for (var z = 0; z < this.menus[x].ParentMenu[y].SubMenu.length; z++) {
                    this.menus[x].ParentMenu[y].SubMenu[z]['isNew'] = false;
                }
            }
        }
        this.getNewMenus();
    }
    getNewMenus() {
        this.menuService.getUserPrivilegedNEWMenuList(this.user['userid'])
            .subscribe(menus => this.setNewMenuList(menus), error => this.authGuard.setErrorMessage(error));
    }
    setNewMenuList(menus) {
        this.newMenus = menus;
        for (var x = 0; x < this.menus.length; x++) {
            for (var y = 0; y < this.menus[x].ParentMenu.length; y++) {
                for (var z = 0; z < this.menus[x].ParentMenu[y].SubMenu.length; z++) {
                    for (var i = 0; i < this.newMenus.length; i++) {
                        if (this.menus[x].ParentMenu[y].SubMenu[z]['MenuID'] == this.newMenus[i]['MenuID'])
                            this.menus[x].ParentMenu[y].SubMenu[z]['isNew'] = true;
                    }
                }
            }
        }
    }
    logout() {
        //this.hasAuth=false;
        // localStorage.clear();
        localStorage.setItem('token', null);
        localStorage.setItem('user', null);
        localStorage.setItem('favmenu', null);
        this.router.navigate(['/login']);
    }
    navTo(menu, parentMenu) {
        var url = menu.Route;
        for (var x = 0; x < parentMenu.SubMenu.length; x++)
            parentMenu.SubMenu[x].Selected = false;
        menu.Selected = true;
        if (Library.isNullOrEmpty(url))
            return;
        if (url.substring(0, 6) != 'sales/') {
            window.location.replace("https://www.lplmis.com/erp/#/" + url);
        }
        this.router.navigate([url]);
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
    }
    searchEmployeeOnEnter(event) {
        if (event.key == "Enter")
            this.searchEmployee();
    }
    searchEmployee() {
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
    getEmployeeSalesShortDetails() {
        this.salesService.getEmployeeSalesSummary(this.user['employeeid'])
            .subscribe(data => this.setSalesData(data), error => AlertMessage.Error = error);
    }
    setSalesData(Data) {
        this.salesSummary = Data;
        this.achievement = this.salesSummary.filter(s => s.Title == 'Achievement')[0]['Value'];
        setTimeout("setProgressValue(" + this.achievement + ")", 1000);
    }
};
Sidebar = __decorate([
    Component({
        selector: 'sidebar',
        templateUrl: 'sidebar.html'
    }),
    __metadata("design:paramtypes", [Router, MenuService, SalesService, UserService, AuthGuard])
], Sidebar);
export { Sidebar };
//# sourceMappingURL=sidebar.js.map