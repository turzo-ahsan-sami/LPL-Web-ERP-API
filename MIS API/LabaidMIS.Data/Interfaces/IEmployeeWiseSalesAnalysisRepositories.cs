using LabaidMIS.Classes.SalesAnalysis;
using System.Collections.Generic;

namespace LabaidMIS.Data.Repository.SalesReportRepos
{
    public interface IEmployeeWiseSalesAnalysisRepositories
    {
        List<EmployeeSalesAnalysisAchievementDetails> getEmployeeAchievementDetails(int oaid, int zoneid, int AchievementValue, string DateFrom, string DateTo);

        EmployeeAssignedLocation getEmployeeAssignedLocation(string UserID);

        List<EmployeeSalesAnalysisAchievement> getEmployeeMPOAchievementList(int YearNo, int MonthNo);

        List<EmployeeProductSalesSummary> getEmployeeProductSalesSummary(int TerritoryID, string DateFrom, string DateTo);

        List<EmployeeSalesAnalysisZoneAchievement> getEmployeeZoneAchievementDetails(int oaid, int AchievementValue, string DateFrom, string DateTo);

        List<EmployeeSalesAnalysis> getSalesAnalysisArea(string RegionID, string employeeid, string DateFrom, string DateTo);

        List<EmployeeSalesAnalysis> getSalesAnalysisOperationalArea(string DateFrom, string DateTo);

        List<EmployeeSalesAnalysis> getSalesAnalysisRegion(string ZoneId, string employeeid, string DateFrom, string DateTo);

        List<EmployeeSalesAnalysis> getSalesAnalysisTerritory(string AreaID, string DateFrom, string DateTo);

        List<EmployeeSalesAnalysis> getSalesAnalysisZone(string oaid, string employeeid, string DateFrom, string DateTo);

        List<TerritoryProductTargetQuantity> getTerritoryProductTargetQuantity(int TerritoryID, string DateFrom);
    }
}