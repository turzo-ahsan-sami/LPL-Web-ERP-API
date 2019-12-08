import { Component,OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { Common } from "../../../library/common";
import { AuthorizedUser } from "../../../library/AuthorizedUser";
import { AlertMessage } from "../../../library/AlertMessage";

//Guard
import { AuthGuard } from '../../../authGuard.guard';


//Service
import { WorkstationService } from '../../../services/workstation.service';
import { UserService } from '../../../services/user.service';

declare var moment : any;

@Component({
	templateUrl: 'DatabaseBackupMonitor.html'
})
export class DatabaseBackupMonitor implements OnInit {

	user: any;

	DBConfigList: any[] = [];
	selectedDB: any = null;
	DBBackupLog: any[] = [];

	today: string = moment().format(Common.SQLDateFormat);

	maxAppversion: string;

	constructor(private router: Router,  private authGuard: AuthGuard, private workstationService: WorkstationService, private userService: UserService){ }

	ngOnInit() {
 
		AlertMessage.init();
		
		this.user = this.userService.getLoggedUser(); 
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		this.getDatabaseBackupConfigList();
	}

	saveDatabaseBackupConfigList(){
		AlertMessage.clear();
		var dbConfigList : {
			'ID': number,
			'LocalBackupDir': string,
			'CentralBackupDir': string,
			'AppUpdateDir': string,
			'IsBackupActive': string,
			'FirstBackupTime': string,
			'SecondBackupTime': string,
			'DatabaseList': string,
			'OrderNo': number
		}[] = [];

		for(let item of this.DBConfigList){
			var dbconfig = {
				'ID': item['ID'],
				'LocalBackupDir': item['LocalBackupDir'],
				'CentralBackupDir': item['CentralBackupDir'],
				'AppUpdateDir': item['AppUpdateDir'],
				'IsBackupActive': item['IsBackupActive'],
				'FirstBackupTime': item['FirstBackupTime'],
				'SecondBackupTime': item['SecondBackupTime'],
				'DatabaseList': item['DatabaseList'],
				'OrderNo': item['OrderNo']
			}
			dbConfigList.push(dbconfig);
		}
		console.log(dbConfigList);
		var encodedData = Library.encode(dbConfigList);
		if(Library.isNullOrEmpty(encodedData)) return;

		this.workstationService.saveDatabaseBackupConfig(encodedData, this.user.employeeid)
		.subscribe(
			response => { AlertMessage.setUpdateSuccess(); setTimeout(() => { AlertMessage.clear();  this.getDatabaseBackupConfigList(); }, 1000); },
			error => AlertMessage.setErrorMessage(error)
		)
	}

	
	getDatabaseBackupConfigList(){
		AlertMessage.clear();
		this.DBConfigList = [];
		this.selectedDB = null;
		this.DBBackupLog = [];

		this.workstationService.getDatabaseBackupConfigList()
		.subscribe(
			data => {
				this.DBConfigList = data;
				if(Library.getLength(data) == 0) return;
				data.forEach(item => { item['CurrentAppVersion'] = Library.isNullOrEmpty(item['CurrentAppVersion']) ? '0' : item['CurrentAppVersion']; item['AppVersionInInt'] = Library.valueInt(item['CurrentAppVersion'].replace(/\./g, "")); });
				this.maxAppversion = data[0]['AppVersionInInt']; 
				data.forEach(item => { this.maxAppversion = item['AppVersionInInt'] > this.maxAppversion ? item['AppVersionInInt'] : this.maxAppversion });
			},
			error => AlertMessage.setErrorMessage(error)
		)		
	}

	getDatabaseBackupLog(selectedDB: any){
		AlertMessage.clear();
		this.selectedDB = selectedDB;
		this.DBBackupLog = [];
		var ipaddress = Library.encode(this.selectedDB.IPAddress);
		this.workstationService.getDatabaseBackupLog(ipaddress)
		.subscribe(
			data => this.DBBackupLog = Config.log(data),
			error => AlertMessage.setErrorMessage(error)
		)
	}


	checkInput(item: any, bt: number){
		if(bt == 1){
			if(item.FirstBackupTime.length==2) {
				if(item.FirstBackupTime.indexOf(':')==-1) item.FirstBackupTime = item.FirstBackupTime + ":";
			}
		}
		if(bt == 2){
			if(item.SecondBackupTime.length==2) {
				if(item.SecondBackupTime.indexOf(':')==-1) item.SecondBackupTime = item.SecondBackupTime + ":";
			}
		}
	}


	sortData(Data: any[], fieldName: string){ Data = Library.sortArray(Data, fieldName); }
}