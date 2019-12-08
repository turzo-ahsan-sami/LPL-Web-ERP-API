import { Component,OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';


import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";

declare var $: any;
declare var moment: any;

//Service
import { UserService } from '../../../services/user.service';
import { SalesReportService } from '../../../services/salesReport.service';
import { SalesAnalysisService } from '../../../services/salesAnalysis.service';

//Guard
import { AuthGuard } from '../../../authGuard.guard';

import { IBrandWiseYearlySales } from '../../../classes/BrandWiseSales.class';



@Component({
	templateUrl: 'BrandWiseSales.html'
})
export class BrandWiseSales implements OnInit {

	user: any;

	sales: IBrandWiseYearlySales[] = [];

	salesForecast: any[];
	salesWithVAT: any[];
	netSales: any[];
	monthStartDate: any;
	PrvMonth:any;
	yesterday: any;
	lastYearYesterday: any;
	lastMonthYesterday: any;


	currentYear: string;
	lastYear: string;
	secondLastYear: string;


	totalDailySales1:any;
	totalDailySales2:any;
	totalDailySales3:any;

	totalYearSales1: number;
	totalYearSales2: number;
	CurrentMonthTotalSales: number;
	LastMonthTotalSales: number;
	AllBrandMonthlyGrowthInValue : number;


	currentMonthName: string = "";
	today: string = "";

	brandTotal: { YearOneQuantity: number, YearOneSales: number, YearTwoQuantity: number, YearTwoSales: number, YearThreeQuantity: number, YearThreeSales: number, Upto1Quantity: number, Upto1Sales: number, Upto2Quantity: number, Upto2Sales: number, Upto3Quantity: number, Upto3Sales: number };



	constructor(private fb: FormBuilder, private router: Router,private userService: UserService, private salesAnalysis: SalesAnalysisService, private salesService: SalesReportService,  private authGuard: AuthGuard) { 
	}	


	ngOnInit() {
		
		this.user = this.userService.getLoggedUser(); 
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		this.currentYear = moment().format('YYYY');
		this.lastYear = moment().subtract(1, 'year').format('YYYY');
		this.secondLastYear = moment().subtract(2, 'years').format('YYYY');
		this.PrvMonth =  moment().subtract(1, 'month').format('MMM,YY');
		this.currentMonthName = moment().format('MMM,YY');

		this.monthStartDate = moment().startOf('month').format('L');
		this.yesterday = moment().subtract(1, 'day').format('L');
		this.lastYearYesterday = moment().subtract(1, 'year').subtract(1, 'day').format('L');
		this.lastMonthYesterday = moment().subtract(1, 'month').subtract(1, 'day').format('L');
		this.today = moment().format('L');

		this.loadReport();
	}


	loadReport(){

		this.salesService.getBrandWiseYearlySales()
		.subscribe(
			data =>  this.setReport(data),
			error => AlertMessage.Error = error
		);
	}


	setReport(data){
		
		this.totalYearSales1 = 0 ;
		this.totalYearSales2 = 0 ;
		this.CurrentMonthTotalSales = 0;
		this.LastMonthTotalSales = 0;


		for(var x=0;x< data.length; x++){
			this.totalYearSales1 += Library.valueDouble(data[x].YearTwoSales);
			this.totalYearSales2 += Library.valueDouble(data[x].YearThreeSales);

			this.CurrentMonthTotalSales += Library.valueDouble(data[x].TotalSalesUpto4);
			this.LastMonthTotalSales += Library.valueDouble(data[x].LastMonthSales);
		}

		this.sales = <IBrandWiseYearlySales[]> data;


		var ranked = Library.getRankArray(this.sales, "YearTwoSales");
		var LastMonthRank = Library.getRankArray(this.sales, "LastMonthSales");
		var CurrentMonthRank = Library.getRankArray(this.sales, "TotalSalesUpto4");
		var ranked2 = Library.getRankArray(this.sales, "YearThreeSales");

		this.AllBrandMonthlyGrowthInValue = 0;
		var brandGrowth = 0;



		for(var x=0;x< this.sales.length; x++){

			brandGrowth = 0;

			this.sales[x].Growth1 =  this.getGrowth(this.sales[x].TotalSalesUpto4, this.sales[x].TotalSalesUpto1);
			this.sales[x].Growth2 =  this.getGrowth(this.sales[x].TotalSalesUpto4, this.sales[x].TotalSalesUpto2);

			this.sales[x]['Contribution1'] = this.getContribution(this.sales[x].YearTwoSales,this.totalYearSales1 );
			this.sales[x]['Contribution2'] = this.getContribution(this.sales[x].YearThreeSales,this.totalYearSales2 );

			this.sales[x]['CurrentMonthContribution'] = this.getContribution(this.sales[x].TotalSalesUpto4, this.CurrentMonthTotalSales );
			this.sales[x]['LastMonthContribution'] = this.getContribution(this.sales[x].LastMonthSales, this.LastMonthTotalSales );
			
			brandGrowth = Library.valueDouble(this.sales[x].TotalSalesUpto4) - Library.valueDouble(this.sales[x].TotalSalesUpto3);
			this.sales[x]['MonthlyGrowthValue'] =  brandGrowth;

			this.AllBrandMonthlyGrowthInValue += brandGrowth;
			

			this.sales[x]['LastMonthRank'] = LastMonthRank[x];
			this.sales[x]['CurrentMonthRank'] = CurrentMonthRank[x];

			this.sales[x].Rank1 =  ranked[x];
			this.sales[x].Rank2 =  ranked2[x];
		}



		this.sortArrayDesc("Contribution2");

		var brandSales = data;
		var totalSales = data['totalSales'];
		//console.log(this.sales);
		setTimeout("calculateTableTotal('tblBrand')",500);
		setTimeout("setFixedHeaderTable()",2000);
	}

	sortArrayDesc(filedName:string){
		this.sales = Library.sortArrayDesc(this.sales, filedName);	
	}

	sortArray(filedName:string){
		this.sales = Library.sortArray(this.sales, filedName);	
	}



	getValueChangeStatus(value:number, value2: number):string{
        if(value==NaN || value==undefined) return "";
        var changeVal = value-value2;

        if(changeVal>0) return "text-success";
        else if(changeVal<0) return "text-danger";
        else return "";        
	}
	
	showZoneWiseSales(index){
		this.sales[index].IsOpen = !this.sales[index].IsOpen;
	}

	getGrowth(TotalSales: number, LastMonthSales: number){
		return Library.getGrowth(TotalSales, LastMonthSales);
	}

	getContribution(BrandTotalSales: number, YearTotalSales: number){
		return ( Library.valueDouble(BrandTotalSales) / Library.valueDouble(YearTotalSales)) * 100;
	}


	getSalesNationalForecast(){
		this.salesAnalysis.getSalesNationalForecast()
			.subscribe(
				data =>  this.salesForecast = data,
				error => AlertMessage.Error = error
			);
	}

}