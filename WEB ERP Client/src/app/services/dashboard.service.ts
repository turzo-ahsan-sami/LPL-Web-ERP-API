import { Injectable } from '@angular/core';
import 'rxjs/add/operator/map';
import { MasterService } from './masterService';
import { Config } from "../config";
import { HttpClient } from '@angular/common/http';



@Injectable()
export class DashboardService {

	constructor(private masterService: MasterService, private http: HttpClient) { }


	loadSyncEventList() {
		
		return this.masterService.get("/sync/event/list");
	}


	// PPIC DASHBOARD

	getProductionStatusforWIP(productionlocation: string) {
		
		return this.masterService.get("inventory/PPIC/production/status/" + productionlocation);
	}



	getUserMenuBrowsingHistoryDetails(UserID: string){
		
		return this.masterService.get("user/menu/browsing/history/details/" + UserID);
	}

	getTerritorySalesDifference(){
		
		return this.masterService.get("sales/territory/wise/mis/sd/sales/difference");
	}


	// Leave Form	
	generateLeaveForm(EmployeeID: string) {
		return this.http.get("http://192.168.42.74/api/generate/leave/form/" + EmployeeID);
	}

	getUserMenuBrowsingHistory(UserID: string){		
		return this.masterService.get("user/menu/browsing/history/" + UserID);
	}
	

}