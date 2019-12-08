using LabaidMIS.Classes.SalesAnalysis;
using LabaidMIS.Data.Models.MIS;
using System.Collections.Generic;

namespace LabaidMIS.Data.Repository
{
    public interface IProductWiseSalesRepositories
    {
        List<ProductAnalysis> getBrandProducts(string BrandId);

        List<ProductDailySales> getProductDailySales(string BrandId);

        List<ProductLastThreeMonthReport> getProductLastThreeMonthReport(string BrandId);

        List<ProductWiseYearlyComparison> getSalesAnalysis(string BrandId);
    }
}