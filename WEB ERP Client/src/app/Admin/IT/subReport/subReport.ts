import { Component,OnInit, Input } from '@angular/core';

@Component({
	selector: 'subReport', 
	templateUrl: 'subReport.html'
})
export class SubReport implements OnInit {

	@Input() Department: string;

	studentList: {ID: number, StudentName: string, Department:string, CGPA:number, isOpen: boolean}[] = 
	[
		{"ID": 1, StudentName: "Mark Otto", Department: "CSE", CGPA: 3.5, isOpen: false},
		{"ID": 2, StudentName: "Steven Smith", Department: "BBA", CGPA: 2.56, isOpen: false},
		{"ID": 3, StudentName: "Sam Phan", Department: "Pharma", CGPA: 3.4, isOpen: false},
		{"ID": 4, StudentName: "Will Smith", Department: "Law", CGPA: 3.65, isOpen: false},
		{"ID": 5, StudentName: "Lee Chan", Department: "Law", CGPA: 2.95, isOpen: false}
	];

	constructor() { }

	ngOnInit() {
		this.studentList = this.studentList.filter(s=> s.Department == this.Department);
	}

}