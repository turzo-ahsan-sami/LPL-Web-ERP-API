using LabaidMIS.Classes;
using LabaidMIS.Classes.Product;
using LabaidMIS.Classes.Sales;
using LabaidMIS.Classes.SalesAnalysis;
using LabaidMIS.Data.Models.MIS;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;

namespace LabaidMIS.Data.Repository
{
    public class BrandRepositories // : IBrandRepositories
    {
        public Exception error = new Exception();

        public BrandProducts getBrandProductDetails(int ProductID)
        {
            try
            {
                var productID = new SqlParameter("@ProductID", ProductID);

                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<BrandProducts>("getBrandActiveProducts @ProductID", productID).FirstOrDefault();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<Brands> getBrandList()
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<Brands>("getBrands").ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<BrandProducts> getAllBrandProductList()
        {
            try
            {
                var productID = new SqlParameter("@ProductID", "0");

                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<BrandProducts>("getBrandActiveProducts @ProductID", productID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<BrandProductsTarget> getAllBrandProductTarget()
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<BrandProductsTarget>("getBrandActiveProductsTarget").ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ProductSalesDetails> getAllProductSalesDetails()
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<ProductSalesDetails>("getProductMarketMonitorReport").ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<BrandDailySales> getBrandWiseDailySales(DateTime InvoiceDate)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    return db.LocationWiseSales.Where(l => l.InvoiceDate == InvoiceDate.Date)
                            .GroupBy(l => l.BrandId)
                            .Select(r => new BrandDailySales
                            {
                                BrandID = r.FirstOrDefault().BrandId,
                                TotalSales = r.Sum(c => c.SoldValue)
                            }).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<BrandTopSelling> getBrandTopSelling(int TopNumber)
        {
            try
            {
                var topNumber = new SqlParameter("@TopNumber", TopNumber);

                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<BrandTopSelling>("getBrandTopSelling @TopNumber", topNumber).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<BrandWiseZonalRankDetails> getBrandWiseZonalRankDetails(string BrandID)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var brandID = new SqlParameter("@BrandID", BrandID);
                    return db.Database.SqlQuery<BrandWiseZonalRankDetails>("getBrandWiseZonalRankDetails @BrandID", brandID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<BrandAndCurrentSales> getBrandAndCurrentSales()
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<BrandAndCurrentSales>("getBrandAndCurrentSales").ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }
    }
}