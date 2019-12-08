import { Component, OnInit }  from '@angular/core';


import { Library } from "../../../library/library";
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";


//Service
import { UserService } from '../../../services/user.service';
import { SalesService } from '../../../services/Sales.service';
import { ProductService } from '../../../services/product.service';
import { SalesSearchService } from '../../../services/salesSearch.service';


//Guard
import { AuthGuard } from '../../../authGuard.guard';
import { Config } from '../../../config';


declare var $ :any;
declare var moment: any;

@Component({
	templateUrl: 'SalesCustomReport.html'
})

export class SalesCustomReport implements OnInit {

	user: any;
	employeeID: string;	

	ReportFor: string = "product";
	ReportType: string = "monthly";
	ReportDataType: string = "valuequantity";
	ReportDateRangeType: string = "year";
	ReportViewType: string = "AllProduct";



	dateFrom: string = "";
	dateTo: string = "";
	monthNames: any[] = moment.monthsShort();
	currentMonth: string = moment().format('MMMM');


	Brands: any[] = [];
	Products: any[] = [];

	SalesNational: any[] = [];
	SalesNationalByProduct: any[] = [];


	OAList: any[] = [];
	zoneNames: any[] = [];
	regionNames: any[] = [];
	areaNames: any[] = [];
	territoryNames: any[] = [];

	selectedOA: string = "";
	selectedZone: string = "";
	selectedRegion: string = "";
	selectedArea: string = "";

	selectedBrandId: number = 0;
	selectedProductId: number = 0;
	COL_SPAN = 8;



	reportMonthly: any[] = [];
	reportWeekly: any[] = [];
	reportDaily: any[] = [];

	locationDetails: any[] = [];


	LocationLevel = "";
	ParentLocationCode = "";


	locationFilterType: string = "Sales";

	constructor
	(
		private authGuard: AuthGuard,private userService: UserService, private productService : ProductService, private salesSearch: SalesSearchService, private salesService: SalesService, 
	) 
	{ }

	ngOnInit() {


		AlertMessage.Message = "";
		AlertMessage.Error = "";

		this.employeeID = "";
		
		this.user = this.userService.getLoggedUser();
		this.authGuard.hasUserThisMenuPrivilege(this.user);


		this.getBrandOrProducts(this.ReportFor);
		this.getOAList();

		this.employeeID = this.user['employeeid'];
	}



	getDatePickerValues(e: string, status: number){
		
		(status == 1) ? this.dateFrom = e : this.dateTo = e;

		if(Library.isNullOrEmpty(this.dateFrom) || Library.isNullOrEmpty(this.dateTo)) return;
		
		this.loadReport();
	}


	// LOAD REPORT

	loadReport(){
		
		// Location Selection
		this.selectLocation();


		// Loading data according to report type
		if(this.ReportType=="monthly" && this.locationFilterType=='Sales'){

			this.salesSearch.getSalesMonthly(this.selectedBrandId, this.selectedProductId, this.LocationLevel, this.ParentLocationCode, this.dateFrom, this.dateTo)
				.subscribe(
					data => this.setSalesData(data),
					error => AlertMessage.Error = error
				);			

		}
		else if(this.locationFilterType=='National'){
		
			if(this.ReportViewType=='ProductIndividual')
			{

				this.selectedProductId = 0;
				this.selectedBrandId = 0;


				if(this.ReportFor=='product') this.selectedProductId = -1;
				else this.selectedBrandId = -1;

				var reportDataType = 0;
				if(this.ReportDataType=='quantity') reportDataType = 1;

				this.salesSearch.getSalesNationalByProduct(this.selectedBrandId, this.selectedProductId, this.dateFrom, this.dateTo, reportDataType)
				.subscribe(
					data => this.setSalesData(data),
					error => AlertMessage.Error = error
				);
			}
			else
			{

				this.salesSearch.getSalesNational(this.selectedBrandId, this.selectedProductId, this.dateFrom, this.dateTo)
					.subscribe(
						data => this.setSalesData(data),
						error => AlertMessage.Error = error
					);
			}
	
		}
		// else if(this.ReportType=="weekly"){
		
		// }
		// else if(this.ReportType=="daily"){
		
		// }
	}

