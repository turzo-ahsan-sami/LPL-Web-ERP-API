import { Component, OnInit, DoCheck } from '@angular/core';

declare var $: any;
declare var moment: any;

import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";
import { AuthorizedUser } from '../../../library/AuthorizedUser';

//Service
import { UserService } from '../../../services/user.service';
import { FourPService } from '../../../services/fourP.service';

//Guard
import { AuthGuard } from '../../../authGuard.guard';

// classes
import { FourP } from './../../../classes/FourP.class';

@Component({
	templateUrl: 'FourPPrescriptionAnalysis.html'
})

export class FourPPrescriptionAnalysis implements OnInit, DoCheck {

	user: any;

	IsManagingDirector: boolean = false;
	IsPMDManager: boolean = false;
	IsSalesManager: boolean = false;
	
	tabCode: string = 'generic';

	constructor(private userService: UserService, private authGuard: AuthGuard, private fourPService: FourPService) {
		AlertMessage.init();
		this.user = this.userService.getLoggedUser();
		this.authGuard.hasUserThisMenuPrivilege(this.user);
	}

	ngDoCheck(){

	}

	ngOnInit() {
		AlertMessage.clear();	

		this.IsManagingDirector = AuthorizedUser.isManagingDirector(this.user);
		this.IsPMDManager = AuthorizedUser.isPMDManager(this.user) || AuthorizedUser.isPMDAssistantManager(this.user);
		this.IsSalesManager = AuthorizedUser.isSalesGeneralManager(this.user) || AuthorizedUser.isSalesDeputyManager(this.user);
	}


	loadGenericWiseReport(){
		this.tabCode = 'generic';
	}
	
	loadDoctorWiseReport(){
		this.tabCode = 'doctor';
	}

} // END of MAIN CLASS