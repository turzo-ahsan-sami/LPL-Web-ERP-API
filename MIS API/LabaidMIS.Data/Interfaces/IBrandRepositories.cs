using LabaidMIS.Classes;
using LabaidMIS.Classes.Sales;
using LabaidMIS.Classes.SalesAnalysis;
using System;
using System.Collections.Generic;

namespace LabaidMIS.Data.Repository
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