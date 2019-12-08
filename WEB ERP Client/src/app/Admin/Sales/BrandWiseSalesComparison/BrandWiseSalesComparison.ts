import { Component, OnInit }  from '@angular/core';
import {  FormBuilder } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';


import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
import { Common } from "../../../library/common";


//Service
import { UserService } from '../../../services/user.service';
import { SalesService } from '../../../services/Sales.service';
import { ProductService } from '../../../services/product.service';
import { SalesSearchService } from '../../../services/salesSearch.service';
import { SalesReportService } from '../../../services/salesReport.service';
import { BrandService } from "../../../services/brand.service";

//Guard
import { AuthGuard } from '../../../authGuard.guard';
import { getLocaleMonthNames } from '@angular/common';


declare var $ :any;
declare var moment: any;

@Component({
	templateUrl: 'BrandWiseSalesComparison.html'
})
export class BrandWiseSalesComparison implements OnInit {

	 
	 
	
	user: any;
	employeeID: string;	
	
	Brands: any[] = [];
	tempBrands: any[] = [];
	InValid_Selection: boolean = true;

	monthNames: any[] = moment.monthsShort();
	currentMonth: string = moment().format('MMMM');

	OAList: any[] = [];
	zoneNames: any[] = [];
	regionNames: any[] = [];
	areaNames: any[] = [];
	territoryNames: any[] = [];

	selectedOA: string = "";
	selectedZone: string = "";
	selectedRegion: string = "";
	selectedArea: string = "";
	selectedTerritory: string = "";

	selectedBrandId: string = "";
	selectedReportMonths: string = "";
	LocationLevel: string = "";
	selectedLocationLevel: string = "";
	selectedLocationCode: string = "";
	ParentLocationCode: string = "";

	salesReport: any[] = [];
	allBrandSalesReport: any[] = [];

	getBrandCurrentMonthSales: any[] = [];



	allBrandSalesLocation: string = "";

	constructor
	(
		private fb: FormBuilder, private authGuard: AuthGuard, private router: Router, private route: ActivatedRoute, private userService: UserService,  
		private productService : ProductService, private salesSearch: SalesSearchService, private salesService: SalesService, 
		private salesReportService: SalesReportService, private brandService: BrandService
	) 
	{ }

	ngOnInit() {
		this.user = this.userService.getLoggedUser();
		this.authGuard.hasUserThisMenuPrivilege(this.user);


		AlertMessage.Message = "";
		AlertMessage.Error = "";
		this.employeeID = "";

		this.salesReport = [];
		

		this.employeeID = this.user['employeeid'];

		this.monthNames = Common.generateLast_N_Months(12);
		this.monthNames[0]['IsSelected'] = true;
		this.monthNames[1]['IsSelected'] = true;
		this.monthNames[2]['IsSelected'] = true;
		
		this.selectedReportMonths = "";
		this.selectedReportMonths += moment(this.monthNames[0]['MonthName']).format('YYYY') + ',' + moment(this.monthNames[0]['MonthName']).format('M') + ';';
		this.selectedReportMonths += moment(this.monthNames[1]['MonthName']).format('YYYY') + ',' + moment(this.monthNames[1]['MonthName']).format('M') + ';';
		this.selectedReportMonths += moment(this.monthNames[2]['MonthName']).format('YYYY') + ',' + moment(this.monthNames[2]['MonthName']).format('M') + ';';
		

		this.selectedBrandId = "0";

		this.getBrandCurrentMonthSalesList();
		
		this.loadAllLocations();
		
		this.loadReport();

	}



	loadReport(){
		this.InValid_Selection = false;

		this.selectLocation();

		if(this.ParentLocationCode==""){
			this.InValid_Selection = true;
			return;
		}

		if(this.selectedBrandId != '0') this.getBrandMonthWiseSales();
		else this.getAllBrandSales();

	}


	loadAllLocations(){
		this.getOAList();
		this.getZones();
		this.getRegions();
		this.getAreas();
		this.getTerritories();
	}
	

	// Brand List

	getBrandCurrentMonthSalesList() {
		this.brandService.getBrandCurrentMonthSalesList()
			.subscribe(
				data => this.Brands = (data),
				error => AlertMessage.Error = error
			);
	}

	// brand selection

	selectBrand(brandid: string){

		if(this.selectedBrandId == brandid) this.selectedBrandId = '0';
		else this.selectedBrandId = brandid;
		
		this.loadReport();
	}


	// month selection

	selectMonth(month, indx){
		
		this.monthNames[indx]['IsSelected'] = !this.monthNames[indx]['IsSelected'];
		
		this.selectedReportMonths = "";
		
		for(var x=0; x<this.monthNames.length; x++)
		{
			if(this.monthNames[x]['IsSelected']){
				this.selectedReportMonths += moment(this.monthNames[x]['MonthName']).format('YYYY') + ',' + moment(this.monthNames[x]['MonthName']).format('M') + ';';
			}
		}
		
		this.loadReport();
	}



	// LOAD DATA

