import { Component, OnInit, Input } from '@angular/core';

import { Config } from "../../../../config";
import { Library } from "../../../../library/library";
import { AlertMessage } from "../../../../library/AlertMessage";

//Service
import { UserService } from '../../../../services/user.service';
import { SalesService } from '../../../../services/Sales.service';

//Guard
import { AuthGuard } from '../../../../authGuard.guard';

import { LocationSales } from '../../../../classes/LocationSales';


declare var $ :any;
declare var moment :any;

@Component({
	selector: 'ProductSalesDetails',
	templateUrl: 'ProductSalesDetails.html'
})
export class ProductSalesDetails implements OnInit {

	@Input() Brand: any;
	@Input() FromDate: string;
	@Input() ToDate: string;


	 
	user: any;
	products: any[];

	currentMonthName: string = "";
	previousMonthName: string = "";


	selectedProduct: any;
	selectedZone: any;
	selectedRegion: any;
	selectedArea: any;


	productSalesTargetTotal: number = 0;
	productSalesTotal: number = 0;


	zoneSales: any[];
	regionSales: any[];
	areaSales: any[];
	territorySales: any[];

	openedProductId : number = 0;
	openedZoneId: number = 0;
	openedRegionId: number = 0;
	openedAreaId: number = 0;


	zoneTotal = new LocationSales();
	regionTotal = new LocationSales();
	areaTotal = new LocationSales();
	territoryTotal = new LocationSales();
	

	yesterday: string = "";
	lastMonthDate: string = "";
	lastYearDate: string = "";

	
	constructor(
		private authGuard: AuthGuard,private userService: UserService, private salesService: SalesService,)
	{ }



	ngOnInit() {
		this.user = this.userService.getLoggedUser();

		this.yesterday =  moment().subtract(1, 'day').format('L');
		this.lastMonthDate = moment().subtract(1, 'month').subtract(1, 'day').format('L');
		this.lastYearDate = moment().subtract(1, 'year').subtract(1, 'day').format('L');

		this.getProductEmployeeWiseSalesAchievement();
	}

	getProductEmployeeWiseSalesAchievement(){
		//  AlertMessage.Message = AlertMessage.Error = "";

		setTimeout("showLoader()",100);
		this.products = this.zoneSales =  this.regionSales = this.areaSales = this.territorySales = null;
		this.openedProductId = this.openedZoneId = this.openedRegionId = this.openedAreaId =  0;		
		this.productSalesTargetTotal = 0;
		this.productSalesTotal = 0;


		this.currentMonthName = moment(this.FromDate).format('MMM,YY');
		this.previousMonthName = moment(this.ToDate).subtract(1,'months').format('MMM,YY');


		this.salesService.getProductEmployeeWiseSalesAchievement(this.Brand['BrandId'], this.FromDate, this.ToDate)
			.subscribe(
				data =>  this.setProductReport(data),
				error => AlertMessage.Error = error
			);

	}

	setProductReport(data) {

		this.products = data;

		
		for(var x=0;x<this.products.length;x++) {
			
			this.products[x]['Growth'] += this.getGrowth(this.products[x].CurrentMonthSalesUpto, this.products[x].LastMonthSalesUpto);
		}
		
		
		setTimeout("calculateTableTotal('tblProducts"+ this.Brand['BrandId'] +"')",500);
		setTimeout("hideLoader()",100);
	}


	// ZONE

	getZoneSales(product){

		if(this.openedProductId == product['ProductID']){
			this.openedProductId=0;
			return;
		}

		this.openedProductId = product['ProductID'];
		this.selectedProduct = product;
		setTimeout("showLoader()",100);


		if(this.user['locationlevel'] =='RM') this.getProductEmployeeRegionSalesAchievement();
		if(this.user['locationlevel'] =='AM') this.getProductEmployeeAreaSalesAchievement();
		else this.getProductEmployeeZoneSalesAchievement();

	}



	getProductEmployeeZoneSalesAchievement(){
		//  AlertMessage.Message = AlertMessage.Error = "";

		this.zoneSales =  this.regionSales = this.areaSales = this.territorySales = null;
		this.openedZoneId =  this.openedRegionId = this.openedAreaId =  0;


		this.salesService.getProductEmployeeZoneSalesAchievement(this.user['employeeid'], this.selectedProduct['ProductID'], this.FromDate, this.ToDate)
			.subscribe(
				data =>  this.setZoneReport(data),
				error => AlertMessage.Error = error
			);

	}

	setZoneReport(data){
		this.zoneSales = data;

		setTimeout("scrollFromCurrent('divReportContent',300)",100);
		setTimeout("hideLoader()",10);


		for(var x=0;x<this.zoneSales.length;x++) {
			
			this.zoneSales[x]['Growth'] = this.getGrowth(this.zoneSales[x].CurrentMonthSalesUpto, this.zoneSales[x].LastMonthSalesUpto);
			this.zoneSales[x]['BrandGrowth'] = this.getGrowth(this.zoneSales[x].BrandTotal, this.zoneSales[x].LastMonthBrandTotal);
		}

		
		setTimeout("calculateTableTotal('tblZones"+  this.openedProductId +"')",500);
		setTimeout("hideLoader()",100);
	}


	// REGION