	setSalesData(data){

		if(this.ReportType=="monthly" && this.locationFilterType=='Sales'){

			this.reportMonthly = (data);
			this.locationDetails = this.reportMonthly[0].LocationDetails;
			
			var ParentLocationCode = "";
			for (var x = 0; x < this.reportMonthly.length; x++) 
			{

				if (this.reportMonthly[x]['ParentLocationCode'] != ParentLocationCode) {
					ParentLocationCode = this.reportMonthly[x]['ParentLocationCode'];
				}
				else {
					this.reportMonthly[x]['ParentLocationCode'] = '';
					this.reportMonthly[x]['ParentLocationName'] = '';
				}
			}

			if(this.LocationLevel == 'AM' || this.LocationLevel == 'TM')
			{
				var RegionCode = "";
				for (var x = 0; x < this.reportMonthly.length; x++) 
				{
					if (this.reportMonthly[x]['RegionCode'] != RegionCode) {
						RegionCode = this.reportMonthly[x]['RegionCode'];
					}
					else {
						this.reportMonthly[x]['RegionName'] = '';
						this.reportMonthly[x]['RegionCode'] = '';
					}
				}

			}

			for (var x = 0; x < this.reportMonthly.length; x++) 
			{
				for(var y = 0; y < (this.reportMonthly[x].LocationDetails.length - 1); y++)
				{
					this.reportMonthly[x].LocationDetails[y]['Growth'] = this.getGrowth(Library.valueDouble(this.reportMonthly[x].LocationDetails[y]['TotalSales']), Library.valueDouble(this.reportMonthly[x].LocationDetails[y+1]['TotalSales']));
				}
			}
			
		}
		else if(this.locationFilterType=='National'){

			if(this.ReportViewType=="ProductIndividual") this.SalesNationalByProduct = Config.log(data);
			else this.SalesNational = Config.log(data);
		}

		this.calculateTotalofReportMonthly();
		
		setTimeout("calculateTableTotal('tblReportMonthly')",100);
	}

	calculateTotalofReportMonthly(){

		this.reportMonthly['GrandTotalQuantity'] = 0;
		this.reportMonthly['GrandTotalValue'] = 0;

		for(let item of this.reportMonthly)
		{
			item['totalMonthlyQuantity'] = 0;
			item['totalMonthlyValue'] = 0;

			if(item['LocationDetails']){
				for(let locationdetails of item['LocationDetails'])
				{
					item['totalMonthlyQuantity'] += Library.valueInt(locationdetails['SoldQuantity']);
					item['totalMonthlyValue'] += Library.valueInt(locationdetails['TotalSales']);
				}
			}

			this.reportMonthly['GrandTotalQuantity']  += Library.valueInt(item['totalMonthlyQuantity']);
			this.reportMonthly['GrandTotalValue']  += Library.valueInt(item['totalMonthlyValue']);
		}

	}


	setReport(LocationLevel: string , data){

		this.LocationLevel = LocationLevel;

		if(LocationLevel == "OA") 
		{
			this.OAList = data;
		}
		else if(LocationLevel == "ZM") 
		{			
			 this.zoneNames = data;
		}
		else if(LocationLevel == "RM") 
		{
			this.regionNames = data;
		}
		else if(LocationLevel == "AM") 
		{
			this.areaNames = data;
		}

	}


	

