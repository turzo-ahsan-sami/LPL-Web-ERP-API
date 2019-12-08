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
let SalesAnalysisService = class SalesAnalysisService {
    constructor(masterService) {
        this.masterService = masterService;
    }
    getOperationalAreaSales(dateFrom, dateTo) { return this.masterService.get("/employee/wise/sales/oa/" + dateFrom + "/" + dateTo); }
    getEmployeePrivilegeLocation(userid) { return this.masterService.get("/employee/wise/sales/privilege/" + userid); }
    getOperationalAreaAchievement(dateFrom, dateTo) {
        return this.masterService.get("/employee/achievement/wise/sales/oa/" + dateFrom + "/" + dateTo);
    }
    getDailyDepotSalesClosing() { return this.masterService.get("/depot/sales/closing"); }
    getEmployeeLocationWiseSales(EmployeeCode, LocationLevel, LocationID, DateFrom, DateTo) {
        return this.masterService.get("employee/wise/sales/" + EmployeeCode + "/" + LocationLevel.trim() + "/" + LocationID.trim() + "/" + DateFrom + "/" + DateTo);
    }
    getSalesNationalForecast() { return this.masterService.get("sales/national/forecast"); }
    getMPOSalesPerformance() { return this.masterService.get("sales/mpos/performance"); }
    // Territory Market Map
    getEmployeeWiseMarketReport(EmployeeCode, LocationLevel, LocationID) {
        return this.masterService.get("employee/wise/market/total/" + EmployeeCode.trim() + "/" + LocationLevel.trim() + "/" + LocationID.trim());
    }
    getEmployeeWiseMarketList(EmployeeCode, LocationLevel, LocationID) {
        return this.masterService.get("employee/wise/market/list/" + EmployeeCode.trim() + "/" + LocationLevel.trim() + "/" + LocationID.trim());
    }
    getTerritoryWiseMarketList(TerritoryID) { return this.masterService.get("sales/market/territory/list/" + TerritoryID); }
    deleteMarketInTerritory(ID, EmployeeCode) { return this.masterService.delete("sales/market/territory/remove/" + ID + "/" + EmployeeCode); }
    approveSalesMarket(ID, EmployeeCode) { return this.masterService.post("sales/market/approve", { ID: ID, EmployeeCode: EmployeeCode }); }
    approveAllSalesMarket(Code, EmployeeCode) { return this.masterService.post("sales/market/all/approve", { Code: Code, EmployeeCode: EmployeeCode }); }
    saveSalesMarketInTerritory(ID, MarketName, TerritoryID, EmployeeID) {
        return this.masterService.post("sales/market/territory/save", {
            ID: ID,
            MarketName: MarketName,
            TerritoryID: TerritoryID,
            EmployeeID: EmployeeID
        });
    }
};
SalesAnalysisService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [MasterService])
], SalesAnalysisService);
export { SalesAnalysisService };
//# sourceMappingURL=salesAnalysis.service.js.map