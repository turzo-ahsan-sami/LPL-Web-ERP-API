import { Injectable } from '@angular/core';
import { MasterService } from './masterService';

@Injectable()
export class SalesMarketService{

	constructor(private masterService: MasterService) { }
			

	// Territory Market Map
	
	getEmployeeWiseMarketReport(EmployeeCode: string, LocationLevel: string, LocationID: string){ 
		return this.masterService.get("employee/wise/market/total/" + EmployeeCode.trim() + "/" +  LocationLevel.trim() + "/" + LocationID.trim()); 
	}
	
	getEmployeeWiseMarketList(EmployeeCode: string, LocationLevel: string, LocationID: string){ 
		return this.masterService.get("employee/wise/market/list/" + EmployeeCode.trim() + "/" +  LocationLevel.trim() + "/" + LocationID.trim()); 
	}
	
	getTerritoryWiseMarketList(TerritoryID: string){ return this.masterService.get("sales/market/territory/list/" + TerritoryID) }
	
	deleteMarketInTerritory(ID: string, EmployeeCode: string){ return this.masterService.delete("sales/market/territory/remove/" + ID + "/" + EmployeeCode) }
	
	approveSalesMarket(ID: string, EmployeeCode: string){ return this.masterService.post("sales/market/approve", {ID : ID, EmployeeCode : EmployeeCode}) }

	approveAllSalesMarket(Code: string, EmployeeCode: string){ return this.masterService.post("sales/market/all/approve", {Code : Code, EmployeeCode : EmployeeCode})}

	saveSalesMarket(market: any){ 
		return this.masterService.post("sales/market/save", {
			ID : market.ID,
			MarketName : market.MarketName, 
			TerritoryID : market.TerritoryID, 
			ThanaID : market.ThanaID,
			ThanaName : market.ThanaName,
			UpazilaID : market.UpazilaID,
			UpazilaName : market.UpazilaName,
			DistrictID : market.DistrictID,
			EmployeeID  : market.EmployeeID
		}); 
	}


	getDistrictList(){ return this.masterService.get("sales/market/district/list/") }

	getUpazilaList(DistrictID: string){ return this.masterService.get("sales/market/upazila/list/" + DistrictID) }

	getThanaList(DistrictID: string){ return this.masterService.get("sales/market/thana/list/" + DistrictID) }

}