	getRegionSales(zone){

		if(this.openedZoneId == zone['LocationID']){
			this.openedZoneId=0;
			return;
		}

		this.openedZoneId = zone['LocationID'];

		this.selectedZone = zone;

		setTimeout("showLoader()",100);
		this.getProductEmployeeRegionSalesAchievement();

	}



	getProductEmployeeRegionSalesAchievement(){
		//  AlertMessage.Message = AlertMessage.Error = "";

		this.regionSales = this.areaSales = this.territorySales = null;
		this.openedRegionId =  this.openedAreaId =  0;

		var zoneID = "0";
		if(this.user['locationlevel']=='RM') 
		{
			this.openedProductId=0;
			this.openedZoneId=1;
			zoneID = "0";
		}
		else zoneID =  this.selectedZone['LocationID']; 



		this.salesService.getProductEmployeeRegionSalesAchievement(this.user['employeeid'], this.selectedProduct['ProductID'], zoneID, this.FromDate, this.ToDate)
			.subscribe(
				data =>  this.setRegionReport(data),
				error => AlertMessage.Error = error
			);

	}

	setRegionReport(data){
		this.regionSales = data;

		setTimeout("scrollFromCurrent('divReportContent',300)",100);
		setTimeout("hideLoader()",10);
		this.openedZoneId=1;

		for(var x=0;x<this.regionSales.length;x++) {
			
			this.regionSales[x]['Growth'] += this.getGrowth(this.regionSales[x].CurrentMonthSalesUpto, this.regionSales[x].LastMonthSalesUpto);
		}

		setTimeout("calculateTableTotal('tblRegions"+  this.openedZoneId +"')",500);
		setTimeout("hideLoader()",100);
	}



	// AREA

	getAreaSales(region){

		if(this.openedRegionId == region['LocationID']){
			this.openedRegionId=0;
			return;
		}

		this.openedRegionId = region['LocationID'];

		this.selectedRegion = region;

		setTimeout("showLoader()",100);
		this.getProductEmployeeAreaSalesAchievement();

	}



	getProductEmployeeAreaSalesAchievement(){
		//  AlertMessage.Message = AlertMessage.Error = "";

		this.areaSales = this.territorySales = null;
		this.openedAreaId =  0;

		var regionID = "0";
		if(this.user['locationlevel']=='AM') 
		{
			this.openedProductId=0;
			this.openedZoneId=0;
			this.openedRegionId=1;
			regionID = "0";
		}
		else regionID =  this.selectedRegion['LocationID']; 

		this.salesService.getProductEmployeeAreaSalesAchievement(this.user['employeeid'], this.selectedProduct['ProductID'], regionID, this.FromDate, this.ToDate)
			.subscribe(
				data =>  this.setAreaReport(data),
				error => AlertMessage.Error = error
			);

	}

	setAreaReport(data){
		this.areaSales = data;
		setTimeout("scrollFromCurrent('divReportContent',300)",100);
		setTimeout("hideLoader()",10);


		for(var x=0;x<this.areaSales.length;x++) {
			
			this.areaSales[x]['Growth'] += this.getGrowth(this.areaSales[x].CurrentMonthSalesUpto, this.areaSales[x].LastMonthSalesUpto);
		}


		setTimeout("calculateTableTotal('tblAreas"+  this.openedRegionId +"')",500);
		setTimeout("hideLoader()",100);
	}


	// TERRITORY

	getTerritorySales(area){
		if(this.openedAreaId == area['LocationID']){
			this.openedAreaId=0;
			return;
		}

		this.openedAreaId = area['LocationID'];

		this.selectedArea = area;
		setTimeout("showLoader()",100);
		this.getProductEmployeeTerritorySalesAchievement();
	}



	getProductEmployeeTerritorySalesAchievement(){

		this.territorySales = null;


		this.salesService.getProductEmployeeTerritorySalesAchievement(this.user['employeeid'], this.selectedProduct['ProductID'], this.selectedArea['LocationID'], this.FromDate, this.ToDate)
			.subscribe(
				data =>  this.setTerritoryReport(data),
				error => AlertMessage.Error = error
			);

	}

	setTerritoryReport(data){
		this.territorySales = data;
		setTimeout("scrollFromCurrent('divReportContent',300)",100);
		setTimeout("hideLoader()",10);



		for(var x=0;x<this.territorySales.length;x++) {
			
			this.territorySales[x]['Growth'] += this.getGrowth(this.territorySales[x].CurrentMonthSalesUpto, this.territorySales[x].LastMonthSalesUpto);
		}

		setTimeout("calculateTableTotal('tblTerritories"+  this.openedAreaId +"')",500);
		setTimeout("hideLoader()",100);
	}





	getAverage(TotalSales: number, ShareParcent: number){
		return Library.getAverage(TotalSales, ShareParcent);
	}

	getAchievement(Target: number, TotalSales: number){
		return Library.getAchievement(TotalSales, Target);
	}

	getGrowth(TotalSales: number, LastMonthSales: number){
		return Library.getGrowth(TotalSales, LastMonthSales);
	}

	getBrandAverage(STPercent: number){
		if(STPercent>0) return (this.Brand['TotalSales']/STPercent) * 100;
		else return 0;
	}

	getValueChangeStatus(value:number, value2: number):string{
        if(value==NaN || value==undefined) return "";
        var changeVal = value-value2;

        if(changeVal>0) return "text-success";
        else if(changeVal<0) return "text-danger";
        else return "";        
    }


	closeThis(){
		this.Brand.IsOpen = false;
	}

}