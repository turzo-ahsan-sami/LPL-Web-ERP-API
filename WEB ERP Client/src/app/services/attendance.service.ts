import { Injectable } from '@angular/core';
import 'rxjs/add/operator/map';
import { MasterService } from './masterService';

@Injectable()
export class AttendanceService{
	

	
	constructor(private masterService: MasterService) { }

	saveManualAttendance(AttendanceDate: string, Data: string,  createdby: string){ return this.masterService.post("/hrms/attendance/create/",{AttendanceDate: AttendanceDate, Data: Data, createdby: createdby}); }

	getAttendanceEntryEmployeeList(usercode: string, attendancedate: string){ return this.masterService.get("/attendance/employee/list/" + usercode + "/" + attendancedate); }

	getOfficeAttendanceEntryEmployeeList(locationid: string, attendancedate: string){ return this.masterService.get("/attendance/office/employee/list/" + locationid + "/" + attendancedate); }

	getMyAttendanceReport( employeeid: string, fromdate: string, todate: string){ return this.masterService.get("employee/attendance/details/" + employeeid + "/" + fromdate + "/" + todate); }
	
	getAttendanceReport(date: string) { return this.masterService.get("/employee/attendance/day/report/" + date); }

	getMonthlyAttendanceReport(locationid: string, datefrom: string, dateto: string){ return this.masterService.get("office/attendance/report/" + locationid + "/" + datefrom + "/" + dateto); }

	getemployeeMonthlyAttendance(employeeid: string, datefrom: string, dateto: string){ return this.masterService.get("employee/attendance/report/" + employeeid + "/" + datefrom + "/" + dateto); }

	getEmployeeMonthlyAttendanceReport(employeeid: string, fromdate: string, todate: string) { return this.masterService.get("employee/monthly/attendance/report/" + employeeid + "/" + fromdate + "/" + todate); }

	ManualAttendanceEmployeeSave(Data: string, CreatedBy: string){	return this.masterService.post("/hrms/manual/attendance/employee/save/",{Data: Data, CreatedBy: CreatedBy}); }

	SaveIndividualAttendances(EmployeeID: string, DateFrom: string, DateTo: string, Reason: string, LogIn: string, LogOut: string, IsAbsent: boolean, CreatedByID: string){		
		return this.masterService.post("employee/attendance/manual/create",{
			EmployeeID: EmployeeID,
			DateFrom: DateFrom,
			DateTo: DateTo,
			Reason: Reason,
			LogIn: LogIn,
			LogOut: LogOut,
			CreatedByID: CreatedByID,
			IsAbsent: IsAbsent});
	}

	getManualAttendanceDetails(employeeid: string) { return this.masterService.get("employee/manual/attendance/details/" + employeeid); }

	getEmployeeAttendanceDetails(employeeid: string, fromdate: string, todate: string) { return this.masterService.get("employee/attendance/details/" + employeeid + "/" + fromdate + "/" + todate); }
}