using System.Collections.Generic;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Sales;

namespace WebERPAPI.Data.Repository.Sales
{
    public interface IProductSalesRepositories
    {
        List<BrandWiseMonthlySalesValueAverageData> getBrandWiseMonthlySalesValueAverage(string LocationLevel, string ParentLocationCode, string ReportDate);

        List<ProductDailySalesQuantity> getProductDailySalesQuantity(string ProductID, string ReportDate);

        object getProductMonthlyAverageReport(string LocationLevel, string ParentLocationCode, string ReportDate, string BrandId);

        object getProductMonthlySalesValueAverageReport(string LocationLevel, string ParentLocationCode, string ReportDate);

        List<ProductWeeklyWiseValueReport> getProductWeeklyValueReport(string LocationLevel, string ParentLocationCode, string ReportDate);

        List<ProductWeeklyWiseReport> getProductWeeklyWiseReport(string LocationLevel, string ParentLocationCode, string ReportDate);

        List<ProductWiseMonthlySalesValueReport> getProductWiseMonthlySales(string LocationLevel, string ParentLocationCode, string ReportDate);

        List<ProductWiseMonthlySalesAverageData> getProductWiseMonthlySalesAverage(string LocationLevel, string LocationID, string LocationCode, string BrandID);

        List<ProductWiseWeeklySales> getProductWiseWeeklySales(string LocationLevel, string ParentLocationCode, string ReportDate);

        List<ProductWiseWeeklySalesReportData> getProductWiseWeeklySalesReport(string LocationLevel, string ParentLocationCode, string ReportDate);

        List<ProductWiseWeeklySalesValueReportData> getProductWiseWeeklySalesValueReport(string LocationLevel, string ParentLocationCode, string ReportDate);
    }
}