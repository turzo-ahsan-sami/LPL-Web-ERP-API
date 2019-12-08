import { Component,OnInit } from '@angular/core';
import { Router } from '@angular/router';

declare var $ :any;
declare var moment: any;


import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";

//Service
import { UserService } from '../../../services/user.service';
import { SalesAnalysisService } from '../../../services/salesAnalysis.service';
import { SalesSearchService } from '../../../services/salesSearch.service';

//Guard
import { AuthGuard } from '../../../authGuard.guard';


@Component({
	templateUrl: 'EmployeeWiseSales.html'
})
export class EmployeeWiseSales implements OnInit {
 
	 
	user: any;
	OASales: any[];
	zoneSales: any[];
	regionSales: any[];
	areaSales: any[];
	territorySales: any[];
	salesForecast: any[];
	mpoSales: any[];

	selectedOA: any;
	selectedZone: any;
	selectedRegion: any;
	selectedArea: any;

	allData: number = 0;
	openedOAId: number = 0;
	openedZoneId: number = 0;
	openedRegionId: number = 0;
	openedAreaId: number = 0;
	openedTerritoryId: number = 0;

	currMonth: string = "";
	prevMonth: string = "";

	dateFrom: string = "";
	dateTo: string = "";

	yesterday: string = "";
	lastMonthDate: string = "";
	lastYearDate: string = "";

	nationalTotal: number = 0;

	selectedSales: any;


	constructor(private router: Router, private userService: UserService, private salesSearch: SalesSearchService, private salesService: SalesAnalysisService,  private authGuard: AuthGuard) { 

	}

	ngOnInit() {

		this.user = this.userService.getLoggedUser(); 
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		this.currMonth = moment().format('MMM YY');
		this.prevMonth = moment().subtract(1, 'month').format('MMM YY');
		
		this.yesterday =  moment().subtract(1, 'day'); //.format('MMM YY'); // Library.setDate(Library.getTodayDate(),-1);
		this.lastMonthDate = Library.getLastMonthThisDate(this.yesterday);
		this.lastYearDate = Library.getLastYearThisDate(this.yesterday);



		if(this.user.locationlevel == "" || this.user.locationlevel == "OA"){
			this.allData = 1;
			this.loadReport();
			this.getSalesNationalForecast();
		}
		else if(this.user.locationlevel == "ZM"){
			this.getDailySalesZoneWise();
			this.getSalesNationalForecast();
		}
		else if(this.user.locationlevel == "RM"){
			this.getDailySalesRegionWise();
		}
		else if(this.user.locationlevel == "AM"){
			this.getDailySalesAreaWise();
		}

		setTimeout("initJS()",100);
	}


	getDatePickerValues(e: string, status: number){
		
		if(status == 1) this.dateFrom = e;
		else if(status == 2) this.dateTo = e;

		if(Library.isNullOrEmpty(this.dateFrom) || Library.isNullOrEmpty(this.dateTo)) return;
		
		if(this.user.locationlevel == "" || this.user.locationlevel == "OA"){
			this.allData = 1;
			this.loadReport();
			this.getSalesNationalForecast();
		}
		else if(this.user.locationlevel == "ZM"){
			this.getDailySalesZoneWise();
			this.getSalesNationalForecast();
		}
		else if(this.user.locationlevel == "RM"){
			this.getDailySalesRegionWise();
		}
		else if(this.user.locationlevel == "AM"){
			this.getDailySalesAreaWise();
		}
	}



	loadReport(){

		if(Library.isNullOrEmpty(this.dateFrom) || Library.isNullOrEmpty(this.dateTo)) return;

		this.salesService.getEmployeeLocationWiseSales(this.user['employeeid'],'OA','0', this.dateFrom, this.dateTo)
		.subscribe(
			data =>  this.setReport(data),
			error => AlertMessage.Error = error
		);
	}

