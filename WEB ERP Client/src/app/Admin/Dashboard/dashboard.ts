import { Component,OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';

import { Config } from "../../config";
import { Common } from "../../library/common";
import { Library } from "../../library/library";
import { AlertMessage } from "../../library/AlertMessage";

//Service
import { UserService } from '../../services/user.service';
import { MenuService } from '../../services/menu.service';
import { SalesOrderService } from "../../services/salesOrder.service";


//Guard
import { AuthGuard } from '../../authGuard.guard';
import { TodaysSummary } from '../../classes/todaysSummary';

declare var $ :any;


@Component({
	templateUrl: 'dashboard.html'
})
export class Dashboard implements OnInit {

	message: string="";
	errors: string="";
	users: any[];
	user: any;

	
	barChartValues: string ="";
	pieChartValues: string ="";
	years: number[];
	Applications: any[];
	salesOrders: any[];
	orderDate: string;
	summary: any;
	autoUpdateTime: any;
	showProgress: boolean = false;


	reportForm: FormGroup;


	RefCode: string = "";
	ModuleName: string = "";

	constructor(private fb: FormBuilder, private authGuard: AuthGuard,private salesOrderService: SalesOrderService, private userService: UserService, private activatedRoute: ActivatedRoute, private router: Router) { 
		this.activatedRoute.queryParams.subscribe(params => {
			this.RefCode = params['code'];	
			this.ModuleName = params['module'];	
			console.log(params);
		});
	}

	ngOnInit(){
		

		this.user = this.userService.getLoggedUser(); 

		if(!Library.isNullOrEmpty(this.RefCode)) this.setReferenceModule('', this.RefCode);
		
		this.initiateForm();
		setTimeout("initJS()",100);
		this.orderDate =Library.getTodayDate();
		$('#datePicker').val(this.orderDate);


		this.autoLoadData();
	}


	initiateForm(){			
		var m = new Date().getMonth()+1;
		var month = m.toString();
		if(m<10) month = "0" + m.toString();

		this.reportForm = this.fb.group({
			'year': [new Date().getFullYear(), Validators.required],
			'month': [month, Validators.required],
		});

		this.userService.getSalesReport(new Date().getFullYear(),new Date().getMonth()+1)
		.subscribe(
			response => this.loadReport(response),
			error => AlertMessage.Error = error
		);
	}

	getAllUser(){
		this.userService.getAllUser()
			.subscribe(
				users => this.users = users,
				error => AlertMessage.Error = error
			);
	}

	loadSalesOrder(){
		if(this.salesOrders==null) this.loadSalesOrderReport();
	}

	loadSalesOrderReport(){

		this.orderDate = $('#datePicker').val();
		var reportDate = Library.convertToMySqlDate(this.orderDate);
		this.salesOrderService.getRegionWiseSalesOrder(reportDate)
		.subscribe(
			apps => this.salesOrders = apps,
			error => AlertMessage.Error = error
		);

		setTimeout("calculateData()",2000);
	}

	

	
	

	viewUserDetails(user: any){
		this.router.navigate(['/login']);
	}

	showReport(r){

		this.userService.getSalesReport(r.year,r.month)
			.subscribe(
				response => this.loadReport(response),
				error => AlertMessage.Error = error
			);
	}

	loadReport(res){

		var vl ="";
		vl = res.split('?');
		this.pieChartValues = vl[0];
		this.barChartValues = vl[1];
		$('#divShowPieChart').click();
		$('#divShowBarChart').click();
	}

	loadChartReport(){
		
		this.userService.getSalesReport(this.reportForm.value['year'],this.reportForm.value['month'])
		.subscribe(
			response => this.loadReport(response),
			error => AlertMessage.Error = error
		);
	}

	autoLoadData(){
		setTimeout("showProgress()",100);
		this.salesOrderService.getTodaysSummary()
		.subscribe(
			data => this.setAutoLoadData(data),
			error => AlertMessage.Error = error
		);
	}

	setAutoLoadData(data){
		if(Library.isNullOrEmpty(data)) return;
		
		this.summary = data[0];
		this.autoUpdateTime = new Date().toString().slice(16,21); // ("hh:mm");
		setTimeout("hideProgress()",2000);
	}



	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}
}