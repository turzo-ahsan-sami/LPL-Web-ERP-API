import { Component,OnInit } from '@angular/core';
import { Router } from '@angular/router';
declare var $ :any;


import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";

//Guard
import { AuthGuard } from '../../../authGuard.guard';


//Service
import { UserService } from '../../../services/user.service';
import { MenuService } from '../../../services/menu.service';



@Component({
	templateUrl: 'userPrivilege.html'
})
export class UserPrivilege implements OnInit {


	message: string="";
	errors: string="";
	user: any;

	departments: any[];

	locations: any[];
	selectedLocationId: string;
	selectedUserId: string;
	selectedMenuID: string;
	selectedMenuName: string;
	selectedMenu : any;


	employees: any[];
	privileges: any[];
	employeeName: string;
	
	privilegedUsers: any[];

	IsaddMultiplePrivileges: boolean = false;
	MultipleEmployees: any[] = [];
	employeeOffice: string = "";

	searchText: string = "";

	searchUser: string = "";
	searchMenu: string = "";



	// Menu Multiple user Privilege

	MenuPrivilegeList: any[] = [];
	MenuPrivilegedUsers: any[] = [];
	SelectedMenu: any = null;

	constructor(private router: Router, private userService: UserService, private authGuard: AuthGuard, private menuService: MenuService)
	{
		this.user = this.userService.getLoggedUser();
		this.authGuard.hasUserThisMenuPrivilege(this.user);
	}



	ngOnInit() {
		

		this.selectedLocationId = 'ALL';

		this.loadDepartments();
		this.loadLocations();

		this.loadEmployeeInfo("Office", "Head Office");

		this.employeeName = this.user['employeename'];
		this.selectedUserId = this.user['userid'];

		this.userService.getUserPrivileges(this.user['userid'])
		.subscribe(
			data => this.setUserPrivileges(data),
			error => AlertMessage.Error = error
		);	

		setTimeout("initJS()",1000);
	}

	
	loadDepartments(){

		this.message = this.errors = "";

		this.userService.getDepartmentList()
		.subscribe(
			data =>  this.departments = (data),
			error => AlertMessage.Error = error
		);

		setTimeout("initJS()",100);
	}

	loadLocations(){
		this.userService.getLocationList()
		.subscribe(
			data =>  this.locations = (data),
			error => AlertMessage.Error = error
		);

		setTimeout("initJS()",100);
	}

	getDepartmentEmployees(departmentname) {		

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

		this.loadEmployeeInfo("Department",  departmentname);
	}


	loadEmployeeInfo(searchType, searchValue){

		this.message = this.errors = "";

		this.userService.loadEmployeeInfo(searchType, searchValue)
			.subscribe(
				data =>  this.employees = (data),
				error => AlertMessage.Error = error
			);

		setTimeout("initJS()",100);
	}
	

	getUserPrivileges(user){
		this.message ="";
		this.errors ="";
		
		this.privileges = [];
		this.employeeName = user['EmployeeName'];

		this.selectedUserId = user.UserId;

		this.userService.getUserPrivileges(this.selectedUserId)
		.subscribe(
			data => this.setUserPrivileges(data),
			error => AlertMessage.Error = error
		);
	}

	setUserPrivileges(data){
	
		this.privileges = data;

		this.privileges['totalPrivilegedMenus'] = 0;
		for(var item of this.privileges){
			if(item['HasFullAccess']) this.privileges['totalPrivilegedMenus']++;
		}

		setTimeout("initJS()",1000);
	}
	


	getOfficeEmployees(location){
		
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

	}

