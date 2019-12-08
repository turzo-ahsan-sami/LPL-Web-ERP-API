import { Component, OnInit } from '@angular/core';

import { Router } from '@angular/router';


//Service
import { UserService } from '../../services/user.service';
import { Departments } from '../../classes/Departments.class';




@Component({
	templateUrl: 'noPageFound.html'
})
export class NoPageFound implements OnInit {

    hasAuth: boolean= false;
    user: any;
    departments = new Departments();
    
    constructor(private userService: UserService, private router: Router){

    }
    
    ngOnInit(){

        this.user = this.userService.getLoggedUser();
		this.hasAuth = this.userService.hasAuthentication();
		// Checking Route
		var routePath =  this.router.routerState.snapshot.url;

		console.log(routePath);

		if(routePath.indexOf('/inventory/')>-1){
			window.location.replace("https://www.lplmis.com/erp/#/" + routePath);
		}

    }


    navToDashboard(){
		if(this.user.department== this.departments.Information_Technology) this.router.navigate(['it/dashboard']);
		else if(this.user.department == this.departments.PMD) this.router.navigate(['pmd/dashboard']);
		else if(this.user.department == this.departments.Admin) this.router.navigate(['admin/dashboard']);
		else if(this.user.department == this.departments.Sales) this.router.navigate(['sales/dashboard']);
		else if(this.user.department == this.departments.Commercial) this.router.navigate(['commercial/dashboard']);
		else if(this.user.department == this.departments.Distribution) this.router.navigate(['distribution/dashboard']);
		else if(this.user.department ==this.departments.Human_Resource) this.router.navigate(['hr/dashboard']);
		else if(this.user.department == this.departments.Supply_Chain_Management) this.router.navigate(['commercial/dashboard']);
		else if(this.user.department == this.departments.Production) this.router.navigate(['ppic/dashboard']);		
		else this.router.navigate(['hrms/addressbook']);
	}

	navToLogin(){
		this.router.navigate(['/login']);
	}

}