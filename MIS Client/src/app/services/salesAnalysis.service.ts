import { Injectable } from '@angular/core';
import { MasterService } from './masterService';

@Injectable()
export class SalesAnalysisService{

	constructor(private masterService: MasterService) { }
	
	getOperationalAreaSales(dateFrom: string, dateTo: string){ return this.masterService.get("/employee/wise/sales/oa/" + dateFrom + "/" + dateTo) }

	getEmployeePrivilegeLocation(userid: string){ return this.masterService.get("/employee/wise/sales/privilege/" + userid) }

	getOperationalAreaAchievement(dateFrom: string, dateTo: string){ 
		return this.masterService.get("/employee/achievement/wise/sales/oa/" + dateFrom + "/" + dateTo)
	}

	getDailyDepotSalesClosing(){ return this.masterService.get("/depot/sales/closing") }
		
	getEmployeeLocationWiseSales(EmployeeCode: string, LocationLevel: string, LocationID: string, DateFrom: string, DateTo: string ){
		return this.masterService.get("employee/wise/sales/" + EmployeeCode + "/" +  LocationLevel.trim() + "/" + LocationID.trim() + "/" + DateFrom + "/" + DateTo)
	}
	
	getSalesNationalForecast(){ return this.masterService.get("sales/national/forecast")	}
	
	getMPOSalesPerformance(){ return this.masterService.get("sales/mpos/performance") }
	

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

	saveSalesMarketInTerritory(ID: string, MarketName: string, TerritoryID: string, EmployeeID: string){ 
		return this.masterService.post("sales/market/territory/save", {
			ID : ID,
			MarketName : MarketName, 
			TerritoryID : TerritoryID, 
			EmployeeID  : EmployeeID
		}); 
	}

}
