using System;
using System.Collections.Generic;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Sales;
using WebERPAPI.DTO.SalesAnalysis;

namespace WebERPAPI.Data.Repository
{
    public interface IBrandRepositories
    {
        List<BrandProducts> getAllBrandProductList();

        List<BrandProductsTarget> getAllBrandProductTarget();

        List<ProductSalesDetails> getAllProductSalesDetails();

        List<BrandAndCurrentSales> getBrandAndCurrentSales();

        List<Brand> getBrandList();

        BrandProducts getBrandProductDetails(int ProductID);

        List<BrandTopSelling> getBrandTopSelling(int TopNumber);

        List<BrandDailySales> getBrandWiseDailySales(DateTime InvoiceDate);

        List<BrandWiseZonalRankDetails> getBrandWiseZonalRankDetails(string BrandID);
    }
}