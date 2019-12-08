var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable } from '@angular/core';
import { MasterService } from './masterService';
import 'rxjs/add/operator/map';
let SalesReportService = class SalesReportService {
    constructor(masterService) {
        this.masterService = masterService;
    }
    getRegionWiseSales(FromDate, ToDate) { return this.masterService.get("/region/sales/" + FromDate + "/" + ToDate); }
    getBrandWiseSalesAnalysis() { return this.masterService.get("/brand/wise/sales/analysis"); }
    syncBrandWiseSalesAnalysis(userid) { return this.masterService.get("/brand/wise/sales/sync/" + userid); }
    getSyncInfo() { return this.masterService.get("/brand/wise/sales/sync/info"); }
    getProductMarketMonitoring() { return this.masterService.get("/product/market/monitoring"); }
    getPendingremittance() { return this.masterService.get("/sales/remittance/confirmation/pending"); }
    getremittanceApproved(FromDate, ToDate) { return this.masterService.get("/sales/remittance/confirmation/approved/" + FromDate + "/" + ToDate); }
    getremittanceDetails(depositId) { return this.masterService.get("/sales/remittance/confirmation/approved" + depositId); }
    approveRemittance(data, EmployeeID) {
        return this.masterService.post("/sales/remittance/confirmation/update", {
            data: data,
            EmployeeID: EmployeeID
        });
    }
    getRemittanceCollection() { return this.masterService.get("/sales/deposit/remittance/collection"); }
    getDeportTransitStatusPending() { return this.masterService.get("sales/depot/transit/status/pending"); }
    getDeportTransitTerritoryStatus(DepotID, DeliveryAssistantID) { return this.masterService.get("sales/depot/transit/territory/status/" + DepotID + "/" + DeliveryAssistantID); }
    getDepotTransitAllocationDetails(AllocationID) { return this.masterService.get("sales/depot/transit/allocation/details/" + AllocationID); }
    getZoneWiseSales(BrandID) { return this.masterService.get("product/wise/sales/analysis/" + BrandID); }
    getBrandWiseYearlySales() { return this.masterService.get("/brand/wise/yearly/sales"); }
    getBrandWiseYearlySalesDetails(BrandID, LocationLevel, LocationID) { return this.masterService.get("/brand/wise/yearly/sales/details/" + BrandID + "/" + LocationLevel + "/" + LocationID); }
    /////////////////	PRODUCT EMPLOYEE WISE SALES ANALYSIS REPORT START	////////////////////////
    getBrandList(FromDate, ToDate) {
        this.fromDate = FromDate;
        this.toDate = ToDate;
        return this.masterService.get("sales/brand/wise/target/sales" + "/" + this.fromDate + "/" + this.toDate);
    }
    getProductDetails(_brandName) {
        this.BrandName = _brandName;
        return this.masterService.get("sales/product/wise/target/sales" + "/" + this.fromDate + "/" + this.toDate);
    }
    setBrandName() {
        return this.BrandName;
    }
    getZones(_productid, _productname) {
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
    getRegions(productid, zoneid, employeeid) {
        this.ZoneID = zoneid;
        this.EmployeeID = employeeid;
        this.ProductID = productid;
        return this.masterService.get("sales/region/wise/target/achievement" + "/" + this.ProductID + "/" + this.ZoneID + "/" + this.EmployeeID + "/" + this.fromDate + "/" + this.toDate);
    }
    setZoneID() {
        return this.ZoneID;
    }
    getArea(_regionID) {
        this.RegionID = _regionID;
        return this.masterService.get("sales/area/wise/target/achievement" + "/" + this.ProductID + "/" + this.RegionID + "/" + this.fromDate + "/" + this.toDate);
    }
    setRegionID() {
        return this.RegionID;
    }
    getTerritory(_areaID) {
        this.AreaID = _areaID;
        return this.masterService.get("sales/territory/wise/target/achievement" + "/" + this.ProductID + "/" + this.AreaID + "/" + this.fromDate + "/" + this.toDate);
    }
};
SalesReportService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [MasterService])
], SalesReportService);
export { SalesReportService };
//# sourceMappingURL=salesReport.service.js.map