	getBrandMonthWiseSales() {
		
		this.salesReport = [];
		
		this.brandService.getBrandMonthWiseSales(this.selectedBrandId, this.LocationLevel, this.ParentLocationCode, this.selectedReportMonths)
			.subscribe(
				data => this.setBrandMonthWiseSales(data),
				error => AlertMessage.Error = error
			);
	}



	setBrandMonthWiseSales(data){
		
		this.salesReport = data;
		
		var ParentLocationCode = "";
		for (var x = 0; x < this.salesReport.length; x++) 
		{

			if (this.salesReport[x]['ParentLocationCode'] != ParentLocationCode) {
				ParentLocationCode = this.salesReport[x]['ParentLocationCode'];
			}
			else {
				this.salesReport[x]['ParentLocationCode'] = '';
				this.salesReport[x]['ParentLocationName'] = '';
			}
		}
		if(this.LocationLevel == 'AM' || this.LocationLevel == 'TM')
		{
			var RegionCode = "";
			for (var x = 0; x < this.salesReport.length; x++) 
			{
				if (this.salesReport[x]['RegionCode'] != RegionCode) {
					RegionCode = this.salesReport[x]['RegionCode'];
				}
				else {
					this.salesReport[x]['RegionName'] = '';
					this.salesReport[x]['RegionCode'] = '';
				}
			}

		}

		// growth
		for(var x=0; x<this.salesReport.length; x++)
		{
			for(var y=0; y<this.salesReport[x].LocationDetails.length - 1; y++)
			{
				this.salesReport[x].LocationDetails[y]['Growth'] = this.getGrowth(Library.valueDouble(this.salesReport[x].LocationDetails[y]['TotalSales']), Library.valueDouble(this.salesReport[x].LocationDetails[y+1]['TotalSales']));
			}
		}
	
		// ach
		for(var x=0; x<this.salesReport.length; x++)
		{
			for(var y=0; y<this.salesReport[x].LocationDetails.length; y++)
			{
				this.salesReport[x].LocationDetails[y]['Achievement'] = this.getAchievement(Library.valueDouble(this.salesReport[x].LocationDetails[y]['TotalSales']), Library.valueDouble(this.salesReport[x].LocationDetails[y]['SalesTarget']));
			}
		}

		// avg
		for(var x=0; x<this.salesReport.length; x++)
		{
			for(var y=0; y<this.salesReport[x].LocationDetails.length; y++)
			{
				this.salesReport[x].LocationDetails[y]['Average'] = this.getAverage(Library.valueDouble(this.salesReport[x].LocationDetails[y]['TotalSales']), Library.valueDouble(this.salesReport[x]['STPercent']));
			}
		}

		setTimeout("calculateTableTotal('tblsalesReport')",100);
	}



	getAllBrandSales(){

		if(this.ParentLocationCode==""){
			this.InValid_Selection = true;
			setTimeout("hideLoader()", 100);
			return;
		}

		this.allBrandSalesReport = [];

		this.brandService.getAllBrandMonthWiseSales(this.selectedLocationLevel, this.selectedLocationCode, this.selectedReportMonths)
			.subscribe(
				data => this.setAllBrandSales(data),
				error => AlertMessage.Error = error
			);
	}

	setAllBrandSales(data){

		this.allBrandSalesReport = data;

		// growth
		for(var x=0; x<this.allBrandSalesReport.length; x++)
		{
			for(var y=0; y<this.allBrandSalesReport[x].LocationDetails.length - 1; y++)
			{
				this.allBrandSalesReport[x].LocationDetails[y]['Growth'] = this.getGrowth(Library.valueDouble(this.allBrandSalesReport[x].LocationDetails[y]['TotalSales']), Library.valueDouble(this.allBrandSalesReport[x].LocationDetails[y+1]['TotalSales']));
			}
		}
	
		// ach
		for(var x=0; x<this.allBrandSalesReport.length; x++)
		{
			for(var y=0; y<this.allBrandSalesReport[x].LocationDetails.length; y++)
			{
				this.allBrandSalesReport[x].LocationDetails[y]['Achievement'] = this.getAchievement(Library.valueDouble(this.allBrandSalesReport[x].LocationDetails[y]['TotalSales']), Library.valueDouble(this.allBrandSalesReport[x].LocationDetails[y]['SalesTarget']));
			}
		}

		setTimeout("calculateTableTotal('tblsalesReportAllBrand')",100);
	}








	// LOCATIONS

	getOAList(){

		this.selectedOA = "";
		this.selectedZone = "";
		this.selectedRegion = "";
		this.selectedArea = "";
		this.selectedTerritory = "";

		this.selectedLocationLevel = 'OA';
		this.selectedLocationCode = '';

		
		this.salesService.getSalesLocationList('OA', '0')
		.subscribe(
			data => this.setReport('OA', data),
			error => AlertMessage.Error = error
		);
	}


