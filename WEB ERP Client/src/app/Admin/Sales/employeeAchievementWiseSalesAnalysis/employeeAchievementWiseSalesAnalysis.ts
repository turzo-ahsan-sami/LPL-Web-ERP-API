import { Component, OnInit } from '@angular/core';

declare var $: any;

import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";

//Service
import { UserService } from '../../../services/user.service';
import { SalesAnalysisService } from '../../../services/salesAnalysis.service';

//Guard
import { AuthGuard } from '../../../authGuard.guard';



@Component({
	templateUrl: 'employeeAchievementWiseSalesAnalysis.html'
})
export class EmployeeAchievementWiseSalesAnalysis implements OnInit {


	user: any;
	sales: any[];

	currMonth: string = "";
	prevMonth: string = "";

	hasFullPrivilege: boolean = false;

	constructor(private userService: UserService, private salesService: SalesAnalysisService, private authGuard: AuthGuard) {

	}

	ngOnInit() {
		this.user = this.userService.getLoggedUser();
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		this.currMonth = Library.getCurrentMonthName();
		this.prevMonth = Library.getPreviousMonthName();

		$('#datepicker').val(Library.getMonthFirstDate());
		$('#datepicker2').val(Library.getTodayDate());



		//this.loadReport();

		this.salesService.getEmployeePrivilegeLocation(this.user['userid'])
			.subscribe(
				data => this.setPrivilegeReport(data),
				error => AlertMessage.Error = error
			);


		setTimeout("initJS()", 100);

	}

	setPrivilegeReport(data) {
		// console.log(data);

		if (data == null) {
			this.hasFullPrivilege = true;
			this.loadReport();
		}
		else {
			this.hasFullPrivilege = false;

			var locationName = data['LocationName'];
			if (locationName == 'OA') {
				this.hasFullPrivilege = true;
				this.loadReport();
			}
			else if (locationName == 'ZONE') {
				//this.loadReport();
				setTimeout("getZoneEmployeeData()", 100);
			}
			else if (locationName == 'REGION') {
				setTimeout("getRegionEmployeeData()", 100);
			}
			else if (locationName == 'AREA') {
				setTimeout("getAreaEmployeeData()", 100);
			}
		}

	}

	loadReport() {
		this.sales = null;

		var dateFrom = Library.getDatePart($('#datepicker').val(), 0);
		var dateTo = Library.getDatePart($('#datepicker2').val(), 0);

		this.salesService.getOperationalAreaAchievement(dateFrom, dateTo)
			.subscribe(
				data => this.sales = data,
				error => AlertMessage.Error = error
			);


		setTimeout("initJS()", 100);
	}



}