import { Component,OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators  } from '@angular/forms';

import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";

//Service
import { UserService } from '../../../services/user.service';
import { DashboardService } from '../../../services/dashboard.service';
import { MISService } from '../../../services/mis.service';
import { ProductService } from '../../../services/product.service';
import { MaterialService } from '../../../services/material.service';
import { ComparativeStudyService } from "../../../services/comparativeStudy.service";
import { DepotService } from "../../../services/depot.service";

import { HttpClient, HttpHeaders } from '@angular/common/http';


//Guard
import { AuthGuard } from '../../../authGuard.guard';

declare var $: any;
declare var moment: any;

@Component({
	templateUrl: 'test.html'
})
export class Test implements OnInit {

	message: string = "No Default Message"; // test comment from irfan // another test comment // test 3

	user: any = null;

	studentList: {ID: number, StudentName: string, Department:string, CGPA:number, isOpen: boolean}[] = 
	[
		{"ID": 1, StudentName: "Mark Otto", Department: "CSE", CGPA: 3.5, isOpen: false},
		{"ID": 2, StudentName: "Steven Smith", Department: "BBA", CGPA: 2.56, isOpen: false},
		{"ID": 3, StudentName: "Sam Phan", Department: "Pharma", CGPA: 3.4, isOpen: false},		
		{"ID": 4, StudentName: "Will Smith", Department: "Law", CGPA: 3.65, isOpen: false}
	];


	selectedTab: number = 0;

	dateFrom: string = "";
	dateTo: string = "";

	ReportDateRangeType: string = 'currentMonth';
	currentMonth: string = moment().format('MMM,YY');

	materialSource: string = '';
	productionLocation: string = '';
	materialType: string = '';

	productPriorityList: any[] = [];
	productPriority: string = '';

	materialTypes: any[] = [];
	materialCategories: any[] = [];
	showFilter: boolean = false;
	filterCategoryName : string = "";
	filterMaterialType : string = "";
	filterSourceType : number = 0;
	filterData: any[] = [];
	Data: any[] = [];

	studentList1: any[] = [];
	studentList2: any[] = [];
	studentList3: any[] = [];

	selectedStudent: any = null;
	studentDetails: any[] = [];


	PurchasedOrderList: any[] = [];


	selectedLocation: string = "";
	locations: any[] = [];

	// shared components
	ProfileSupplier: any = null;
	subReportName: string = "";
	ProfileMaterial: any = null;


	depotCollection: any[] = [];
	fromdate: string = moment().startOf('month').format(Common.SQLDateFormat);
	todate: string = moment().format(Common.SQLDateFormat);
	totalSales: number = 0;
	totalCollection: number = 0;

	httpOptions = {
		headers: new HttpHeaders({
			'X-Requested-With': 'XMLHttpRequest',
			'Content-Type': 'application/json'
		})
	};

	complexForm : FormGroup;


	// testFormat: string = "DD-MM-YYYY";
	testFormat: string = "YYYY-MM-DD";
	testDateFrom: string = "";
	testDateTo: string = "";

	constructor(fb: FormBuilder, private http: HttpClient, private authGuard: AuthGuard, private userService: UserService, private dashboardService: DashboardService, private misService: MISService, private productService: ProductService, private materialService: MaterialService, private comparativeStudy: ComparativeStudyService, private depotService: DepotService) { 
		
		this.testDateFrom = moment().subtract(3,'months').format(this.testFormat);
		this.testDateTo = moment().format(this.testFormat);

		this.complexForm = fb.group({
			'firstName' : [null, Validators.required],
			'lastName': [null, Validators.compose([Validators.required, Validators.minLength(5), Validators.maxLength(10)])],
			'gender' : [null, Validators.required],
			'hiking' : false,
			'running' :false,
			'swimming' :false
		  })

		setTimeout("setCustomDateFormat()",100);
	}


