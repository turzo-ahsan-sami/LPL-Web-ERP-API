using LabaidMIS.Classes;
using LabaidMIS.Classes.Sales;
using LabaidMIS.Classes.SalesAnalysis;
using LabaidMIS.Data.Models.MIS;
using System.Collections.Generic;

namespace LabaidMIS.Data.Repository.Sales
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