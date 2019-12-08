import { Injectable } from '@angular/core';
import { MasterService } from './masterService';
import 'rxjs/add/operator/map';

@Injectable()
export class SalesSearchService {

	constructor(private masterService: MasterService) { }

	getSalesMonthly(BrandId: number, ProductID: number, LocationLevel: string, ParentLocationCode: string, DateFrom: string, DateTo: string) { return this.masterService.get("sales/search/monthly/" + BrandId + "/" + ProductID + "/" + LocationLevel + "/" + ParentLocationCode + "/" + DateFrom + "/" + DateTo); }

	getSalesNational(BrandId: number, ProductID: number,  DateFrom: string, DateTo: string) { return this.masterService.get("sales/search/national/" + BrandId + "/" + ProductID + "/" + DateFrom + "/" + DateTo); }

	getSalesNationalByProduct(BrandId: number, ProductID: number,  DateFrom: string, DateTo: string, ReportDataType: number) { return this.masterService.get("sales/search/national/product/individual/" + BrandId + "/" + ProductID + "/" + DateFrom + "/" + DateTo + "/" + ReportDataType); }

	getTopBrandWiseEmployeeSales(datefrom: string, dateto: string) { return this.masterService.get("brand/top/wise/mpo/performance/" + datefrom + "/" + dateto); }

	getProductWiseSalesTarget(EmployeeID: string, LocationID: string, LocationLevel: string) { return this.masterService.get("sales/product/location/wise/target/" + EmployeeID + "/" + LocationID + "/" + LocationLevel); }

	getAchievementWiseMPOSales(EmployeeCode: string, DateFrom: string, DateTo: string, AchievementStart: number, AchievementEnd: number) { return this.masterService.get("sales/achievement/wise/mpo/sales/" + EmployeeCode + "/" + DateFrom + "/" + DateTo + "/" + AchievementStart + "/" + AchievementEnd); }
	
	getAchievementWiseMPOReport(EmployeeCode: string, DateFrom: string, DateTo: string, AchievementStart: number, AchievementEnd: number) { return this.masterService.get("sales/achievement/wise/mpo/report/" + EmployeeCode + "/" + DateFrom + "/" + DateTo + "/" + AchievementStart + "/" + AchievementEnd); }
	
	getDailySearchStatus() { return this.masterService.get("sales/daily/status"); }

}