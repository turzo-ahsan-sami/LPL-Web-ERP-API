import { Injectable } from '@angular/core';
import { MasterService } from './masterService';
import 'rxjs/add/operator/map';

@Injectable()
export class SalesAnalysisService{

	constructor(private masterService: MasterService) { }
	
	getOperationalAreaSales(dateFrom: string, dateTo: string){return this.masterService.get("/employee/wise/sales/oa/" + dateFrom + "/" + dateTo);}

	getEmployeePrivilegeLocation(userid){return this.masterService.get("/employee/wise/sales/privilege/" + userid);}

	getOperationalAreaAchievement(dateFrom: string, dateTo: string){return this.masterService.get("/employee/achievement/wise/sales/oa/" + dateFrom + "/" + dateTo);}

	getDailyDepotSalesClosing(){return this.masterService.get("/depot/sales/closing")	}
		
	getEmployeeLocationWiseSales(EmployeeCode: string, LocationLevel: string, LocationID: string, DateFrom: string, DateTo: string ){	return this.masterService.get("employee/wise/sales/" + EmployeeCode + "/" +  LocationLevel.trim() + "/" + LocationID.trim() + "/" + DateFrom + "/" + DateTo);}

	getSalesNationalForecast(){return this.masterService.get("sales/national/forecast")	}

	getMPOSalesPerformance(){return this.masterService.get("sales/mpos/performance")	}


	

}