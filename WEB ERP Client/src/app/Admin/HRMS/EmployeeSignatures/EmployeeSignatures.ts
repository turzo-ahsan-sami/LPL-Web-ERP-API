import { Component,OnInit } from '@angular/core';


declare var $ :any;


import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";

//Guard
import { AuthGuard } from '../../../authGuard.guard';


//Service
import { UserService } from '../../../services/user.service';



@Component({
	templateUrl: 'EmployeeSignatures.html'
})
export class EmployeeSignatures implements OnInit {

	private timer;


	message: string="";
	errors: string="";
	user: any;

	locations: any[];
	employees: any[];


	selectedLocationId: string;
	selectedUserId: string;

	singleDisplay: boolean = false;
	showHView: boolean = false;
	selectedEmp: any;

	salesManagerEmployees: any[];
	hViewEmployees: any[];
	locationEmployees: any[];


	showSubReport: boolean = false;
	ParentLocationID: string = "";
	ParentLocationName: string = "";
	LocationOrderNo: number = 0;

	searchLocationID: string = "";


	constructor(private userService: UserService, private authGuard: AuthGuard) { }

	ngOnInit() {
		this.user = this.userService.getLoggedUser(); 
		this.selectedLocationId = this.user['locationcode'];
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		this.loadLocation();
		if(this.selectedLocationId.length>0) this.loadOfficeEmployees();

		setTimeout("initJS()",1000);

	}


	loadLocation(){
		this.userService.getLocationList()
		.subscribe(
			data =>  this.locations = (data),
			error => AlertMessage.Error = error
		);
	}

	loadOfficeEmployees(){

		this.userService.getOfficeActiveEmployeesListWithImages(this.selectedLocationId)
		.subscribe(
			data => this.employees = data,
			error => AlertMessage.Error = error
		);
	}

	loadSalesManagerEmployees(){

		this.showHView =  false;

		this.userService.loadSalesManagerEmployees()
		.subscribe(
			data => this.setData(data),
			error => AlertMessage.Error = error
		);
	}

	setData(data){
		this.salesManagerEmployees = data;
		this.salesManagerEmployees[0].IsOpen = true;
	}



	loadUsers(){
		this.salesManagerEmployees = null; 
		this.showHView = false;
		this.singleDisplay = false;
		this.loadOfficeEmployees();
	}

	getSignature(employee)
	{
		this.selectedEmp = employee;
		this.singleDisplay = true;
		this.salesManagerEmployees = null;
	}

	showAll(){
		this.singleDisplay= false;
		
	}

	setOpen(index){
		this.salesManagerEmployees[index].IsOpen = !this.salesManagerEmployees[index].IsOpen; 
	}



	// HView

	loadOperationAreaEmployees(){

		this.showHView = true;

		this.userService.loadLocationWiseEmployees(0,"0")
		.subscribe(
			data => this.hViewEmployees = (data),
			error => AlertMessage.Error = error
		);
	}


	loadHVSub(emp){
		this.ParentLocationID = emp['LocationID'];
		this.ParentLocationName = emp['LocationName'];

		if(this.showSubReport){
			this.showSubReport = false;
			this.setSubReport();
			return;
		}

		this.showSubReport = true;
	}

	setSubReport(){
		this.timer = setTimeout(() => this.showSubReport = true, 100);
	}


	loadEmployeeByLocationCode(){

		if(Library.isNullOrEmpty(this.searchLocationID)) return;
	
		this.userService.getEmployeeByLocationCode(this.searchLocationID)
		.subscribe(
			data => this.locationEmployees = Config.log(data),
			error => AlertMessage.Error = error
		);
	}

	searchEmployeeOnEnter(event){
		if(event.key=="Enter") this.loadEmployeeByLocationCode();
	}


}