	ngOnInit() {

		AlertMessage.init();

		this.user = this.userService.getLoggedUser(); 
		// this.authGuard.hasUserThisMenuPrivilege(this.user);

		// TEST COMMENT in IT TEST
		// another test comment for azure

		$('#datepicker').val(moment().startOf('month').format('L'));
		$('#datepicker2').val(moment().format('L'));

		this.loadProductPriorityList();
		this.getMaterialTypes();
		this.getMaterialCategories();
		this.loadPurchasedOrders();
		this.loadLocations();
		this.getTab1Data();
		
		setTimeout("initJS()",1000);
		

		// this.http.get('https://jsonplaceholder.typicode.com/users', this.httpOptions).subscribe(data => console.log(data), error => console.log(error) );
		// this.http.get('http://localhost:8888/api/get/students', this.httpOptions).subscribe(data => console.log(data), error => console.log(error) );

		this.setTestDateFormat();
	}




	setTestDateFormat(){

		console.log('test date : ',this.testDateFrom, this.testDateTo);
	}



	onNotify(e){
		this.message = "I am notified!!";
	}


	showSubReport(index){
		this.studentList[index].isOpen = !this.studentList[index].isOpen;
	}

	generateServerError(){
		this.misService.generateAnException()
		.subscribe(
			//data => this.se(data),
			error => AlertMessage.Error = error
		);
	}

	// LOCATIONS
	loadLocations() {
        this.userService.getLocationList()
		.subscribe(
			data => this.setLocations(data),
			error => AlertMessage.setErrorMessage(error)
		);
    }
	setLocations(data){
		//this.selectedLocation = "ALL";
		this.locations = (data);
	}
	selectLocation(id: any){
		// console.log(this.locations.length, id);
		//console.log(this.selectedLocation);
	}




	getTab1Data(){
		this.selectedTab = 1;			
			this.studentList1 =
			[
				{ ID: 1, StudentName: "Rahim", Department: "BSC. CSE", CGPA: 3.5, isOpen: false },
				{ ID: 2, StudentName: "Karim", Department: "MSC. CSE", CGPA: 2.56, isOpen: false }				
			];
	}

	getTab2Data(){
		this.selectedTab = 2;	
			this.studentList2 =
			[
				{ ID: 3, StudentName: "Kamal", Department: "BSC. ETE", CGPA: 3.5, isOpen: false },
				{ ID: 4, StudentName: "Jamal", Department: "MSC. EEE", CGPA: 2.56, isOpen: false }				
			];
	}

	getTab3Data(){
		this.selectedTab = 3;			
			this.studentList3 =
			[
				{ ID: 3, StudentName: "Habul", Department: "BBA", CGPA: 3.5, isOpen: false },
				{ ID: 4, StudentName: "Babul", Department: "MBA", CGPA: 2.56, isOpen: false }				
			];
		
	}


	// SORT
	sortData(Data: any[], fieldName: string){
		Data = Library.sortArray(Data, fieldName);
	}


	getStudentDetails(item: any){
		this.selectedStudent = item;
	}


	setReportDateRangeType(selection: string){
		this.ReportDateRangeType = selection;
		var fromdate = Common.getDateRange(selection);
		var todate = Common.getDateRange('todate');

		$('#datepicker').val(fromdate);
		$('#datepicker2').val(todate);

		this.loadReportByDate();
	}


	loadReportByDate(){
		this.dateFrom = Library.getDatePart($('#datepicker').val(), 0);
		this.dateTo = Library.getDatePart($('#datepicker2').val(), 0);
	}


	setSource(selection: string){
		this.materialSource = selection;
	}

	setProductionLocation(selection: string){
		this.productionLocation = selection;
	}


	loadProductPriorityList(){
		
		this.productService.getProductPriorityList()
		.subscribe(
			data => this.productPriorityList = data,
			error => AlertMessage.setErrorMessage(error)
		);			
	}

