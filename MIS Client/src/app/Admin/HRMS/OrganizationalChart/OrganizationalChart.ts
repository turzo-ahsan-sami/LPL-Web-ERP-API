import { Component,OnInit } from '@angular/core';



declare var $ :any;


import { Config } from "../../../config";
import { Library } from "../../../library/library";import { AlertMessage } from "../../../library/AlertMessage";

//Guard
import { AuthGuard } from '../../../authGuard.guard';


//Service
import { UserService } from '../../../services/user.service';




@Component({
	templateUrl: 'OrganizationalChart.html'
})
export class OrganizationalChart implements OnInit {


	private timer;
	message: string="";
	errors: string="";
	user: any;


	employees: any[];
	showSubReport: boolean = false;

	ParentLocationID: string = "";
	ParentLocationName: string = "";
	LocationOrderNo: number = 0;


	constructor(private userService: UserService, private authGuard: AuthGuard) { }

	ngOnInit() {
		this.user = this.userService.getLoggedUser(); 
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		this.loadOperationAreaEmployees();
	}

	

	loadOperationAreaEmployees(){

		this.userService.loadLocationWiseSalesEmployees(0,"0")
		.subscribe(
			data => this.setData(data),
			error => AlertMessage.Error = error
		);
	}

	setData(data){
		this.employees = data;
		this.employees[0].IsOpen = true;		
	}

	loadSub(emp){
		
		this.ParentLocationID = emp['LocationID'];
		this.ParentLocationName = emp['LocationName'];

		if(this.showSubReport) {
			this.showSubReport = false;
			this.setSubReport();
			return;
		}
		this.showSubReport = true;		
	}

	setSubReport()
	{
		this.timer = setTimeout(()=> this.showSubReport = true ,100);
	}

	getMonthTitle(YearNo: number, MonthNo: number){
		return Library.getFullMonthName(MonthNo).substr(0,3) + " " + YearNo.toString().substr(2);
	}

}