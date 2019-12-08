import { Component,OnInit } from '@angular/core';

@Component({
	templateUrl: 'employeesMenuIntro.html'
})
export class EmployeesMenuIntro implements OnInit {

	message: string = "";
	errors: string = "";
	
	user: any;
	employeeID: string;

	constructor() { }

	ngOnInit() {
	}

}