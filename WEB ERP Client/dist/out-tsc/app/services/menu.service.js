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
import { MasterService } from './masterService';
import 'rxjs/add/operator/map';
let MenuService = class MenuService {
    constructor(masterService) {
        this.masterService = masterService;
    }
    getUserPrivilegedAppsList(UserCode) { return this.masterService.get("menu/application/" + UserCode); }
    getUserPrivilegedMenuList(userid) { return this.masterService.get("menu/list/" + userid); }
    getWebMenu() { return this.masterService.get("user/menu/list"); }
    getAllAppMenu() { return this.masterService.get("application/menu/list"); }
    getAppMenuList(AppId) { return this.masterService.get("application/menu/list/" + AppId); }
    getSubMenuList(AppId, ParentMenuId) { return this.masterService.get("menu/sub/list/" + AppId + "/" + ParentMenuId); }
    getMenuPrivilegedUser(MenuId) { return this.masterService.get("menu/privileged/user/" + MenuId); }
    getAppList() { return this.masterService.get("user/application/list"); }
    saveMenu(MenuName, ParentMenuId, OrderId, Route, EmployeeId) {
        return this.masterService.post("/menu/create/" + EmployeeId, {
            menuname: MenuName,
            parentmenuid: ParentMenuId,
            orderid: OrderId,
            route: Route
        });
    }
    updateMenu(MenuId, MenuName, ParentMenuId, OrderId, Route, UserId) {
        return this.masterService.put("/menu/update/" + UserId, {
            menuid: MenuId,
            menuname: MenuName,
            parentmenuid: ParentMenuId,
            orderid: OrderId,
            route: Route
        });
    }
    deleteMenu(MenuID, UserId) { return this.masterService.delete("/menu/delete/" + MenuID + "/" + UserId); }
    deleteUserPrivilege(MenuID, UserId) { return this.masterService.delete("/delete/user/privilege/" + MenuID + "/" + UserId); }
    saveApplicationMenu(AppId, MenuIds) {
        return this.masterService.post("application/menu/create", {
            AppId: AppId,
            MenuIds: MenuIds
        });
    }
    getPrivilegedMenuList(userid) { return this.masterService.get("user/privilege/menu/list/" + userid); }
    updateFavoriteMenu(MenuData) {
        return this.masterService.post("menu/favorite/update", {
            Data: MenuData
        });
    }
    getUserPrivilegedNEWMenuList(userid) { return this.masterService.get("user/new/privilege/list/" + userid); }
};
MenuService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [MasterService])
], MenuService);
export { MenuService };
//# sourceMappingURL=menu.service.js.map