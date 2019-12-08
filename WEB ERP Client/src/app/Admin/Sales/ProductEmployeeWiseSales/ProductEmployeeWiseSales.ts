import { Component, OnInit } from '@angular/core';

import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";


//Service
import { UserService } from '../../../services/user.service';
import { SalesService } from '../../../services/Sales.service';
import { SalesAnalysisService } from '../../../services/salesAnalysis.service';
//Guard
import { AuthGuard } from '../../../authGuard.guard';


declare var $ :any;
declare var moment: any;


@Component({
	templateUrl: 'ProductEmployeeWiseSales.html'
})
export class ProductEmployeeWiseSales implements OnInit {

	user: any;

	brandSales: any[] = [];
	salesForecast: any[] = [];
	
	dateFrom: string = "";
	dateTo: string = "";

	currentMonthName: string = "";
	previousMonthName: string = "";
	currMonth: string = "";
	prevMonth: string = "";
	nationalTotal: number = 0;
	CurrentMonthTotalSales: number;

	
	isChildInitialized: boolean = false;

	constructor(
		private authGuard: AuthGuard,private userService: UserService, private salesService: SalesService, private SalesAnalysis: SalesAnalysisService)
	{ }



	ngOnInit() {

		AlertMessage.init();

		this.user = this.userService.getLoggedUser();
		this.authGuard.hasUserThisMenuPrivilege(this.user);
		
		this.currMonth = moment().subtract(0, 'months').format('MMM,YY');
		this.prevMonth = moment().subtract(1, 'months').format('MMM,YY');
		
		this.user = this.userService.getLoggedUser();
		this.authGuard.hasUserThisMenuPrivilege(this.user);
				
	}


	getDatePickerValues(e: string, status: number){
		
		if(status == 1) this.dateFrom = e;
		else if(status == 2) this.dateTo = e;

		if(Library.isNullOrEmpty(this.dateFrom) || Library.isNullOrEmpty(this.dateTo)) return;

		this.loadBrandSalesReport();

		if(this.user.locationlevel == "" || this.user.locationlevel == "OA" || this.user.locationlevel == "ZM") this.getSalesNationalForecast();
	}

	clearData(){
		this.brandSales = [];
		this.salesForecast = [];
		this.nationalTotal = 0;
		this.CurrentMonthTotalSales = 0;
	}

	loadBrandSalesReport(){

		this.clearData();

		this.currentMonthName = moment(this.dateFrom).format('MMM,YY');
		this.previousMonthName = moment(this.dateFrom).subtract(1,'months').format('MMM,YY');

		if(Library.isNullOrEmpty(this.dateFrom) || Library.isNullOrEmpty(this.dateTo)) return;
		
		this.salesService.getBrandSalesAchievement(this.dateFrom, this.dateTo)
			.subscribe(
				data =>  this.setBrandReport (data),
				error => AlertMessage.setErrorMessage(error)
			);

	}


	setBrandReport(data){

		this.brandSales = [];

		for (let item of data) {
			if (!Library.isNullOrEmpty(item.TotalSales)) this.brandSales.push(item);
		}

		for (let item of data) {
			if (Library.isNullOrEmpty(item.TotalSales)) this.brandSales.push(item);
		}


		if (Library.getLength(this.brandSales) == 0) return;

		for (let item of this.brandSales) {
			this.CurrentMonthTotalSales += Library.valueDouble(item['CurrentMonthSalesUpto']);
		}
		
		for (let item of this.brandSales) {
			this.nationalTotal += Library.valueDouble(item['TotalSales']);
			item['CurrentMonthContribution'] = this.getContribution(item['CurrentMonthSalesUpto'], this.CurrentMonthTotalSales);
		}
				
		setTimeout("calculateTableTotal('tblBrands')",500);	
		setTimeout("hideLoader()",100);
	}

	showProducts(index: number){
		this.brandSales[index].IsOpen = !this.brandSales[index].IsOpen;
	}

	getSalesNationalForecast(){
		this.SalesAnalysis.getSalesNationalForecast()
		.subscribe(
			data =>  this.salesForecast = (data),
			error => AlertMessage.Error = error
		);
	}
	
	getContribution(BrandTotalSales: number, YearTotalSales: number){
		if(Library.valueDouble(YearTotalSales) == 0) return 0;
		return ( Library.valueDouble(BrandTotalSales) / Library.valueDouble(YearTotalSales)) * 100;
	}

	

	sortArray(Data: any[], filedName:string){
		Data = Library.sortArray(Data, filedName);	
	}

}