import { Component,OnInit, Input } from '@angular/core';

declare var $ :any;
declare var moment :any;


import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { Common } from "../../../library/common";
import { AuthorizedUser } from "../../../library/AuthorizedUser";
import { AlertMessage } from "../../../library/AlertMessage";

//Guard
import { AuthGuard } from '../../../authGuard.guard';


//Service
import { UserService } from '../../../services/user.service';

@Component({
	selector: 'EmployeeProfileCard',
	templateUrl: 'EmployeeProfileCard.html'
})


export class EmployeeProfileCard implements OnInit {

	@Input() EmployeeID: string;

	EmployeeList: any[] = [];

	constructor(private userService: UserService, private authGuard: AuthGuard) { }

	ngOnInit() {

		setTimeout("showLoader()", 100);
		this.EmployeeList = [];
		this.getEmployees();
		setTimeout("initJS()",1000);
	}


	getEmployees(){

		this.userService.getOfficeActiveEmployeesList('ALL')
		.subscribe(
			data => this.setEmployees(data),
			error => AlertMessage.Error = error
		);
	}

	setEmployees(data){

		this.EmployeeList = data;
		this.EmployeeList = this.EmployeeList.filter(r => r.EmployeeID == this.EmployeeID);

		console.log(this.EmployeeList);

		setTimeout("initJS()",1000);
		setTimeout("hideLoader()",1000);
	}
}