	selectLocation(){
		if(this.LocationLevel=="OA") this.ParentLocationCode = "0";
		else if(this.LocationLevel=="ZM") this.ParentLocationCode = this.selectedOA;
		else if(this.LocationLevel=="RM") this.ParentLocationCode = this.selectedZone;
		else if(this.LocationLevel=="AM") this.ParentLocationCode = this.selectedRegion;
		else if(this.LocationLevel=="TM") this.ParentLocationCode = this.selectedArea;

		if(this.selectedArea == "0") {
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
		if(this.selectedArea.length>1){
			this.LocationLevel = "TM";
			this.ParentLocationCode = this.selectedArea;
		} 
		else if(this.selectedRegion.length>1){
			this.LocationLevel = "AM";
			this.ParentLocationCode = this.selectedRegion;
		} 
		else if(this.selectedZone.length>1){
			this.LocationLevel = "RM";
			this.ParentLocationCode = this.selectedZone;
		} 
		else if(this.selectedOA.length>1){
			this.LocationLevel = "ZM";
			this.ParentLocationCode = this.selectedOA;
		} 

	}




















	
	// LOCATIONS

	getOAList(){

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

		this.salesService.getSalesLocationList('ZM', this.selectedOA)
		.subscribe(
			data => this.setReport('ZM', data),
			error => AlertMessage.Error = error
		);
	}


	getRegions(){
		this.selectedRegion = "";
		this.selectedArea = "";


		this.salesService.getSalesLocationList('RM', this.selectedZone)
		.subscribe(
			data => this.setReport('RM', data),
			error => AlertMessage.Error = error
		);
	}


	getAreas(){

		this.selectedArea = "";

		this.salesService.getSalesLocationList('AM', this.selectedRegion)
		.subscribe(
			data => this.setReport('AM', data),
			error => AlertMessage.Error = error
		);
	}


	

	
	setReportType(selection){
		this.ReportType = selection;
	}

	setLocationFilterType(locationFilterType: string){
		this.locationFilterType = locationFilterType;
	}
	
	setReportDateRangeType(selection){

		this.ReportDateRangeType = selection;
		if(this.ReportDateRangeType=='year'){
			$('#datepicker').val(moment().startOf('year').format('L'));
			$('#datepicker2').val(moment().format('L'));
		}        
		else if(this.ReportDateRangeType=='sixMonths'){
			$('#datepicker').val(moment().subtract(5, 'months').date(1).format('L'));
			$('#datepicker2').val(moment().format('L'));
		}   
		else if(this.ReportDateRangeType=='threeMonths'){
			$('#datepicker').val(moment().subtract(2, 'months').date(1).format('L'));
			$('#datepicker2').val(moment().format('L'));
		} 
		else if(this.ReportDateRangeType=='currentMonth'){
			$('#datepicker').val(moment().startOf('month').format('L'));
			$('#datepicker2').val(moment().format('L'));
		}

		this.loadReport();
	}

	
	setReportDataType(selection){
		this.ReportDataType = selection;
		if(this.ReportDataType=='quantity') this.COL_SPAN = 2;
		else if(this.ReportDataType=='value') this.COL_SPAN = 5;
		else this.COL_SPAN = 7;

		setTimeout("calculateTableTotal('tblReportMonthly')",100);

		this.loadReport();
	}

	selectBrand(brandid){
		this.selectedProductId = 0;
		if(this.selectedBrandId == brandid) this.selectedBrandId = 0;
		else this.selectedBrandId = brandid;
		
		this.setReportDataType("value");
		this.loadReport();
	}


	selectProduct(productid){
		this.selectedBrandId = 0;
		if(this.selectedProductId==productid) this.selectedProductId = 0;
		else  this.selectedProductId = productid;
		this.loadReport();
	}

	setReportViewType(ViewType: string){
		this.ReportViewType = ViewType;
		if(this.ReportViewType=='AllProduct')
		{
			this.selectedBrandId = 0;
			this.selectedProductId = 0;
		}
	}

	// ------------------------------------------------------------------------------------------------


	getBrandOrProducts(selection){
		this.ReportFor = selection;

		if(this.ReportFor=='') {
			this.selectedBrandId = 0;
			this.selectedProductId = 0;
		}

		if(this.ReportFor=="brand" && this.Brands.length==0)
		{
			this.productService.getBrandList()
			.subscribe(
				data => this.Brands = Library.sortArrayAsc(data, 'BrandName'),
				error => AlertMessage.Error = error
			);
		}
		else if(this.Products.length==0){
			this.productService.getProductList()
			.subscribe(
				data => this.Products = Library.sortArrayAsc(data, 'ProductName'),
				error => AlertMessage.Error = error
			);
		}
	}



	// sorting

	sortMonthlyReport(fieldname:string){
		this.reportMonthly = Library.sortArray(this.reportMonthly, fieldname);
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

	sortData(Data: any[], fieldName: string){
		Data = Library.sortArray(Data, fieldName);
	}

}
// End Of Main Class