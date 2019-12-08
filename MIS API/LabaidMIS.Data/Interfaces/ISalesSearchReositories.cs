using LabaidMIS.Classes.Sales;
using System.Collections.Generic;

namespace LabaidMIS.Data.Repository.Sales
{
    public interface ISalesSearchReositories
    {
        List<AchievementWiseMPOSales> getAchievementWiseMPOSales(string EmployeeCode, string DateFrom, string DateTo, int AchievementStart, int AchievementEnd);

        List<AchievementWiseMPOSalesReport> getAchievementWiseMPOSalesReport(string EmployeeCode, string DateFrom, string DateTo, int AchievementStart, int AchievementEnd);

        List<AllBrandSalesReportMonthlyData> getAllBrandSalesReportMonthly(string LocationLevel, string ParentLocationCode, int Year, int Month);

        List<SalesReportMonthlyData> getBrandSalesReportMonthly(int BrandID, string LocationLevel, string ParentLocationCode, int Year, int Month);

        List<DailySalesStatus> getDailySalesStatus();

        List<SalesReportDepotMonthly> getSalesReportDepotMonthly(int BrandID, int ProductID, string DateFrom, string DateTo);

        List<SalesReportMonthlyData> getSalesReportMonthly(int BrandID, int ProductID, string LocationLevel, string ParentLocationCode, string DateFrom, string DateTo);

        List<LocationWiseSalesTargetReport> getSalesTargetReport(string EmployeeID, string LocationID, string LocationLevel);
    }
}