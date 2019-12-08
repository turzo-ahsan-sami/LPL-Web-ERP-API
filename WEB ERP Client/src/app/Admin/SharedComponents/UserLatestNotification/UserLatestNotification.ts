import { Component, OnInit } from '@angular/core';


import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
import { Common } from "../../../library/common";
import { AuthorizedUser } from "../../../library/AuthorizedUser";


//Service
import { UserService } from '../../../services/user.service';
import { MenuService } from '../../../services/menu.service';

//Guard
import { AuthGuard } from '../../../authGuard.guard';


@Component({
	selector: 'UserLatestNotification',
	templateUrl: 'UserLatestNotification.html'	
})

export class UserLatestNotification implements OnInit {

	user: any;

	newMenuItems: any[] = [];
	userActivitiesList: any[] = [];

	constructor(private authGuard: AuthGuard, private userService: UserService, private menuService: MenuService) 
	{ 
		this.user = this.userService.getLoggedUser(); 
		this.authGuard.hasUserThisMenuPrivilege(this.user);
	}


	ngOnInit() {		
		AlertMessage.init();
		// this.getNewMenus();
		this.getLatestNotification();
	}


	getLatestNotification(){
		AlertMessage.init();
		this.userService.getUserActivitiesList(this.user['employeeid'])
		.subscribe(
			data => this.setLatestNotification(data),
			error => AlertMessage.Error = error
		);
	}


	setLatestNotification(data){
		AlertMessage.clear();
		this.userActivitiesList = data;	
	}


	getNewMenus(){
		AlertMessage.init();
		this.menuService.getUserPrivilegedNEWMenuList(this.user['userid'])
		.subscribe(
			data => this.setNewMenuList(data),
			error => AlertMessage.Error = error
		);
	}
	setNewMenuList(data){	
		AlertMessage.clear();	
		this.newMenuItems = data;
		if(Library.isNullOrEmpty(data) || Library.getLength(data) == 0) return;				
		this.newMenuItems.forEach(item => item['link'] = Config.getSiteURL(item['Route']));
	}


	// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}

}