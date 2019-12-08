import { Component,OnInit} from '@angular/core';

import { Library } from "../../../library/library";
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";

//Service
import { UserService } from '../../../services/user.service';
import { ProductionPlanningService } from "../../../services/productionPlanning.service";
import { InventoryService } from "../../../services/inventory.service";

//Guard
import { AuthGuard } from '../../../authGuard.guard';


declare var $ :any;
declare var moment :any;


@Component({
	templateUrl: 'SampleStockSummary.html'
})

export class SampleStockSummary implements OnInit {

	user: any;

	printDate: string = moment().format('DD MMM YYYY');
	numberOfMonths: number = 6;
	monthNames: any[] = Common.generateNextMonths(this.numberOfMonths);

	SampleStockSummary: any[] = [];

	constructor( private authGuard: AuthGuard, private userService: UserService, private inventoryService: InventoryService) { }



	ngOnInit() {

		AlertMessage.init();

		this.user = this.userService.getLoggedUser(); 
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		this.getSampleStockSummary();		
	}

	

	getSampleStockSummary(){

		AlertMessage.clear();
		
		this.SampleStockSummary = [];
		
		this.inventoryService.getSampleStockSummary()
		.subscribe(
			data => this.setSampleStockSummary(data),
			error => AlertMessage.setErrorMessage(error)
		);	
		
	}



	setSampleStockSummary(data){
		console.log(data);
		this.SampleStockSummary = data;		
		this.calculateForecastTotal(this.SampleStockSummary);
		Common.setGroupRow(this.SampleStockSummary, 'BrandName');
	}


	calculateForecastTotal(SampleStockSummary: any[]){

		for(let sample of SampleStockSummary){
			sample['forecastTotal'] = 0;
			for(var i=1; i<=this.numberOfMonths; i++){
				sample['forecastTotal'] += Library.valueInt(sample[this.getForecastQuantity(i)]);	
			}
		}
	}




	sortSampleStockSummary(filedName:string){
		this.SampleStockSummary = Library.sortArray(this.SampleStockSummary, filedName);	
	}


	
	getReqQty(i: number) : string{
		if(i<2) return "";
		var paramName = 'RequiredQuantity'+i.toString();
		return paramName;
	}

	getForecastQuantity(i: number) : string{
		var paramName = 'ForecastMonth'+i.toString();
		return paramName;
	}

	
	getAllocationQuantity(i: number) : string{
		var paramName = 'AllocationQuantity'+i.toString();
		return paramName;
	}
	
	
	getDisptachedQuantity(i: number): string{
		var paramName = 'DisptachedQuantity'+i.toString();
		return paramName;
	}
	
	

	// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}
	


}

