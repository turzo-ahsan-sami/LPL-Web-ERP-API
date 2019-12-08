var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Component } from '@angular/core';
import { Library } from "../../../library/library";
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";
import { AuthorizedUser } from "../../../library/AuthorizedUser";
//Service
import { UserService } from '../../../services/user.service';
import { EmployeeService } from "../../../services/employee.service";
import { HRMSService } from "../../../services/hrms.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let SalesEmployeeExamProfile = class SalesEmployeeExamProfile {
    constructor(userService, authGuard, employeeService, hrmsService) {
        this.userService = userService;
        this.authGuard = authGuard;
        this.employeeService = employeeService;
        this.hrmsService = hrmsService;
        this.ExamList = [];
        this.IsNewExam = false;
        this.selectedExam = null;
        this.EmployeeExamMarks = [];
        this.EmployeeExamMarksGrouping = [];
        this.NewExam = {
            ExamName: "",
            ExamDate: "",
            EmployeeID: "",
        };
        this.AllRegionEmployees = [];
        this.RegionMPOs = [];
        this.ExamMPOs = [];
        this.IsAddModeEmployee = false;
        this.allMPOList = [];
        this.isPMDManager = false;
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.isPMDManager = AuthorizedUser.isPMDManager(this.user) || AuthorizedUser.isPMDAssistantManager(this.user) || AuthorizedUser.isItLogin(this.user);
        this.getAllTerritories();
        this.clear();
        this.IsNewExam = true;
        this.getExamList();
        this.getRegionEmployees();
    }
    clear() {
        AlertMessage.clear();
        this.NewExam = {
            ExamName: "",
            ExamDate: "",
        };
        this.EmployeeExamMarks = [];
        this.EmployeeExamMarksGrouping = [];
    }
    // Exam List
    getExamList() {
        this.ExamList = [];
        this.hrmsService.getExamList()
            .subscribe(data => this.setExamList(data), error => AlertMessage.setErrorMessage(error));
    }
    setExamList(data) {
        this.ExamList = data;
    }
    // save new exam
    saveNewExam() {
        AlertMessage.clear();
        if (Library.isNullOrEmpty(this.NewExam.ExamName)) {
            AlertMessage.Warning = "Exam Name can not be empty";
            return;
        }
        if (Library.isNullOrEmpty(this.NewExam.ExamDate)) {
            AlertMessage.Warning = "Exam Date can not be empty";
            return;
        }
        this.hrmsService.saveEmployeeExam(this.NewExam, this.user.employeeid)
            .subscribe(response => {
            AlertMessage.setSuccessMessage();
            setTimeout(() => {
                this.clear();
                this.IsNewExam = true;
                this.getExamList();
            }, 1000);
        }, error => AlertMessage.setErrorMessage(error));
    }
    // delete exam
    deleteEmployeeExam() {
        AlertMessage.clear();
        this.hrmsService.deleteExam(this.selectedExam.ExamID, this.user.employeeid)
            .subscribe(response => {
            AlertMessage.setDeleteSuccess();
            setTimeout(() => {
                this.clear();
                this.IsNewExam = true;
                this.getExamList();
            }, 1000);
        }, error => AlertMessage.setErrorMessage(error));
    }
    getEmployeeExamMarks(examid) {
        if (examid == -1) {
            this.IsNewExam = true;
            this.EmployeeExamMarks = [];
            return;
        }
        this.IsNewExam = false;
        this.selectedExam = this.ExamList.filter(r => r.ExamID == examid)[0];
        this.hrmsService.getEmployeeExamMarks(examid, this.user.employeeid)
            .subscribe(data => this.setEmployeeExamMarks(data), error => AlertMessage.setErrorMessage(error));
    }
    setEmployeeExamMarks(data) {
        this.EmployeeExamMarks = JSON.parse(JSON.stringify(data['ExamDetails']));
        if (Library.getLength(this.EmployeeExamMarks) == 0)
            return;
        for (let item of this.EmployeeExamMarks) {
            if (Library.isNullOrEmpty(item['PKETMarks']))
                item['PKETMarks'] = 0;
            if (Library.isNullOrEmpty(item['DetailingScore']))
                item['DetailingScore'] = 0;
            for (let mpo of this.allMPOList) {
                if (item['EmployeeID'] == mpo['EmployeeCode']) {
                    item['RegionCode'] = mpo['RegionCode'];
                    item['RegionName'] = mpo['RegionName'];
                    break;
                }
            }
            item['RegionName'] = this.allMPOList.filter(r => r['EmployeeCode'] == item['EmployeeID'])[0]['RegionName'];
            item['RegionCode'] = this.allMPOList.filter(r => r['EmployeeCode'] == item['EmployeeID'])[0]['RegionCode'];
        }
        this.EmployeeExamMarksGrouping = JSON.parse(JSON.stringify(this.EmployeeExamMarks));
        Common.setGroupRow(this.EmployeeExamMarks, 'RegionName');
    }
    // Save Employee Exam Marks
    saveEmployeeExamMarks() {
        AlertMessage.clear();
        if (Library.getLength(this.EmployeeExamMarks) == 0) {
            AlertMessage.setErrorMessage('Please select MPOs for the exam');
            return;
        }
        var data = [];
        for (let exam of this.EmployeeExamMarks) {
            var item = {
                EmployeeID: exam.EmployeeID,
                PKETMarks: exam.PKETMarks,
                DetailingScore: exam.DetailingScore
            };
            data.push(item);
        }
        var encodedData = Library.encode(data);
        this.hrmsService.saveEmployeeExamMarks(this.selectedExam.ExamID, this.user['employeeid'], encodedData)
            .subscribe(response => {
            AlertMessage.setSuccessMessage();
            setTimeout(() => {
                AlertMessage.clear();
                // this.IsNewExam = false;		
                this.getEmployeeExamMarks(this.selectedExam.ExamID);
            }, 1000);
        }, error => AlertMessage.setErrorMessage(error));
    }
    // Delete Employee
    deleteEmployeeFromExam(item, index) {
        if (Library.isNullOrEmpty(this.selectedExam)) {
            this.EmployeeExamMarks.splice(index, 1);
            return;
        }
        this.hrmsService.deleteEmployeeFromExam(this.selectedExam.ExamID, item['EmployeeID'])
            .subscribe(response => {
            AlertMessage.setDeleteSuccess();
            setTimeout(() => {
                AlertMessage.clear();
                // this.IsNewExam = false;
                this.getEmployeeExamMarks(this.selectedExam.ExamID);
            }, 1000);
        }, error => AlertMessage.setErrorMessage(error));
    }
    loadRegionEmployees() {
        this.IsAddModeEmployee = true;
        for (let item of this.AllRegionEmployees) {
            item['IsSelected'] = false;
            for (let mpo of this.EmployeeExamMarks) {
                if (item['LocationCode'] == mpo['RegionCode'])
                    item['IsSelected'] = true;
            }
        }
    }
    AddMPO(user) {
        this.ExamMPOs = [];
        user.IsSelected = !user.IsSelected;
        for (let user of this.AllRegionEmployees) {
            if (user.IsSelected) {
                this.getMPOs(user.LocationName);
            }
        }
    }
    getMPOs(regionname) {
        this.userService.searchEmployee(regionname)
            .subscribe(data => this.setMPOs(data), error => AlertMessage.Error = error);
    }
    setMPOs(data) {
        for (let item of data) {
            this.ExamMPOs.push({
                EmployeeID: item['EmployeeID'],
                EmployeeName: item['EmployeeName'],
                LocationCode: item['TerritoryID'],
                LocationName: item['SalesLocation'],
                RegionCode: this.allMPOList.filter(r => r['EmployeeCode'] == item['EmployeeID'])[0]['RegionCode'],
                RegionName: this.allMPOList.filter(r => r['EmployeeCode'] == item['EmployeeID'])[0]['RegionName'],
                PKETMarks: 0,
                DetailingScore: 0,
                IsNewData: true
            });
        }
    }
    addMPOstoExamList() {
        if (Library.getLength(this.ExamMPOs) == 0)
            return;
        if (Library.getLength(this.EmployeeExamMarks) > 0) {
            for (let item of this.EmployeeExamMarks) {
                for (let index in this.ExamMPOs) {
                    if (item['EmployeeID'] == this.ExamMPOs[index]['EmployeeID'])
                        this.ExamMPOs.splice(Library.valueInt(index), 1);
                }
            }
        }
        if (Library.getLength(this.ExamMPOs) == 0)
            return;
        this.EmployeeExamMarks = JSON.parse(JSON.stringify(this.EmployeeExamMarksGrouping.concat(this.ExamMPOs)));
        Common.setGroupRow(this.EmployeeExamMarks, 'RegionName');
    }
    // REGION 
    getRegionEmployees() { this.userService.getSalesEmployeesLocationWise('RM', '0').subscribe(data => this.AllRegionEmployees = data, error => AlertMessage.setErrorMessage(error)); }
    // Territory
    getAllTerritories() { this.userService.getSalesEmployeesLocationWise('TM', '0').subscribe(data => this.allMPOList = (data), error => AlertMessage.setErrorMessage(error)); }
    sortData(Data, fieldName) { Data = Library.sortArray(Data, fieldName); }
};
SalesEmployeeExamProfile = __decorate([
    Component({
        templateUrl: 'SalesEmployeeExamProfile.html'
    }),
    __metadata("design:paramtypes", [UserService, AuthGuard, EmployeeService, HRMSService])
], SalesEmployeeExamProfile);
export { SalesEmployeeExamProfile };
//# sourceMappingURL=SalesEmployeeExamProfile.js.map