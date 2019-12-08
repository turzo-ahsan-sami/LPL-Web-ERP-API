import { Component,OnInit} from '@angular/core';

import { Library } from "../../../library/library";
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";

//Service
import { UserService } from '../../../services/user.service';
import { ProductionPlanningService } from "../../../services/productionPlanning.service";


//Guard
import { AuthGuard } from '../../../authGuard.guard';

declare var $ :any;
declare var moment :any;

@Component({
	templateUrl: 'ProductBatchSchedule.html'
})


export class ProductBatchSchedule implements OnInit {

	user: any;

	products: any[];

	MonthTitle1: string;
	MonthTitle2: string;
	MonthTitle3: string;
	MonthTitle4: string;
	MonthTitle5: string;
	MonthTitle6: string;

	batchMonthly: any;

	month1TotalQty: number = 0;
	month2TotalQty: number = 0;
	month3TotalQty: number = 0;
	month4TotalQty: number = 0;
	month5TotalQty: number = 0;
	month6TotalQty: number = 0;

	grandTotalQty: number = 0;

	constructor(private authGuard: AuthGuard, private planningService: ProductionPlanningService, private userService: UserService) { }


	ngOnInit() {

		AlertMessage.init();

		this.user = this.userService.getLoggedUser(); 
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		this.MonthTitle1 = Library.getMonth(0);
		this.MonthTitle2 = Library.getMonth(1);
		this.MonthTitle3 = Library.getMonth(2);
		this.MonthTitle4 = Library.getMonth(3);
		this.MonthTitle5 = Library.getMonth(4);
		this.MonthTitle6 = Library.getMonth(5);	

		this.getProductBatchSchedule();
		setTimeout(() => { this.getBatchScheduleMonthlyQuantity(); }, 500);
	}



	getProductBatchSchedule(){
		
		AlertMessage.clear();

		this.planningService.getProductBatchSchedule()
		.subscribe(
			data => this.setProductBatchSchedule(data),
			error => AlertMessage.setErrorMessage(error)
		);		
	}

	setProductBatchSchedule(data){

		for(var x=0; x<data.length; x++){
			data[x]['totalQty'] = 0;
		}
		this.products = data;
		for(var x=0; x<data.length; x++){
			if(data[x].Month1[0] != null)
				this.products[x]['totalQty'] += Library.valueInt(data[x].Month1[0].ScheduleQuantity);
			if(data[x].Month2[0] != null)
				this.products[x]['totalQty'] += Library.valueInt(data[x].Month2[0].ScheduleQuantity);
			if(data[x].Month3[0] != null)
				this.products[x]['totalQty'] += Library.valueInt(data[x].Month3[0].ScheduleQuantity);
			if(data[x].Month4[0] != null)
				this.products[x]['totalQty'] += Library.valueInt(data[x].Month4[0].ScheduleQuantity);
			if(data[x].Month5[0] != null)
				this.products[x]['totalQty'] += Library.valueInt(data[x].Month5[0].ScheduleQuantity);
			if(data[x].Month6[0] != null)
				this.products[x]['totalQty'] += Library.valueInt(data[x].Month6[0].ScheduleQuantity);
		}

		this.grandTotalQty = 0;

		for(var x=0; x<this.products.length; x++){
			this.grandTotalQty += this.products[x]['totalQty'];
		}

		this.month1TotalQty = 0;
		this.month2TotalQty = 0;
		this.month3TotalQty = 0;
		this.month4TotalQty = 0;
		this.month5TotalQty = 0;
		this.month6TotalQty = 0;

		for(var x=0; x<data.length; x++){
			for(var y=0; y<data[x].Month1.length; y++){
				this.month1TotalQty += data[x].Month1[y].ScheduleQuantity;
			}
		}
		for(var x=0; x<data.length; x++){
			for(var y=0; y<data[x].Month2.length; y++){
				this.month2TotalQty += data[x].Month2[y].ScheduleQuantity;
			}
		}
		for(var x=0; x<data.length; x++){
			for(var y=0; y<data[x].Month3.length; y++){
				this.month3TotalQty += data[x].Month3[y].ScheduleQuantity;
			}
		}
		for(var x=0; x<data.length; x++){
			for(var y=0; y<data[x].Month4.length; y++){
				this.month4TotalQty += data[x].Month4[y].ScheduleQuantity;
			}
		}
		for(var x=0; x<data.length; x++){
			for(var y=0; y<data[x].Month5.length; y++){
				this.month5TotalQty += data[x].Month5[y].ScheduleQuantity;
			}
		}
		for(var x=0; x<data.length; x++){
			for(var y=0; y<data[x].Month6.length; y++){
				this.month6TotalQty += data[x].Month6[y].ScheduleQuantity;
			}
		}
	}



	getBatchScheduleMonthlyQuantity(){
		
		AlertMessage.clear();

		this.planningService.getPPICBatchScheduleMonthlyQuantity()
		.subscribe(
			data => this.setBatchScheduleMonthlyQunatity(data),
			error => AlertMessage.setErrorMessage(error)
		);
	}


	setBatchScheduleMonthlyQunatity(data){
		this.batchMonthly =  (data);		
	}



	// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}
	
}




