import { Component, OnInit } from '@angular/core';

import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
import { AuthorizedUser } from "../../../library/AuthorizedUser";
import { Common } from "../../../library/common";
import { Config } from "../../../config";


// Class
import { QuotationReceiveStatus } from "../../../classes/Quotation.class";
import { CSReviewedStatus } from "../../../classes/Quotation.class";


//Service
import { UserService } from '../../../services/user.service';


//Guard
import { AuthGuard } from '../../../authGuard.guard';


declare var $: any;
declare var moment: any;

@Component({
	templateUrl: 'ComparativeStudyApproval.html'
})

export class ComparativeStudyApproval implements OnInit {

	user: any;

	HasLocalAuth: boolean = false;
	HasImportAuth: boolean = false;

	QuotationSource: string = "local";

	constructor(private authGuard: AuthGuard, private userService: UserService ) 
	{ 
		this.user = this.userService.getLoggedUser();
		this.authGuard.hasUserThisMenuPrivilege(this.user);
	}

	ngOnInit() {
		AlertMessage.clear();
	}
	
	
	setQuotationSource(quotationsource: string){
		this.QuotationSource = quotationsource;
	}

}
// end of ComparativeStudy class