	setPrivilege(menu, indx){
		var details = "";
		AlertMessage.clear();
		
		if(Library.isNullOrEmpty(this.selectedUserId)){
			AlertMessage.setWarningMessage("Please select an user");
			return;
		}

		
		for(var x=0;x< Library.getLength(this.privileges);x++){
			if(this.privileges[x].MenuID == menu.MenuID){
				var userAction = false;

				
				if(indx==0) this.privileges[x].HasInsert = userAction = !this.privileges[x].HasInsert;
				else if(indx==1) this.privileges[x].HasUpdate = userAction = !this.privileges[x].HasUpdate;
				else if(indx==2) this.privileges[x].HasDelete = userAction = !this.privileges[x].HasDelete;
				else if(indx==3) this.privileges[x].HasPrint = userAction = !this.privileges[x].HasPrint;
				else if(indx==4) this.privileges[x].HasFullAccess = userAction = !this.privileges[x].HasFullAccess;
				else if(indx==5) this.privileges[x].HasView = userAction = !this.privileges[x].HasView;
				
				details = this.selectedUserId + ";" + this.privileges[x].MenuID + ";" + indx + ";" + userAction + ";" + this.user['userid'];

				break;
			}
		}

		if(details.length>0){
			this.userService.saveUserPrivilege(details)
			.subscribe(
				response => AlertMessage.setSuccessMessage(),
				error => AlertMessage.setErrorMessage(error)
			);
		}
	}
	


	// Menu wise user privilege

	getMenuPrivilegedUser(menu){
		AlertMessage.clear();
		this.selectedMenu = menu;	
		this.privilegedUsers = null;

		this.selectedMenuID = this.selectedMenu.MenuID;
		this.selectedMenuName = this.selectedMenu.MenuName;

		this.menuService.getMenuPrivilegedUser(this.selectedMenu.MenuID)
		.subscribe(
			data => this.privilegedUsers = data,
			error => AlertMessage.Error = error
		);

		if(this.IsaddMultiplePrivileges){
			this.addMultiplePrivileges(this.employeeOffice);
		}
	}


	deletePrivilege(privilege){
		AlertMessage.clear();

		this.menuService.deleteUserPrivilege(this.selectedMenuID, privilege['UserID'])
		.subscribe(
			data => this.deletePrivilegeSuccess(privilege),
			error => AlertMessage.Error = error
		);
	}

	deletePrivilegeSuccess(privilege){
		
		this.message = "Successfully removed user privilege";

		this.getMenuPrivilegedUser(this.selectedMenu);
		this.loadMenuPrivilegedUsers(this.selectedMenu);
	}

// add Sales privileges

	addMultiplePrivileges(employeeOffice: string){

		this.employeeOffice = employeeOffice;

		this.IsaddMultiplePrivileges = true;
		this.MultipleEmployees = [];
		
		this.userService.searchEmployee(this.employeeOffice)
		.subscribe(
			data => this.setSearchEmployees(data),
			error => AlertMessage.Error = error
		);
				
	}

	setSearchEmployees(data){

		// this.searchText = "";

		this.MultipleEmployees = (data);

		for(var x=0; x<Library.getLength(this.MultipleEmployees); x++){
			this.MultipleEmployees[x]['IsSelected'] = false;
		}
		
		
		for(var x=0; x<Library.getLength(this.MultipleEmployees); x++){
			for(var y=0; y<Library.getLength(this.privilegedUsers); y++){
				if(this.MultipleEmployees[x].EmployeeID == this.privilegedUsers[y].EmployeeID) this.MultipleEmployees[x]['IsSelected'] = true;				
			}
		}
	}


	selectMultipleEmployees(item, index){
		this.MultipleEmployees[index]['IsSelected'] = !this.MultipleEmployees[index]['IsSelected'];
	}

	setMultiplePrivileges(){
		
		var selectedEmployees = "";
		
		for(var x=0; x<Library.getLength(this.MultipleEmployees); x++){
			if(this.MultipleEmployees[x]['IsSelected']){
				selectedEmployees += this.MultipleEmployees[x].UserID + ",";
			}
		}
		
		this.userService.setMultipleUserPrivileges(this.selectedMenuID, selectedEmployees, this.user.userid)
		.subscribe(
			response => this.setSaveSuccess(),
			error => this.errors = error
		);
	}

	selectAllorClear(number){
		if(number == 1) {
			for(var x=0; x<Library.getLength(this.MultipleEmployees); x++){
				if(this.MultipleEmployees[x].UserID == null) this.MultipleEmployees[x]['IsSelected'] = false;
				else this.MultipleEmployees[x]['IsSelected'] = true;			
			}
		}
		else if(number == 0) {
			for(var x=0; x<Library.getLength(this.MultipleEmployees); x++){
				this.MultipleEmployees[x]['IsSelected'] = false;
			}
		}
	}

