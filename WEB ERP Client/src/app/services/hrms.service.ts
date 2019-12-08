import { Injectable } from '@angular/core';
import 'rxjs/add/operator/map';
import { MasterService } from './masterService';


@Injectable()
export class HRMSService{


	constructor(private masterService: MasterService) { }


	getExamList(){
		return this.masterService.get("hrms/exam/list/");
	}

	saveEmployeeExam(Exam: any, EmployeeID: string){
		return this.masterService.post("hrms/employee/exam/save",{
			ExamName : Exam.ExamName,
			ExamDate : Exam.ExamDate,
			EmployeeID: EmployeeID,
			PassMark: 0,
			TotalMarks: 0			
		});
	}
	
	getEmployeeExamMarks(ExamID: number, EmployeeID: string){
		return this.masterService.get("hrms/exam/employee/marks" + "/" + ExamID + "/" + EmployeeID);
	}

	saveEmployeeExamMarks(ExamID: string, EmployeeID: string, Data: string){
		return this.masterService.post("hrms/exam/employee/marks/save",{
			ExamID : ExamID,
			EmployeeID: EmployeeID,
			Data: Data
		});
	}

	deleteEmployeeFromExam(ExamID: string, EmployeeID: string){
		return this.masterService.delete("hrms/exam/employee/delete/" + ExamID + "/" + EmployeeID);
	}

	deleteExam(ExamID: string, EmployeeID: string){
		return this.masterService.delete("/hrms/exam/delete/" + ExamID + "/" + EmployeeID);
	}


}


