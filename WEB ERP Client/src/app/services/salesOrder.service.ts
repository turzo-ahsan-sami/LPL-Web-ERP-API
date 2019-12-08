import { Injectable } from '@angular/core';
import { MasterService } from './masterService';
import 'rxjs/add/operator/map';


@Injectable()
export class SalesOrderService{


	constructor(private masterService: MasterService) { }

	getRegionWiseSalesOrder(reportDate){return this.masterService.get("/sales/order/" + reportDate);}
	
	getTodaysSummary(){return this.masterService.get("/sales/summary");}


}