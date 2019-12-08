import { Component,OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { AlertMessage } from "../../../library/AlertMessage";

import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { Common } from "../../../library/common";


//Service
import { UserService } from '../../../services/user.service';
import { SalesReportService } from '../../../services/salesReport.service';

//Guard
import { AuthGuard } from '../../../authGuard.guard';

declare var moment: any;

@Component({
	templateUrl: 'productMarketMonitoring.html'
})
export class ProductMarketMonitoring implements OnInit {
	 
	user: any;
	productSales: any[];

	currMonth: string = "";
	prevMonth: string = "";
	
	currMonthYesterday: string = "";
	prevMonthPreviousDay: string = "";

	constructor(private userService: UserService, private salesService: SalesReportService,  private authGuard: AuthGuard) { 

	}

	ngOnInit() {
		this.user = this.userService.getLoggedUser(); 
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		this.currMonth = moment().format('L');
		this.prevMonth = moment().subtract(1, 'months').format('L');
		
		this.currMonthYesterday = moment().subtract(1, 'day').format('L');
		this.prevMonthPreviousDay = moment().subtract(1, 'months').subtract(1, 'day').format('L');
		
		this.loadReport();
	}

	

	loadReport(){
		
		this.salesService.getProductMarketMonitoring()
			.subscribe(
				data =>  this.setReport(data['salesReport']),
				error => AlertMessage.Error = error
			);

	}

	setReport(data){		

		this.productSales = [];

		for (let item of data) {
			if (!Library.isNullOrEmpty(item.TargetQty)) this.productSales.push(item);
		}

		for (let item of data) {
			if (Library.isNullOrEmpty(item.TargetQty)) this.productSales.push(item);
		}


		if (Library.getLength(this.productSales) == 0) return;

		setTimeout("calculateTableTotal('tblProductMonitoring')",200);
	}



	sortData(Data: any[], fieldName: string) {	Data = Library.sortArray(Data, fieldName);	}
}