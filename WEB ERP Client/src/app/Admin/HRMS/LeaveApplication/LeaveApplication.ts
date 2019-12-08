import { Component, OnInit } from '@angular/core';


import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
import { Common } from "../../../library/common";


//Service
import { UserService } from '../../../services/user.service';
import { DashboardService } from '../../../services/dashboard.service';
import { AttendanceService } from '../../../services/attendance.service';

//Guard
import { AuthGuard } from '../../../authGuard.guard';
import { AuthorizedUser } from '../../../library/AuthorizedUser';


declare var $: any;
declare var moment: any;


@Component({
	templateUrl: 'LeaveApplication.html'
})


export class LeaveApplication implements OnInit {


	message: string = "";
	errors: string = "";
	user: any = "";

	isDIC: boolean = false;

	officeLocations: any[] = [];
	selectedLocation: string = "";

	employeeList: any[] = [];
	selectedEmployeeID: string = "";

	url: string = "";

	constructor(private authGuard: AuthGuard, private userService: UserService, private dashboardService: DashboardService) {
		// constructor //
	}


	ngOnInit() {
		AlertMessage.init();

		this.user = this.userService.getLoggedUser();
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		this.isDIC = false;
		this.officeLocations = [];
		this.selectedLocation = "";
		this.employeeList = [];
		this.selectedEmployeeID = "";
		this.url = "";

		this.isDIC = AuthorizedUser.isDepotInCharge(this.user) || false;

		if(this.isDIC){
			this.getOfficeEmployees(this.user.locationcode);
		}
		else if(this.user.locationcode == 'HO'){
			this.getOfficeLocations();
		}
		else {
			AlertMessage.setErrorMessage("Not Authorized");
		}
	}


	getOfficeLocations() {
		AlertMessage.clear();

		this.officeLocations = [];
		this.selectedLocation = "";
		this.employeeList = [];
		this.selectedEmployeeID = "";
		this.url = "";

		this.userService.getLocationList()
			.subscribe(
				data => this.setOfficeLocations(data),
				error => AlertMessage.Error = error
			);
	}

	setOfficeLocations(data) {
		this.officeLocations = data;
		for (var x = 0; x < this.officeLocations.length; x++) {
			this.officeLocations[x]['IsSelected'] = false;
			if (this.officeLocations[x]['LocationName'] == "ALL") this.officeLocations.pop();
		}
		
		if(Library.getLength(this.officeLocations) > 0) this.getOfficeEmployees('HO');
	}


	getOfficeEmployees(locationcode) {
		AlertMessage.clear();

		this.employeeList = [];
		this.selectedEmployeeID = "";
		this.url = "";

		if(!this.isDIC) this.officeLocations.forEach((item) => { (item['locationcode'] == locationcode) ?  (item['IsSelected'] = true) : (item['IsSelected'] = false)});

		this.userService.getOfficeActiveEmployeesList(locationcode)
		.subscribe(
			data => this.setOfficeEmployees(data),
			error => AlertMessage.Error = error
		);
	}

	setOfficeEmployees(data) {
		this.employeeList = data;
		this.employeeList.map(item => item['IsSelected'] = false);
	}



	getAttendanceDetails(employee, index) {
		AlertMessage.clear();

		this.selectedEmployeeID = employee.EmployeeID;
		this.employeeList.map(item => item['IsSelected'] = false);
		employee['IsSelected'] = !employee['IsSelected'];
	}


	generateLeaveApplication() {
		if(Library.isNullOrEmpty(this.selectedEmployeeID)) return;

		this.dashboardService.generateLeaveForm(this.selectedEmployeeID)
		.subscribe(
			res => this.setLeaveApplication(res),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setLeaveApplication(res) {
		AlertMessage.setSuccessMessage("Leave form generated successfully. Please click the 'PRINT' button to open.");
		this.url = res;

		setTimeout(() => {
			AlertMessage.clear();
			this.onNavigate();
		}, 2000);
	}


	onNavigate() {
		window.open(this.url, "_blank");
	}






	sortEmployees(filedName: string) {
		this.employeeList = Library.sortArray(this.employeeList, filedName);
	}







}
// End of Main Class //