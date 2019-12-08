import { Component,OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { Config } from "../../../config";
import { Library } from "../../../library/library";import { AlertMessage } from "../../../library/AlertMessage";

//Service
import { UserService } from '../../../services/user.service';
import { DashboardService } from '../../../services/dashboard.service';
import { MISService } from '../../../services/mis.service';



//Guard
import { AuthGuard } from '../../../authGuard.guard';
import { Departments } from '../../../classes/Departments.class';



@Component({
	templateUrl: 'DatabaseServerMonitor.html'
})
export class DatabaseServerMonitor implements OnInit {

	
	message: string="";
	errors: string="";
	user: any;


	MISServerRunningQueries: any[];
	ERPServerRunningQueries: any[];
	MISDatabaseInfo: any[];


	isSyncing: boolean = false;
	procedureName: string = "";
	QueryText: string = "";

	unidentifiedterritorySales: any[] = [];


	constructor(private fb: FormBuilder, private router: Router, private authGuard: AuthGuard, private userService: UserService, private dashboardService: DashboardService, private misService: MISService) { }

	ngOnInit() {

		this.user = this.userService.getLoggedUser(); 
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		this.getUnidentifiedterritorySales();
		this.reload();
	}


	getUnidentifiedterritorySales(){
		AlertMessage.clear();
		this.unidentifiedterritorySales = [];
		this.misService.getSalesDifferenceDetails()
		.subscribe(
			data => {
				this.unidentifiedterritorySales = (data);
				this.unidentifiedterritorySales['totalSTotalTP'] = 0;
				this.unidentifiedterritorySales.forEach( item => this.unidentifiedterritorySales['totalSTotalTP'] += item['STotalTP']);	 },
			error => AlertMessage.setErrorMessage(error)
		);				
	}

	getMISServerRunningQueries(){
		this.misService.getMISServerRunningQueries()
		.subscribe(
			data => this.MISServerRunningQueries = Config.log(data),
			error => AlertMessage.Error = error
		);
	}

	getERPServerRunningQueries(){
		this.misService.getERPServerRunningQueries()
		.subscribe(
			data => this.setReport(data),
			error => AlertMessage.Error = error
		);
	}

	setReport(data){
		this.ERPServerRunningQueries = data;
		// setTimeout("hideLoader()",100);
	}


	reload(){
		// setTimeout("showLoader()",100);

		this.getMISServerRunningQueries();
		this.getERPServerRunningQueries();
		this.getMISDatabaseInfo();
	}


	syncData(ProcedureName: string){
		this.isSyncing = true;
		this.procedureName = ProcedureName;

		

		setTimeout("showLoader()",100);


		this.misService.executeProcedure(ProcedureName)
		.subscribe(
			data => this.setSyncResult(data),
			error => this.setError(error)
		);

		setTimeout(()=>{
			this.reload();
		},1000);
	}

	setSyncResult(data){
		this.isSyncing = false;
		setTimeout("hideLoader()",100);
		this.message = data;
	}

	setError(error){
		AlertMessage.Error = error;
		this.isSyncing = false;
	}


	getMISDatabaseInfo(){
		this.misService.getMISDatabaseInfo()
		.subscribe(
			data => this.MISDatabaseInfo = (data),
			error => AlertMessage.Error = error
		);
	}

	getShortText(QueryText){
		if(QueryText.length>200) return QueryText.substr(0,200) + " ... click to see more";
		else return QueryText;
	}

	killThisSession(ServerName: string, SessionID: number){
		this.misService.killServerSession(ServerName, SessionID)
		.subscribe(
			data => AlertMessage.Message = (data),
			error => AlertMessage.Error = error
		);
	}

	getWeight(AchievementAverage: number, GrowthAverage: number){
		AchievementAverage = Library.valueDouble(AchievementAverage); 
		GrowthAverage = Library.valueDouble(GrowthAverage); 

		var achievement = (70 / 100) * AchievementAverage;
		var growth = (30 * GrowthAverage) / 125;

		return achievement + growth;
	}

	setSync(){
		if(this.isSyncing)this.isSyncing = false;
		else this.isSyncing = true;
	}

}