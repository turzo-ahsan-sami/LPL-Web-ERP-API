using System.Collections.Generic;
using WebERPAPI.DTO.SalesAnalysis;
using WebERPAPI.Data.Models.MIS;

namespace WebERPAPI.Data.Repository
{
    public interface IProductWiseSalesRepositories
    {
        List<ProductAnalysis> getBrandProducts(string BrandId);

        List<ProductDailySales> getProductDailySales(string BrandId);

        List<ProductLastThreeMonthReport> getProductLastThreeMonthReport(string BrandId);

        List<ProductWiseYearlyComparison> getSalesAnalysis(string BrandId);
    }
}