	getMaterialTypes(){
		this.materialService.getMaterialTypes()
		.subscribe(
			data => this.setMaterialTypes(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setMaterialTypes(data){
		this.materialTypes = data;
		for(let item of this.materialTypes) {
			item['IsSelected'] = false;
		}
	}
	
	getMaterialCategories(){
		this.materialService.getMaterialCategories()
		.subscribe(
			data => this.setMaterialCategories(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	setMaterialCategories(data){
		this.materialCategories = data;
		for(let item of this.materialCategories) {
			item['IsSelected'] = false;
		}
	}


	setProductPriority(selection: string){
		this.productPriority = selection;
	}

	setSearch(selection: string){
		this.materialType = selection;
	}


	setFilter(FilterSection: number, FilterValue: string){

		this.showFilter = true;
		this.filterData = this.Data;

		// Material Types
		if(FilterSection==0) this.filterSourceType = Library.valueInt(FilterValue);

		if(this.filterSourceType>0){
			let sourceType = "";
			if(this.filterSourceType==1) sourceType = "Local";
			else if(this.filterSourceType==2) sourceType = "Import";
			else if(this.filterSourceType==3) sourceType = "Local/Import";

			this.filterData = JSON.parse(JSON.stringify( this.filterData.filter(r => r.SourceType === sourceType) ));
		}

		// Material Types
		if(FilterSection==1) this.filterMaterialType = FilterValue;

		if(this.filterMaterialType!=""){
			this.filterData = JSON.parse(JSON.stringify( this.filterData.filter(r => r.MaterialType === this.filterMaterialType) ));
		}

		// Category
		if(FilterSection==2) this.filterCategoryName = FilterValue;

		if(this.filterCategoryName!=""){
			this.filterData = JSON.parse(JSON.stringify( this.filterData.filter(r => r.MaterialCategory === this.filterCategoryName) ));
		}
	}










	loadPurchasedOrders(){
		this.dateFrom = Library.getDatePart($('#datepicker').val(), 0);
		this.dateTo = Library.getDatePart($('#datepicker2').val(), 0);
		
		this.comparativeStudy.getPurchasedOrderList(this.dateFrom, this.dateTo)
		.subscribe(
			data => this.setPurchasedOrders(data),
			error => AlertMessage.setErrorMessage(error)
		)
	}

	setPurchasedOrders(data){

		if(Library.getLength(data) == 0) { setTimeout("hideLoader()", 100); return;}

		this.PurchasedOrderList = data;
		
		this.PurchasedOrderList['TotalPOAmount'] = 0;
		for(let item of this.PurchasedOrderList){
			item.IsOpen = false;
			this.PurchasedOrderList['TotalPOAmount'] += item['TotalPOAmount'];
		}		
	}



	// NEW DATA
	IsNewData(Date: string){
		return Library.isNewData(Date);
	}





	// Shared components //


	// Material Profile
	getMaterialProfile(item) {
		this.subReportName = "";
		this.ProfileMaterial = item;
		setTimeout(() => {this.subReportName = 'MaterialProfile';}, 500);
	}

	// supplier profile
	getSupplierProfile(SupplierCode: string) {
		this.ProfileSupplier = null;
		setTimeout(() => {this.ProfileSupplier = { SupplierCode: SupplierCode };}, 500);
	}




	// Collection
	getDepotCollection(){
		AlertMessage.clear();
		// console.log(this.fromdate, this.todate);
		this.depotCollection = [];
		if(this.user.employeeid == 'LPL02692' || this.user.employeeid == 'LPL02693' || this.user.employeeid == 'LPL03393') {
			this.depotService.getDepotCollection(this.fromdate, this.todate)
			.subscribe(
				data => {
					this.depotCollection = data;
					this.totalSales = 0;
					this.totalCollection = 0;
					setTimeout(() => {
						for(let item of this.depotCollection){ 
							this.totalSales += Library.valueInt(item['TotalSales']); 
							this.totalCollection += Library.valueInt(item['TotalCollection']);
						}
					}, 500);
				}, 
				error => AlertMessage.setErrorMessage(error)
			);
		}
	}

	submitForm(value: any):void{
		// console.log('Reactive Form Data: ')
		// console.log(value);
	}

}