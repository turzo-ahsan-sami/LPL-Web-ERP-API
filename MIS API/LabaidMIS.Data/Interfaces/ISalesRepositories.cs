using LabaidMIS.Classes.Employee;
using LabaidMIS.Classes.Sales;
using System.Collections.Generic;

namespace LabaidMIS.Data.Repository.Sales
{
    public interface ISalesRepositories
    {
        List<AreaProductWiseTargetAchievement> getAreaProductWiseTargetAchievement(string ProductID, string RegionID, string StartDate, string EndDate);

        List<BrandWiseSalesAchievement> getBrandWiseSalesAchievement(string FromDate, string ToDate);

        List<BrandSalesTarget> getBrandWiseTargetSales(string StartDate, string EndDate);

        List<DepotDueDetails> getDepotDueDetails(string DepotID, string FromDate, string ToDate);

        List<DepotDueList> getDepotDueList(string DepotID, string FromDate, string ToDate);

        List<EmployeesLastThreeMonthSales> getEmployeeLastThreeMonthSales(string LocationName, string ParentLocationID);

        List<ChemistCreditDetails> getLocationWiseChemistCreditDetails(string LocationType, string LocationID);

        List<ChemistCreditSummary> getLocationWiseChemistCreditSummary(string LocationType, string LocationID);

        List<MonthlySalesComparisonForAllLocations> getMonthlySalesComparisonForAllLocations(string EmployeeID, string DateFrom, string DateTo);

        List<MonthlySalesComparisonReport> getMonthlySalesComparisonReport(string EmployeeID, string DateFrom, string DateTo);

        List<ProductEmployeeLocationSalesAchievement> getProductEmployeeAreaSalesAchievement(string EmployeeCode, string ProductId, string RegionID, string FromDate, string ToDate);

        List<ProductEmployeeLocationSalesAchievement> getProductEmployeeRegionSalesAchievement(string EmployeeCode, string ProductId, string ZoneId, string FromDate, string ToDate);

        List<ProductEmployeeLocationSalesAchievement> getProductEmployeeTerritorySalesAchievement(string EmployeeCode, string ProductId, string AreaID, string FromDate, string ToDate);

        List<ProductEmployeeWiseSalesAchievementReport> getProductEmployeeWiseSalesAchievement(int BrandId, string FromDate, string ToDate);

        List<ProductEmployeeLocationSalesAchievement> getProductEmployeeZoneSalesAchievement(string EmployeeCode, string ProductId, string FromDate, string ToDate);

        List<SalesLastTwoMonths> getProductLastTwoMonthSales();

        List<ProductWiseSalesTarget> getProductWiseSalesTarget(string StartDate, string EndDate);

        List<DepotDueDetails> getRegionDueDetails(string RegionID, string FromDate, string ToDate);

        List<RegionDueList> getRegionDueList(string RegionID, string FromDate, string ToDate);

        List<RegionProductWiseTargetAchievement> getRegionProductWiseTargetAchievement(string ProductID, string ZoneID, string EmployeeID, string StartDate, string EndDate);

        SalesGrowth getSalesGrowth(int yearno, int monthno);

        NationalSalesAverage getSalesNationalForecast();

        List<TerritoryProductWiseTargetAchievement> getTerritoryProductWiseAnalysis(string ProductID, string AreaID, string StartDate, string EndDate);

        List<TerritorySalesDifference> getTerritorySalesDifference();

        List<ZoneProductWiseTargetAchievement> getZoneProductWiseTargetAchievement(string ProductID, string StartDate, string EndDate);

        void processMonthlySalesComparisonReport(ref List<MonthlySalesComparisonReport> report, ref List<MonthlySalesComparisonForAllLocations> salesData, string LocationLevel);
    }
}