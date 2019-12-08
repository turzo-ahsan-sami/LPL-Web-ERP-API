import { Component,OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { Config } from "../../../config";
import { Library } from "../../../library/library";import { AlertMessage } from "../../../library/AlertMessage";

//Service
import { UserService } from '../../../services/user.service';
import { SalesDashboardService } from '../../../services/SalesDashboard.service';

//Guard
import { AuthGuard } from '../../../authGuard.guard';

import { Departments } from '../../../classes/Departments.class';

declare var moment : any;

@Component({
	selector: 'Dashboard_Sales',
	templateUrl: 'DashboardSales.html'
})
export class DashboardSales implements OnInit {



	message: string="";
	errors: string="";
	user: any;

	isManagement: boolean = false;

	topSellingProducts: any[];
	topSellingBrands: any[];

	chartValues: string = "";
	OrderBy: number = 0;

	currMonth: string = "";
	prevMonth: string = "";


	currentMonth: string = "";
	PreviousMonth1: string = "";
	PreviousMonth2: string = "";

	brandZoneSales: any[] = [];
	brandRegionSales: any[] = [];
	brandAreaSales: any[] = [];

	openedBrandName: any[] = [];
	index: number = -1;
	isBrandWiseDetails: boolean = false;

	brandWiseCurrentMonthSalestotal  : number = 0;
	brandWisePreviousMonth1Salestotal : number = 0;
	brandWiseCurrentMonthGrowth  : number = 0;
	brandWisePreviousMonth1Growth : number = 0;
	brandWisePreviousMonth2Salestotal : number = 0;

	departments = new Departments();

	constructor(private fb: FormBuilder, private authGuard: AuthGuard, private userService: UserService, private dashboardService: SalesDashboardService, private router: Router) { }

	ngOnInit() {
		this.user = this.userService.getLoggedUser();
		this.authGuard.hasUserThisMenuPrivilege(this.user);
		

		if(this.user.department== this.departments.Information_Technology || this.user.department == this.departments.Sales ) {
			this.currMonth = Library.getCurrentMonthName();
			this.prevMonth = Library.getPreviousMonthName();

			this.currentMonth = moment().subtract(0, 'months');
			this.PreviousMonth1 = moment().subtract(1, 'months');
			this.PreviousMonth2 = moment().subtract(2, 'months');

			if(this.user['locationlevel']=='OA' || this.user['locationlevel']=='ZM'  || this.user.employeeid=="LPL02913"){
				this.loadTopSellingBrand(10);
			// this.loadTopSellingProducts(0);
			}
		}		
		else if(this.user.department == this.departments.PMD) this.router.navigate(['pmd/dashboard']);
		else if(this.user.department == this.departments.Admin) this.router.navigate(['admin/dashboard']);
		else if(this.user.department == this.departments.Commercial) this.router.navigate(['commercial/dashboard']);
		else if(this.user.department == this.departments.Distribution) this.router.navigate(['distribution/dashboard']);
		else if(this.user.department ==this.departments.Human_Resource) this.router.navigate(['hr/dashboard']);
		else if(this.user.department == this.departments.Supply_Chain_Management) this.router.navigate(['commercial/dashboard']);
		else this.router.navigate(['hrms/addressbook']);


		if(this.user.employeeid=="LPL02789" || this.user.employeeid=="LPL02773" || this.user.employeeid=="LPL02786" || this.user.employeeid=="LPL02913") this.isManagement = true;
		
	}

	loadTopSellingProducts(orderby){
		this.OrderBy = orderby;

		this.dashboardService.loadTopSellingProducts(orderby)
		.subscribe(
			data => this.topSellingProducts = ( data),
			error => AlertMessage.Error = error
		);
	}

	loadTopSellingBrand(TopNumber: number){

		this.dashboardService.loadTopSellingBrand(TopNumber)
		.subscribe(
			data => this.setReport( data),
			error => AlertMessage.Error = error
		);
	}

	setReport(data){
		this.topSellingBrands = (data);

		this.chartValues = "";
		
		for(var x=0; x< this.topSellingBrands.length; x++){
			this.chartValues += this.topSellingBrands[x]['BrandName'].replace(',', ' ') + "," + this.topSellingBrands[x]['CurrentMonthSales'] + "," + this.topSellingBrands[x]['LastMonthSales'] + ";";
			this.topSellingBrands[x]['IsSelected'] = false;
		}
		
		setTimeout("showTopProductsChart('Top 10 Selling Brands',950,500,70)",200);
	}



	getBrandWiseSalesDetails(brand, index) {
		
		if(this.user['employeeid'] == 'LPL02773' || this.user['employeeid'] == 'LPL02789' || this.user['employeeid'] == 'LPL02786') 
		{
			this.brandZoneSales = [];
			this.brandRegionSales = [];
			this.brandAreaSales = [];

			this.brandWiseCurrentMonthSalestotal = 0;   
			this.brandWisePreviousMonth1Salestotal = 0; 
			this.brandWisePreviousMonth2Salestotal = 0; 
			this.brandWiseCurrentMonthGrowth = 0;
			this.brandWisePreviousMonth1Growth = 0;

			for (let i = 0; i < this.topSellingBrands.length; i++) {
				if (i == index) continue;
				else this.topSellingBrands[i].IsSelected = false;
			}

			this.topSellingBrands[index].IsSelected = !this.topSellingBrands[index].IsSelected;

			this.openedBrandName = brand.BrandName;
			if (this.topSellingBrands[index].IsSelected) {
				this.isBrandWiseDetails = true;


				this.dashboardService.loadBrandZoneSales(brand.BrandId)
					.subscribe(
						data => this.setBrandZoneSales(data),
						error => AlertMessage.Error = error
					);

				this.dashboardService.loadBrandRegionSales(brand.BrandId)
					.subscribe(
						data => this.setBrandRegionSales(data),
						error => AlertMessage.Error = error
					);

				this.dashboardService.loadBrandAreaSales(brand.BrandId)
					.subscribe(
						data => this.setBrandAreaSales(data),
						error => AlertMessage.Error = error
					);
			}
			else this.isBrandWiseDetails = false;
		}
		else {
			return;
		}
	}

	setBrandZoneSales(data){
		
		this.brandWiseCurrentMonthSalestotal = 0;   
		this.brandWisePreviousMonth1Salestotal = 0; 
		this.brandWisePreviousMonth2Salestotal = 0; 
		this.brandWiseCurrentMonthGrowth = 0;
		this.brandWisePreviousMonth1Growth = 0;

		for(var x=0; x<data.length; x++)
		{
			data[x]['CurrentMonthGrowth'] = Library.getGrowth( Library.valueDouble(data[x]['CurrentMonthSales']), Library.valueDouble(data[x]['PreviousMonth1Sales']) );
			data[x]['CurrentMonthAVG'] = Library.getAverage( Library.valueDouble(data[x]['CurrentMonthSales']), Library.valueDouble(data[x]['STPercent']) );
			data[x]['PreviousMonth1Growth'] = Library.getGrowth(Library.valueDouble(data[x]['PreviousMonth1Sales']), Library.valueDouble(data[x]['PreviousMonth2Sales']) );
			data[x]['PreviousMonth1AVG'] = Library.getAverage( Library.valueDouble(data[x]['PreviousMonth1Sales']), Library.valueDouble(data[x]['STPercent']) );
			data[x]['PreviousMonth2AVG'] = Library.getAverage( Library.valueDouble(data[x]['PreviousMonth2Sales']), Library.valueDouble(data[x]['STPercent']) );
		}

		for(var x=0; x<data.length; x++)
		{
			this.brandWiseCurrentMonthSalestotal   += Library.valueDouble(data[x]['CurrentMonthSales']);
			this.brandWisePreviousMonth1Salestotal += Library.valueDouble(data[x]['PreviousMonth1Sales']);
			this.brandWisePreviousMonth2Salestotal += Library.valueDouble(data[x]['PreviousMonth2Sales']);
		}

		this.brandWiseCurrentMonthGrowth = Library.getGrowth(Library.valueDouble(this.brandWiseCurrentMonthSalestotal), Library.valueDouble(this.brandWisePreviousMonth1Salestotal));
		this.brandWisePreviousMonth1Growth = Library.getGrowth(Library.valueDouble(this.brandWisePreviousMonth1Salestotal), Library.valueDouble(this.brandWisePreviousMonth2Salestotal));

		this.brandZoneSales = data;

	}

	setBrandRegionSales(data){
		
		// this.brandWiseCurrentMonthSalestotal = 0;   
		// this.brandWisePreviousMonth1Salestotal = 0; 
		// this.brandWisePreviousMonth2Salestotal = 0; 
		// this.brandWiseCurrentMonthGrowth = 0;
		// this.brandWisePreviousMonth1Growth = 0;

		for(var x=0; x<data.length; x++)
		{
			data[x]['CurrentMonthAVG'] = Library.getAverage( Library.valueDouble(data[x]['CurrentMonthSales']), Library.valueDouble(data[x]['STPercent']) );
			data[x]['CurrentMonthGrowth'] = Library.getGrowth(Library.valueDouble(data[x]['CurrentMonthSales']), Library.valueDouble(data[x]['PreviousMonth1Sales']));

			data[x]['PreviousMonth1AVG'] = Library.getAverage( Library.valueDouble(data[x]['PreviousMonth1Sales']), Library.valueDouble(data[x]['STPercent']) );
			data[x]['PreviousMonth1Growth'] = Library.getGrowth(Library.valueDouble(data[x]['PreviousMonth1Sales']), Library.valueDouble(data[x]['PreviousMonth2Sales']));
			
			data[x]['PreviousMonth2AVG'] = Library.getAverage( Library.valueDouble(data[x]['PreviousMonth2Sales']), Library.valueDouble(data[x]['STPercent']) );
		}

		// for(var x=0; x<data.length; x++)
		// {
		// 	this.brandWiseCurrentMonthSalestotal   += Library.valueDouble(data[x]['CurrentMonthSales']);
		// 	this.brandWisePreviousMonth1Salestotal += Library.valueDouble(data[x]['PreviousMonth1Sales']);
		// 	this.brandWisePreviousMonth2Salestotal += Library.valueDouble(data[x]['PreviousMonth2Sales']);
		// }

		// this.brandWiseCurrentMonthGrowth = Library.getGrowth(Library.valueDouble(this.brandWiseCurrentMonthSalestotal), Library.valueDouble(this.brandWisePreviousMonth1Salestotal));
		// this.brandWisePreviousMonth1Growth = Library.getGrowth(Library.valueDouble(this.brandWisePreviousMonth1Salestotal), Library.valueDouble(this.brandWisePreviousMonth2Salestotal));

		this.brandRegionSales = data;

	}

	setBrandAreaSales(data){
		
		// this.brandWiseCurrentMonthSalestotal = 0;   
		// this.brandWisePreviousMonth1Salestotal = 0; 
		// this.brandWisePreviousMonth2Salestotal = 0; 
		// this.brandWiseCurrentMonthGrowth = 0;
		// this.brandWisePreviousMonth1Growth = 0;

		for(var x=0; x<data.length; x++)
		{
			data[x]['CurrentMonthAVG'] = Library.getAverage( Library.valueDouble(data[x]['CurrentMonthSales']), Library.valueDouble(data[x]['STPercent']) );
			data[x]['CurrentMonthGrowth'] = Library.getGrowth( Library.valueDouble(data[x]['CurrentMonthSales']), Library.valueDouble(data[x]['PreviousMonth1Sales']));

			data[x]['PreviousMonth1AVG'] = Library.getAverage( Library.valueDouble(data[x]['PreviousMonth1Sales']), Library.valueDouble(data[x]['STPercent']) );
			data[x]['PreviousMonth1Growth'] = Library.getGrowth(Library.valueDouble(data[x]['PreviousMonth1Sales']), Library.valueDouble(data[x]['PreviousMonth2Sales']) );

			data[x]['PreviousMonth2AVG'] = Library.getAverage( Library.valueDouble(data[x]['PreviousMonth2Sales']), Library.valueDouble(data[x]['STPercent']) );
		}

		// for(var x=0; x<data.length; x++)
		// {
		// 	this.brandWiseCurrentMonthSalestotal   += Library.valueDouble(data[x]['CurrentMonthSales']);
		// 	this.brandWisePreviousMonth1Salestotal += Library.valueDouble(data[x]['PreviousMonth1Sales']);
		// 	this.brandWisePreviousMonth2Salestotal += Library.valueDouble(data[x]['PreviousMonth2Sales']);
		// }

		// this.brandWiseCurrentMonthGrowth = Library.getGrowth(Library.valueDouble(this.brandWiseCurrentMonthSalestotal), Library.valueDouble(this.brandWisePreviousMonth1Salestotal));
		// this.brandWisePreviousMonth1Growth = Library.getGrowth(Library.valueDouble(this.brandWisePreviousMonth1Salestotal), Library.valueDouble(this.brandWisePreviousMonth2Salestotal));

		this.brandAreaSales = data;

	}



	sortBrandWiseSalesDate(fieldName: string){
		this.brandZoneSales = Library.sortArray(this.brandZoneSales, fieldName);
	}












}
// END of MAIN CLASS
