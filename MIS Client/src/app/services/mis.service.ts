import { Injectable } from '@angular/core';

import 'rxjs/add/operator/map';
import { MasterService } from './masterService';


@Injectable()

export class MISService{
		
	constructor(private masterService: MasterService) { }
	
	getSalesSynceDataDifference() {return this.masterService.get("mis/data/correction/report");}
		
	getDepotLocationMapping() {return this.masterService.get("depot/location/mapping");}	

	getRegionList(){return this.masterService.get("sales/location/list/region");}
	
	saveRegionMapping(userid: string, depotlocationid: string, data: string){				
		return this.masterService.post("location/depot/mapping/create/" + depotlocationid + "/" + userid, {
			data : data});
	}

	deleteRegion(depotlocationid: string, regionid: string){return this.masterService.delete("location/depot/mapping/delete/" + depotlocationid + "/" + regionid);}

	getDataValidation(){return this.masterService.get("maintenance/data/validation");}
	
	getUserMenuBrowsingHistory(){return this.masterService.get("maintenance/user/menu/browsing/history");}

	getLatestAPIRequest(){return this.masterService.get("maintenance/api/latest");}
	
	syncBaseTables(){return this.masterService.get("maintenance/sync/base/tables");}	
	
	syncInvoiceProduct(){return this.masterService.get("maintenance/sync/invoice/product");}

	executeProcedure(ProcedureName: string){return this.masterService.get("it/mis/sync/data/" + ProcedureName);}

	getMISServerRunningQueries(){return this.masterService.get("it/mis/server/running/queries");}
	
	getERPServerRunningQueries(){return this.masterService.get("it/erp/server/running/queries");}

	getMISDatabaseInfo(){return this.masterService.get("it/mis/database/file/details");}

	killServerSession(ServerName: string, SessionID: number){return this.masterService.get("maintenance/session/kill/" + ServerName + "/" + SessionID);}

	saveErrorLogs(EmployeeID: string, ErrorTitle: string, ErrorDetails: string, Route: string){		
		return this.masterService.post("maintenance/save/error/log", {
			ReportedByID: EmployeeID,
			ExceptionTitle: ErrorTitle,
			ExceptionDetails: ErrorDetails,
			Route: Route});
	}

	getErrorLogs(){return this.masterService.get("maintenance/error/log");}
	
	generateAnException(){return this.masterService.get("it/test/an/exception");}

	// Global Report
	getGlobalReport(token:string, datefrom: string, dateto: string) {return this.masterService.get("global/report/" + token + "/" + datefrom + "/" + dateto);}

	
	// Schedule Email
	SaveNewEmailSchedule(ScheduleID: number, ScheduleName: string, EmailSubject: string, EmailContent: string, URL: string, TagName: string, EmailRecipients: string, IsDaily: boolean, IsWeekly: boolean, IsMonthly: boolean, Satureday: boolean, Sunday: boolean, Monday: boolean, Tuesday: boolean, Wednesday: boolean, Thursday: boolean, Friday: boolean, Hour1: string, Hour2: string, Hour3: string, CreatedByID: string){
		return this.masterService.post("maintenance/email/scheduler/save", {			
			ScheduleID : ScheduleID,
			ScheduleName : ScheduleName,
			EmailSubject : EmailSubject,
			EmailContent : EmailContent,
			URL : URL,
			TagName : TagName,
			EmailRecipients : EmailRecipients,
			IsDaily : IsDaily,
			IsWeekly : IsWeekly,
			IsMonthly : IsMonthly,
			Satureday : Satureday,
			Sunday : Sunday,
			Monday : Monday,
			Tuesday : Tuesday,
			Wednesday : Wednesday,
			Thursday : Thursday,
			Friday : Friday,
			Hour1 : Hour1,
			Hour2 : Hour2,
			Hour3 : Hour3,
			CreatedByID : CreatedByID });
	}

	getScheduledEmails(){return this.masterService.get("maintenance/email/schedule/list");}

	deleteScheduledEmail(ScheduleID: number){return this.masterService.delete("/maintenance/email/schedule/delete/" + ScheduleID);}

	getUserDeviceHistory(userid: string){return this.masterService.get("maintenance/user/device/history/" + userid);}
	
	checkNewGRN(){return this.masterService.post("inventory/material/latest/grn/email", {});}
	
	getSalesDifferenceDetails(){return this.masterService.get("sales/difference/details");}


	// DB Backup Monitor
	
	getWorkstationList(){ return this.masterService.get("workstation/list"); }

	getDatabaseBackupConfigList(){ return this.masterService.get("maintenance/database/backup/config/list"); }

	getDatabaseBackupLog(ipaddress: string){ return this.masterService.get("maintenance/database/backup/log/list/" + ipaddress); }

	getDatabaseBackupValidation(){ return this.masterService.get("maintenance/database/backup/data/validation"); }

	saveDatabaseBackupConfig(Data: string, EmployeeID: string){
		return this.masterService.post(" maintenance/database/backup/config/save", { Data: Data, EmployeeID: EmployeeID });
	}

}