	setReport(data) {

		

		this.OASales = this.zoneSales =  this.regionSales = this.areaSales = this.territorySales = null;
		this.openedOAId = this.openedZoneId = this.openedRegionId = this.openedAreaId =  0;

		this.OASales = data;

		this.nationalTotal = 0;
		this.OASales['CurrentMonthSalesUptoTotal'] = 0;
		this.OASales['YearlyGrowthTotal'] = 0;
		
		for(let item of this.OASales) 
		{
			item['Growth'] = this.getGrowth(item['CurrentMonthSalesUpto'], item['LastMonthSalesUpto']);
			item['Growth2'] = this.getGrowth(item['CurrentMonthSalesUpto'], item['LastYearMonthSalesUpto']);
			item['Average'] = this.getAverage(item['CurrentMonthSalesUpto'], item['STPercent']);
			item['Achievement'] = this.getAchievement(item['CurrentMonthSalesUpto'], item['SalesTarget']);
			item['YearlyGrowth'] = Library.valueDouble(item['CurrentMonthSalesUpto']) - Library.valueDouble(item['LastYearMonthSalesUpto']);
		
			this.nationalTotal += Library.valueDouble(item['CurrentMonthSalesUpto']);
			this.OASales['CurrentMonthSalesUptoTotal'] += Library.valueDouble(item['CurrentMonthSalesUpto']);
			this.OASales['YearlyGrowthTotal'] += Library.valueDouble(item['YearlyGrowth']);
		}

		setTimeout("calculateTableTotal('tblOA')",500);
	}

	getAverage(TotalSales: number, ShareParcent: number){
		return Library.getAverage(TotalSales, ShareParcent);
	}

	getAchievement(TotalSales: number, Target: number){
		return Library.getAchievement(TotalSales, Target);
	}

