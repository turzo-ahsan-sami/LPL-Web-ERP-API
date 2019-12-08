import { Component,OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
import { AuthorizedUser } from "../../../library/AuthorizedUser";

//Service
import { UserService } from '../../../services/user.service';
import { DashboardService } from '../../../services/dashboard.service';

import { Departments } from '../../../classes/Departments.class';



//Guard
import { AuthGuard } from '../../../authGuard.guard';

declare var $ : any;
declare var moment : any;

@Component({
	templateUrl: 'DashboardAccount.html'
})
export class DashboardAccount implements OnInit {

	
	user: any;

	departments = new Departments();
	isAccountEmployee: boolean = false;

	constructor(private router: Router, private authGuard: AuthGuard, private userService: UserService, private dashboardService: DashboardService) {}

	ngOnInit() {
		AlertMessage.init();
		
		this.user = this.userService.getLoggedUser();		
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		this.isAccountEmployee = AuthorizedUser.isAccountsDepartment(this.user) || AuthorizedUser.isItLogin(this.user);

		if(!this.isAccountEmployee) {
			if(this.user.department == this.departments.PMD) this.router.navigate(['pmd/dashboard']);
			else if(this.user.department == this.departments.Sales) this.router.navigate(['sales/dashboard']);
			else if(this.user.department == this.departments.Commercial) this.router.navigate(['commercial/dashboard']);
			else if(this.user.department == this.departments.Distribution) this.router.navigate(['distribution/dashboard']);
			else if(this.user.department ==this.departments.Human_Resource) this.router.navigate(['hr/dashboard']);
			else if(this.user.department == this.departments.Supply_Chain_Management) this.router.navigate(['commercial/dashboard']);
			else this.router.navigate(['hrms/addressbook']);
		}

	}


}