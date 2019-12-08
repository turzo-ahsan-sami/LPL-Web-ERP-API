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
import { Router } from '@angular/router';
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
//Service
import { UserService } from '../../../services/user.service';
import { MenuService } from '../../../services/menu.service';
let Menu = class Menu {
    constructor(fb, router, userService, authGuard, menuService) {
        this.fb = fb;
        this.router = router;
        this.userService = userService;
        this.authGuard = authGuard;
        this.menuService = menuService;
        this.message = "";
        this.errors = "";
        this.title = "New Menu";
        this.groups = [];
        this.editMenuID = "";
        this.rightPanel = false;
    }
    ngOnInit() {
        this.user = this.userService.getLoggedUser();
        this.getWebMenu();
        this.initiateForm();
        setTimeout("initJS()", 1000);
    }
    initiateForm() {
        this.newMenuForm = this.fb.group({
            'groupid': [null, Validators.required],
            'menuname': [null, Validators.compose([Validators.required, Validators.minLength(2), Validators.maxLength(100)])],
            'route': [null],
            'orderno': [1]
        });
    }
    getWebMenu() {
        this.menuService.getWebMenu()
            .subscribe(data => this.arrangeMenu(data), error => AlertMessage.Error = error);
        this.menuService.getAppList()
            .subscribe(data => this.appList = data, error => AlertMessage.Error = error);
    }
    arrangeMenu(data) {
        this.menus = data;
        this.groups = [];
        var item = { MenuID: 0, MenuName: "Main Menu" };
        this.groups.push(item);
        for (var x = 0; x < data.length; x++) {
            item = { MenuID: data[x].MenuID, MenuName: data[x].MenuName };
            this.groups.push(item);
        }
    }
    getApplicationMenu(AppId) {
        this.menuService.getAppMenuList(AppId)
            .subscribe(data => this.appMenus = data, error => AlertMessage.Error = error);
    }
    // SAVE MENU
    saveMenu(menu) {
        this.message = "";
        this.errors = "";
        if (Library.isNullOrEmpty(this.editMenuID)) {
            this.menuService.saveMenu(menu.menuname, menu.groupid, menu.orderno, menu.route, this.user['userid'])
                .subscribe(response => this.setSaveSuccess(response), error => this.errors = error);
        }
        else {
            this.menuService.updateMenu(this.editMenuID, menu.menuname, menu.groupid, menu.orderno, menu.route, this.user['userid'])
                .subscribe(response => this.setSaveSuccess(response), error => this.errors = error);
        }
    }
    setSaveSuccess(res) {
        $('#btnCloseModal').click();
        this.message = "Successfully saved";
        this.getWebMenu();
        this.newMenuForm.reset();
        this.editMenuID = "";
    }
    setEdit(menu, isSubMenu) {
        this.editMenuID = menu.MenuID;
        this.message = "";
        this.errors = "";
        this.title = "Update Menu";
        if (isSubMenu == 0) {
            this.newMenuForm = this.fb.group({
                'groupid': ["0", Validators.required],
                'menuname': [menu.MenuName, Validators.compose([Validators.required, Validators.minLength(2), Validators.maxLength(100)])],
                'route': [menu.Route],
                'orderno': [menu.OrderId]
            });
        }
        else {
            this.newMenuForm = this.fb.group({
                'groupid': [menu.ParentMenuId, Validators.required],
                'menuname': [menu.MenuName, Validators.compose([Validators.required, Validators.minLength(2), Validators.maxLength(100)])],
                'route': [menu.Route],
                'orderno': [menu.OrderId]
            });
        }
    }
    deleteMenu() {
        this.message = "";
        this.errors = "";
        this.menuService.deleteMenu(this.editMenuID, this.user['userid'])
            .subscribe(response => this.setDeleteSuccess(response), error => this.errors = error);
    }
    setDeleteSuccess(res) {
        $('#btnCloseModal').click();
        this.message = "Successfully deleted menu";
        this.getWebMenu();
        this.newMenuForm.reset();
        this.editMenuID = "";
    }
    navThis(route) {
        this.router.navigate([route.Route]);
    }
    loadAppMenu() {
        this.appMenus = [];
        this.getApplicationMenu(this.selectedAppId);
    }
    loadSubMenus(menu) {
        this.rightPanel = true;
        this.menuService.getSubMenuList(this.selectedAppId, menu.MenuID)
            .subscribe(data => this.getSubMenuList(data), error => this.errors = error);
    }
    getSubMenuList(data) {
        this.subMenuList = data;
        console.log(this.subMenuList);
    }
    setAppMenu(menu) {
        for (var x = 0; x < this.subMenuList.length; x++) {
            if (this.subMenuList[x].MenuId == menu.MenuId) {
                if (this.subMenuList[x].ApplicationId == 0)
                    this.subMenuList[x].ApplicationId = this.selectedAppId;
                else
                    this.subMenuList[x].ApplicationId = 0;
                break;
            }
        }
    }
    saveAppMenu() {
        var menuids = "";
        for (var x = 0; x < this.subMenuList.length; x++) {
            if (this.subMenuList[x].ApplicationId == 0) {
                menuids += this.subMenuList[x].MenuId + ",0;";
            }
            else
                menuids += this.subMenuList[x].MenuId + ",1;";
        }
        this.menuService.saveApplicationMenu(this.selectedAppId, menuids)
            .subscribe(response => this.setAppSaveSuccess(), error => this.errors = error);
    }
    setAppSaveSuccess() {
        $('#btnCloseModal').click();
        this.message = "Successfully saved";
        this.loadAppMenu();
    }
    removeEdit() {
        this.title = "New Menu";
        this.editMenuID = "";
        this.newMenuForm.reset();
    }
    loadAppMenuDefault() {
        this.selectedAppId = this.appList[0].ID;
        this.loadAppMenu();
    }
};
Menu = __decorate([
    Component({
        templateUrl: 'menu.html'
    }),
    __metadata("design:paramtypes", [FormBuilder, Router, UserService, AuthGuard, MenuService])
], Menu);
export { Menu };
//# sourceMappingURL=menu.js.map