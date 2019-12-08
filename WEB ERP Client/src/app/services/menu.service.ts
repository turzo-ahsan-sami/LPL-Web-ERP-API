import { Injectable } from '@angular/core';
import { MasterService } from './masterService';
import 'rxjs/add/operator/map';


@Injectable()
export class MenuService {

	constructor(private masterService: MasterService) { }

	getUserPrivilegedAppsList(UserCode) {return this.masterService.get("menu/application/" + UserCode);}

	getUserPrivilegedMenuList(userid: string) {return this.masterService.get("menu/list/" + userid);}

	getWebMenu() {return this.masterService.get("user/menu/list");}

	getAllAppMenu() {return this.masterService.get("application/menu/list");}

	getAppMenuList(AppId: string) {return this.masterService.get("application/menu/list/" + AppId);}

	getSubMenuList(AppId: string, ParentMenuId: string) {return this.masterService.get("menu/sub/list/" + AppId + "/" + ParentMenuId);}

	getMenuPrivilegedUser(MenuId: string) {return this.masterService.get("menu/privileged/user/" + MenuId);}

	getAppList() {return this.masterService.get("user/application/list");}

	saveMenu(MenuName: string, ParentMenuId: string, OrderId: string, Route: string, EmployeeId: string) {		
		return this.masterService.post("/menu/create/" + EmployeeId, {
			menuname: MenuName,
			parentmenuid: ParentMenuId,
			orderid: OrderId,
			route: Route});
	}

	updateMenu(MenuId: string, MenuName: string, ParentMenuId: string, OrderId: string, Route: string, UserId: string) {
		return this.masterService.put("/menu/update/" + UserId, {
			menuid: MenuId,
			menuname: MenuName,
			parentmenuid: ParentMenuId,
			orderid: OrderId,
			route: Route});
	}

	deleteMenu(MenuID: string, UserId: string) {return this.masterService.delete("/menu/delete/" + MenuID + "/" + UserId);}

	deleteUserPrivilege(MenuID: string, UserId: string) {return this.masterService.delete("/delete/user/privilege/" + MenuID + "/" + UserId);}

	saveApplicationMenu(AppId: string, MenuIds: string) {
		return this.masterService.post("application/menu/create",{
			AppId: AppId,
			MenuIds: MenuIds});
	}

	getPrivilegedMenuList(userid: string) {return this.masterService.get("user/privilege/menu/list/" + userid);}

	updateFavoriteMenu(MenuData: string) {
		return this.masterService.post("menu/favorite/update", {
			Data: MenuData});
	}
	
	getUserPrivilegedNEWMenuList(userid) {return this.masterService.get("user/new/privilege/list/" + userid);}

}