	getZones(){


		this.selectedZone = "";
		this.selectedRegion = "";
		this.selectedArea = "";
		this.selectedTerritory = "";

		this.selectedLocationLevel = 'OA';
		this.selectedLocationCode = this.selectedOA;

		this.salesService.getSalesLocationList('ZM', this.selectedOA)
		.subscribe(
			data => this.setReport('ZM', data),
			error => AlertMessage.Error = error
		);
	}


	getRegions(){
		this.selectedRegion = "";
		this.selectedArea = "";
		this.selectedTerritory = "";

		this.selectedLocationLevel = 'ZM';
		this.selectedLocationCode = this.selectedZone;

		this.salesService.getSalesLocationList('RM', this.selectedZone)
		.subscribe(
			data => this.setReport('RM', data),
			error => AlertMessage.Error = error
		);
	}


	getAreas(){

		this.selectedArea = "";
		this.selectedTerritory = "";

		this.selectedLocationLevel = 'RM';
		this.selectedLocationCode = this.selectedRegion;

		this.salesService.getSalesLocationList('AM', this.selectedRegion)
		.subscribe(
			data => this.setReport('AM', data),
			error => AlertMessage.Error = error
		);
	}
	
	getTerritories(){

		this.selectedTerritory = "";

		this.selectedLocationLevel = 'AM';
		this.selectedLocationCode = this.selectedArea;

		this.salesService.getSalesLocationList('TM', this.selectedArea)
		.subscribe(
			data => this.setReport('TM', data),
			error => AlertMessage.Error = error
		);
	}


	getTerritoryData(){
		this.selectedLocationLevel = 'TM';
		this.selectedLocationCode = this.selectedTerritory;
		this.loadReport();
	}


	setReport(LocationLevel: string , data){

		this.LocationLevel = LocationLevel;

		if(LocationLevel == "OA") this.OAList = data;
		else if(LocationLevel == "ZM") this.zoneNames = data;
		else if(LocationLevel == "RM") this.regionNames = data;
		else if(LocationLevel == "AM") this.areaNames = data;
		else if(LocationLevel == "TM") this.territoryNames = data;


		this.loadReport();

	}


	selectLocation(){

		if(this.LocationLevel=="OA") {
			this.ParentLocationCode = "0";
		}
		else if(this.LocationLevel=="ZM") {
			this.ParentLocationCode = this.selectedOA;
		}
		else if(this.LocationLevel=="RM") {
			this.ParentLocationCode = this.selectedZone;
		}
		else if(this.LocationLevel=="AM") {
			this.ParentLocationCode = this.selectedRegion;
		}
		else if(this.LocationLevel=="TM") {
			this.ParentLocationCode = this.selectedArea;
		}

		if(this.selectedTerritory == "0") {
			this.LocationLevel = "TM";
			this.ParentLocationCode = "0"
		}
		else if(this.selectedArea == "0") {
			this.LocationLevel = "AM";
			this.ParentLocationCode = "0"
		}
		else if(this.selectedRegion == "0") {
			this.LocationLevel = "RM";
			this.ParentLocationCode = "0"
		}
		else if(this.selectedZone == "0") {
			this.LocationLevel = "ZM";
			this.ParentLocationCode = "0"
		}


		/// Individual 
		if(this.selectedTerritory.length>1){
			this.LocationLevel = "TM";
			this.ParentLocationCode = this.selectedTerritory;
		} 
		else if(this.selectedArea.length>1  && this.selectedTerritory!="0"){
			this.LocationLevel = "TM";
			this.ParentLocationCode = this.selectedArea;
		} 
		else if(this.selectedRegion.length>1 && this.selectedArea!="0"){
			this.LocationLevel = "AM";
			this.ParentLocationCode = this.selectedRegion;
		} 
		else if(this.selectedZone.length>1 && this.selectedRegion!="0"){
			this.LocationLevel = "RM";
			this.ParentLocationCode = this.selectedZone;
		} 
		else if(this.selectedOA.length>1 && this.selectedZone!="0"){
			this.LocationLevel = "ZM";
			this.ParentLocationCode = this.selectedOA;
		} 

	}







	// sorting

	sortReport(fieldname:string){
		this.salesReport = Library.sortArray(this.salesReport, fieldname);
	}


	Reset(){
		this.selectedOA = "";
		this.selectedZone = "";
		this.selectedRegion = "";
		this.selectedArea = "";
		this.selectedTerritory = "";

		this.allBrandSalesReport = [];

		this.OAList = [];
		this.zoneNames = [];
		this.regionNames = [];
		this.areaNames = [];
		this.territoryNames = [];

		this.loadAllLocations();
	}



	// calculations


	getAverage(TotalSales: number, ShareParcent: number){
		return Library.getAverage(TotalSales, ShareParcent);
	}

	getAchievement(TotalSales: number, Target: number){
		return Library.getAchievement(TotalSales, Target);
	}

	getGrowth(TotalSales: number, LastMonthSales: number){
		return Library.getGrowth(TotalSales, LastMonthSales);
	}




	sortData(Data: any[], fieldName: string){
		Data = Library.sortArray(Data, fieldName);
	}


}
// END of Main Class