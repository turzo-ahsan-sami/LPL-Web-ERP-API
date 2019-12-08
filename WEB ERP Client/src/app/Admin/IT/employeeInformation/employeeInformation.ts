import { Component, OnInit } from '@angular/core';

import { Router } from '@angular/router';

import { AlertMessage } from "../../../library/AlertMessage";
import { Library } from "../../../library/library";
import { Common } from "../../../library/common";
import { Config } from "../../../config";

//Service
import { UserService } from '../../../services/user.service';
import { InventoryService } from "../../../services/inventory.service";


//Guard
import { AuthGuard } from '../../../authGuard.guard';

declare var $ :any;
declare var moment :any;


@Component({
	templateUrl: 'employeeInformation.html'
})
export class EmployeeInformation implements OnInit {

	
	users: any[];
	user: any;

	isITPrivilege: boolean = false;

	departments: any[];
	locations: any[];

	selectedDepartment: string = "";
	selectedLocation: string = "";
	selectedLocationName: string = "";
	isUserListPanel: boolean = false;

	employees: any[];
	employeesFilter: any[];
	noUserEmployees: any[];

	userShortDetails: any;

	SMSContent: string = "";

	searchText: string = "";
	employeeSearchText: string = "";

	selectedUserForNewAccount: any = null;

	// Privileges
	menuSearch: string = "";
	privileges: any[] = [];
	selectedUserForPrivileges: any = null;

	constructor(private authGuard: AuthGuard, private userService: UserService, private router: Router) { }

	ngOnInit() {
		AlertMessage.init();
		
		this.user = this.userService.getLoggedUser(); 
		
		if (this.user.employeeid == "LPL02693" || this.user.employeeid == "LPL02692" || this.user.employeeid == "LPL03393" || this.user.employeeid == "LPL00039") {
			this.isITPrivilege = true;
		} else {
			this.router.navigate(['hrms/addressbook']);
		}

		this.loadDepartments();
		this.loadOfficeLocations();

		this.selectedDepartment = "Sales";
		this.loadEmployeeInfo("Department", this.selectedDepartment);

		

		this.getEmployeesNoUser();		
	}

	

