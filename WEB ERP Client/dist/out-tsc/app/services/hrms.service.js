var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable } from '@angular/core';
import 'rxjs/add/operator/map';
import { MasterService } from './masterService';
let HRMSService = class HRMSService {
    constructor(masterService) {
        this.masterService = masterService;
    }
    getExamList() {
        return this.masterService.get("hrms/exam/list/");
    }
    saveEmployeeExam(Exam, EmployeeID) {
        return this.masterService.post("hrms/employee/exam/save", {
            ExamName: Exam.ExamName,
            ExamDate: Exam.ExamDate,
            EmployeeID: EmployeeID,
            PassMark: 0,
            TotalMarks: 0
        });
    }
    getEmployeeExamMarks(ExamID, EmployeeID) {
        return this.masterService.get("hrms/exam/employee/marks" + "/" + ExamID + "/" + EmployeeID);
    }
    saveEmployeeExamMarks(ExamID, EmployeeID, Data) {
        return this.masterService.post("hrms/exam/employee/marks/save", {
            ExamID: ExamID,
            EmployeeID: EmployeeID,
            Data: Data
        });
    }
    deleteEmployeeFromExam(ExamID, EmployeeID) {
        return this.masterService.delete("hrms/exam/employee/delete/" + ExamID + "/" + EmployeeID);
    }
    deleteExam(ExamID, EmployeeID) {
        return this.masterService.delete("/hrms/exam/delete/" + ExamID + "/" + EmployeeID);
    }
};
HRMSService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [MasterService])
], HRMSService);
export { HRMSService };
//# sourceMappingURL=hrms.service.js.map