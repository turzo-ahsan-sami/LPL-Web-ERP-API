import { Component,OnInit } from '@angular/core';
import { Router } from '@angular/router';


// Library
import { Config } from "../../../config";
import { Library } from "../../../library/library";import { AlertMessage } from "../../../library/AlertMessage";
import { Common } from "../../../library/common";


//Service
import { UserService } from '../../../services/user.service';
import { DashboardService } from '../../../services/dashboard.service';
import { MISService } from '../../../services/mis.service';

//Guard
import { AuthGuard } from '../../../authGuard.guard';


declare var $: any;
declare var moment: any;

@Component({
	templateUrl: 'UserNotification.html'
})
export class UserNotification implements OnInit {

	message: string="";
	errors: string="";
	user: any;

	Notifications: any[] = [];
	Users: any[] = [];
	
	isNewNotification: boolean = false;

	employees: any[];
	searchText: string = "";

	MessageTitle: string = "";
	MessageContent: string = "";
	MessageURL: string = "";
	SelectedEmployees: string = "";

	constructor(private router: Router, private authGuard: AuthGuard, private userService: UserService, private dashboardService: DashboardService, private misService: MISService) { }

	ngOnInit() {

		this.user = this.userService.getLoggedUser(); 
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		setTimeout("initJS()", 100);
	}


	getNotifications(){

	}


	setNotifications(data){

	}


	sendNewNotification(){
		this.isNewNotification = !this.isNewNotification;
		
		if(this.isNewNotification) this.getPhoneBook();
	}




	getPhoneBook(){
		this.userService.getOfficeActiveEmployeesList('HO')
		.subscribe(
			data => this.setPhonebookResult(data),
			error => AlertMessage.Error = error
		);
	}

	setPhonebookResult(data)
	{
		this.employees = data;
		this.searchText = "";
		setTimeout("initJS()",100);
	}

	searchEmployeeOnEnter(event){
		if(event.key=="Enter") 
			this.searchEmployee();
	}

	searchEmployee(){
		this.errors = "";
		this.userService.searchEmployee(this.searchText)
		.subscribe(
			data => this.setPhonebookResult (data),
			error => AlertMessage.Error = error
		);
	}



	selectEmployee(user: any){

		this.SelectedEmployees = "";

		for(var x=0; x<this.employees.length; x++)
		{
			if(this.employees[x].EmployeeID == user.EmployeeID)	this.employees[x].IsSelected = !this.employees[x].IsSelected; 

			if(this.employees[x].IsSelected) this.SelectedEmployees += this.employees[x].EmployeeID + ","; 
		}	
		
		console.log(this.SelectedEmployees);
	}


}