using LabaidMIS.Classes;
using LabaidMIS.Classes.Sales.Depo;
using LabaidMIS.Data.Models.MIS;
using LabaidMIS.Data.Repository.Depo;
using LabaidMIS.Data.Repository.Product;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;

namespace LabaidMIS.Data.Repository.Sales
{
    public class DepoSalesRepositories
    {
        public Exception error = new Exception();

        public List<DepoSalesStatistics> getDepoSalesStatistics(int ProductID)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var productID = new SqlParameter("@ProductID", ProductID);
                    return db.Database.SqlQuery<DepoSalesStatistics>("getDepoSalesStatistics @ProductID", productID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<DepoSalesReport> getDepoSalesReport(string FromDate, string ToDate)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var fromDate = new SqlParameter("@FromDate", FromDate);
                    var toDate = new SqlParameter("@ToDate", ToDate);

                    List<DepoSalesReport> DepoSales = db.Database.SqlQuery<DepoSalesReport>("getDepoSalesReport @FromDate, @ToDate", fromDate, toDate).ToList();

                    foreach (DepoSalesReport depo in DepoSales)
                    {
                        // Monthly
                        depo.MonthlyGrowthPercentUpto = getGrowthPercent(depo.LastMonthUpto.GetValueOrDefault(), depo.CurrentMonthUpto.GetValueOrDefault());
                        depo.MonthlyGrowthValueUpto = getGrowthValue(depo.LastMonthUpto.GetValueOrDefault(), depo.CurrentMonthUpto.GetValueOrDefault());

                        // Yearly
                        depo.YearlyGrowthPercentUpto = getGrowthPercent(depo.LastYearCurrentMonthUpto.GetValueOrDefault(), depo.CurrentMonthUpto.GetValueOrDefault());
                        depo.YearlyGrowthValueUpto = getGrowthValue(depo.LastYearCurrentMonthUpto.GetValueOrDefault(), depo.CurrentMonthUpto.GetValueOrDefault());

                        // Monthly
                        depo.MonthlyGrowthPercent = getGrowthPercent(depo.LastLastMonthTotal.GetValueOrDefault(), depo.LastMonthTotal.GetValueOrDefault());
                        depo.MonthlyGrowthValue = getGrowthValue(depo.LastLastMonthTotal.GetValueOrDefault(), depo.LastMonthTotal.GetValueOrDefault());

                        // Yearly
                        depo.YearlyGrowthPercent = getGrowthPercent(depo.LastYearLastMonthTotal.GetValueOrDefault(), depo.LastMonthTotal.GetValueOrDefault());
                        depo.YearlyGrowthValue = getGrowthValue(depo.LastYearLastMonthTotal.GetValueOrDefault(), depo.LastMonthTotal.GetValueOrDefault());
                    }

                    return DepoSales;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        private decimal getGrowthPercent(decimal PreviousMonthSales, decimal CurrentMonthSales)
        {
            try
            {
                if (PreviousMonthSales > 0) return ((CurrentMonthSales - PreviousMonthSales) / PreviousMonthSales) * 100;
                else if (PreviousMonthSales == 0) return 100;
                else return 0;
            }
            catch { return 0; }
        }

        private decimal getGrowthValue(decimal PreviousMonthSales, decimal CurrentMonthSales)
        {
            try
            {
                if (PreviousMonthSales > 0) return CurrentMonthSales - PreviousMonthSales;
                else return CurrentMonthSales;
            }
            catch { return 0; }
        }

        public List<DepoSalesProductWise> getDepoSalesProductWise()
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<DepoSalesProductWise>("getDepoSalesProductWise").ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<DepoSalesProductAllDepo> getDepoSalesProductAllDepo(string ProductCode)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var productCode = new SqlParameter("@ProductCode", ProductCode);
                    return db.Database.SqlQuery<DepoSalesProductAllDepo>("getDepoSalesProductAllDepo @ProductCode", productCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<DepoSalesProductReport> getDepoSalesProductReport()
        {
            try
            {
                /// *** Product Stock
                ///
                DepotSalesClosingRepositories sales = new DepotSalesClosingRepositories();
                ProductRepositories productRepo = new ProductRepositories();
                BrandRepositories brand = new BrandRepositories();
                DepotLocationRepositories dRepo = new DepotLocationRepositories();

                var cwhData = sales.getDepotSalesClosingCWHProducts();
                var transitStock = sales.getDepotTransitQuantity("");
                var batchProgressData = productRepo.getProductBatchInProgress("0");

                var products = brand.getAllBrandProductList();

                var depots = dRepo.getDepotLocations();
                depots.Add(new LabaidMIS.Data.Models.PROCESSERVER.Location { LocationID = "0", LocationName = "CWH" });
                Nullable<decimal> productTotalClosing = 0;

                // Loading last data
                List<DepotSalesClosingProduct> lastData = new List<DepotSalesClosingProduct>();
                foreach (var depot in depots)
                {
                    List<DepotSalesClosingProduct> depoData = sales.getDepotSalesClosingProducts(depot.LocationID);
                    lastData.AddRange(depoData);
                }

                ///

                List<DepoSalesProductReport> report = new List<DepoSalesProductReport>();

                List<DepoSalesProductWise> ProductSales = getDepoSalesProductWise();

                decimal dayCoverSales = 0;
                decimal MonthOfficeDays = 28;
                decimal AVGSales = 0;

                foreach (DepoSalesProductWise product in ProductSales)
                {
                    DepoSalesProductReport rpt = new DepoSalesProductReport();
                    dayCoverSales = 0;

                    rpt.BrandId = product.BrandId;
                    rpt.BrandName = product.BrandName;
                    rpt.ProductCode = product.ProductCode;
                    rpt.ProductID = product.ProductID;
                    rpt.ProductName = product.ProductName;
                    rpt.PackSize = product.PackSize;
                    rpt.ProductPriorityCode = product.ProductPriorityCode;

                    rpt.Last3MonthsAVGSalesQuantity = product.Last3MonthsAVGSalesQuantity;
                    rpt.LastMonthSalesQuantity = product.LastMonthSalesQuantity;
                    rpt.SalesQuantityUpto = product.SalesQuantityUpto;
                    rpt.SalesValueUpto = product.SalesValueUpto;

                    if (product.ProductCode == "P-00035")
                    {
                    }

                    var batch = batchProgressData.Where(b => b.ProductCode == product.ProductCode).FirstOrDefault();
                    if (batch != null)
                    {
                        rpt.TotalBatchOutputInProgress = (int)batch.BatchOutputInProcess.GetValueOrDefault();
                        rpt.TotalBatchOutputInRelease = (int)batch.BatchInReleaseOutput.GetValueOrDefault();
                    }

                    // DEPO

                    var qty = lastData.Where(d => d.ProductID == product.ProductCode && d.DepotID != "0").Sum(d => d.TotalClosing);
                    if (qty != null) rpt.AllDepoStock = qty;

                    // CWH
                    var CWHQty = cwhData.Where(d => d.ProductID == product.ProductCode).FirstOrDefault();
                    if (CWHQty != null) rpt.CWHStock = CWHQty.ClosingQty;

                    // TRANSIT
                    var transitQty = transitStock.Where(d => d.ProductCode == product.ProductCode).Sum(d => d.TransitQty).Value;
                    if (transitQty != null) rpt.TransitStock = transitQty;

                    rpt.TotalStock = rpt.AllDepoStock.GetValueOrDefault() + rpt.CWHStock.GetValueOrDefault() + rpt.TransitStock.GetValueOrDefault();

                    //productTotalClosing = rpt.AllDepoStock.GetValueOrDefault() + rpt.CWHStock.GetValueOrDefault() + rpt.TransitStock.GetValueOrDefault();

                    // DAY COVER SALES
                    AVGSales = (rpt.LastMonthSalesQuantity.GetValueOrDefault() / MonthOfficeDays);
                    if (AVGSales > 0) dayCoverSales = (rpt.TotalStock.GetValueOrDefault() / AVGSales);

                    rpt.DayCoverSales = (int)Math.Floor(dayCoverSales);

                    report.Add(rpt);
                }

                return report;
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<DepoSalesProductAllDepoReport> getDepoSalesProductAllDepoReport(string ProductCode)
        {
            try
            {
                /// *** Product Stock
                ///
                DepotSalesClosingRepositories sales = new DepotSalesClosingRepositories();

                var cwhData = sales.getDepotSalesClosingCWHProducts();
                var transitStock = sales.getDepotTransitQuantity("");

                DepotLocationRepositories dRepo = new DepotLocationRepositories();
                var depots = dRepo.getDepotLocations();
                depots.Add(new LabaidMIS.Data.Models.PROCESSERVER.Location { LocationID = "0", LocationName = "CWH" });

                // Loading last data
                List<DepotSalesLastData> lastData = new List<DepotSalesLastData>();

                foreach (var depot in depots)
                {
                    DepotSalesLastData d = new DepotSalesLastData();
                    d.DepotID = depot.LocationID;
                    d.LastData = sales.getDepotSalesClosingProducts(depot.LocationID, ProductCode);

                    lastData.Add(d);
                }

                ///

                List<DepoSalesProductAllDepoReport> report = new List<DepoSalesProductAllDepoReport>();

                List<DepoSalesProductAllDepo> DepoSales = getDepoSalesProductAllDepo(ProductCode);

                decimal dayCoverSales = 0;
                decimal MonthOfficeDays = 28;
                decimal AVGSales = 0;

                foreach (DepoSalesProductAllDepo depo in DepoSales)
                {
                    dayCoverSales = 0;

                    DepoSalesProductAllDepoReport rpt = new DepoSalesProductAllDepoReport();

                    rpt.LocationID = depo.LocationID;
                    rpt.LocationName = depo.LocationName;

                    rpt.Last3MonthsAVGSalesQuantity = depo.Last3MonthsAVGSalesQuantity;
                    rpt.LastMonthSalesQuantity = depo.LastMonthSalesQuantity;
                    rpt.SalesQuantityUpto = depo.SalesQuantityUpto;

                    // DEPO
                    //var qty = data.Where(d => d.ProductID == ProductCode && d.DepotID == depo.LocationCode && d.DepotID != "0").FirstOrDefault();
                    //if (qty != null) rpt.Stock = (int) qty.TotalClosing.GetValueOrDefault();

                    DepotSalesLastData depoStock = lastData.Where(d => d.DepotID == depo.LocationCode && d.DepotID != "0").FirstOrDefault();
                    DepotSalesClosingProduct productStock = new DepotSalesClosingProduct();
                    if (depoStock != null && depoStock.LastData != null) productStock = depoStock.LastData.Where(d => d.ProductID == ProductCode).FirstOrDefault();
                    if (productStock != null) rpt.Stock = (int)productStock.TotalClosing.GetValueOrDefault();

                    // TRANSIT
                    var transitQty = transitStock.Where(d => d.ProductCode == ProductCode && d.LocationID == depo.LocationCode).FirstOrDefault();
                    if (transitQty != null) rpt.TransitStock = (int)transitQty.TransitQty.GetValueOrDefault();

                    rpt.TotalStock = (rpt.Stock.GetValueOrDefault() + rpt.TransitStock.GetValueOrDefault());

                    // DAY COVER SALES
                    AVGSales = (rpt.LastMonthSalesQuantity.GetValueOrDefault() / MonthOfficeDays);
                    if (AVGSales > 0) dayCoverSales = (rpt.TotalStock.GetValueOrDefault() / AVGSales);

                    rpt.DayCoverSales = (int)Math.Floor(dayCoverSales);

                    report.Add(rpt);
                }

                return report;
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }
    }
}