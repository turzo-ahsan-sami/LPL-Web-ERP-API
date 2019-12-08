import { Injectable } from '@angular/core';
import { MasterService } from './masterService';


@Injectable()

export class SalesService {

	constructor(private masterService: MasterService) { }


	YearEndSale: any;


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



	getBrandSalesAchievement(FromDate: string, ToDate: string) {
		return this.masterService.get("product/employee/sales/brand/" + FromDate + "/" + ToDate);
	}


	getProductEmployeeWiseSalesAchievement(BrandId: string, FromDate: string, ToDate: string) {
		return this.masterService.get("product/employee/sales/product/" + BrandId + "/" + FromDate + "/" + ToDate);
	}

	getProductEmployeeZoneSalesAchievement(EmployeeCode: string, ProductId: string, FromDate: string, ToDate: string) {
		return this.masterService.get("product/employee/sales/zone/" + EmployeeCode + "/" + ProductId + "/" + FromDate + "/" + ToDate);
	}

	getProductEmployeeRegionSalesAchievement(EmployeeCode: string, ProductId: string, ZoneID: string, FromDate: string, ToDate: string) {
		return this.masterService.get("product/employee/sales/region/" + EmployeeCode + "/" + ProductId + "/" + ZoneID + "/" + FromDate + "/" + ToDate);
	}


	getProductEmployeeAreaSalesAchievement(EmployeeCode: string, ProductId: string, RegionID: string, FromDate: string, ToDate: string) {
		return this.masterService.get("product/employee/sales/area/" + EmployeeCode + "/" + ProductId + "/" + RegionID + "/" + FromDate + "/" + ToDate);
	}


