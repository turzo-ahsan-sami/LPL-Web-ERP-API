import { Component, OnInit } from "@angular/core";

import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
import { Common } from "../../../library/common";

//Service
import { UserService } from "../../../services/user.service";
import { DepotService } from "../../../services/depot.service";

//Guard
import { AuthGuard } from "../../../authGuard.guard";

declare var $: any;
declare var moment: any;


@Component({
	templateUrl: 'DepotWiseMonthlySalesReport.html'
})


export class DepotWiseMonthlySalesReport implements OnInit {
	 
	user: any;

	fromDate: string = moment().startOf('month').format(Common.SQLDateFormat);
	toDate: string = moment().format(Common.SQLDateFormat);

	depotSalesReport: any[] = [];
	
	totalCurrentMonthUpto: number = 0;
	totalLastMonthUpto: number = 0;
	totalLastYearCurrentMonthUpto: number = 0;
	totalLastMonthTotal: number = 0;
	totalLastYearLastMonthTotal: number = 0;
	totalLastYearCurrentMonthTotal: number = 0;

	CurrentMonth: string =  "";
	LastMonth: string =  "";
	LastYearCurrentMonth: string = "";
	LastYearLastMonth: string =  "";

	
	constructor(private userService: UserService, private depotService: DepotService, private authGuard: AuthGuard) { }

	ngOnInit() {

		AlertMessage.init();

		this.user = this.userService.getLoggedUser();
		this.authGuard.hasUserThisMenuPrivilege(this.user);
	}


	getDatePickerValues(e: string, status: number){
		
		(status == 1) ? this.fromDate = e : this.toDate = e;			

		if(Library.isNullOrEmpty(this.fromDate) || Library.isNullOrEmpty(this.toDate)) return;	
		
		if(status == 2) this.getDepotMonthlySalesReport();	
	}


	getDepotMonthlySalesReport(){

		this.clear();
				
		this.depotService.getDepotMonthlySalesReport(this.fromDate, this.toDate)
		.subscribe(
			data => this.setDepotMonthlySalesReport(data),
			error => AlertMessage.Error = error
		);
	}

	setDepotMonthlySalesReport(data){
		
		this.CurrentMonth = moment(this.fromDate).format('MMM, YY');
		this.LastMonth = moment(this.fromDate).subtract(1, 'month').format('MMM, YY');
		this.LastYearCurrentMonth = moment(this.fromDate).subtract(1, 'year').format('MMM, YY');
		this.LastYearLastMonth = moment(this.fromDate).subtract(1, 'year').subtract(1, 'month').format('MMM, YY');

		this.depotSalesReport = data;

		this.calculateTotal();
	}


	calculateTotal(){
		
		this.totalCurrentMonthUpto = 0;
		this.totalLastMonthUpto = 0;
		this.totalLastYearCurrentMonthUpto = 0;
		this.totalLastMonthTotal = 0;
		this.totalLastYearLastMonthTotal = 0;
		this.totalLastYearCurrentMonthTotal = 0;
				
		for(let item of this.depotSalesReport){
			this.totalCurrentMonthUpto += Library.valueInt(item['CurrentMonthUpto']);
			this.totalLastMonthUpto += Library.valueInt(item['LastMonthUpto']);
			this.totalLastYearCurrentMonthUpto += Library.valueInt(item['LastYearCurrentMonthUpto']);
			this.totalLastMonthTotal += Library.valueInt(item['LastMonthTotal']);
			this.totalLastYearLastMonthTotal += Library.valueInt(item['LastYearLastMonthTotal']);
			this.totalLastYearCurrentMonthTotal += Library.valueInt(item['LastYearCurrentMonthTotal']);
		}
	}

	clear(){
		this.depotSalesReport = [];
		this.totalCurrentMonthUpto = 0;
		this.totalLastMonthUpto = 0;
		this.totalLastYearCurrentMonthUpto = 0;
		this.totalLastMonthTotal = 0;
		this.totalLastYearLastMonthTotal = 0;
		this.totalLastYearCurrentMonthTotal = 0;
	}



	sortData(Data: any[], fieldName: string){
		Data = Library.sortArray(Data, fieldName);
	}

}
// end of main class