	getGrowth(TotalSales: number, LastMonthSales: number){
		return Library.getGrowth(TotalSales, LastMonthSales);
	}



////////////////////////////////////////////////////////////////////////////////////////////

// ZONE ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////


getZoneSales(selectedOASales) 
{
	// console.log(selectedOASales);
	if(this.openedOAId == selectedOASales['LocationID']){
		this.openedOAId = 0;
		return;
	}

	this.openedOAId = selectedOASales['LocationID'];
	this.selectedOA = selectedOASales;
	
	this.getDailySalesZoneWise();
	
}

getDailySalesZoneWise(){

	this.zoneSales =  this.regionSales = this.areaSales = this.territorySales = null;
	this.openedZoneId = this.openedRegionId = this.openedAreaId =  0;

	var oaID = "0";
	if(this.user['locationlevel']=='ZM') 
	{
		this.openedOAId=1;
		oaID = this.user['locationcode'];
	}
	else oaID =  this.selectedOA['LocationCode']; 

	if(Library.isNullOrEmpty(this.dateFrom) || Library.isNullOrEmpty(this.dateTo)) return;

	this.salesService.getEmployeeLocationWiseSales(this.user['employeeid'],'ZM',oaID, this.dateFrom, this.dateTo)
		.subscribe(
			data =>  this.setZoneReport(data),
			error => AlertMessage.Error = error
		);


}

setZoneReport(data){
	// console.log(data);
	this.zoneSales = data;
	
	this.zoneSales['CurrentMonthSalesUptoTotal'] = 0;
	this.zoneSales['YearlyGrowthTotal'] = 0;
	
	for(let item of this.zoneSales) 
	{
		item['Growth'] = this.getGrowth(item['CurrentMonthSalesUpto'], item['LastMonthSalesUpto']);
		item['Growth2'] = this.getGrowth(item['CurrentMonthSalesUpto'], item['LastYearMonthSalesUpto']);
		item['Achievement'] = this.getAchievement(item['CurrentMonthSalesUpto'], item['SalesTarget']);
		item['Average'] = this.getAverage(item['CurrentMonthSalesUpto'], item['STPercent']);
		item['YearlyGrowth'] = Library.valueDouble(item['CurrentMonthSalesUpto']) - Library.valueDouble(item['LastYearMonthSalesUpto']);
	
		this.zoneSales['CurrentMonthSalesUptoTotal'] += Library.valueDouble(item['CurrentMonthSalesUpto']);
		this.zoneSales['YearlyGrowthTotal'] += Library.valueDouble(item['YearlyGrowth']);
	}

	
	setTimeout("calculateTableTotal('tblZoneDetails"+ this.selectedOA['LocationCode'] +"')",500);
	setTimeout("scrollToDiv2('tblZoneDetails"+ this.selectedOA['LocationCode'] +"',100)",100);

}

// REGION ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

getRegionSales(zone){

	if(this.openedZoneId == zone['LocationID']){
		this.openedZoneId=0;
		return;
	}

	this.openedZoneId = zone['LocationID'];
	this.selectedZone = zone;

	this.getDailySalesRegionWise();

}

getDailySalesRegionWise(){

	this.regionSales = this.areaSales = this.territorySales = null;
	this.openedRegionId =  this.openedAreaId =  0;

	var zoneID = "0";
	if(this.user['locationlevel']=='RM') 
	{
		zoneID = this.user['locationcode'];
		this.openedZoneId=1;
	}
	else zoneID =  this.selectedZone['LocationCode']; 

	if(Library.isNullOrEmpty(this.dateFrom) || Library.isNullOrEmpty(this.dateTo)) return;

	this.salesService.getEmployeeLocationWiseSales(this.user['employeeid'],'RM',zoneID, this.dateFrom, this.dateTo)
		.subscribe(
			data =>  this.setRegionReport(data),
			error => AlertMessage.Error = error
		);


}

setRegionReport(data) {
	// console.log(data);
	this.regionSales = data;

	this.regionSales['CurrentMonthSalesUptoTotal'] = 0;
	this.regionSales['YearlyGrowthTotal'] = 0;
	
	for(let item of this.regionSales) 
	{
		item['Growth'] = this.getGrowth(item['CurrentMonthSalesUpto'], item['LastMonthSalesUpto']);
		item['Growth2'] = this.getGrowth(item['CurrentMonthSalesUpto'], item['LastYearMonthSalesUpto']);
		item['Achievement'] = this.getAchievement(item['CurrentMonthSalesUpto'], item['SalesTarget']);
		item['Average'] = this.getAverage(item['CurrentMonthSalesUpto'], item['STPercent']);
		item['YearlyGrowth'] = Library.valueDouble(item['CurrentMonthSalesUpto']) - Library.valueDouble(item['LastYearMonthSalesUpto']);
	
		this.regionSales['CurrentMonthSalesUptoTotal'] += Library.valueDouble(item['CurrentMonthSalesUpto']);
		this.regionSales['YearlyGrowthTotal'] += Library.valueDouble(item['YearlyGrowth']);
	}

	setTimeout("calculateTableTotal('tblRegionDetails"+ this.selectedZone['LocationCode'] +"')",500);
	setTimeout("scrollToDiv2('tblRegionDetails"+ this.selectedZone['LocationCode'] +"',100)",100);

	this.openedZoneId=1;

}


// Area ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

getAreaSales(region){
	
	if(this.openedRegionId == region['LocationID']){
		this.openedRegionId=0;
		return;
	}

	this.openedRegionId = region['LocationID'];
	this.selectedRegion = region;

	this.getDailySalesAreaWise();

}

getDailySalesAreaWise(){

	this.areaSales = this.territorySales = null;
	this.openedAreaId =  0;

	var regionID = "0";
	if(this.user['locationlevel']=='AM') 
	{
		this.openedZoneId=0;
		this.openedRegionId=1;
		regionID = this.user['locationcode'];
	}
	else regionID =  this.selectedRegion['LocationCode']; 

	if(Library.isNullOrEmpty(this.dateFrom) || Library.isNullOrEmpty(this.dateTo)) return;

	this.salesService.getEmployeeLocationWiseSales(this.user['employeeid'],'AM',regionID, this.dateFrom, this.dateTo)
		.subscribe(
			data =>  this.setAreaReport(data),
			error => AlertMessage.Error = error
		);


}

setAreaReport(data){
	// console.log(data);
	this.areaSales = data;
	
	this.areaSales['CurrentMonthSalesUptoTotal'] = 0;
	this.areaSales['YearlyGrowthTotal'] = 0;
	
	for(let item of this.areaSales) 
	{
		item['Growth'] = this.getGrowth(item['CurrentMonthSalesUpto'], item['LastMonthSalesUpto']);
		item['Growth2'] = this.getGrowth(item['CurrentMonthSalesUpto'], item['LastYearMonthSalesUpto']);
		item['Achievement'] = this.getAchievement(item['CurrentMonthSalesUpto'], item['SalesTarget']);
		item['Average'] = this.getAverage(item['CurrentMonthSalesUpto'], item['STPercent']);
		item['YearlyGrowth'] = Library.valueDouble(item['CurrentMonthSalesUpto']) - Library.valueDouble(item['LastYearMonthSalesUpto']);
	
		this.areaSales['CurrentMonthSalesUptoTotal'] += Library.valueDouble(item['CurrentMonthSalesUpto']);
		this.areaSales['YearlyGrowthTotal'] += Library.valueDouble(item['YearlyGrowth']);
	}
	
	setTimeout("calculateTableTotal('tblAreaDetails"+ this.selectedRegion['LocationCode'] +"')",500);
	setTimeout("scrollToDiv2('tblAreaDetails"+ this.selectedRegion['LocationCode'] +"',100)",100);
	this.openedRegionId=1;
}



// Territory ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

getTerritorySales(area) {

	if(this.openedAreaId == area['LocationID']){
		this.openedAreaId=0;
		return;
	}

	this.openedAreaId = area['LocationID'];
	this.selectedArea = area;
	this.getDailySalesTerritoryWise();

}

getDailySalesTerritoryWise(){

	this.territorySales = null;
	
	var areaID = "0";
	
	areaID =  this.selectedArea['LocationCode']; 

	if(Library.isNullOrEmpty(this.dateFrom) || Library.isNullOrEmpty(this.dateTo)) return;

	this.salesService.getEmployeeLocationWiseSales(this.user['employeeid'],'TM',areaID, this.dateFrom, this.dateTo)
		.subscribe(
			data =>  this.setTerritoryReport(data),
			error => AlertMessage.Error = error
		);
}

setTerritoryReport(data) {
	// console.log(data);
	this.territorySales = data;

	this.territorySales['CurrentMonthSalesUptoTotal'] = 0;
	this.territorySales['YearlyGrowthTotal'] = 0;
	
	for(let item of this.territorySales) 
	{
		item['Growth'] = this.getGrowth(item['CurrentMonthSalesUpto'], item['LastMonthSalesUpto']);
		item['Growth2'] = this.getGrowth(item['CurrentMonthSalesUpto'], item['LastYearMonthSalesUpto']);
		item['Achievement'] = this.getAchievement(item['CurrentMonthSalesUpto'], item['SalesTarget']);
		item['Average'] = this.getAverage(item['CurrentMonthSalesUpto'], item['STPercent']);
		item['YearlyGrowth'] = Library.valueDouble(item['CurrentMonthSalesUpto']) - Library.valueDouble(item['LastYearMonthSalesUpto']);
	
		this.territorySales['CurrentMonthSalesUptoTotal'] += Library.valueDouble(item['CurrentMonthSalesUpto']);
		this.territorySales['YearlyGrowthTotal'] += Library.valueDouble(item['YearlyGrowth']);
	}

	setTimeout("calculateTableTotal('tblTerritoryDetails"+ this.selectedArea['LocationCode'] +"')",500);
	setTimeout("scrollToDiv2('tblTerritoryDetails"+ this.selectedArea['LocationCode'] +"',100)",100);		
}



getValueChangeStatus(value:number, value2: number):string{
	if(value==NaN || value==undefined) return "";
	var changeVal = value-value2;

	if(changeVal>0) return "text-success";
	else if(changeVal<0) return "text-danger";
	else return "";        
}


getSalesNationalForecast(){
	this.salesService.getSalesNationalForecast()
		.subscribe(
			data =>  this.salesForecast = Config.log(data),
			error => AlertMessage.Error = error
		);
}

getAchievementWiseMPOSales(SelectedSales: any){

	this.selectedSales = SelectedSales;

	if(Library.isNullOrEmpty(this.dateFrom) || Library.isNullOrEmpty(this.dateTo)) return;

	this.salesSearch.getAchievementWiseMPOSales(this.selectedSales['EmployeeID'], this.dateFrom, this.dateTo, 0, 50)
		.subscribe(
			data =>  this.setMPOSalesReport(data),
			error => AlertMessage.Error = error
		);
}

setMPOSalesReport(data){
	this.mpoSales = data;
	for(var x=0;x<this.mpoSales.length;x++){
		this.mpoSales[x]['AchievementDifference'] = Library.valueDouble(this.mpoSales[x]['CurrentMonthAchievement']) - Library.valueDouble(this.mpoSales[x]['LastMonthAchievement']);
	}
}


sortArray(filedName:string){
	this.mpoSales = Library.sortArray(this.mpoSales, filedName);	
}


navTo(url: string){
	if(Library.isNullOrEmpty(url)) return;
	this.router.navigate([url]);
}

} // END of MAIN CLASS