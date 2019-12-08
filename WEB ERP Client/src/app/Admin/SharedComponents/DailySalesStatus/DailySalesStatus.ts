import { Component,OnInit } from '@angular/core';

declare var $ :any;


import { Config } from "../../../config";
import { Library } from "../../../library/library";import { AlertMessage } from "../../../library/AlertMessage";

//Service
import { UserService } from '../../../services/user.service';
import { SalesAnalysisService } from '../../../services/salesAnalysis.service';
import { SalesSearchService } from '../../../services/salesSearch.service';

//Guard
import { AuthGuard } from '../../../authGuard.guard';
declare var moment: any;




@Component({
	templateUrl: 'DailySalesStatus.html',
	selector: 'DailySalesStatus'
})
export class DailySalesStatus implements OnInit {

	user: any;
	dailySales: any[];

	salesReport : {ReportDate: string, TotalSales: number}[] = [];

	
	constructor( private userService: UserService, private salesSearch: SalesSearchService, private salesService: SalesAnalysisService,  private authGuard: AuthGuard) { }

	ngOnInit() {
		this.user = this.userService.getLoggedUser();
		if(this.user.locationlevel == "" || this.user.locationlevel == "OA" || this.user.locationlevel == "ZM" || this.user['employeeid'] == "LPL02913") this.getDailySearchStatus();
	}


	getDailySearchStatus(){

	
		this.salesSearch.getDailySearchStatus()
			.subscribe(
				data =>  this.setReport(data),
				error => this.authGuard.setErrorMessage(error)
			);
	
	
	}

	setReport(data){
		this.dailySales = data;
		

		for(var x=0;x<7;x++)
		{
			var day = moment().subtract(x,'day').format('YYYY-MM-DD') + "T00:00:00";
			//if(moment().subtract(x,'day').format('ddd')=="Fri") break;
			var sales = Library.setDataFilter(this.dailySales, "InvoiceDate", day);
			
			var totalSales = 0; 
			if(sales!=null && sales.length>0) totalSales = Library.valueDouble(sales[0]['TotalSales']);
			var item  = {
				ReportDate: moment().subtract(x,'day').format('YYYY-MM-DD'), 
				TotalSales: totalSales 
			} ; 
			this.salesReport.push(item);						
		}	
	}

}