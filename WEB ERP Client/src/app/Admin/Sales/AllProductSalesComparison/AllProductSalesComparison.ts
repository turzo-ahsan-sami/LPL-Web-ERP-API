import { Component,OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';



//Service
import { UserService } from '../../../services/user.service';
import { SalesDashboardService } from '../../../services/SalesDashboard.service';

//Guard
import { AuthGuard } from '../../../authGuard.guard';


import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";

declare var $: any;
declare var moment: any;


@Component({
	templateUrl: 'AllProductSalesComparison.html'
})
export class AllProductSalesComparison implements OnInit {

	user: any;

	topSellingProducts: any[];

	chartValues: string = "";
	OrderBy: number = 0;

	currMonth: string = "";
	prevMonth: string = "";


	constructor(private fb: FormBuilder, private authGuard: AuthGuard, private userService: UserService, private dashboardService: SalesDashboardService) { }

	ngOnInit() {

		this.user = this.userService.getLoggedUser();
		this.currMonth = Library.getCurrentMonthName();
		this.prevMonth = Library.getPreviousMonthName();
		
		this.loadTopSellingProducts(3);
		
	}


	loadTopSellingProducts(orderby){
		this.OrderBy = orderby;

		this.dashboardService.loadTopSellingProducts(orderby)
		.subscribe(
			data => this.setReport( data),
			error => AlertMessage.Error = error
		);
	}

	setReport(data){
		this.topSellingProducts = data;

		this.chartValues = "";

		if(this.OrderBy==3)
		{
			for(var x=0; x< this.topSellingProducts.length; x++){
				this.topSellingProducts[x]['Growth'] = this.getGrowth(this.topSellingProducts[x]['TotalSales'], this.topSellingProducts[x]['LastMonthSales']);
				this.chartValues += this.topSellingProducts[x]['ProductName'].replace(',', ' ') + "," + this.topSellingProducts[x]['TotalSales'] + "," + this.topSellingProducts[x]['LastMonthSales'] + ";";
			}
		}
		else{
			for(var x=0; x< this.topSellingProducts.length; x++){
				this.topSellingProducts[x]['Growth'] = this.getGrowth(this.topSellingProducts[x]['TotalQuantity'], this.topSellingProducts[x]['LastMonthQuantity']);
				this.chartValues += this.topSellingProducts[x]['ProductName'].replace(',', ' ') + "," + this.topSellingProducts[x]['TotalQuantity'] + "," + this.topSellingProducts[x]['LastMonthQuantity'] + ";";
			}
		}

		setTimeout("showTopProductsChart('Product Selling Comparison', 3500,700,92)",200);
	}


	getGrowth(TotalSales: number, LastMonthSales: number){
		return Library.getGrowth(TotalSales, LastMonthSales);
	}

}