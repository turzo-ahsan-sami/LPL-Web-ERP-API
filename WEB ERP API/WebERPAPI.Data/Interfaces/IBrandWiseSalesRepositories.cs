using System.Collections.Generic;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Sales;
using WebERPAPI.DTO.SalesAnalysis;
using WebERPAPI.Data.Models.MIS;

namespace WebERPAPI.Data.Repository.Sales
{
    public interface IBrandWiseSalesRepositories
    {
        List<BrandWiseSalesTotal> getBrandSalesTotal();

        List<LastMonthBrandSales> getBrandWiseMonthlySales(int YearNo, int MonthNo);

        List<BrandWiseMPOSales> getBrandWiseMPOSales(string DateFrom, string DateTo);

        List<BrandWiseYearlyLocationSales> getBrandWiseYearlyLocationSales(string BrandID, string LocationLevel, string LocationID);

        List<BrandWiseYearlyProductDailySales> getBrandWiseYearlyProductDailySales(string BrandID);

        List<BrandWiseYearlyProductSales> getBrandWiseYearlyProductSales(string BrandID);

        List<BrandWiseYearlySales> getBrandWiseYearlySales();

        List<BrandWiseZonalSales> getBrandWiseZonalSales(string BrandID);

        List<BrandWiseYearlyComparison> getSalesAnalysis();

        syncInfo getSyncInfo();

        bool syncBrandWiseSalesAnalysis(string UserId);
    }
}