	setSaveSuccess(){
		this.message = "Saved Successfully";
		setTimeout(()=>{ 
			this.IsaddMultiplePrivileges = false;
			this.menuService.getMenuPrivilegedUser(this.selectedMenuID)
			.subscribe(
				data => this.privilegedUsers = data,
				error => AlertMessage.Error = error
			);	
		}, 100);	
	}

	navTo(){
		var url = this.selectedMenu.Route;
		if(Library.isNullOrEmpty(url)) return;
		this.router.navigate([url]);
	}

	setITLogin(user){
		this.userService.setITLogin(user['EmployeeID'])
			.subscribe(
				data =>  this.setLogInDetails(data),
				error => AlertMessage.Error = error
			);
	}

	setLogInDetails(data){
		this.userService.setLoggedUserData(data);
		
		this.userService.getUserFavoriteMenus(data['userid'])
		.subscribe(
			data =>  this.reloadPage(data),
			error => AlertMessage.Error = error
		);
	}

	reloadPage(data){
		localStorage.setItem('favmenu',Library.encode(data));
		setTimeout("location.reload()",100);
	}




	searchEmployeeOnEnter(event){
		if(event.key=="Enter") 
			this.searchEmployee();
	}

	searchEmployee(){
		this.errors = "";
		this.userService.searchEmployee(this.searchText)
		.subscribe(
			data => this.setSearchEmployees(data),
			error => AlertMessage.Error = error
		);
	}



	// Menu Multiple User Privilege	
	loadMenuMultipleUserPrivilege(){
		AlertMessage.init();

		this.searchUser = '';
		this.searchMenu = '';

		this.MenuPrivilegeList = [];
		this.MenuPrivilegedUsers = [];
		this.SelectedMenu = null;

		this.userService.getUserPrivileges('0')
		.subscribe(
			data => this.MenuPrivilegeList = Config.log(data),
			error => AlertMessage.Error = error
		);
	}

	loadMenuPrivilegedUsers(item: any){
		this.SelectedMenu = item;
		this.selectedMenuID = item.MenuID;
		this.MenuPrivilegedUsers = [];
		this.menuService.getMenuPrivilegedUser(this.SelectedMenu.MenuID)
		.subscribe(
			data => this.setMenuPrivilegedUser(data),
			error => AlertMessage.Error = error
		);
	}

	setMenuPrivilegedUser(data){
		// this.MenuPrivilegedUsers = Config.log(data);
		
		if(Library.getLength(data) == 0 || Library.isNullOrEmpty(data)) return;

		data.forEach(item => {
			this.userService.getUserPrivileges(item.UserID)
			.subscribe(
				data => {
					var menuPrivilege = data.filter(r => r.MenuID == this.SelectedMenu.MenuID)[0];
					item['HasView'] = menuPrivilege['HasView'];
					item['HasInsert'] = menuPrivilege['HasInsert'];
					item['HasUpdate'] = menuPrivilege['HasUpdate'];
					item['HasDelete'] = menuPrivilege['HasDelete'];
					item['HasPrint'] = menuPrivilege['HasPrint'];
					item['HasFullAccess'] = menuPrivilege['HasFullAccess'];
				}
			);
		});

		this.MenuPrivilegedUsers = Config.log(data);
	}



	SetMenuMultiplePrivilege(user: any, indx: number){
		AlertMessage.clear();
		
		var details = "";
		var userAction = false;
		
		if(indx==0) 		user.HasInsert 		= userAction = !user.HasInsert;
		else if(indx==1) 	user.HasUpdate 		= userAction = !user.HasUpdate;
		else if(indx==2) 	user.HasDelete 		= userAction = !user.HasDelete;
		else if(indx==3) 	user.HasPrint 		= userAction = !user.HasPrint;
		else if(indx==4) 	user.HasFullAccess 	= userAction = !user.HasFullAccess;
		else if(indx==5) 	user.HasView 		= userAction = !user.HasView;
		
		details = user.UserID + ";" + this.SelectedMenu.MenuID + ";" + indx + ";" + userAction + ";" + this.user['userid'];

			

		if(details.length>0){
			this.userService.saveUserPrivilege(details)
			.subscribe(
				response => AlertMessage.setSuccessMessage(),
				error => AlertMessage.setErrorMessage(error)
			);
		}
	}


}
// End of Main Class