	loadEmployeeInfo(searchType: string, searchValue: string){
		AlertMessage.clear();

		this.userService.loadEmployeeInfo(searchType, searchValue)
		.subscribe(
			data => this.setEmployeeInfo(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setEmployeeInfo(data){
		this.users = data;
		this.users.forEach(item => { item['ShowPassword'] = "*****"; });
	}


	// IT LOGIN
	setITLogin(user: any){
		this.userService.setITLogin(user['EmployeeID'])
		.subscribe(
			data =>  this.setLogInDetails(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setLogInDetails(data){		
		this.userService.setLoggedUserData(data);		
		this.userService.getUserFavoriteMenus(data['userid'])
		.subscribe(
			data =>  this.reloadPage(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	reloadPage(data){
		localStorage.setItem('favmenu',Library.encode(data));
		setTimeout("location.reload()",100);
	}


	getDepartmentEmployees(departmentname) {
		AlertMessage.clear();

		this.selectedLocation = "";
		this.selectedLocationName = "";
		this.selectedDepartment = departmentname;

		for(var x=0; x<Library.getLength(this.locations); x++){
			this.locations[x]['IsSelected'] = false;
		}
		for(var x=0; x<Library.getLength(this.departments); x++){
			this.departments[x]['IsSelected'] = false;
		}
		for(var x=0; x<Library.getLength(this.departments); x++){
			if(this.departments[x].DepartmentName == departmentname){
				this.departments[x]['IsSelected'] = true;
			}
		}

		this.loadEmployeeInfo("Department",  this.selectedDepartment);

		if(this.isUserListPanel) this.CreateUser();
	}


	getOfficeEmployees(location){
		AlertMessage.clear();

		this.selectedDepartment = "";
		this.selectedLocation = location.LocationID;
		this.selectedLocationName = location.LocationName;

		for(var x=0; x<Library.getLength(this.departments); x++){
			this.departments[x]['IsSelected'] = false;
		}
		for(var x=0; x<Library.getLength(this.locations); x++){
			this.locations[x]['IsSelected'] = false;
		}
		for(var x=0; x<Library.getLength(this.locations); x++){
			if(this.locations[x].LocationName == location.LocationName){
				this.locations[x]['IsSelected'] = true;
			}
		}

		this.loadEmployeeInfo("Office", location.LocationName);

		if(this.isUserListPanel) this.CreateUser();		
	}


	// Create User

	CreateUser(){
		AlertMessage.clear();

		this.employees = [];
		this.employeeSearchText = "";
		this.isUserListPanel = true;

		if(Library.isNullOrEmpty(this.selectedDepartment)) this.openOfficeEmployeeList();
		if(Library.isNullOrEmpty(this.selectedLocation)) this.openDepartmentEmployeeList();
	}

	openOfficeEmployeeList(){	
		this.userService.getOfficeActiveEmployeesList(this.selectedLocation)
		.subscribe(
			data => this.setEmployeeList(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	openDepartmentEmployeeList(){		
		this.userService.searchEmployee(this.selectedDepartment)
		.subscribe(
			data => this.setEmployeeList(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}


	setEmployeeList(data){
		this.employees = data;
		for (let item of this.employees) {
			item['IsUser'] = false;
			if (Library.isNullOrEmpty(item['Location']) && !Library.isNullOrEmpty(this.selectedLocation)) item['Location'] = this.selectedLocation;
			for (let user of this.users) {
				if (item['EmployeeID'] == user['EmployeeID']) item['IsUser'] = true;
			}
		}	
		this.employeesFilter = JSON.parse(JSON.stringify(this.employees));	 
	}


	// CREATE NEW USER
	createUserAccount(user: any){
		AlertMessage.clear();

		this.SMSContent = "";
		this.selectedUserForNewAccount = user;

		this.selectedUserForNewAccount['Location'] = user['Location'] || user['EmployeeID'];
		this.selectedUserForNewAccount['EmployeeID'] = user['EmployeeCode'] || user['EmployeeID'];
		this.selectedUserForNewAccount['UserName'] = "";
		this.selectedUserForNewAccount['Password'] = "";

		if(Library.getLength(this.employees) > 0){
			for(let item of this.employees){
				item['IsSelected'] = false;
			}
			user['IsSelected'] = true;
		}
		
		
		var username = Library.ShortName(user.EmployeeName).split(' ');

		if(Library.isNullOrEmptyInput(username)) return;

		if(username.length>1) {	
			for(let x=0; x<username.length; x++){
				if(!Library.isNullOrEmpty(username[x])) { this.selectedUserForNewAccount['UserName'] += username[x].toLowerCase(); break; }
			}	
		}

		this.selectedUserForNewAccount['UserName'] += this.selectedUserForNewAccount['EmployeeID'].substr(this.selectedUserForNewAccount['EmployeeID'].length -3);

		this.selectedUserForNewAccount['Password'] = this.selectedUserForNewAccount['UserName'];
	}


	saveNewUser(){	
		AlertMessage.clear();

		this.userService.saveCreateNewUser(this.selectedUserForNewAccount['UserName'], this.selectedUserForNewAccount['Password'], this.selectedUserForNewAccount['EmployeeID'], this.user.employeeid)
		.subscribe(
			response => {
				this.SMSContent = "";
				AlertMessage.setSuccessMessage("Saved Successfully");		
				setTimeout(() => {
					AlertMessage.clear();					
					this.SMSContent =  "Welcome to LPL MIS" + "\n" + Config.Site_URL 
						+ "\n" +  "User code: " + this.selectedUserForNewAccount['UserName']  + "\n" +  "Password: " + this.selectedUserForNewAccount['Password'] 
						+ "\n\n" + "Please use this information to log into LPL MIS. " + "\n" + "Contact: 01766664061 (Mehedi) for details. " + "\n" + "Thank You.";							
				}, 500);
			},
			error => AlertMessage.setErrorMessage(error)
		);
	}


	sendSMStoNewUser(){
		AlertMessage.clear();

		this.userService.sendSMS(this.selectedUserForNewAccount['Mobile'], this.selectedUserForNewAccount['EmployeeID'], this.SMSContent, "",  this.user.employeeid)
		.subscribe(
			response => {
				AlertMessage.setSuccessMessage("SMS Sent Successfully");
				setTimeout(() => {
					AlertMessage.clear();
					this.SMSContent = "";	
					this.selectedUserForNewAccount = null;
					this.getEmployeesNoUser();
				}, 1000);
			},
			error => AlertMessage.setErrorMessage(error)
		);
	}
	
	
	setSMSData(user: any){
		AlertMessage.clear();
		this.userShortDetails = user;
		

		this.SMSContent =  "Welcome to LPL MIS" + "\n" + Config.Site_URL 
						+ "\n" +  "User code: " + user['UserCode']  + "\n" +  "Password: " + user['Password'] 
						+ "\n\n" + "Please use this information to log into LPL MIS. " + "\n" + "Contact: 01766664061 (Mehedi) for details. " + "\n" + "Thank You.";
	}

	// Send SMS
	sendSMS(){
		AlertMessage.clear();
		AlertMessage.setSuccessMessage("Sending SMS. Please wait");

		this.userService.sendSMS(this.userShortDetails['Mobile'],this.userShortDetails['EmployeeID'], this.SMSContent, "",  this.user.employeeid)
		.subscribe(
			response => {
				AlertMessage.setSuccessMessage("SMS sent successfully");
				this.SMSContent = "";
				$('#closeSMSCred').click();
				setTimeout(() => {
					AlertMessage.clear();
				}, 1000);
			},
			error => AlertMessage.setErrorMessage(error)
		);
	}


	sortData(Data: any[], filedName:string){ Data = Library.sortArray(Data, filedName);	}	
	

	showPassword(item){
		if(item.ShowPassword == "*****") item.ShowPassword = item.Password;
		else item.ShowPassword = "*****";
	}



	

	// Departments
	loadDepartments(){
		this.userService.getDepartmentList()
		.subscribe(
			data =>  this.departments = (data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	// Office Locations
	loadOfficeLocations(){
		this.userService.getLocationList()
		.subscribe(
			data =>  this.locations = (data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	
	// Employee Search
	searchEmployeeOnEnter(event){
		AlertMessage.clear();
		if(event.key=="Enter") {
			this.users = [];

			this.userService.searchEmployee(this.searchText)
			.subscribe(
				data => this.setEmployeeOnEnter(data),
				error => AlertMessage.setErrorMessage(error)
			);
		}
	}

	setEmployeeOnEnter(data){
		
		this.users = data;
		if(Library.getLength(this.users) == 0) return;

		for (let item of this.users) {			
			this.userService.loadEmployeeInfo('Department', item['Department'])
			.subscribe(
				data => {  if(Library.getLength(data) > 0) {
							for (let user of data) {
								if (item['EmployeeID'] == user['EmployeeID']) {
									item['UserId'] = user['UserId'];
									item['UserCode'] = user['UserCode'];
									item['Password'] = user['Password'];
									item['ShowPassword'] = "*****";
								}
							}
						}
				},
				error => AlertMessage.setErrorMessage(error)
			);			
		}		
	}


	// SearchByText
	SearchEmployeesByText(){
		this.employees = JSON.parse(JSON.stringify(this.employeesFilter));
		if(Library.isNullOrEmpty(this.employeeSearchText)) return;		
		this.employees = Common.SearchFilter(this.employees, this.employeeSearchText);
	}

	// Non-User Employee List
	getEmployeesNoUser(){
		AlertMessage.clear();		
		this.selectedUserForNewAccount = null;

		this.userService.getEmployeesNoUser()
		.subscribe(
			data => this.noUserEmployees = (data),
			error => AlertMessage.setErrorMessage(error)
		);
	}


	// PRIVILEGES
	getUserPrivileges(user: any){	
		AlertMessage.clear();			
		this.privileges = [];
		this.selectedUserForPrivileges = (user);			
		this.loadUserPrivileges();
	}


	loadUserPrivileges(){
		this.userService.getUserPrivileges(this.selectedUserForPrivileges['UserId'])
		.subscribe(
			data => this.setUserPrivilegeData(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setUserPrivilegeData(data){
		this.privileges = (data);
		this.selectedUserForPrivileges['totalPrivileges'] = 0;
		for(let item of this.privileges){
			if(item.HasInsert || item.HasUpdate || item.HasDelete || item.HasPrint || item.HasFullAccess) this.selectedUserForPrivileges['totalPrivileges'] ++;
		}
	}

	setPrivilege(menu: any, accesscode: number){
		AlertMessage.clear();

		var details = "";
		// for(let item of this.privileges){
		// 	if(item.MenuID == menu.MenuID){
		// 		var userAction = false;				
		// 		if(accesscode==0) item.HasInsert = userAction = !item.HasInsert;
		// 		else if(accesscode==1) item.HasUpdate = userAction = !item.HasUpdate;
		// 		else if(accesscode==2) item.HasDelete = userAction = !item.HasDelete;
		// 		else if(accesscode==3) item.HasPrint = userAction = !item.HasPrint;
		// 		else if(accesscode==4) item.HasFullAccess = userAction = !item.HasFullAccess;				
		// 		details = this.selectedUserForPrivileges['UserId'] + ";" + item.MenuID + ";" + accesscode + ";" + userAction + ";" + this.user['userid'];
		// 	}
		// }
		
		var userAction = false;				
		if(accesscode==0) menu.HasInsert = userAction = !menu.HasInsert;
		else if(accesscode==1) menu.HasUpdate = userAction = !menu.HasUpdate;
		else if(accesscode==2) menu.HasDelete = userAction = !menu.HasDelete;
		else if(accesscode==3) menu.HasPrint = userAction = !menu.HasPrint;
		else if(accesscode==4) menu.HasFullAccess = userAction = !menu.HasFullAccess;				
		details = this.selectedUserForPrivileges['UserId'] + ";" + menu.MenuID + ";" + accesscode + ";" + userAction + ";" + this.user['userid'];
			
		
		this.saveUserPrivilege(details);		
	}

	saveUserPrivilege(details: string){
		if(Library.isNullOrEmpty(details)) return;
		
		this.userService.saveUserPrivilege(details)
		.subscribe(
			response => this.loadUserPrivileges(),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	removePrivilege(menu: any){
		for(let x=0; x<=4; x++){
			var details = "";
			details = this.selectedUserForPrivileges['UserId'] + ";" + menu.MenuID + ";" + x + ";" + false + ";" + this.user['userid'];
			this.saveUserPrivilege(details);
		}
	}

}
// End of MAIN CLASS