	getProductEmployeeTerritorySalesAchievement(EmployeeCode: string, ProductId: string, TerritoryId: string, FromDate: string, ToDate: string) {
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



	loadDailySalesAnalysis(SalesDate: string, LocationLevel: string, LocationID: string) {
		return this.masterService.get("sales/daily/analysis/" + SalesDate + "/" + LocationLevel + "/" + LocationID);

	}

	loadDailySalesForLocations(SalesDate: string, EmployeeCode: string) {
		return this.masterService.get("daily/sales/for/all/location/" + SalesDate + "/" + EmployeeCode);
	}


	getChemistList(LocationCode: string) {
		return this.masterService.get("location/chemist/list/" + LocationCode);
	}


	// Sales Due Report

	getDueList(employeeID, locationlevel, fromdate, todate) {
		return this.masterService.get("sales/" + locationlevel + "/due/list/0" + "/" + fromdate + "/" + todate);
	}

	getDueDetails(locationlevel, locationid, fromdate, todate) {
		return this.masterService.get("sales/" + locationlevel + "/due/details/" + "/" + locationid + "/" + fromdate + "/" + todate);
	}
	


	getDepotDueSummary(fromdate: string, todate: string) {
		return this.masterService.get("sales/depot/due/summary/report/"+ fromdate + "/" + todate);
	}
	
	getRegionDueSummary(fromdate: string, todate: string) {
		return this.masterService.get("sales/region/due/summary/report/"+ fromdate + "/" + todate);
	}
	
	getLabaidSalesDue(fromdate: string, todate: string) {
		return this.masterService.get("sales/labaid/due/summary/report/"+ fromdate + "/" + todate);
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

	getProductWeeklySales(LocationLevel: string, ParentLocationCode: string, SelectedDate: string) {
		return this.masterService.get("sales/product/weekly/wise/report/" + LocationLevel + "/" + ParentLocationCode + "/" + SelectedDate);
	}


	getSalesLocationList(locationlevel: string, parentlocationcode: string) {
		if(parentlocationcode=="") parentlocationcode = "0";		
		return this.masterService.get("/location/list/" + locationlevel + "/" + parentlocationcode);
	}


	getProductDailyNationalSales(ProductID: string, ReportDate: string) {		
		return this.masterService.get("sales/product/daily/details/" + ProductID + "/" + ReportDate);
	}


	getProductMonthlyQuantityAverage(LocationLevel: string, ParentLocationCode: string) {
		return this.masterService.get("sales/product/monthly/quantity/average/report/" + LocationLevel + "/" + ParentLocationCode);
	}


	getProductMonthlyValueAverage(LocationLevel: string, ParentLocationCode: string) {		
		return this.masterService.get("sales/product/monthly/value/average/report/" + LocationLevel + "/" + ParentLocationCode);
	}


	getProductMonthlyQuantityDetails(BrandID: string, LocationLevel: string, ParentLocationCode: string) {		
		return this.masterService.get("sales/product/monthly/value/report/quantity/details/" + LocationLevel + "/" + ParentLocationCode + "/" + BrandID);
	}


	getProductWeeklySalesValue(LocationLevel: string, ParentLocationCode: string, SelectedDate: string) {
		return this.masterService.get("sales/product/weekly/value/report/" + LocationLevel + "/" + ParentLocationCode + "/" + SelectedDate);
	}

 
	getTopBrandWiseZonalSales() { return this.masterService.get("brand/top/wise/zonal/growth"); }
	
	getEmployeeSalesShortDetails(EmployeeCode: string) { return this.masterService.get("sales/employee/sales/short/details/" + EmployeeCode); }
	
	getEmployeeSalesSummary(EmployeeCode: string) {	return this.masterService.get("sales/employee/sales/summary/" + EmployeeCode);	}

	getSalesDueReport(locationlevel: string, parentloctioncode: string) { return this.masterService.get("sales/due/" + locationlevel + "/" + parentloctioncode); }



	// Conference Proposal Form

	getPendingConferenceProposalList(EmployeeCode: string){ return this.masterService.get("sales/conference/proposal/list/" + EmployeeCode + '/0'); }
	
	getApprovedConferenceProposalList(EmployeeCode: string){ return this.masterService.get("sales/conference/proposal/list/" + EmployeeCode + '/1'); }

	saveConferenceProposal(CPCode: string, proposalForm: any, CreatedByID: string){
		return this.masterService.post("sales/conference/proposal/save",{
			CPCode: CPCode,
			TypeOfCP : proposalForm.formType,
			EmployeeID : proposalForm.MPOID,
			MPOID : proposalForm.TerritoryCode,
			InstituteName : proposalForm.InstituteName,
			VenueName : proposalForm.Venue,
			ConferenceDate : proposalForm.ProposedConferenceDate,
			ConferenceTopics : proposalForm.ConferenceTopics,
			ExpectedOutcome : proposalForm.ExpectedOutcome,
			PCOrRPMPerticipants : proposalForm.PCOrRPMPerticipants,
			DoctorCumChemistPerticipants : proposalForm.DoctorCumChemistPerticipants,
			TotalParticipantDoctors : proposalForm.TotalParticipantDoctors,
			InHousePerticipants : proposalForm.InHousePerticipants,			
			VenueCharge : proposalForm.VenueCharge,
			PerPersonFoodCharge : proposalForm.FoodCharge,
			OtherCharge : proposalForm.MiscellaneousCharge,
			OtherChargeName : proposalForm.MiscellaneousChargeName,
			IsPresentationSlideRequired : proposalForm.PresentationSlidesRequired,
			HasGiftItem : proposalForm.GiftItemRequired,
			HasPrintedMaterials : proposalForm.PrintedMaterialsRequired,
			CreatedByID : CreatedByID
		});
	}

	deleteConferenceProposal(CPCode: string, EmployeeID: string){ return this.masterService.delete("sales/conference/proposal/delete/" + CPCode + "/" + EmployeeID); }


	approveConferenceProposal(CPCode: string, EmployeeID: string, SalesLocationLevel: string){ 
		return this.masterService.post("sales/conference/proposal/approve/", {
			CPCode : CPCode, 
			EmployeeID  : EmployeeID,
			SalesLocationLevel : SalesLocationLevel
		}); 
	}




	getDepotCollection(fromDate: string, toDate: string){ return this.masterService.get("sales/depot/collection/" + fromDate + "/" + toDate) }



	// Doctor Territory Map

	getDoctorTerritoryMap(EmployeeCode: string){ return this.masterService.get("sales/territory/doctor/list/" + EmployeeCode); }
	
	getUnassignedDoctorList(TerritoryID: string){ return this.masterService.get("sales/unassigned/doctor/list/" + TerritoryID); }
	
	getDoctorsBySearch(SearchText: string){ return this.masterService.get("sales/doctor/search/" + SearchText); }

	deleteDoctorFromTerritory(TerritoryID: string, DoctorID: string, EmployeeID: string){ return this.masterService.delete("sales/delete/doctor/territory/" + TerritoryID + "/" + DoctorID + "/" + EmployeeID); }

	updateDoctorinTerritory(DoctorID: string, TerritoryID: string, EmployeeID: string){ 
		return this.masterService.put("sales/map/doctor/territory", {
			DoctorID : DoctorID, 
			TerritoryID : TerritoryID, 
			EmployeeID  : EmployeeID
		}); 
	}
} 