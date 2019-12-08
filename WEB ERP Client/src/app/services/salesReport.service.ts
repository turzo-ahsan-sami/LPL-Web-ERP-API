import { Injectable } from '@angular/core';
import { MasterService } from './masterService';
import 'rxjs/add/operator/map';


@Injectable()
export class SalesReportService {

	fromDate: string;
	toDate: string;
	BrandName: string;
	ProductID: string;
	ZoneID: string;
	RegionID: string;
	AreaID: string;
	ProductName: string;
	EmployeeID: string;

	constructor(private masterService: MasterService) { }

	getRegionWiseSales(FromDate: string, ToDate: string) { return this.masterService.get("/region/sales/" + FromDate + "/" + ToDate); }

	getBrandWiseSalesAnalysis() { return this.masterService.get("/brand/wise/sales/analysis"); }

	syncBrandWiseSalesAnalysis(userid) { return this.masterService.get("/brand/wise/sales/sync/" + userid); }

	getSyncInfo() { return this.masterService.get("/brand/wise/sales/sync/info"); }

	getProductMarketMonitoring() { return this.masterService.get("/product/market/monitoring"); }

	getPendingremittance() { return this.masterService.get("/sales/remittance/confirmation/pending"); }

	getremittanceApproved(FromDate: string, ToDate: string) { return this.masterService.get("/sales/remittance/confirmation/approved/" + FromDate + "/" + ToDate); }

	getremittanceDetails(depositId) { return this.masterService.get("/sales/remittance/confirmation/approved" + depositId); }

	approveRemittance(data: string, EmployeeID: string) {	
		return this.masterService.post("/sales/remittance/confirmation/update", {
			data: data,
			EmployeeID: EmployeeID});
	}

	getRemittanceCollection() { return this.masterService.get("/sales/deposit/remittance/collection"); }

	getDeportTransitStatusPending(){ return this.masterService.get("sales/depot/transit/status/pending"); }

	getDeportTransitTerritoryStatus(DepotID: string, DeliveryAssistantID: string) { return this.masterService.get("sales/depot/transit/territory/status/" + DepotID + "/" + DeliveryAssistantID); }

	getDepotTransitAllocationDetails(AllocationID: string) { return this.masterService.get("sales/depot/transit/allocation/details/" + AllocationID); }

	getZoneWiseSales(BrandID: string) { return this.masterService.get("product/wise/sales/analysis/" + BrandID); }

	getBrandWiseYearlySales() { return this.masterService.get("/brand/wise/yearly/sales"); }
	
	getBrandWiseYearlySalesDetails(BrandID: string, LocationLevel: string, LocationID: string) { return this.masterService.get("/brand/wise/yearly/sales/details/" + BrandID + "/" + LocationLevel + "/" + LocationID); }



	/////////////////	PRODUCT EMPLOYEE WISE SALES ANALYSIS REPORT START	////////////////////////

	getBrandList(FromDate: string, ToDate: string) {
		this.fromDate = FromDate;
		this.toDate = ToDate;
		return this.masterService.get("sales/brand/wise/target/sales" + "/" + this.fromDate + "/" + this.toDate);
	}


	getProductDetails(_brandName: string) {
		this.BrandName = _brandName;
		return this.masterService.get("sales/product/wise/target/sales" + "/" + this.fromDate + "/" + this.toDate);
	}

	setBrandName() {
		return this.BrandName;
	}

	getZones(_productid: string, _productname: string) {
		this.ProductID = _productid;
		this.ProductName = _productname;
		return this.masterService.get("sales/zone/wise/target/achievement" + "/" + this.ProductID + "/" + this.fromDate + "/" + this.toDate);
	}

	setProductID() {
		return this.ProductID;
	}
	setProductName() {
		return this.ProductName;
	}


	getRegions(productid: string, zoneid: string, employeeid: string) {
		this.ZoneID = zoneid;
		this.EmployeeID = employeeid;
		this.ProductID = productid;
		return this.masterService.get("sales/region/wise/target/achievement" + "/" + this.ProductID + "/" + this.ZoneID + "/" + this.EmployeeID + "/" + this.fromDate + "/" + this.toDate);
	}

	setZoneID() {
		return this.ZoneID;
	}

	getArea(_regionID: string) {
		this.RegionID = _regionID;		
		return this.masterService.get("sales/area/wise/target/achievement" + "/" + this.ProductID + "/" + this.RegionID + "/" + this.fromDate + "/" + this.toDate);
	}

	setRegionID() {
		return this.RegionID;
	}

	getTerritory(_areaID: string) {
		this.AreaID = _areaID;		
		return this.masterService.get("sales/territory/wise/target/achievement" + "/" + this.ProductID + "/" + this.AreaID + "/" + this.fromDate + "/" + this.toDate);
	}


	
}