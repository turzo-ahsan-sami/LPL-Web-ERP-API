import { Component,OnInit } from '@angular/core';



//Service
import { UserService } from '../../../services/user.service';
import { SalesSearchService } from '../../../services/salesSearch.service';

//Guard
import { AuthGuard } from '../../../authGuard.guard';
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";

declare var $: any;
declare var moment: any;

@Component({
	templateUrl: 'AchievementWiseMPOSales.html'
})
export class AchievementWiseMPOSales implements OnInit {

	user: any;

	dateFrom: string = "2018-10-01";
	dateTo: string = "2018-10-31";
	selectedEmployeeID: string ="0";

	achievementStart: number = 0;
	achievementEnd: number = 50;


	month1: string = "";
	month2: string = "";
	month3: string = "";
	month4: string = "";
	month5: string = "";
	month6: string = "";



	mpoSales : any[];
	
	constructor(private userService: UserService, private salesSearch: SalesSearchService, private authGuard: AuthGuard) { 

	}

	ngOnInit() {

		this.user = this.userService.getLoggedUser(); 
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		this.month1 = moment().subtract(0, 'month').format('MMM YY');
		this.month2 = moment().subtract(1, 'month').format('MMM YY');
		this.month3 = moment().subtract(2, 'month').format('MMM YY');
		this.month4 = moment().subtract(3, 'month').format('MMM YY');
		this.month5 = moment().subtract(4, 'month').format('MMM YY');
		this.month6 = moment().subtract(5, 'month').format('MMM YY');

		this.getAchievementWiseMPOReport();

	}


	loadReport(){

		this.getAchievementWiseMPOReport();
	}


	getAchievementWiseMPOReport(){		

		this.salesSearch.getAchievementWiseMPOReport(this.selectedEmployeeID, this.dateFrom, this.dateTo, this.achievementStart, this.achievementEnd)
			.subscribe(
				data =>  this.setMPOSalesReport(data),
				error => AlertMessage.Error = error
			);
	}

	setMPOSalesReport(data){
		this.mpoSales = data;
		var totalSalesMonth =0;

		for(var x=0;x<this.mpoSales.length;x++){

			totalSalesMonth = 0;
			if(Library.valueDouble(this.mpoSales[x]['Month1Sales'])>0) totalSalesMonth++;
			if(Library.valueDouble(this.mpoSales[x]['Month2Sales'])>0) totalSalesMonth++;
			if(Library.valueDouble(this.mpoSales[x]['Month3Sales'])>0) totalSalesMonth++;
			if(Library.valueDouble(this.mpoSales[x]['Month4Sales'])>0) totalSalesMonth++;
			if(Library.valueDouble(this.mpoSales[x]['Month5Sales'])>0) totalSalesMonth++;
			if(Library.valueDouble(this.mpoSales[x]['Month6Sales'])>0) totalSalesMonth++;

			if(totalSalesMonth>0)
			{			
				this.mpoSales[x]['AchievementAverage'] = (
					Library.valueDouble(this.mpoSales[x]['Month1Achievement']) + 
					Library.valueDouble(this.mpoSales[x]['Month2Achievement']) +
					Library.valueDouble(this.mpoSales[x]['Month3Achievement']) +
					Library.valueDouble(this.mpoSales[x]['Month4Achievement']) +
					Library.valueDouble(this.mpoSales[x]['Month5Achievement']) +
					Library.valueDouble(this.mpoSales[x]['Month6Achievement']) ) / totalSalesMonth;
			}			
			else {
				this.mpoSales[x]['AchievementAverage'] = 999;
			}
		}

		this.mpoSales = Library.sortArrayAsc(this.mpoSales, 'AchievementAverage');
	}



	sortArray(Data:any[], filedName:string){
		Data = Library.sortArray(Data, filedName);	
	}

}