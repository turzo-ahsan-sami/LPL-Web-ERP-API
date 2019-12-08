import { Component, OnInit, Input, SimpleChange } from '@angular/core';


declare var $ :any;


import { Config } from "../../../../config";
import { Library } from "../../../../library/library";
import { AlertMessage } from "../../../../library/AlertMessage";

//Guard
import { AuthGuard } from '../../../../authGuard.guard';


//Service
import { UserService } from '../../../../services/user.service';


@Component({
	selector: 'SubLocationView',
	templateUrl: 'SubLocationView.html'
})
export class SubLocationView implements OnInit {

	@Input() ParentLocationID: string = "";	
	@Input() LocationOrderNo: number;
	private timer;


	message: string="";
	errors: string="";

	employees: any[];
	showSubReport: boolean = false;
	ParentLocationName: string = "";

	levelNo: number = 0;


	constructor(private userService: UserService) { }

	ngOnInit() {
		this.loadLocationWiseEmployees();
	}

	loadLocationWiseEmployees(){

		if(this.LocationOrderNo>4) return;

		this.userService.loadLocationWiseSalesEmployees(this.LocationOrderNo, this.ParentLocationID)
		.subscribe(
			data => this.employees = Config.log(data),
			error => AlertMessage.Error = error
		);
	}

	ngOnChanges(changes: {[ParentLocationID: string ]: SimpleChange}) {
		this.loadLocationWiseEmployees();
	}

	loadSub(emp){

		this.ParentLocationID = emp['LocationID'];
		this.ParentLocationName = emp['LocationName'];
		
		if(this.showSubReport)
		{
			this.showSubReport = false;
			this.setSubReport();
			return;
		}
		
		this.showSubReport = true;		
	}

	setSubReport(){
		this.timer = setTimeout (() => this.showSubReport = true , 100);
	}

	getMonthTitle(YearNo: number, MonthNo: number){
		return Library.getFullMonthName(MonthNo).substr(0,3) + " " + YearNo.toString().substr(2);
	}

}