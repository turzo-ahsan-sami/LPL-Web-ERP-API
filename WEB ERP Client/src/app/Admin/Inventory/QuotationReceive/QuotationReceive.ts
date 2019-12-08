import { Component,OnInit} from '@angular/core';

import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
import { AuthorizedUser } from "../../../library/AuthorizedUser";

import { Config } from "../../../config";
import { Common } from "../../../library/common";

//Service
import { UserService } from '../../../services/user.service';



//Guard
import { AuthGuard } from '../../../authGuard.guard';

declare var $: any;
declare var moment: any;

@Component({
	templateUrl: 'QuotationReceive.html'
})

export class QuotationReceive implements OnInit {

	user: any;

	HasLocalAuth: boolean = false;
	HasImportAuth: boolean = false;

	QuotationSource: string = "";
	
	constructor(private authGuard: AuthGuard, private userService: UserService) { }


	ngOnInit() {

		AlertMessage.init();

		this.user = this.userService.getLoggedUser(); 
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		this.checkUserAuthorization();

	}

	checkUserAuthorization(){

		// if(AuthorizedUser.isItLogin(this.user)) {
		// 	this.HasLocalAuth = true;
		// 	this.HasImportAuth = true;
		// 	this.QuotationSource = "Local";
		// }
		// else if(AuthorizedUser.isCommercialManager(this.user)) {
		// 	this.HasLocalAuth = true;
		// 	this.HasImportAuth = true;
		// 	this.QuotationSource = "Import";
		// }
		// else //if(AuthorizedUser.isCommercialAsistantManager(this.user)) 
		// {
		// 	this.HasLocalAuth = true;
		// 	this.HasImportAuth = false;
		// 	this.QuotationSource = "Local";
		// }

		this.HasLocalAuth = true;
		this.HasImportAuth = true;
		this.QuotationSource = "Local";
	}
	
	setQuotationSource(quotationsource: string){
		this.QuotationSource = quotationsource;
	}


}