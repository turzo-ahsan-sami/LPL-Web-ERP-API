var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Component, Input } from '@angular/core';
let SubReport = class SubReport {
    constructor() {
        this.studentList = [
            { "ID": 1, StudentName: "Mark Otto", Department: "CSE", CGPA: 3.5, isOpen: false },
            { "ID": 2, StudentName: "Steven Smith", Department: "BBA", CGPA: 2.56, isOpen: false },
            { "ID": 3, StudentName: "Sam Phan", Department: "Pharma", CGPA: 3.4, isOpen: false },
            { "ID": 4, StudentName: "Will Smith", Department: "Law", CGPA: 3.65, isOpen: false },
            { "ID": 5, StudentName: "Lee Chan", Department: "Law", CGPA: 2.95, isOpen: false }
        ];
    }
    ngOnInit() {
        this.studentList = this.studentList.filter(s => s.Department == this.Department);
    }
};
__decorate([
    Input(),
    __metadata("design:type", String)
], SubReport.prototype, "Department", void 0);
SubReport = __decorate([
    Component({
        selector: 'subReport',
        templateUrl: 'subReport.html'
    }),
    __metadata("design:paramtypes", [])
], SubReport);
export { SubReport };
//# sourceMappingURL=subReport.js.map