import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';


import { Library } from "../../../library/library";
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";


//Service
import { UserService } from '../../../services/user.service';
import { SalesService } from '../../../services/Sales.service';

//Guard
import { AuthGuard } from '../../../authGuard.guard';

import { dailySalesAnalysis } from '../../../classes/dailySalesAnalysis';


declare var $: any;
declare var moment: any;


@Component({
	templateUrl: 'DailySalesAnalysis.html'
})
export class DailySalesAnalysis implements OnInit {

	user: any;
	
	salesDate: string = "";
	lastMonthDate: string = "";
	lastYearDate: string = "";
	
	currentMonthName: string = "";
	selectedLocation: string = "";
		
	growthAVG: number = 0;
	salesPrediction: number = 0;
		
	dailySales: any[];
	dailyLocationSales: any[];
	dailyZoneSales: any[];
	dailyRegionSales: any[];
	dailyAreaSales: any[];
	dailyTerritorySales: any[];
	chemistList: any[];

	isSalesManager: boolean = false;

	operationalAreaTotal = new dailySalesAnalysis();

	constructor (
		private fb: FormBuilder, private authGuard: AuthGuard,private userService: UserService,
		private salesService: SalesService,private router: Router, private route: ActivatedRoute )
	{ }

	ngOnInit() {

		this.user = this.userService.getLoggedUser();
		this.authGuard.hasUserThisMenuPrivilege(this.user);

				
		this.salesDate = moment().format(Common.SQLDateFormat);

		this.currentMonthName = Library.getCurrentMonthName();


		if(this.user['locationlevel']=="OA") this.isSalesManager =true;

		this.getDailySales();

		setTimeout("initJS()", 100);

	}

	getDailySales()
	{
		setTimeout("showLoader()", 100);

		
		
		this.lastMonthDate = Library.getLastMonthThisDate(this.salesDate);
		this.lastYearDate = Library.getLastYearThisDate(this.salesDate);


		this.operationalAreaTotal.salesPrediction = 0;

		this.salesService.loadDailySalesAnalysis(this.salesDate, "OA","0")
			.subscribe(
				data =>  this.setReport(data),
				error => AlertMessage.Error = error
			);


		this.salesService.loadDailySalesForLocations(this.salesDate, this.user['employeeid'])
			.subscribe(
				data =>  this.setDailyLocationReport(data) ,
				error => AlertMessage.Error = error
			);
	}

	setReport(data) 
	{
		this.dailySales = data;
		
		this.operationalAreaTotal.salesPrediction = 0;
				
		this.operationalAreaTotal.LastMonthSoldValue = Library.getTotalValue(this.dailySales, "LastMonthSoldValue");
		this.operationalAreaTotal.LastMonthWeeklySoldValue = Library.getTotalValue(this.dailySales, "LastMonthWeeklySoldValue");
		this.operationalAreaTotal.LastYearSoldValue = Library.getTotalValue(this.dailySales, "LastYearSoldValue");
		this.operationalAreaTotal.LastYearWeeklySoldValue = Library.getTotalValue(this.dailySales, "LastYearWeeklySoldValue");

		this.operationalAreaTotal.MonthASoldValue = Library.getTotalValue(this.dailySales, "MonthASoldValue");
		this.operationalAreaTotal.MonthBSoldValue = Library.getTotalValue(this.dailySales, "MonthBSoldValue");
		this.operationalAreaTotal.MonthCSoldValue = Library.getTotalValue(this.dailySales, "MonthCSoldValue");
		this.operationalAreaTotal.MonthDSoldValue = Library.getTotalValue(this.dailySales, "MonthDSoldValue");

		this.operationalAreaTotal.SoldValueUpto = Library.getTotalValue(this.dailySales, "SoldValueUpto");
		this.operationalAreaTotal.TotalSoldValue = Library.getTotalValue(this.dailySales, "TotalSoldValue");
		this.operationalAreaTotal.WeeklySoldValue = Library.getTotalValue(this.dailySales, "WeeklySoldValue");
		
		setTimeout("hideLoader()", 100);

	}

	setDailyLocationReport(data){
		this.dailyLocationSales = data;

		this.dailyZoneSales = data.filter(d=> d.LocationLevel=='ZM');
		this.dailyRegionSales = data.filter(d=> d.LocationLevel=='RM');
		this.dailyAreaSales = data.filter(d=> d.LocationLevel=='AM');
		this.dailyTerritorySales = data.filter(d=> d.LocationLevel=='TM');
		// console.log(this.dailySales);

		setTimeout("calculateTableTotal('tblDailyZone')",500);
		setTimeout("calculateTableTotal('tblDailyRegion')",500);
		setTimeout("calculateTableTotal('tblDailyArea')",500);
		setTimeout("calculateTableTotal('tblDailyTerritory')",500);
	}

	getDataClass(value1: number, value2: number)
	{
		if (value1>value2) return "text-success";
		else if (value1<value2) return "text-danger";
		else return '';
	}
	
	
	showZones(index: number){
		this.dailySales[index].IsOpen = !this.dailySales[index].IsOpen;
	}

	getGrowth(value1: number, value2: number){
		if(value2>0) return ((value1 - value2)/ value2) * 100;
		return 0;
	}

	getGrowthAvg(value1: number, value2: number, value3: number, value4: number){
		var growth1 =  ((value1 - value2)/ value2) * 100;
		var growth2 =  ((value2 - value3)/ value3) * 100;
		var growth3 =  ((value3 - value4)/ value4) * 100;

		this.growthAVG = (growth1 + growth2 + growth3) / 3;
		return (growth1 + growth2 + growth3) / 3;
	}

	getCurrentMonthForecast(value1: number, value2: number, value3: number, value4: number){
		this.salesPrediction =  ((this.growthAVG/100) * value1) + value1;
		// this.operationalAreaTotal.salesPrediction += this.salesPrediction;

		this.operationalAreaTotal.salesPrediction += this.salesPrediction; 
		return  this.salesPrediction;
	}
	
	getAchievement(value1: number){
		if(value1>0) return (value1/ this.salesPrediction) * 100;
		return 0;
	}

	getValueChangeStatus(value:number, value2: number):string{
        if(value==NaN || value==undefined) return "";
        var changeVal = value-value2;

        if(changeVal>0) return "text-success";
        else if(changeVal<0) return "text-danger";
        else return "";        
	}
	
	getChemistList(item: any, locationCode : string, locationName: string){
		this.selectedLocation = item;

		
		this.salesService.getChemistList(locationCode)
			.subscribe(
				data =>  this.chemistList =  (data) ,
				error => AlertMessage.Error = error
			);
	}
	
}