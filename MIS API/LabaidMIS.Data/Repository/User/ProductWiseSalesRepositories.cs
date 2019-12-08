using LabaidMIS.Classes.SalesAnalysis;
using LabaidMIS.Data.Models.MIS;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;

namespace LabaidMIS.Data.Repository
{
    public class ProductWiseSalesRepositories : IProductWiseSalesRepositories
    {
        public Exception error = new Exception();

        public List<ProductWiseYearlyComparison> getSalesAnalysis(string BrandId)
        {
            try
            {
                var brandid = new SqlParameter("@BrandID", BrandId);

                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<ProductWiseYearlyComparison>("getProductWiseYearlyComparison @BrandID", brandid).ToList<ProductWiseYearlyComparison>();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ProductAnalysis> getBrandProducts(string BrandId)
        {
            try
            {
                var brandid = new SqlParameter("@BrandID", BrandId);

                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<ProductAnalysis>("getBrandProductList @BrandID", brandid).ToList<ProductAnalysis>();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ProductDailySales> getProductDailySales(string BrandId)
        {
            try
            {
                var brandid = new SqlParameter("@BrandID", BrandId);

                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<ProductDailySales>("getProductDailySales @BrandID", brandid).ToList<ProductDailySales>();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ProductLastThreeMonthReport> getProductLastThreeMonthReport(string BrandId)
        {
            try
            {
                var brandid = new SqlParameter("@BrandID", BrandId);

                List<ProductLastThreeMonthReport> pList = new List<ProductLastThreeMonthReport>();
                List<ProductSalesLastThreeMonths> data = new List<ProductSalesLastThreeMonths>();

                var products = getBrandProducts(BrandId);

                using (MISEntities db = new MISEntities())
                {
                    data = db.Database.SqlQuery<ProductSalesLastThreeMonths>("getProductSalesSummaryForLastThreeMonths @BrandID", brandid).ToList();
                }

                foreach (var product in products)
                {
                    var sales = data.Where(p => p.ProductId == product.ProductID);

                    foreach (var sale in sales)
                    {
                        ProductLastThreeMonthReport pl = new ProductLastThreeMonthReport();
                        pl.ProductId = product.ProductID;
                        pl.ProductName = product.ProductName;

                        pl.Month = Library.TimeConvert.getMonthName(sale.Month);
                        pl.TotalSales = sale.TotalSales;

                        pList.Add(pl);
                    }
                }

                return pList;
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }
    }
}