using LabaidMIS.Classes.Product;
using LabaidMIS.Classes.Sales.Depo;
using LabaidMIS.Classes.SalesAnalysis;
using LabaidMIS.Data.Models.MIS;
using LabaidMIS.Data.Repository.Product;
using System;
using System.Collections.Generic;
using System.Linq;

namespace LabaidMIS.Data.Repository.Sales
{
    public class ProductAnalysisRepositories
    {
        public Exception error = new Exception();
        private ProductRepositories pRepo = new ProductRepositories();
        private DepoSalesRepositories dRepo = new DepoSalesRepositories();

        public object getProductAnalysis(int ProductID)
        {
            try
            {
                var Product = pRepo.getProduct(ProductID);
                var DepoSales = getProductDepoFreeStockReport(ProductID, Product.ProductCode);
                var InRelease = pRepo.getProductBatchInProgress(Product.ProductCode);
                var DepoStats = dRepo.getDepoSalesStatistics(ProductID);

                using (MISEntities db = new MISEntities())
                {
                    //var billid = new SqlParameter("@BillID", BillID);
                    //return db.Database.SqlQuery<BillReviewSummary>("getBillReviewSummary @BillID", billid).ToList();
                }

                return new { Product, DepoSales, InRelease };
                ;
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        private List<ProductDepoFreeStockReport> getProductDepoFreeStockReport(int ProductID, string ProductCode)
        {
            try
            {
                List<ProductFreeStock> FreeStock = pRepo.getProductFreeStockDetails(ProductCode);
                List<ProductDepoFreeStockReport> report = new List<ProductDepoFreeStockReport>();
                List<DepoSalesStatistics> depoStats = dRepo.getDepoSalesStatistics(ProductID);

                foreach (ProductFreeStock pfs in FreeStock)
                {
                    ProductDepoFreeStockReport rpt = new ProductDepoFreeStockReport();

                    rpt.DepotID = pfs.DepotID;
                    rpt.DepotName = pfs.DepotName;
                    rpt.ClosingQuantity = pfs.ClosingQuantity;
                    rpt.SoldQuantity = pfs.SoldQuantity;

                    DepoSalesStatistics ds = depoStats.Where(d => d.LocationCode == pfs.DepotID).FirstOrDefault();

                    if (ds != null)
                    {
                        rpt.LastWeekAvgQuantity = ds.LastWeekAvgQuantity;
                        rpt.SixMonthAvgQuantity = ds.SixMonthAvgQuantity;
                    }

                    report.Add(rpt);
                }

                return report;
            }
            catch { return null; }
        }
    }
}