using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.DTO.Product;
using WebERPAPI.DTO.SalesAnalysis;
using WebERPAPI.Data.Models.MIS;
using WebERPAPI.Data.Models.PROCESSERVER;
using WebERPAPI.Data.Repository.Depo;
using WebERPAPI.Data.Repository.Inventory.Product;

namespace WebERPAPI.Data.Repository.Product
{
    public class ProductRepositories : IProductRepositories
    {
        public Exception error = new Exception();

        public Models.MIS.Product getProduct(int ProductID)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    return db.Products.Where(p => p.ID == ProductID).FirstOrDefault();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<BrandProducts> getBrandProducts(string BrandId, Boolean IncludeSample = false)
        {
            try
            {
                var brandid = new SqlParameter("@BrandID", BrandId);
                var includeSample = new SqlParameter("@IncludeSample", IncludeSample);

                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<BrandProducts>("getBrandProductList @BrandID, @IncludeSample", brandid, includeSample).ToList<BrandProducts>();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<DTO.Product.ProductSalesQuantity> getProduct3MonthsSalesQuantity(string BrandId)
        {
            try
            {
                var brandid = new SqlParameter("@BrandID", BrandId);

                using (Models.MIS.MISEntities db = new Models.MIS.MISEntities())
                {
                    return db.Database.SqlQuery<DTO.Product.ProductSalesQuantity>("getProductSalesQuantityForLastThreeMonths @BrandID", brandid).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ProductForecastQuantityLast3Months> getProduct3MonthsForecastQuantity(string BrandId)
        {
            try
            {
                var brandid = new SqlParameter("@BrandID", BrandId);

                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<ProductForecastQuantityLast3Months>("getProductForecastQuantityForLastThreeMonths @BrandID", brandid).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ProductBatchInProgress> getProductBatchInProgress(string ProductCode)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var productCode = new SqlParameter("@ProductCode", ProductCode);
                    return db.Database.SqlQuery<ProductBatchInProgress>("getProductBatchInProgress @ProductCode", productCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<Product_Forecast_Quantity> getProductForecastQuantity(int YearNo, int MonthNo)
        {
            try
            {
                using (ProductEntities db = new ProductEntities())
                {
                    return db.Product_Forecast_Quantity.Where(p => p.YearNo == YearNo && p.MonthNo == MonthNo).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<Product_Forecast_Quantity> getProductNMonthForecastQuantity(int TotalMonth)
        {
            try
            {
                DateTime reportDate = DateTime.Now.AddMonths(-2);

                List<Product_Forecast_Quantity> products = new List<Product_Forecast_Quantity>();

                using (ProductEntities db = new ProductEntities())
                {
                    for (int x = 0; x < TotalMonth; x++)
                    {
                        var pq = db.Product_Forecast_Quantity.Where(p => p.YearNo == reportDate.Year && p.MonthNo == reportDate.Month).ToList();
                        products.AddRange(pq);

                        reportDate = reportDate.AddMonths(1);
                    }
                }

                return products;
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<Product_Forecast_Quantity> getProductNMonthForecastQuantity(DateTime DateFrom, int TotalMonth)
        {
            try
            {
                DateTime reportDate = DateFrom;

                List<Product_Forecast_Quantity> products = new List<Product_Forecast_Quantity>();

                using (ProductEntities db = new ProductEntities())
                {
                    for (int x = 0; x < TotalMonth; x++)
                    {
                        var pq = db.Product_Forecast_Quantity.Where(p => p.YearNo == reportDate.Year && p.MonthNo == reportDate.Month).ToList();
                        products.AddRange(pq);

                        reportDate = reportDate.AddMonths(1);
                    }
                }

                return products;
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<Product_Forecast_Quantity> getProductMonthForecastQuantity(DateTime DateFrom, DateTime DateTo)
        {
            try
            {
                List<Product_Forecast_Quantity> products = new List<Product_Forecast_Quantity>();

                using (ProductEntities db = new ProductEntities())
                {
                    while (DateFrom <= DateTo)
                    {
                        var pq = db.Product_Forecast_Quantity.Where(p => p.YearNo == DateFrom.Year && p.MonthNo == DateFrom.Month).ToList();
                        products.AddRange(pq);

                        DateFrom = DateFrom.AddMonths(1);
                    }
                }

                return products;
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ProductSampleStockReport> getProductSampleStockReport()
        {
            try
            {
                List<ProductSampleStockReport> report = new List<ProductSampleStockReport>();
                SampleRepositories sRepo = new SampleRepositories();

                DateTime reportDate = DateTime.Now;

                var stock = getProductSampleStockList();
                var brands = getBrandProducts("0", true);

                var forecast = getProductNMonthForecastSampleQuantity(6);
                var currentMonthDispatched = sRepo.getSampleDispatchQuantity(reportDate.Year, reportDate.Month);
                var nextMonthDispatched = sRepo.getSampleDispatchQuantity(reportDate.AddMonths(1).Year, reportDate.AddMonths(1).Month);

                DateTime monthFirstDate = reportDate.AddDays(-DateTime.Now.Day);
                var allocationQuantity = sRepo.getSampleAllocationQuantity(monthFirstDate.ToString("yyyy-MM-dd"), monthFirstDate.AddMonths(6).AddDays(-1).ToString("yyyy-MM-dd"));

                foreach (ProductSampleStock ps in stock)
                {
                    ProductSampleStockReport rpt = new ProductSampleStockReport();

                    reportDate = DateTime.Now;

                    rpt.ProductID = ps.ProductID;
                    rpt.ProductName = ps.ProductName;
                    rpt.PackSize = ps.PackSize;
                    rpt.SPS = ps.SPS;
                    rpt.TP = ps.TP;
                    rpt.ProductType = ps.ProductType;
                    rpt.ClosingQty = ps.ClosingQty;

                    if (brands != null)
                    {
                        var brand = brands.Where(p => p.ProductCode == ps.ProductID).FirstOrDefault();
                        if (brand != null) rpt.BrandName = brand.BrandName;
                    }

                    // Month 1
                    var fc = forecast.Where(p => p.SampleID == ps.ProductID && p.MonthNo == reportDate.Month && p.YearNo == reportDate.Year).FirstOrDefault();
                    if (fc != null) rpt.ForecastMonth1 = fc.Quantity;

                    var allQty = allocationQuantity.Where(p => p.SampleID == ps.ProductID && p.YearNo == reportDate.Year && p.MonthNo == reportDate.Month).FirstOrDefault();
                    if (allQty != null) rpt.AllocationQuantity1 = allQty.AllocationQuantity;

                    if (currentMonthDispatched != null)
                    {
                        var dispatchedQty = currentMonthDispatched.Where(p => p.SampleID == ps.ProductID).FirstOrDefault();
                        if (dispatchedQty != null) rpt.DisptachedQuantity1 = dispatchedQty.DispatchedQuantity;
                    }

                    // Month 2
                    reportDate = reportDate.AddMonths(1);
                    fc = forecast.Where(p => p.SampleID == ps.ProductID && p.MonthNo == reportDate.Month && p.YearNo == reportDate.Year).FirstOrDefault();
                    if (fc != null) rpt.ForecastMonth2 = fc.Quantity;

                    allQty = allocationQuantity.Where(p => p.SampleID == ps.ProductID && p.YearNo == reportDate.Year && p.MonthNo == reportDate.Month).FirstOrDefault();
                    if (allQty != null) rpt.AllocationQuantity2 = allQty.AllocationQuantity;

                    if (nextMonthDispatched != null)
                    {
                        var dispatchedQty = nextMonthDispatched.Where(p => p.SampleID == ps.ProductID).FirstOrDefault();
                        if (dispatchedQty != null) rpt.DisptachedQuantity2 = dispatchedQty.DispatchedQuantity;
                    }

                    // Month 3
                    reportDate = reportDate.AddMonths(1);
                    fc = forecast.Where(p => p.SampleID == ps.ProductID && p.MonthNo == reportDate.Month && p.YearNo == reportDate.Year).FirstOrDefault();
                    if (fc != null) rpt.ForecastMonth3 = fc.Quantity;

                    allQty = allocationQuantity.Where(p => p.SampleID == ps.ProductID && p.YearNo == reportDate.Year && p.MonthNo == reportDate.Month).FirstOrDefault();
                    if (allQty != null) rpt.AllocationQuantity3 = allQty.AllocationQuantity;

                    // Month 4
                    reportDate = reportDate.AddMonths(1);
                    fc = forecast.Where(p => p.SampleID == ps.ProductID && p.MonthNo == reportDate.Month && p.YearNo == reportDate.Year).FirstOrDefault();
                    if (fc != null) rpt.ForecastMonth4 = fc.Quantity;

                    allQty = allocationQuantity.Where(p => p.SampleID == ps.ProductID && p.YearNo == reportDate.Year && p.MonthNo == reportDate.Month).FirstOrDefault();
                    if (allQty != null) rpt.AllocationQuantity4 = allQty.AllocationQuantity;

                    // Month 5
                    reportDate = reportDate.AddMonths(1);
                    fc = forecast.Where(p => p.SampleID == ps.ProductID && p.MonthNo == reportDate.Month && p.YearNo == reportDate.Year).FirstOrDefault();
                    if (fc != null) rpt.ForecastMonth5 = fc.Quantity;

                    allQty = allocationQuantity.Where(p => p.SampleID == ps.ProductID && p.YearNo == reportDate.Year && p.MonthNo == reportDate.Month).FirstOrDefault();
                    if (allQty != null) rpt.AllocationQuantity5 = allQty.AllocationQuantity;

                    // Month 6
                    reportDate = reportDate.AddMonths(1);
                    fc = forecast.Where(p => p.SampleID == ps.ProductID && p.MonthNo == reportDate.Month && p.YearNo == reportDate.Year).FirstOrDefault();
                    if (fc != null) rpt.ForecastMonth6 = fc.Quantity;

                    allQty = allocationQuantity.Where(p => p.SampleID == ps.ProductID && p.YearNo == reportDate.Year && p.MonthNo == reportDate.Month).FirstOrDefault();
                    if (allQty != null) rpt.AllocationQuantity6 = allQty.AllocationQuantity;

                    // Required 3
                    rpt.RequiredQuantity3 = getSampleRequiredQuantity(
                        rpt.ForecastMonth1, rpt.DisptachedQuantity1, rpt.ForecastMonth2, rpt.DisptachedQuantity2, rpt.ForecastMonth3,
                        rpt.ClosingQty);

                    //if (rpt.RequiredQuantity3 < 0) rpt.RequiredQuantity3 = rpt.RequiredQuantity3 + rpt.ForecastMonth3.GetValueOrDefault();

                    // Required 4
                    rpt.RequiredQuantity4 = rpt.RequiredQuantity3 + rpt.ForecastMonth4.GetValueOrDefault();

                    // Required 5
                    if (rpt.ForecastMonth5 != null) rpt.RequiredQuantity5 = rpt.RequiredQuantity4 + rpt.ForecastMonth5.GetValueOrDefault();

                    // Required 6
                    if (rpt.ForecastMonth6 != null) rpt.RequiredQuantity6 = rpt.RequiredQuantity5 + rpt.ForecastMonth6.GetValueOrDefault();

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

        private decimal getSampleRequiredQuantity(Nullable<decimal> CurrentMonthForecast, Nullable<decimal> CurrentMonthDispatch, Nullable<decimal> Month1Forecast, Nullable<decimal> Month1Dispatch, Nullable<decimal> Month2Forecast, Nullable<decimal> StockQuantity)
        {
            try
            {
                return (CurrentMonthForecast.GetValueOrDefault() - CurrentMonthDispatch.GetValueOrDefault()) + (Month1Forecast.GetValueOrDefault() - Month1Dispatch.GetValueOrDefault()) + (Month2Forecast.GetValueOrDefault()) - StockQuantity.GetValueOrDefault();
            }
            catch { return 0; }
        }

        public List<Product_Forecast_Sample_Quantity> getProductForecastSampleQuantity(int YearNo, int MonthNo)
        {
            try
            {
                using (ProductEntities db = new ProductEntities())
                {
                    return db.Product_Forecast_Sample_Quantity.Where(p => p.YearNo == YearNo && p.MonthNo == MonthNo).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<Product_Forecast_Sample_Quantity> getProductNMonthForecastSampleQuantity(int TotalMonth)
        {
            try
            {
                DateTime reportDate = DateTime.Now.AddMonths(-2);

                List<Product_Forecast_Sample_Quantity> samples = new List<Product_Forecast_Sample_Quantity>();

                using (ProductEntities db = new ProductEntities())
                {
                    for (int x = 0; x < TotalMonth; x++)
                    {
                        var pq = db.Product_Forecast_Sample_Quantity.Where(p => p.YearNo == reportDate.Year && p.MonthNo == reportDate.Month).ToList();
                        samples.AddRange(pq);

                        reportDate = reportDate.AddMonths(1);
                    }
                }

                return samples;
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<Product_Forecast_Sample_Quantity> getProductNMonthForecastSampleQuantity(DateTime DateFrom, int TotalMonth)
        {
            try
            {
                DateTime reportDate = DateFrom;

                List<Product_Forecast_Sample_Quantity> samples = new List<Product_Forecast_Sample_Quantity>();

                using (ProductEntities db = new ProductEntities())
                {
                    for (int x = 0; x < TotalMonth; x++)
                    {
                        var pq = db.Product_Forecast_Sample_Quantity.Where(p => p.YearNo == reportDate.Year && p.MonthNo == reportDate.Month).ToList();
                        samples.AddRange(pq);

                        reportDate = reportDate.AddMonths(1);
                    }
                }

                return samples;
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean saveProductForecast(ProductForecastQuantity product, int YearNo, int MonthNo, int createdby)
        {
            try
            {
                using (ProductEntities db = new ProductEntities())
                {
                    Product_Forecast_Quantity pq = db.Product_Forecast_Quantity.Where(p => p.ProductID == product.ID && p.YearNo == YearNo && p.MonthNo == MonthNo).FirstOrDefault();

                    if (pq == null)
                    {
                        Product_Forecast_Quantity pfq = new Product_Forecast_Quantity();

                        pfq.ProductID = product.ID.GetValueOrDefault();
                        pfq.YearNo = YearNo;
                        pfq.MonthNo = MonthNo;
                        pfq.CommercialQuantity = product.CommercialQuantity;
                        pfq.UpdatedById = createdby;
                        pfq.CreatedOn = DateTime.Now;

                        db.Product_Forecast_Quantity.Add(pfq);

                        db.SaveChanges();

                        foreach (var sample in product.SampleDetails)
                        {
                            Product_Forecast_Sample_Quantity pfs = db.Product_Forecast_Sample_Quantity.Where(s => s.ProductID == pfq.ProductID && s.SampleID == sample.SampleID && s.YearNo == YearNo && s.MonthNo == MonthNo).FirstOrDefault();

                            if (pfs == null)
                            {
                                if (sample.SampleID != null)
                                {
                                    Product_Forecast_Sample_Quantity sq = new Product_Forecast_Sample_Quantity();

                                    sq.ProductID = pfq.ProductID;
                                    sq.MonthNo = MonthNo;
                                    sq.YearNo = YearNo;
                                    sq.SampleID = sample.SampleID;
                                    sq.Quantity = sample.Quantity;

                                    sq.SPSQuantity = sample.Quantity * (Scripting.valueInt(sample.SPS));

                                    db.Product_Forecast_Sample_Quantity.Add(sq);
                                }
                            }
                            else
                            {
                                pfs.Quantity = sample.Quantity;
                                pfs.SPSQuantity = sample.Quantity * (Scripting.valueInt(sample.SPS));

                                db.SaveChanges();
                            }
                        }
                    }
                    else
                    {
                        pq.CommercialQuantity = product.CommercialQuantity;
                        pq.UpdatedById = createdby;
                        pq.UpdatedOn = DateTime.Now;

                        foreach (var sample in product.SampleDetails)
                        {
                            Product_Forecast_Sample_Quantity pfs = db.Product_Forecast_Sample_Quantity.Where(s => s.ProductID == pq.ProductID && s.SampleID == sample.SampleID && s.YearNo == YearNo && s.MonthNo == MonthNo).FirstOrDefault();

                            if (pfs == null)
                            {
                                if (sample.SampleID != null)
                                {
                                    Product_Forecast_Sample_Quantity sq = new Product_Forecast_Sample_Quantity();

                                    sq.ProductID = pq.ProductID;
                                    sq.MonthNo = MonthNo;
                                    sq.YearNo = YearNo;
                                    sq.SampleID = sample.SampleID;
                                    sq.Quantity = sample.Quantity;
                                    sq.SPSQuantity = sample.Quantity * (Scripting.valueInt(sample.SPS));

                                    db.Product_Forecast_Sample_Quantity.Add(sq);
                                }
                            }
                            else
                            {
                                pfs.Quantity = sample.Quantity;
                                pfs.SPSQuantity = sample.Quantity * (Scripting.valueInt(sample.SPS));

                                db.SaveChanges();
                            }
                        }
                    }

                    db.SaveChanges();
                }

                return true;
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public List<ProductMaterial> getProductMaterialDetails(int ProductID)
        {
            try
            {
                var productid = new SqlParameter("@ProductID", ProductID);

                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<ProductMaterial>("getProductMaterialDetails @ProductID", productid).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<MaterialProduct> getMaterialProductList(string MaterialCode)
        {
            try
            {
                var materialCode = new SqlParameter("@MaterialCode", MaterialCode);

                using (Models.MIS.MISEntities db = new Models.MIS.MISEntities())
                {
                    return db.Database.SqlQuery<MaterialProduct>("getMaterialProductList @MaterialCode", materialCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<MaterialInBatchProductList> getMaterialInBatchProductList(string MaterialCode)
        {
            try
            {
                var materialCode = new SqlParameter("@MaterialCode", MaterialCode);

                using (Models.MIS.MISEntities db = new Models.MIS.MISEntities())
                {
                    return db.Database.SqlQuery<MaterialInBatchProductList>("getMaterialInBatchProductList @MaterialCode", materialCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ProductSampleList> getProductSampleList(string ProductID)
        {
            try
            {
                var productid = new SqlParameter("@ProductID", ProductID);

                using (Models.MIS.MISEntities db = new Models.MIS.MISEntities())
                {
                    return db.Database.SqlQuery<ProductSampleList>("getProductSampleList @ProductID", productid).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ProductMaterialClosingQuantity> getProductMaterialClosingQuantity(int ProductID)
        {
            try
            {
                var productID = new SqlParameter("@ProductID", ProductID);
                //var materialCode = new SqlParameter("@MaterialCode", MaterialCode);

                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.Database.SqlQuery<ProductMaterialClosingQuantity>("getProductMaterialClosingQuantity @ProductID", productID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        //public List<ProductMaterialReTestQuantity> getProductMaterialReTestQuantity(int ProductID)
        //{
        //    try
        //    {
        //        var productID = new SqlParameter("@ProductID", ProductID);
        //        //var materialCode = new SqlParameter("@MaterialCode", MaterialCode);

        //        using (InventoryEntities db = new InventoryEntities())
        //        {
        //            return db.Database.SqlQuery<ProductMaterialReTestQuantity>("getProductMaterialReTestQuantity @ProductID", productID).ToList();
        //        }
        //    }
        //    catch (Exception ex)
        //    {
        //        error = ex;
        //        return null;
        //    }
        //}

        public List<Models.MIS.BOMMaster> getProductBOMDetails()
        {
            try
            {
                using (Models.MIS.MISEntities db = new Models.MIS.MISEntities())
                {
                    return db.BOMMasters.Where(m => m.IsInActive == false).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<DepotSalesClosingProduct> getProductDepotSalesClosing(string ProductID)
        {
            try
            {
                var productID = new SqlParameter("@ProductID", ProductID);

                using (SDEntities db = new SDEntities())
                {
                    return db.Database.SqlQuery<DepotSalesClosingProduct>("getProductDepotSalesClosing @ProductID", productID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ProductMaterialRequisitionQuantity> getProductMaterialRequisitionQuantity(int ProductID)
        {
            try
            {
                var productID = new SqlParameter("@ProductID", ProductID);

                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.Database.SqlQuery<ProductMaterialRequisitionQuantity>("getProductMaterialRequisitionQuantity @ProductID", productID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ProductMaterialRequisitionDetails> getProductMaterialRequisitionDetails(string MaterialCode)
        {
            try
            {
                var materialCode = new SqlParameter("@MaterialCode", MaterialCode);

                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.Database.SqlQuery<ProductMaterialRequisitionDetails>("getProductMaterialRequisitionDetails @MaterialCode", materialCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ProductMaterialBookingDetails> getProductMaterialBookingDetails(int ProductID, string MaterialCode)
        {
            try
            {
                var productID = new SqlParameter("@ProductID", ProductID);
                var materialCode = new SqlParameter("@MaterialCode", MaterialCode);

                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.Database.SqlQuery<ProductMaterialBookingDetails>("getProductMaterialBookingDetails @ProductID, @MaterialCode", productID, materialCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ProductMaterialBookingDetails> getProductMaterialBatchDetailsForInProgress(int ProductID, string MaterialCode)
        {
            try
            {
                var productID = new SqlParameter("@ProductID", ProductID);
                var materialCode = new SqlParameter("@MaterialCode", MaterialCode);

                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.Database.SqlQuery<ProductMaterialBookingDetails>("getProductMaterialBatchDetailsForInProgress @ProductID, @MaterialCode", productID, materialCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ProductMaterialBookingQuantity> getProductMaterialBookingQuantity(int ProductID)
        {
            try
            {
                var productID = new SqlParameter("@ProductID", ProductID);

                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.Database.SqlQuery<ProductMaterialBookingQuantity>("getProductMaterialBookingQuantity @ProductID", productID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ProductMaterialQuarantineDetails> getProductMaterialQuarantineDetails(int ProductID, string MaterialCode)
        {
            try
            {
                var productID = new SqlParameter("@ProductID", ProductID);
                var materialCode = new SqlParameter("@MaterialCode", MaterialCode);

                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.Database.SqlQuery<ProductMaterialQuarantineDetails>("getProductMaterialQuarantineDetails @ProductID, @MaterialCode", productID, materialCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ProductMaterialQuarantineQuantity> getProductMaterialQuarantineQuantity(int ProductID)
        {
            try
            {
                var productID = new SqlParameter("@ProductID", ProductID);

                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.Database.SqlQuery<ProductMaterialQuarantineQuantity>("getProductMaterialQuarantineQuantity @ProductID", productID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ProductBatchDetails> getProductBatchInProgressDetails(int ProductID, int BatchStatus)
        {
            try
            {
                var productID = new SqlParameter("@ProductID", ProductID);
                var batchStatus = new SqlParameter("@BatchStatus", BatchStatus);

                using (Models.MIS.MISEntities db = new Models.MIS.MISEntities())
                {
                    return db.Database.SqlQuery<ProductBatchDetails>("getProductBatchInProgressDetails @ProductID, @BatchStatus", productID, batchStatus).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ProductActiveMaterial> getProductAllActiveMaterial()
        {
            try
            {
                using (Models.MIS.MISEntities db = new Models.MIS.MISEntities())
                {
                    return db.Database.SqlQuery<ProductActiveMaterial>("getProductAllActiveMaterial ").ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ProductMapping> getProductMapping(string ProductID)
        {
            try
            {
                var productID = new SqlParameter("@ProductID", ProductID);

                using (Models.MIS.MISEntities db = new Models.MIS.MISEntities())
                {
                    return db.Database.SqlQuery<ProductMapping>("getProductMapping @ProductID", productID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<TopSellingProducts> getTopSellingProducts(int OrderbyQuantity)
        {
            try
            {
                var orderbyquantity = new SqlParameter("@OrderByQuantity", OrderbyQuantity);

                using (Models.MIS.MISEntities db = new Models.MIS.MISEntities())
                {
                    return db.Database.SqlQuery<TopSellingProducts>("getTopSellingProducts @OrderByQuantity", orderbyquantity).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ProductSampleStock> getProductSampleStockList()
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.Database.SqlQuery<ProductSampleStock>("getProductSampleStock").ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ProductGrowthAverage> getProductGrowthAverage(string ProductID)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var productid = new SqlParameter("@ProductID", ProductID);
                    return db.Database.SqlQuery<ProductGrowthAverage>("getProductGrowthAverage @ProductID", productid).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ProductMaterialList> getProductMaterialList(int ProductID)
        {
            try
            {
                using (Models.MIS.MISEntities db = new Models.MIS.MISEntities())
                {
                    var productID = new SqlParameter("@ProductID", ProductID);
                    return db.Database.SqlQuery<ProductMaterialList>("getProductMaterialList @ProductID", productID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ProductBatchCreationDetails> getProductScheduledBatchDetails(string ProductID, string ScheduleCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var productID = new SqlParameter("@ProductID", ProductID);
                    var scheduleCode = new SqlParameter("@ScheduleCode", ScheduleCode);

                    return db.Database.SqlQuery<ProductBatchCreationDetails>("getProductBatchDetails @ProductID, @ScheduleCode", productID, scheduleCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ProductPriority> getProductPriorities()
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.ProductPriorities.Where(p => p.IsActive == true).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean updateProductForecastCommercialQuantity(int ProductID, ProductForecastDetails Forecast, string EmployeeCode)
        {
            try
            {
                using (ProductEntities db = new ProductEntities())
                {
                    string[] st = Forecast.Month.Split(' ');
                    int YearNo = Scripting.getFullYearFromMonthYear(Forecast.Month);
                    int MonthNo = Scripting.getMonthNumberFromMonthYear(Forecast.Month);

                    var forecast = db.Product_Forecast_Quantity.Where(p => p.ProductID == ProductID && p.YearNo == YearNo && p.MonthNo == MonthNo).FirstOrDefault();

                    if (forecast == null)
                    {
                        Product_Forecast_Quantity newForeCast = new Product_Forecast_Quantity();

                        newForeCast.ProductID = ProductID;
                        newForeCast.YearNo = YearNo;
                        newForeCast.MonthNo = MonthNo;
                        newForeCast.CommercialQuantity = Forecast.CommercialQuantity;
                        //newForeCast.UpdatedById = EmployeeCode;
                        newForeCast.CreatedOn = DateTime.Now;

                        db.Product_Forecast_Quantity.Add(newForeCast);
                    }
                    else
                    {
                        forecast.CommercialQuantity = Forecast.CommercialQuantity;
                    }

                    db.SaveChanges();

                    string[] samples = Forecast.SampleQuantity.Split(';');

                    foreach (string sample in samples)
                    {
                        if (string.IsNullOrEmpty(sample)) continue;

                        string[] s = sample.Split(',');
                        updateProductForecastSampleQuantity(ProductID, s[0], YearNo, MonthNo, Scripting.valueInt(s[1]), EmployeeCode);
                    }
                }
                return true;
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public Boolean updateProductForecastSampleQuantity(int ProductID, string SampleID, int YearNo, int MonthNo, int SampleQuantity, string EmployeeCode)
        {
            try
            {
                Models.MIS.Product product = new Models.MIS.Product();
                using (MISEntities db = new MISEntities())
                {
                    product = db.Products.Where(p => p.ProductCode == SampleID).FirstOrDefault();
                }

                using (ProductEntities db = new ProductEntities())
                {
                    var forecast = db.Product_Forecast_Sample_Quantity.Where(
                            p => p.ProductID == ProductID &&
                            p.SampleID == SampleID &&
                            p.YearNo == YearNo &&
                            p.MonthNo == MonthNo).FirstOrDefault();

                    if (forecast == null)
                    {
                        Product_Forecast_Sample_Quantity newForeCast = new Product_Forecast_Sample_Quantity();

                        newForeCast.ProductID = ProductID;
                        newForeCast.SampleID = SampleID;
                        newForeCast.YearNo = YearNo;
                        newForeCast.MonthNo = MonthNo;
                        newForeCast.Quantity = SampleQuantity;
                        newForeCast.SPSQuantity = SampleQuantity * Scripting.valueInt(product.SPS);

                        db.Product_Forecast_Sample_Quantity.Add(newForeCast);
                    }
                    else
                    {
                        forecast.Quantity = SampleQuantity;
                    }

                    db.SaveChanges();
                }
                return true;
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public List<ProductFreeStock> getProductFreeStockDetails(string ProductCode)
        {
            try
            {
                List<ProductFreeStock> report = new List<ProductFreeStock>();
                DepotSalesClosingRepositories sales = new DepotSalesClosingRepositories();

                ProductRepositories pRepo = new ProductRepositories();
                var stocks = pRepo.getProductDepotSalesClosing(ProductCode);
                var cwhData = sales.getDepotSalesClosingCWHProducts();
                var transitQuantity = sales.getDepotTransitQuantity("");

                DepotLocationRepositories dRepo = new DepotLocationRepositories();

                var depots = dRepo.getDepotLocations();
                depots.Add(new Data.Models.PROCESSERVER.Location { LocationID = "0", LocationName = "CWH" });

                foreach (var depot in depots)
                {
                    ProductFreeStock pfs = new ProductFreeStock();

                    pfs.DepotID = depot.LocationID;
                    pfs.DepotName = depot.LocationName.Split(' ')[0];

                    if (depot.LocationID == "0")
                    {
                        DepotSalesClosingCWHProduct cwh = cwhData.Where(p => p.ProductID == ProductCode).FirstOrDefault();
                        if (cwh != null)
                        {
                            pfs.ReceiveQuantity = cwh.TotalReceiveQty;
                            pfs.SoldQuantity = cwh.TotalIssueQty;
                            pfs.ClosingQuantity = cwh.ClosingQty;
                        }
                    }
                    else
                    {
                        var qty = stocks.Where(p => p.DepotID == depot.LocationID && p.ProductID == ProductCode).FirstOrDefault();
                        if (qty != null)
                        {
                            pfs.ReceiveQuantity = qty.ReceiveQty;
                            pfs.SoldQuantity = qty.SoldQty;
                            pfs.ClosingQuantity = qty.TotalClosing;
                        }
                    }

                    if (transitQuantity != null)
                    {
                        if (depot.LocationID == "0")
                        {
                            var transit = transitQuantity.Where(p => p.LocationID == "CWH" && p.ProductCode == ProductCode).FirstOrDefault();
                            if (transit != null) pfs.TransitQuantity = transit.TransitQty;
                        }
                        else
                        {
                            var transit = transitQuantity.Where(p => p.LocationID == depot.LocationID && p.ProductCode == ProductCode).FirstOrDefault();
                            if (transit != null) pfs.TransitQuantity = transit.TransitQty;
                        }
                    }

                    report.Add(pfs);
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