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
let SalesService = class SalesService {
    constructor(masterService) {
        this.masterService = masterService;
    }
    getDepotsDue(depotid, fromdate, todate) {
        return this.masterService.get("sales/depot/due/list/" + depotid + "/" + fromdate + "/" + todate);
    }
    getRegionsDue(regionid, fromdate, todate) {
        return this.masterService.get("sales/region/due/list/" + regionid + "/" + fromdate + "/" + todate);
    }
    getDepotsDueDetails(depotid, fromdate, todate) {
        return this.masterService.get("sales/depot/due/details/" + depotid + "/" + fromdate + "/" + todate);
    }
    getRegionsDueDetails(regionid, fromdate, todate) {
        return this.masterService.get("sales/region/due/details/" + regionid + "/" + fromdate + "/" + todate);
    }
    getBrandSalesAchievement(FromDate, ToDate) {
        return this.masterService.get("product/employee/sales/brand/" + FromDate + "/" + ToDate);
    }
    getProductEmployeeWiseSalesAchievement(BrandId, FromDate, ToDate) {
        return this.masterService.get("product/employee/sales/product/" + BrandId + "/" + FromDate + "/" + ToDate);
    }
    getProductEmployeeZoneSalesAchievement(EmployeeCode, ProductId, FromDate, ToDate) {
        return this.masterService.get("product/employee/sales/zone/" + EmployeeCode + "/" + ProductId + "/" + FromDate + "/" + ToDate);
    }
    getProductEmployeeRegionSalesAchievement(EmployeeCode, ProductId, ZoneID, FromDate, ToDate) {
        return this.masterService.get("product/employee/sales/region/" + EmployeeCode + "/" + ProductId + "/" + ZoneID + "/" + FromDate + "/" + ToDate);
    }
    getProductEmployeeAreaSalesAchievement(EmployeeCode, ProductId, RegionID, FromDate, ToDate) {
        return this.masterService.get("product/employee/sales/area/" + EmployeeCode + "/" + ProductId + "/" + RegionID + "/" + FromDate + "/" + ToDate);
    }
    getProductEmployeeTerritorySalesAchievement(EmployeeCode, ProductId, TerritoryId, FromDate, ToDate) {
        return this.masterService.get("product/employee/sales/territory/" + EmployeeCode + "/" + ProductId + "/" + TerritoryId + "/" + FromDate + "/" + ToDate);
    }
    // Chemist Credit Summary : Zone > Region > Area > Territory
    loadZoneWiseCreditSummary(zoneid) {
        return this.masterService.get("sales/chemist/credit/summary/zone/" + zoneid);
    }
    loadRegionWiseCreditSummary(zoneid) {
        return this.masterService.get("sales/chemist/credit/summary/region/" + zoneid);
    }
    loadAreaWiseCreditSummary(regionID) {
        return this.masterService.get("sales/chemist/credit/summary/area/" + regionID);
    }
    loadTerritoryWiseCreditSummary(areaID) {
        return this.masterService.get("sales/chemist/credit/summary/territory/" + areaID);
    }
    loadTerritoryWiseChemistDetails(territoryid) {
        return this.masterService.get("sales/chemist/credit/details/territory/" + territoryid);
    }
    loadDailySalesAnalysis(SalesDate, LocationLevel, LocationID) {
        return this.masterService.get("sales/daily/analysis/" + SalesDate + "/" + LocationLevel + "/" + LocationID);
    }
    loadDailySalesForLocations(SalesDate, EmployeeCode) {
        return this.masterService.get("daily/sales/for/all/location/" + SalesDate + "/" + EmployeeCode);
    }
    getChemistList(LocationCode) {
        return this.masterService.get("location/chemist/list/" + LocationCode);
    }
    // Sales Due Report
    getDueList(employeeID, locationlevel, fromdate, todate) {
        return this.masterService.get("sales/" + locationlevel + "/due/list/0" + "/" + fromdate + "/" + todate);
    }
    getDueDetails(locationlevel, locationid, fromdate, todate) {
        return this.masterService.get("sales/" + locationlevel + "/due/details/" + "/" + locationid + "/" + fromdate + "/" + todate);
    }
    getDepotDueSummary(fromdate, todate) {
        return this.masterService.get("sales/depot/due/summary/report/" + fromdate + "/" + todate);
    }
    getRegionDueSummary(fromdate, todate) {
        return this.masterService.get("sales/region/due/summary/report/" + fromdate + "/" + todate);
    }
    getLabaidSalesDue(fromdate, todate) {
        return this.masterService.get("sales/labaid/due/summary/report/" + fromdate + "/" + todate);
    }
    // Monthly sales comparison
    getMonthlySalesComparisonData(employeeid, fromdate, todate) {
        return this.masterService.get("sales/monthly/comparison/" + employeeid + "/" + fromdate + "/" + todate);
    }
    setYearEndSale(yearendsale) {
        this.YearEndSale = yearendsale;
    }
    getYearEndSale() {
        return this.YearEndSale;
    }
    // product wise weekly sales
    getProductWeeklySales(LocationLevel, ParentLocationCode, SelectedDate) {
        return this.masterService.get("sales/product/weekly/wise/report/" + LocationLevel + "/" + ParentLocationCode + "/" + SelectedDate);
    }
    getSalesLocationList(locationlevel, parentlocationcode) {
        if (parentlocationcode == "")
            parentlocationcode = "0";
        return this.masterService.get("/location/list/" + locationlevel + "/" + parentlocationcode);
    }
    getProductDailyNationalSales(ProductID, ReportDate) {
        return this.masterService.get("sales/product/daily/details/" + ProductID + "/" + ReportDate);
    }
    getProductMonthlyQuantityAverage(LocationLevel, ParentLocationCode) {
        return this.masterService.get("sales/product/monthly/quantity/average/report/" + LocationLevel + "/" + ParentLocationCode);
    }
    getProductMonthlyValueAverage(LocationLevel, ParentLocationCode) {
        return this.masterService.get("sales/product/monthly/value/average/report/" + LocationLevel + "/" + ParentLocationCode);
    }
    getProductMonthlyQuantityDetails(BrandID, LocationLevel, ParentLocationCode) {
        return this.masterService.get("sales/product/monthly/value/report/quantity/details/" + LocationLevel + "/" + ParentLocationCode + "/" + BrandID);
    }
    getProductWeeklySalesValue(LocationLevel, ParentLocationCode, SelectedDate) {
        return this.masterService.get("sales/product/weekly/value/report/" + LocationLevel + "/" + ParentLocationCode + "/" + SelectedDate);
    }
    getTopBrandWiseZonalSales() { return this.masterService.get("brand/top/wise/zonal/growth"); }
    getEmployeeSalesShortDetails(EmployeeCode) { return this.masterService.get("sales/employee/sales/short/details/" + EmployeeCode); }
    getEmployeeSalesSummary(EmployeeCode) { return this.masterService.get("sales/employee/sales/summary/" + EmployeeCode); }
    getSalesDueReport(locationlevel, parentloctioncode) { return this.masterService.get("sales/due/" + locationlevel + "/" + parentloctioncode); }
    // Conference Proposal Form
    getPendingConferenceProposalList(EmployeeCode) { return this.masterService.get("sales/conference/proposal/list/" + EmployeeCode + '/0'); }
    getApprovedConferenceProposalList(EmployeeCode) { return this.masterService.get("sales/conference/proposal/list/" + EmployeeCode + '/1'); }
    saveConferenceProposal(CPCode, proposalForm, CreatedByID) {
        return this.masterService.post("sales/conference/proposal/save", {
            CPCode: CPCode,
            TypeOfCP: proposalForm.formType,
            EmployeeID: proposalForm.MPOID,
            MPOID: proposalForm.TerritoryCode,
            InstituteName: proposalForm.InstituteName,
            VenueName: proposalForm.Venue,
            ConferenceDate: proposalForm.ProposedConferenceDate,
            ConferenceTopics: proposalForm.ConferenceTopics,
            ExpectedOutcome: proposalForm.ExpectedOutcome,
            PCOrRPMPerticipants: proposalForm.PCOrRPMPerticipants,
            DoctorCumChemistPerticipants: proposalForm.DoctorCumChemistPerticipants,
            TotalParticipantDoctors: proposalForm.TotalParticipantDoctors,
            InHousePerticipants: proposalForm.InHousePerticipants,
            VenueCharge: proposalForm.VenueCharge,
            PerPersonFoodCharge: proposalForm.FoodCharge,
            OtherCharge: proposalForm.MiscellaneousCharge,
            OtherChargeName: proposalForm.MiscellaneousChargeName,
            IsPresentationSlideRequired: proposalForm.PresentationSlidesRequired,
            HasGiftItem: proposalForm.GiftItemRequired,
            HasPrintedMaterials: proposalForm.PrintedMaterialsRequired,
            CreatedByID: CreatedByID
        });
    }
    deleteConferenceProposal(CPCode, EmployeeID) { return this.masterService.delete("sales/conference/proposal/delete/" + CPCode + "/" + EmployeeID); }
    approveConferenceProposal(CPCode, EmployeeID, SalesLocationLevel) {
        return this.masterService.post("sales/conference/proposal/approve/", {
            CPCode: CPCode,
            EmployeeID: EmployeeID,
            SalesLocationLevel: SalesLocationLevel
        });
    }
    getDepotCollection(fromDate, toDate) { return this.masterService.get("sales/depot/collection/" + fromDate + "/" + toDate); }
    // Doctor Territory Map
    getDoctorTerritoryMap(EmployeeCode) { return this.masterService.get("sales/territory/doctor/list/" + EmployeeCode); }
    getUnassignedDoctorList(TerritoryID) { return this.masterService.get("sales/unassigned/doctor/list/" + TerritoryID); }
    getDoctorsBySearch(SearchText) { return this.masterService.get("sales/doctor/search/" + SearchText); }
    deleteDoctorFromTerritory(TerritoryID, DoctorID, EmployeeID) { return this.masterService.delete("sales/delete/doctor/territory/" + TerritoryID + "/" + DoctorID + "/" + EmployeeID); }
    updateDoctorinTerritory(DoctorID, TerritoryID, EmployeeID) {
        return this.masterService.put("sales/map/doctor/territory", {
            DoctorID: DoctorID,
            TerritoryID: TerritoryID,
            EmployeeID: EmployeeID
        });
    }
};
SalesService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [MasterService])
], SalesService);
export { SalesService };
//# sourceMappingURL=Sales.service.js.map