import { Component,OnInit } from '@angular/core';

import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";


//Service
import { UserService } from '../../../services/user.service';
import { SalesReportService } from '../../../services/salesReport.service';

//Guard
import { AuthGuard } from '../../../authGuard.guard';

import { BrandWiseYearlyComparison } from '../../../classes/BrandWiseSales';


@Component({
	templateUrl: 'brandWiseSalesAnalysis.html'
})
export class BrandWiseSalesAnalysis implements OnInit {

	 
	 
	user: any;
	sales: any[];
	syncInfo: any;
	reportTotal: BrandWiseYearlyComparison;
	salesWithVAT: any[];
	netSales: any[];
	monthStartDate: any;
	PrvMonth:any;
	LastMonthTotalSales: any;
	yesterday: any;
	lastYearYesterday: any;
	lastMonthYesterday: any;

	totalDailySales1:any;
	totalDailySales2:any;
	totalDailySales3:any;

	currentMonthName: string = "";


	constructor(private userService: UserService, private salesService: SalesReportService,  private authGuard: AuthGuard) { 


	}

	ngOnInit() {
		this.user = this.userService.getLoggedUser(); 
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		this.monthStartDate = Library.getMonthFirstDate();
		this.PrvMonth =  Library.getPreviousMonthName();
		this.yesterday = Library.getYesterdayDate();
		this.lastYearYesterday = Library.getLastYearYesterdayDate();
		this.lastMonthYesterday = Library.getLastMonthYesterdayDate();
		this.currentMonthName = Library.getFullMonthName(Library.currentMonthNumber()).substr(0,3);


		setTimeout("initJS()",100);
		// setTimeout("hideProgress()",20);
		// setTimeout("hideLoader()",20);

		this.loadReport();
		this.getSyncDetails();
	}



	loadReport(){
		this.sales =null;

		this.salesService.getBrandWiseSalesAnalysis()
			.subscribe(
				data =>  this.setReport(data),
				error => AlertMessage.Error = error
			);

	}


	setReport(data){
		
		// console.log(data);
		var brandSales = data['list'];
		var totalSales = data['totalSales'];
		// console.log(totalSales);

		var item = new BrandWiseYearlyComparison(); 
		item.Value1=0;
		item.Value2=0;
		item.Value3=0;
		item.Value4=0;
		item.Value5=0;
		item.Value6=0;

		item.ValueUp1=0;
		item.ValueUp2=0;
		item.ValueUpPrvMonth =0;
		item.ValueUp3=0;

		item.Rank1=0;
		item.Rank2=0;

		item.Growth1=0;
		item.Growth2=0;

		item.Contri1=0;
		item.Contri2=0;

		this.totalDailySales1 = 0;
		this.totalDailySales2 = 0;
		this.totalDailySales3 = 0;

		
		for(var x=0;x<brandSales.length;x++){

			item.Value1 += Library.valueDouble(brandSales[x].Value1);
			item.Value2 += Library.valueDouble(brandSales[x].Value2);			
			item.Value3 += Library.valueDouble(brandSales[x].Value3);			
			item.Value4 += Library.valueDouble(brandSales[x].Value4);			
			item.Value5 += Library.valueDouble(brandSales[x].Value5);			
			item.Value6 += Library.valueDouble(brandSales[x].Value6);			

			item.ValueUp1 += Library.valueDouble(brandSales[x].ValueUp1);			
			item.ValueUp2 += Library.valueDouble(brandSales[x].ValueUp2);			
			item.ValueUpPrvMonth += Library.valueDouble(brandSales[x].ValueUpPrvMonth);			
			item.ValueUp3 += Library.valueDouble(brandSales[x].ValueUp3);			

			if(!isNaN(brandSales[x].DailySalesLastYear)) this.totalDailySales1 += Library.valueDouble(brandSales[x].DailySalesLastYear);			
			if(!isNaN(brandSales[x].DailySalesLastMonth)) this.totalDailySales2 += Library.valueDouble(brandSales[x].DailySalesLastMonth);			
			if(!isNaN(brandSales[x].DailySalesYesterday)) this.totalDailySales3 += Library.valueDouble(brandSales[x].DailySalesYesterday);			

			// if(!isNaN(brandSales[x].Rank1)) item.Rank1 += parseFloat(brandSales[x].Rank1);			
			// if(!isNaN(brandSales[x].Rank2)) item.Rank2 += parseFloat(brandSales[x].Rank2);			

			item.Contri1 += Library.valueDouble(brandSales[x].Contri1);			
			item.Contri2 += Library.valueDouble(brandSales[x].Contri2);			
		}


		item.Growth1 = ( ((item.ValueUp2 - item.ValueUp1) / item.ValueUp2 ) * 100);
		item.Growth2 = ( ((item.ValueUp3 - item.ValueUp2) / item.ValueUp3 ) * 100);		

		// console.log(item);
		this.reportTotal = item;
		this.sales = brandSales;
		this.salesWithVAT = totalSales.filter(s => s.ReportColumnTypeId==2);
		this.netSales = totalSales.filter(s => s.ReportColumnTypeId==1);

		this.LastMonthTotalSales = totalSales.filter(s => s.ReportColumnTypeId==99)[0];
		//console.log(this.LastMonthTotalSales);
	}

	getSyncDetails(){
		this.salesService.getSyncInfo()
			.subscribe(
				data => this.syncInfo = data,
				error => AlertMessage.Error = error
			);
	}

	syncReport(){
		// this.syncInfo.SyncedBy = "Syncing report. Please wait ...";
		this.sales = null;
		this.reportTotal = null;

		setTimeout("showLoader()",100);
		this.salesService.syncBrandWiseSalesAnalysis(this.user['userid'])
			.subscribe(
				data => this.reloadReport(),
				error => AlertMessage.Error = error
			);
	}

	reloadReport(){
		setTimeout("hideLoader()",100);
		this.getSyncDetails();
		this.loadReport();
	}

	getValueChangeStatus(value:number, value2: number):string{
        if(value==NaN || value==undefined) return "";
        var changeVal = value-value2;

        if(changeVal>0) return "text-success";
        else if(changeVal<0) return "text-danger";
        else return "";        
    }

}