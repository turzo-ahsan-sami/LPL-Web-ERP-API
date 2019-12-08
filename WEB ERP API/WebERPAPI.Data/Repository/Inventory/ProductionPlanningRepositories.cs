using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.Data.BusinessLogic;
using WebERPAPI.Data.Models.MIS;
using WebERPAPI.Data.Models.PROCESSERVER;
using WebERPAPI.Data.Repository.Depo;
using WebERPAPI.Data.Repository.Product;

namespace WebERPAPI.Data.Repository.Inventory
{
    public class ProductionPlanningRepositories : IProductionPlanningRepositories
    {
        public Exception error = new Exception();

        public object getProductionPlanningReport()
        {
            try
            {
                DepotSalesClosingRepositories sales = new DepotSalesClosingRepositories();
                ProductRepositories productRepo = new ProductRepositories();

                List<ProductionPlanningReport> report = new List<ProductionPlanningReport>();

                BrandRepositories brand = new BrandRepositories();
                var products = brand.getAllBrandProductList().OrderBy(p => p.ProductName);

                var data = getProductionPlanningProducts();

                var cwhData = sales.getDepotSalesClosingCWHProducts();

                Nullable<decimal> cwhClosing = 0;

                var productSalesQty = productRepo.getProduct3MonthsSalesQuantity("0");

                var batchProgressData = productRepo.getProductBatchInProgress("0");

                // BOM MASTER
                var bomProducts = productRepo.getProductBOMDetails();

                // Forecast Quantity
                var productForecastQty = productRepo.getProduct3MonthsForecastQuantity("0");
                var transitQuantity = sales.getDepotTransitQuantity("");
                decimal totalTransitQuantity = 0;

                var workingDays = Library.TimeConvert.getCurrentMonthWorkingDayTotal();
                var fullWorkingDays = 30;

                // Batch Schedule List
                var scheduleList = getPPICBatchScheduleByProduct();
                List<ProductScheduleBatchDetails> schedules = getPPICProductBatchScheduleList(0);

                var batchCreationQuantity = getProductBatchCreationSummary();

                Nullable<decimal> totalForecastQuantity = 0;
                Nullable<decimal> totalSampleQuantity = 0;

                decimal averageSalesQuantity = 0, SPS = 0;

                DateTime forecastDate = DateTime.Now;
                DateTime dtFrom, dtTo, currentMonth = DateTime.Now.AddDays(-(DateTime.Now.Day - 1));

                foreach (var product in products)
                {
                    totalSampleQuantity = totalForecastQuantity = 0;

                    ProductionPlanningReport rpt = new ProductionPlanningReport();

                    rpt.PID = product.ProductCode;
                    rpt.ProductID = product.ProductID.GetValueOrDefault();
                    rpt.ProductName = product.ProductName;
                    rpt.PackSize = product.PackSize;
                    rpt.ProductionLocation = product.ProductionLocation;
                    rpt.ProductPriorityCode = product.ProductPriorityCode;

                    if (product.ProductCode == "P-00057")
                    {
                        rpt.ProductID = product.ProductID.GetValueOrDefault();
                    }

                    var bom = bomProducts.Where(b => b.CommercialProductID == product.ProductID).FirstOrDefault();

                    if (bom != null)
                    {
                        SPS = (decimal)Scripting.valueInt(product.SPS);
                        if (SPS <= 0) SPS = 1;
                        if (SPS > 0) rpt.BatchUnitQuantity = bom.BatchQty / SPS;
                    }

                    var batch = batchProgressData.Where(b => b.ProductCode == product.ProductCode).FirstOrDefault();
                    if (batch != null)
                    {
                        rpt.TotalBatchInProgress = batch.NoofBatchInProcess;
                        rpt.TotalBatchOutputInProgress = batch.BatchOutputInProcess;
                        rpt.TotalBatchInRelease = batch.BatchInRelease;
                        rpt.TotalBatchOutputInRelease = batch.BatchInReleaseOutput;
                    }

                    var fs = data.Where(p => p.ProductID == product.ProductCode).FirstOrDefault();
                    decimal depotClosingTotal = 0;
                    if (fs != null) depotClosingTotal = fs.TotalClosing.GetValueOrDefault();

                    cwhClosing = totalTransitQuantity = 0;

                    var cwh = cwhData.Where(c => c.ProductID == product.ProductCode).FirstOrDefault();
                    if (cwh != null) cwhClosing = cwh.ClosingQty;

                    var tq = transitQuantity.Where(ts => ts.ProductCode == product.ProductCode);
                    if (tq != null) totalTransitQuantity = tq.Sum(t => t.TransitQty).Value;

                    rpt.TotalFreeStock = depotClosingTotal + cwhClosing + totalTransitQuantity;

                    var ps = productSalesQty.Where(p => p.ProductCode == product.ProductCode && p.Month == DateTime.Now.Month).FirstOrDefault();
                    if (ps != null)
                    {
                        rpt.SalesUptoQty = ps.TotalSalesQty;
                    }

                    ps = productSalesQty.Where(p => p.ProductCode == product.ProductCode && p.Month == DateTime.Now.AddMonths(-1).Month).FirstOrDefault();
                    if (ps != null)
                    {
                        rpt.LastMonthSalesQty = ps.TotalSalesQty;
                    }

                    ps = productSalesQty.Where(p => p.ProductCode == product.ProductCode && p.Month == DateTime.Now.AddMonths(-2).Month).FirstOrDefault();
                    if (ps != null)
                    {
                        rpt.TwoMonthsAgoSalesQty = ps.TotalSalesQty;
                    }

                    // sales average quantity

                    averageSalesQuantity = Math.Ceiling(rpt.SalesUptoQty.GetValueOrDefault() / DateTime.Now.AddDays(-1).Day);

                    // Forecast
                    forecastDate = DateTime.Now;
                    dtFrom = currentMonth;
                    dtTo = dtFrom.AddMonths(1).AddDays(-1).Date;

                    //MONTH = 1
                    var fq = productForecastQty.Where(f => f.ID == product.ProductID && f.MonthNo == forecastDate.Month).FirstOrDefault();
                    if (fq != null)
                    {
                        rpt.ForecastMonth1SampleQty = fq.TotalSampleQuantity;
                        rpt.ForecastMonth1CommercialQty = fq.TotalCommercialQuantity;

                        if (fq.TotalSampleQuantity != null)
                        {
                            totalForecastQuantity += fq.TotalSampleQuantity;
                            totalSampleQuantity += fq.TotalSampleQuantity;
                        }
                        if (fq.TotalCommercialQuantity != null) totalForecastQuantity += fq.TotalCommercialQuantity;

                        rpt.BatchMonth1Quantity = schedules.Where(p => p.ProductID == rpt.ProductID && p.ScheduleStartDate >= dtFrom.Date && p.ScheduleStartDate <= dtTo.Date).ToList().Sum(b => b.ScheduleQuantity);
                    }

                    //MONTH = 2

                    forecastDate = DateTime.Now.AddMonths(1);
                    dtFrom = dtFrom.AddMonths(1);
                    dtTo = dtFrom.AddMonths(1).AddDays(-1).Date;

                    fq = productForecastQty.Where(f => f.ID == product.ProductID && f.MonthNo == forecastDate.Month).FirstOrDefault();
                    if (fq != null)
                    {
                        rpt.ForecastMonth2SampleQty = fq.TotalSampleQuantity;
                        rpt.ForecastMonth2CommercialQty = fq.TotalCommercialQuantity;

                        if (fq.TotalSampleQuantity != null)
                        {
                            totalForecastQuantity += fq.TotalSampleQuantity;
                            totalSampleQuantity += fq.TotalSampleQuantity;
                        }

                        if (fq.TotalCommercialQuantity != null) totalForecastQuantity += fq.TotalCommercialQuantity;
                        rpt.BatchMonth2Quantity = schedules.Where(p => p.ProductID == rpt.ProductID && p.ScheduleStartDate >= dtFrom.Date && p.ScheduleStartDate <= dtTo.Date).ToList().Sum(b => b.ScheduleQuantity);
                    }

                    //MONTH = 3
                    forecastDate = DateTime.Now.AddMonths(2);
                    dtFrom = dtFrom.AddMonths(1);
                    dtTo = dtFrom.AddMonths(1).AddDays(-1).Date;

                    fq = productForecastQty.Where(f => f.ID == product.ProductID && f.MonthNo == forecastDate.Month).FirstOrDefault();
                    if (fq != null)
                    {
                        rpt.ForecastMonth3SampleQty = fq.TotalSampleQuantity;
                        rpt.ForecastMonth3CommercialQty = fq.TotalCommercialQuantity;

                        if (fq.TotalSampleQuantity != null)
                        {
                            totalForecastQuantity += fq.TotalSampleQuantity;
                            totalSampleQuantity += fq.TotalSampleQuantity;
                        }
                        if (fq.TotalCommercialQuantity != null) totalForecastQuantity += fq.TotalCommercialQuantity;
                        rpt.BatchMonth3Quantity = schedules.Where(p => p.ProductID == rpt.ProductID && p.ScheduleStartDate >= dtFrom.Date && p.ScheduleStartDate <= dtTo.Date).ToList().Sum(b => b.ScheduleQuantity);
                    }

                    // MONTH = 4
                    forecastDate = DateTime.Now.AddMonths(3);
                    dtFrom = dtFrom.AddMonths(1);
                    dtTo = dtFrom.AddMonths(1).AddDays(-1).Date;

                    fq = productForecastQty.Where(f => f.ID == product.ProductID && f.MonthNo == forecastDate.Month).FirstOrDefault();
                    if (fq != null)
                    {
                        rpt.ForecastMonth4SampleQty = fq.TotalSampleQuantity;
                        rpt.ForecastMonth4CommercialQty = fq.TotalCommercialQuantity;

                        if (fq.TotalSampleQuantity != null)
                        {
                            totalForecastQuantity += fq.TotalSampleQuantity;
                            totalSampleQuantity += fq.TotalSampleQuantity;
                        }
                        if (fq.TotalCommercialQuantity != null) totalForecastQuantity += fq.TotalCommercialQuantity;
                        rpt.BatchMonth4Quantity = schedules.Where(p => p.ProductID == rpt.ProductID && p.ScheduleStartDate >= dtFrom.Date && p.ScheduleStartDate <= dtTo.Date).ToList().Sum(b => b.ScheduleQuantity);
                    }

                    // MONTH = 5
                    forecastDate = DateTime.Now.AddMonths(4);
                    dtFrom = dtFrom.AddMonths(1);
                    dtTo = dtFrom.AddMonths(1).AddDays(-1).Date;

                    fq = productForecastQty.Where(f => f.ID == product.ProductID && f.MonthNo == forecastDate.Month).FirstOrDefault();
                    if (fq != null)
                    {
                        rpt.ForecastMonth5SampleQty = fq.TotalSampleQuantity;
                        rpt.ForecastMonth5CommercialQty = fq.TotalCommercialQuantity;

                        if (fq.TotalSampleQuantity != null)
                        {
                            totalForecastQuantity += fq.TotalSampleQuantity;
                            totalSampleQuantity += fq.TotalSampleQuantity;
                        }
                        if (fq.TotalCommercialQuantity != null) totalForecastQuantity += fq.TotalCommercialQuantity;
                        rpt.BatchMonth5Quantity = schedules.Where(p => p.ProductID == rpt.ProductID && p.ScheduleStartDate >= dtFrom.Date && p.ScheduleStartDate <= dtTo.Date).ToList().Sum(b => b.ScheduleQuantity);
                    }

                    // MONTH = 6
                    forecastDate = DateTime.Now.AddMonths(5);
                    dtFrom = dtFrom.AddMonths(1);
                    dtTo = dtFrom.AddMonths(1).AddDays(-1).Date;

                    fq = productForecastQty.Where(f => f.ID == product.ProductID && f.MonthNo == forecastDate.Month).FirstOrDefault();
                    if (fq != null)
                    {
                        rpt.ForecastMonth6SampleQty = fq.TotalSampleQuantity;
                        rpt.ForecastMonth6CommercialQty = fq.TotalCommercialQuantity;

                        if (fq.TotalSampleQuantity != null)
                        {
                            totalForecastQuantity += fq.TotalSampleQuantity;
                            totalSampleQuantity += fq.TotalSampleQuantity;
                        }

                        if (fq.TotalCommercialQuantity != null) totalForecastQuantity += fq.TotalCommercialQuantity;
                        rpt.BatchMonth6Quantity = schedules.Where(p => p.ProductID == rpt.ProductID && p.ScheduleStartDate >= dtFrom.Date && p.ScheduleStartDate <= dtTo.Date).ToList().Sum(b => b.ScheduleQuantity);
                    }

                    try
                    {
                        rpt.DayCoverSale = rpt.TotalFreeStock / (rpt.LastMonthSalesQty / fullWorkingDays);
                        if (rpt.ForecastMonth1CommercialQty > 0) rpt.DayCoverForecast = (rpt.TotalFreeStock / totalForecastQuantity) * fullWorkingDays;
                    }
                    catch (Exception ex)
                    {
                    }

                    var leftQuantity = totalForecastQuantity - rpt.TotalFreeStock;
                    if (leftQuantity > 0 && rpt.BatchUnitQuantity.GetValueOrDefault() > 0) rpt.NoOfBatchRequired = Math.Round((leftQuantity.GetValueOrDefault() / rpt.BatchUnitQuantity.GetValueOrDefault()) + 1);
                    else rpt.NoOfBatchRequired = 0;

                    rpt.NoOfBatchRequiredOutput = Math.Round((rpt.BatchUnitQuantity * rpt.NoOfBatchRequired).GetValueOrDefault());

                    // TotalQuantityDayCoverSale
                    if (averageSalesQuantity > 0) rpt.TotalQuantityDayCoverSale = (rpt.TotalFreeStock + rpt.TotalBatchOutputInProgress.GetValueOrDefault() + rpt.NoOfBatchRequiredOutput) / averageSalesQuantity;
                    if (totalForecastQuantity > 0) rpt.TotalQuantityDayCoverForecast = ((rpt.TotalFreeStock + rpt.TotalBatchOutputInProgress.GetValueOrDefault() + rpt.NoOfBatchRequiredOutput) / totalForecastQuantity) * fullWorkingDays;

                    // Batch Creation
                    var bs = scheduleList.Where(p => p.ProductID == rpt.ProductID).FirstOrDefault();
                    if (bs != null)
                    {
                        rpt.IsBatchScheduleCreated = true;
                        rpt.BatchCreationQuantity = bs.ScheduleQuantity;
                    }

                    // Total Forecast Quantity
                    rpt.ForecastTotalSampleQty = totalSampleQuantity;
                    rpt.ForecastTotalQty = totalForecastQuantity;

                    rpt.TotalBatchOutputQty = rpt.BatchCreationQuantity * rpt.BatchUnitQuantity;

                    report.Add(rpt);
                }

                return new { report };
            }
            catch (Exception ex) { error = ex; return null; }
        }

        public List<ProductionPlanningProduct> getProductionPlanningProducts()
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    db.Database.CommandTimeout = 60000;
                    return db.Database.SqlQuery<ProductionPlanningProduct>("getProductionPlanningProducts").ToList();
                }
            }
            catch (Exception ex) { error = ex; return null; }
        }

        public Inventory_ProductionPlanning_Master saveProductionPlanningMaster(string MPSCode, DateTime ScheduleDate, int YearNo, int MonthNo, int BatchInProgress, int TotalBatchRequired, int UserID)
        {
            try
            {
                using (ProductionPlanningEntities db = new ProductionPlanningEntities())
                {
                    var ppm = new Inventory_ProductionPlanning_Master();

                    ppm.MPSCode = MPSCode;

                    ppm.ScheduleDate = ScheduleDate;
                    ppm.YearNo = YearNo;
                    ppm.MonthNo = MonthNo;

                    ppm.CreatedById = UserID;
                    ppm.BatchInProgress = BatchInProgress;
                    ppm.TotalBatchRequired = TotalBatchRequired;
                    ppm.CreatedOn = DateTime.Now;

                    db.Inventory_ProductionPlanning_Master.Add(ppm);
                    db.SaveChanges();

                    return ppm;
                }
            }
            catch (Exception ex) { error = ex; return null; }
        }

        public int saveProductionPlanningDetails(int MPSID, MasterProductionSchedule mps)
        {
            try
            {
                using (ProductionPlanningEntities db = new ProductionPlanningEntities())
                {
                    var ppd = new Inventory_ProductionPlanning_Details();

                    ppd.MPSID = MPSID;
                    ppd.ProductID = mps.ProductID;
                    ppd.TotalBatchInProgress = (int)mps.TotalBatchInProgress.GetValueOrDefault();
                    ppd.TotalBatchOutputInProgress = (int)mps.TotalBatchOutputInProgress.GetValueOrDefault();

                    ppd.TotalFreeStock = (int)mps.TotalFreeStock.GetValueOrDefault();
                    ppd.TotalInProgress = (int)mps.TotalInProgress.GetValueOrDefault();

                    ppd.SalesUptoQty = (int)mps.SalesUptoQty.GetValueOrDefault();
                    ppd.LastMonthSalesQty = (int)mps.LastMonthSalesQty.GetValueOrDefault();
                    ppd.TwoMonthsAgoSalesQty = (int)mps.TwoMonthsAgoSalesQty.GetValueOrDefault();

                    ppd.ForecastCurrentMonthSampleQty = (int)mps.ForecastCurrentMonthSampleQty.GetValueOrDefault();
                    ppd.ForecastCurrentMonthCommercialQty = (int)mps.ForecastCurrentMonthCommercialQty.GetValueOrDefault();

                    ppd.ForecastMonth1SampleQty = (int)mps.ForecastMonth1SampleQty.GetValueOrDefault();
                    ppd.ForecastMonth1CommercialQty = (int)mps.ForecastMonth1CommercialQty.GetValueOrDefault();

                    ppd.ForecastMonth2SampleQty = (int)mps.ForecastMonth2SampleQty.GetValueOrDefault();
                    ppd.ForecastMonth2CommercialQty = (int)mps.ForecastMonth2CommercialQty.GetValueOrDefault();

                    ppd.ForecastMonth3SampleQty = (int)mps.ForecastMonth3SampleQty.GetValueOrDefault();
                    ppd.ForecastMonth3CommercialQty = (int)mps.ForecastMonth3CommercialQty.GetValueOrDefault();

                    ppd.BatchUnitQuantity = (int)mps.BatchUnitQuantity.GetValueOrDefault();
                    ppd.DayCoverSale = (int)mps.DayCoverSale.GetValueOrDefault();

                    ppd.DayCoverForecast = (int)mps.DayCoverForecast.GetValueOrDefault();
                    ppd.NoOfBatchRequired = (int)mps.NoOfBatchRequired.GetValueOrDefault();

                    ppd.NoOfBatchRequiredOutput = (int)mps.NoOfBatchRequiredOutput.GetValueOrDefault();
                    ppd.TotalQuantityDayCoverSale = (int)mps.TotalQuantityDayCoverSale.GetValueOrDefault();
                    ppd.TotalQuantityDayCoverForecast = (int)mps.TotalQuantityDayCoverForecast.GetValueOrDefault();

                    db.Inventory_ProductionPlanning_Details.Add(ppd);
                    db.SaveChanges();

                    return ppd.ID;
                }
            }
            catch (Exception ex) { error = ex; return 0; }
        }

        public Boolean saveProductionPlanningMaterialDetails(int DetailsID, int ProductID, string MaterialCode, Nullable<decimal> TotalBatchQuantity, Nullable<decimal> FreeStock, Nullable<decimal> RequisitionQuantity, Nullable<decimal> BookingQuantity, Nullable<decimal> QuarantineQuantity)
        {
            try
            {
                using (ProductionPlanningEntities db = new ProductionPlanningEntities())
                {
                    var ppm = new Inventory_ProductionPlanning_MaterialDetails();

                    ppm.DetailsID = DetailsID;
                    ppm.ProductID = ProductID;
                    ppm.MaterialCode = MaterialCode;

                    ppm.TotalBatchQuantity = TotalBatchQuantity;
                    ppm.FreeStock = FreeStock;
                    ppm.RequisitionQuantity = RequisitionQuantity;
                    ppm.BookingQuantity = BookingQuantity;
                    ppm.QuarantineQuantity = QuarantineQuantity;

                    db.Inventory_ProductionPlanning_MaterialDetails.Add(ppm);
                    db.SaveChanges();

                    return true;
                }
            }
            catch (Exception ex) { error = ex; return false; }
        }

        public List<MPSDetails> getProductionScheduleList()
        {
            try
            {
                using (ProductionPlanningEntities db = new ProductionPlanningEntities())
                {
                    //db.Configuration.ProxyCreationEnabled = false;

                    return (from m in db.Inventory_ProductionPlanning_Master
                            join e in db.Employees on m.CreatedById equals e.UserID
                            orderby m.CreatedOn descending
                            select new MPSDetails
                            {
                                MPSID = m.MPSID,
                                MPSCode = m.MPSCode,
                                YearNo = m.YearNo,
                                MonthNo = m.MonthNo,
                                ScheduleDate = m.ScheduleDate,
                                TotalBatchRequired = m.TotalBatchRequired,
                                BatchInProgress = m.BatchInProgress,
                                ShortagePercent = m.ShortagePercent,
                                EmployeeName = e.EmployeeName
                            }

                                  ).ToList();
                }
            }
            catch (Exception ex) { error = ex; return null; }
        }

        public List<Inventory_ProductionPlanning_Details> getProductionScheduleDetails(int MPSID)
        {
            try
            {
                using (ProductionPlanningEntities db = new ProductionPlanningEntities())
                {
                    db.Configuration.ProxyCreationEnabled = false;
                    return db.Inventory_ProductionPlanning_Details.Where(p => p.MPSID == MPSID && p.NoOfBatchRequired > 0).ToList();
                }
            }
            catch (Exception ex) { error = ex; return null; }
        }

        public List<Inventory_ProductionPlanning_MaterialDetails> getProductionScheduleMaterialDetails(int DetailsID)
        {
            try
            {
                using (ProductionPlanningEntities db = new ProductionPlanningEntities())
                {
                    db.Configuration.ProxyCreationEnabled = false;
                    return db.Inventory_ProductionPlanning_MaterialDetails.Where(p => p.DetailsID == DetailsID).ToList();
                }
            }
            catch (Exception ex) { error = ex; return null; }
        }

        public List<Inventory_ProductionPlanning_MaterialDetails> getProductionScheduleMaterialDetails(string MPSCode)
        {
            try
            {
                using (ProductionPlanningEntities db = new ProductionPlanningEntities())
                {
                    var result = (from pm in db.Inventory_ProductionPlanning_Master
                                  join pd in db.Inventory_ProductionPlanning_Details on pm.MPSID equals pd.MPSID
                                  join md in db.Inventory_ProductionPlanning_MaterialDetails on pd.ID equals md.DetailsID
                                  where pm.MPSCode == MPSCode
                                  select md
                                   ).ToList<Inventory_ProductionPlanning_MaterialDetails>();

                    return result;
                }
            }
            catch (Exception ex) { error = ex; return null; }
        }

        public string getNewMPSCode(int YearNo, int MonthNo)
        {
            try
            {
                string MPSCODE = new DateTime(YearNo, MonthNo, 1).ToString("yyyyMMMdd");

                using (ProductionPlanningEntities db = new ProductionPlanningEntities())
                {
                    var ID = db.Inventory_ProductionPlanning_Master.Where(p => p.MPSCode.Contains(MPSCODE.Substring(0, 7))).Count();
                    if (ID <= 0) return MPSCODE;
                    else return MPSCODE.Substring(0, 7) + (ID + 1).ToString("D2");
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return DateTime.Now.ToString("yyyyMMMdd");
            }
        }

        public void deleteZeroBatchRequired(int MPSID)
        {
            try
            {
                using (ProductionPlanningEntities db = new ProductionPlanningEntities())
                {
                    var del = db.Inventory_ProductionPlanning_Details.Where(p => p.MPSID == MPSID && p.NoOfBatchRequired <= 0);
                    db.Inventory_ProductionPlanning_Details.RemoveRange(del);
                    db.SaveChanges();
                }
            }
            catch (Exception ex) { error = ex; }
        }

        public void updateMaterialShortage(string MPSCode)
        {
            try
            {
                ProductRepositories pRepo = new ProductRepositories();
                var materials = pRepo.getProductAllActiveMaterial().OrderBy(m => m.MaterialName);

                List<PMSMaterialAvailableReport> report = new List<PMSMaterialAvailableReport>();

                ProductionPlanningRepositories ppr = new ProductionPlanningRepositories();
                var materialDetails = ppr.getProductionScheduleMaterialDetails(MPSCode);

                foreach (var material in materials)
                {
                    PMSMaterialAvailableReport pr = new PMSMaterialAvailableReport();

                    var details = materialDetails.Where(m => m.MaterialCode == material.MaterialCode).ToList();

                    if (details != null)
                    {
                        var TotalBatchRequiredQuantity = details.Sum(m => m.TotalBatchQuantity);
                        var totalBookingQuantity = details.Sum(m => m.BookingQuantity);

                        pr.TotalBatchRequiredQuantity = TotalBatchRequiredQuantity;
                        pr.FreeStockQuantity = details[0].FreeStock;
                        pr.RequisitionQuantity = details[0].RequisitionQuantity;
                        pr.BookingQuantity = totalBookingQuantity;
                        pr.QuarantineQuantity = details[0].QuarantineQuantity;

                        pr.ActualFreeStockQuantity = ProductionPlanning.getActualFreeStock(pr.FreeStockQuantity.GetValueOrDefault(), pr.QuarantineQuantity.GetValueOrDefault(), pr.BookingQuantity.GetValueOrDefault());

                        pr.TotalAvailableQuantity = ProductionPlanning.getAvailableQuantity(pr.ActualFreeStockQuantity.GetValueOrDefault(), pr.TotalBatchRequiredQuantity.GetValueOrDefault());

                        report.Add(pr);
                    }
                }

                decimal positiveMaterial = report.Where(p => p.TotalAvailableQuantity > 0).Count();
                decimal negativeMaterial = report.Where(p => p.TotalAvailableQuantity <= 0).Count();

                decimal ShortagePercent = (negativeMaterial / (positiveMaterial + negativeMaterial)) * 100;

                using (ProductionPlanningEntities db = new ProductionPlanningEntities())
                {
                    var sp = db.Inventory_ProductionPlanning_Master.Where(p => p.MPSCode == MPSCode).FirstOrDefault();
                    sp.ShortagePercent = ShortagePercent;
                    db.SaveChanges();
                }
            }
            catch (Exception ex) { error = ex; }
        }

        public List<ProductionTransferStatement> getProductionTransferStatement(string FromDate, string ToDate)
        {
            try
            {
                var fromDate = new SqlParameter("@FromDate", FromDate);
                var toDate = new SqlParameter("@ToDate", ToDate);

                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.Database.SqlQuery<ProductionTransferStatement>("getInventoryProductionTransferDetails @FromDate, @ToDate", fromDate, toDate).ToList();
                }
            }
            catch (Exception ex) { error = ex; return null; }
        }

        public int savePPICSchedule(DateTime ScheduleStartDate, string CreatedByID, int ProductID)
        {
            try
            {
                string ScheduleCode = getPPICScheduleCode(ScheduleStartDate);

                using (ProductionPlanningEntities db = new ProductionPlanningEntities())
                {
                    int scheduleID = 0;
                    var ppic = db.Inventory_ProductionPlanning_BatchSchedule.Where(p => p.ScheduleCode == ScheduleCode).FirstOrDefault();

                    if (ppic == null)
                    {
                        var ps = new Inventory_ProductionPlanning_BatchSchedule();

                        ps.ScheduleCode = ScheduleCode;
                        ps.CreatedOn = DateTime.Now;
                        ps.CreatedByID = CreatedByID;

                        db.Inventory_ProductionPlanning_BatchSchedule.Add(ps);
                        db.SaveChanges();
                        scheduleID = ps.ID;
                    }
                    else
                    {
                        ppic.UpdatedByID = CreatedByID;
                        ppic.UpdatedOn = DateTime.Now;

                        db.SaveChanges();
                        scheduleID = ppic.ID;

                        var pp = db.Inventory_ProductionPlanning_BatchSchedule_Details.Where(s => s.ScheduleID == scheduleID && s.ProductID == ProductID);
                        db.Inventory_ProductionPlanning_BatchSchedule_Details.RemoveRange(pp);

                        db.SaveChanges();
                    }

                    return scheduleID;
                }
            }
            catch (Exception ex) { error = ex; return 0; }
        }

        public string getPPICScheduleCode(DateTime ScheduleStartDate)
        {
            try
            {
                return ScheduleStartDate.ToString("yyyyMMM");
            }
            catch (Exception ex) { error = ex; return ""; }
        }

        public Boolean savePPICScheduleDetails(int ScheduleID, int ProductID, ProductScheduleBatchDetails bs)
        {
            try
            {
                using (ProductionPlanningEntities db = new ProductionPlanningEntities())
                {
                    var ppic = db.Inventory_ProductionPlanning_BatchSchedule_Details.Where(p => p.ScheduleID == ScheduleID && p.ProductID == ProductID && p.BatchScheduleDate == bs.ScheduleStartDate).FirstOrDefault();

                    if (ppic == null)
                    {
                        var ps = new Inventory_ProductionPlanning_BatchSchedule_Details();

                        ps.ScheduleID = ScheduleID;
                        ps.ProductID = ProductID;
                        ps.BatchScheduleDate = bs.ScheduleStartDate;
                        ps.TotalBatchQuantity = bs.ScheduleQuantity;

                        db.Inventory_ProductionPlanning_BatchSchedule_Details.Add(ps);
                        db.SaveChanges();
                    }
                    else
                    {
                        ppic.BatchScheduleDate = bs.ScheduleStartDate;
                        ppic.TotalBatchQuantity = bs.ScheduleQuantity;

                        db.SaveChanges();
                    }

                    return true;
                }
            }
            catch (Exception ex) { error = ex; return false; }
        }

        public List<ProductScheduleBatchDetails> getPPICProductBatchScheduleList(int ProductID)
        {
            try
            {
                var productID = new SqlParameter("@ProductID", ProductID);

                using (ProductionPlanningEntities db = new ProductionPlanningEntities())
                {
                    return db.Database.SqlQuery<ProductScheduleBatchDetails>("getProductBatchScheduleList @ProductID", productID).ToList();
                }
            }
            catch (Exception ex) { error = ex; return null; }
        }

        public List<Inventory_ProductionPlanning_BatchSchedule_Details> getPPICProductBatchScheduleListForAllProducts()
        {
            try
            {
                using (ProductionPlanningEntities db = new ProductionPlanningEntities())
                {
                    DateTime monthFirstDate = DateTime.Now.AddDays(-(DateTime.Now.Day - 1)).Date;
                    return db.Inventory_ProductionPlanning_BatchSchedule_Details.Where(i => i.BatchScheduleDate >= monthFirstDate).ToList();
                }
            }
            catch (Exception ex) { error = ex; return null; }
        }

        public List<ProductBatchTotalQuantity> getPPICBatchScheduleByProduct()
        {
            try
            {
                using (ProductionPlanningEntities db = new ProductionPlanningEntities())
                {
                    return db.Database.SqlQuery<ProductBatchTotalQuantity>("getProductBatchTotalQuantity").ToList();
                }
            }
            catch (Exception ex) { error = ex; return null; }
        }

        public List<PPICProductBatchCreationSummary> getProductBatchCreationSummary()
        {
            try
            {
                using (ProductionPlanningEntities db = new ProductionPlanningEntities())
                {
                    DateTime monthFirstDate = DateTime.Now.AddDays(-(DateTime.Now.Day - 1)).Date;

                    return db.Inventory_ProductionPlanning_BatchSchedule_Details
                        .Where(i => i.BatchScheduleDate >= monthFirstDate)
                        .GroupBy(p => p.ProductID)
                        .Select(p => new PPICProductBatchCreationSummary
                        {
                            ProductID = p.FirstOrDefault().ProductID,
                            Quantity = p.Sum(s => s.TotalBatchQuantity)
                        })
                        .ToList();
                }
            }
            catch (Exception ex) { error = ex; return null; }
        }

        public List<PPICProductBatchMonthlyScheduleQuantity> getPPICProductBatchMonthlyScheduleQuantity()
        {
            try
            {
                using (ProductionPlanningEntities db = new ProductionPlanningEntities())
                {
                    DateTime monthFirstDate = DateTime.Now.AddDays(-(DateTime.Now.Day - 1)).Date;

                    return db.Inventory_ProductionPlanning_BatchSchedule_Details
                        .Where(i => i.BatchScheduleDate >= monthFirstDate)
                        .GroupBy(p => p.BatchScheduleDate.Value.Month)
                        .Select(p => new PPICProductBatchMonthlyScheduleQuantity
                        {
                            Month = p.FirstOrDefault().BatchScheduleDate,
                            Quantity = p.Sum(s => s.TotalBatchQuantity)
                        })
                        .ToList();
                }
            }
            catch (Exception ex) { error = ex; return null; }
        }

        public Boolean saveMaterialShortageReport(MaterialShortageReportData bs, string EmployeeID)
        {
            try
            {
                DateTime dtMonth = DateTime.Now;

                using (ProductionPlanningEntities db = new ProductionPlanningEntities())
                {
                    for (var x = 0; x < 6; x++)
                    {
                        var ppic = db.Material_Shortage.Where(m => m.MaterialCode == bs.MaterialCode && m.YearNo == dtMonth.Year && m.MonthNo == dtMonth.Month).FirstOrDefault();

                        if (ppic == null)
                        {
                            var ps = new Material_Shortage();

                            ps.MaterialCode = bs.MaterialCode;
                            ps.YearNo = dtMonth.Year;
                            ps.MonthNo = dtMonth.Month;

                            ps.FreeStockOnReportDate = bs.CurrentFreeStock;

                            ps.BookingQuantity = bs.BookingQuantity;
                            ps.QuarantineQuantity = bs.QuarantineQuantity;

                            if (x == 0) ps.FreeStockAfterBatch = bs.Month1Stock;
                            else if (x == 1) ps.FreeStockAfterBatch = bs.Month2Stock;
                            else if (x == 2) ps.FreeStockAfterBatch = bs.Month3Stock;
                            else if (x == 3) ps.FreeStockAfterBatch = bs.Month4Stock;
                            else if (x == 4) ps.FreeStockAfterBatch = bs.Month5Stock;
                            else if (x == 5) ps.FreeStockAfterBatch = bs.Month6Stock;

                            ps.CreatedByID = EmployeeID;
                            db.Material_Shortage.Add(ps);
                            db.SaveChanges();
                        }
                        else
                        {
                            ppic.FreeStockOnReportDate = bs.CurrentFreeStock;

                            ppic.BookingQuantity = bs.BookingQuantity;
                            ppic.QuarantineQuantity = bs.QuarantineQuantity;

                            if (x == 0) ppic.FreeStockAfterBatch = bs.Month1Stock;
                            else if (x == 1) ppic.FreeStockAfterBatch = bs.Month2Stock;
                            else if (x == 2) ppic.FreeStockAfterBatch = bs.Month3Stock;
                            else if (x == 3) ppic.FreeStockAfterBatch = bs.Month4Stock;
                            else if (x == 4) ppic.FreeStockAfterBatch = bs.Month5Stock;
                            else if (x == 5) ppic.FreeStockAfterBatch = bs.Month6Stock;

                            db.SaveChanges();
                        }

                        dtMonth = dtMonth.AddMonths(1);
                    }
                    return true;
                }
            }
            catch (Exception ex) { error = ex; return false; }
        }

        public List<Material_Shortage> getMaterialShortageList()
        {
            try
            {
                using (ProductionPlanningEntities db = new ProductionPlanningEntities())
                {
                    DateTime monthFirstDate = DateTime.Now.Date;
                    return db.Material_Shortage.Where(m => m.YearNo >= monthFirstDate.Year).ToList();
                }
            }
            catch (Exception ex) { error = ex; return null; }
        }

        public List<MaterialProductMonthlyBatch> getMaterialProductMonthlyBatch(string MaterialCode)
        {
            try
            {
                var materialCode = new SqlParameter("@MaterialCode", MaterialCode);

                using (ProductionPlanningEntities db = new ProductionPlanningEntities())
                {
                    return db.Database.SqlQuery<MaterialProductMonthlyBatch>("getMaterialProductMonthlyBatch @MaterialCode", materialCode).ToList();
                }
            }
            catch (Exception ex) { error = ex; return null; }
        }

        public List<MaterialMonthlyShortage> getMaterialMonthlyShortageReport(int Year, int Month)
        {
            try
            {
                using (ProductionPlanningEntities db = new ProductionPlanningEntities())
                {
                    var reportYear = new SqlParameter("@ReportYear", Year);
                    var reportMonth = new SqlParameter("@ReportMonth", Month);

                    return db.Database.SqlQuery<MaterialMonthlyShortage>("getMaterialMonthlyShortage @ReportYear, @ReportMonth", reportYear, reportMonth).ToList();
                }
            }
            catch (Exception ex) { error = ex; return null; }
        }

        public List<ProductMaterialShortageDetails> getProductMaterialShortageDetails(string ProductID)
        {
            try
            {
                using (ProductionPlanningEntities db = new ProductionPlanningEntities())
                {
                    var productID = new SqlParameter("@ProductID", ProductID);
                    return db.Database.SqlQuery<ProductMaterialShortageDetails>("getProductMaterialShortageDetails @ProductID", productID).ToList();
                }
            }
            catch (Exception ex) { error = ex; return null; }
        }

        public Boolean saveNewPPICProductionSchedule(Inventory_PPIC_ProductionSchedule schedule)
        {
            try
            {
                using (ProductionPlanningEntities db = new ProductionPlanningEntities())
                {
                    Inventory_PPIC_ProductionSchedule sch = new Inventory_PPIC_ProductionSchedule();

                    int scheduleNo = getCurrentMonthTotalSchedule(schedule.ScheduleStartDate.GetValueOrDefault());
                    sch.MPSID = getLastMPSID();
                    sch.ScheduleCode = schedule.ScheduleStartDate.GetValueOrDefault().ToString("yyyyMMM") + scheduleNo.ToString("D2");
                    sch.YearNo = schedule.ScheduleStartDate.Value.Year;  //DateTime.Now.Year;
                    sch.MonthNo = schedule.ScheduleStartDate.Value.Month;
                    sch.ScheduleNo = scheduleNo;
                    sch.ScheduleStartDate = schedule.ScheduleStartDate;
                    sch.ScheduleEndDate = schedule.ScheduleEndDate;
                    sch.Remarks = schedule.Remarks;
                    sch.CreatedOn = DateTime.Now;
                    sch.CreatedBy = schedule.CreatedBy;

                    sch.MPSBatchScheduleID = getMPSLastBatchScheduleID();

                    db.Inventory_PPIC_ProductionSchedule.Add(sch);
                    db.SaveChanges();

                    return true;
                }
            }
            catch (Exception ex) { error = ex; return false; }
        }

        public Boolean updateProductionSchedule(Inventory_PPIC_ProductionSchedule schedule)
        {
            try
            {
                using (ProductionPlanningEntities db = new ProductionPlanningEntities())
                {
                    Inventory_PPIC_ProductionSchedule sch = db.Inventory_PPIC_ProductionSchedule.Where(s => s.ID == schedule.ID).FirstOrDefault();

                    if (sch != null)
                    {
                        sch.MPSID = schedule.MPSID;
                        sch.ScheduleCode = sch.ScheduleCode;
                        sch.YearNo = schedule.YearNo; //DateTime.Now.Year;
                        sch.MonthNo = schedule.MonthNo; //DateTime.Now.Month;
                        sch.ScheduleNo = schedule.ScheduleNo;

                        sch.ScheduleStartDate = schedule.ScheduleStartDate;
                        sch.ScheduleEndDate = schedule.ScheduleEndDate;
                        sch.Remarks = schedule.Remarks;

                        sch.CreatedOn = DateTime.Now;
                        sch.UpdatedByID = schedule.CreatedBy;
                        sch.UpdatedOn = DateTime.Now;

                        sch.MPSBatchScheduleID = getMPSLastBatchScheduleID();

                        db.SaveChanges();
                    }

                    return true;
                }
            }
            catch (Exception ex) { error = ex; return false; }
        }

        private int getMPSLastBatchScheduleID()
        {
            try
            {
                using (ProductionPlanningEntities db = new ProductionPlanningEntities())
                {
                    return db.Inventory_ProductionPlanning_BatchSchedule.OrderByDescending(b => b.ID).Take(1).FirstOrDefault().ID;
                }
            }
            catch (Exception ex) { error = ex; return 0; }
        }

        public int getLastMPSID()
        {
            try
            {
                using (ProductionPlanningEntities db = new ProductionPlanningEntities())
                {
                    return db.Inventory_ProductionPlanning_Master.OrderByDescending(i => i.CreatedOn).Take(1).FirstOrDefault().MPSID;
                }
            }
            catch (Exception ex) { error = ex; return 0; }
        }

        public int getCurrentMonthTotalSchedule(DateTime ScheduleStartDate)
        {
            try
            {
                using (ProductionPlanningEntities db = new ProductionPlanningEntities())
                {
                    return db.Inventory_PPIC_ProductionSchedule.Where(p => p.YearNo == ScheduleStartDate.Year && p.MonthNo == ScheduleStartDate.Month).Count() + 1;
                }
            }
            catch (Exception ex) { error = ex; return 1; }
        }

        public List<InventoryPPICProductionSchedule> getInventoryPPICProductionScheduleList()
        {
            try
            {
                using (ProductionPlanningEntities db = new ProductionPlanningEntities())
                {
                    return db.Database.SqlQuery<InventoryPPICProductionSchedule>("getInventoryPPICProductionSchedule").ToList();
                }
            }
            catch (Exception ex) { error = ex; return null; }
        }

        public List<InventoryPPICProductionScheduleDetails> getInventoryPPICProductionScheduleDetails(int ScheduleID)
        {
            try
            {
                using (ProductionPlanningEntities db = new ProductionPlanningEntities())
                {
                    var scheduleID = new SqlParameter("@ScheduleID", ScheduleID);

                    return db.Database.SqlQuery<InventoryPPICProductionScheduleDetails>("getInventoryPPICProductionScheduleDetails @ScheduleID", scheduleID).ToList();
                }
            }
            catch (Exception ex) { error = ex; return null; }
        }

        public Boolean saveProductionScheduleDetails(ProductionScheduleDetails details, int ScheduleID, string CreatedByID)
        {
            try
            {
                using (ProductionPlanningEntities db = new ProductionPlanningEntities())
                {
                    var schedule = db.Inventory_PPIC_ProductionSchedule_Details.Where(s => s.ProductScheduleID == ScheduleID && s.ProductID == details.ProductID).FirstOrDefault();

                    if (schedule == null)
                    {
                        Inventory_PPIC_ProductionSchedule_Details newSchedule = new Inventory_PPIC_ProductionSchedule_Details();

                        newSchedule.ProductScheduleID = ScheduleID;
                        newSchedule.ProductID = details.ProductID;
                        newSchedule.TotalBatch = details.TotalBatch;
                        newSchedule.Remarks = details.Remarks;
                        newSchedule.BatchPriority = details.BatchPriority;

                        newSchedule.UpdatedBy = CreatedByID;
                        newSchedule.CreatedOn = DateTime.Now;

                        db.Inventory_PPIC_ProductionSchedule_Details.Add(newSchedule);
                    }
                    else
                    {
                        schedule.BatchPriority = details.BatchPriority;
                        schedule.TotalBatch = details.TotalBatch;
                        schedule.Remarks = details.Remarks;
                        schedule.UpdatedBy = CreatedByID;
                        schedule.UpdatedOn = DateTime.Now;
                    }

                    db.SaveChanges();

                    return true;
                }
            }
            catch (Exception ex) { error = ex; return false; }
        }

        public int getLastScheduleID()
        {
            try
            {
                using (ProductionPlanningEntities db = new ProductionPlanningEntities())
                {
                    return db.Inventory_PPIC_ProductionSchedule.OrderByDescending(i => i.CreatedOn).Take(1).FirstOrDefault().ID;
                }
            }
            catch (Exception ex) { error = ex; return 0; }
        }

        public List<ProductionStatus> getProductionStatus(string ProductLocation = "0")
        {
            try
            {
                if (string.IsNullOrEmpty(ProductLocation)) ProductLocation = "0";

                using (InventoryEntities db = new InventoryEntities())
                {
                    var productLocation = new SqlParameter("@ProductLocation", ProductLocation);

                    return db.Database.SqlQuery<ProductionStatus>("getProductionStatus @ProductLocation", productLocation).ToList();
                }
            }
            catch (Exception ex) { error = ex; return null; }
        }

        public List<ProcessDef> getProductionProcessList()
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.ProcessDefs.ToList();
                }
            }
            catch (Exception ex) { error = ex; return null; }
        }

        public List<DosageForm> getDosageForm()
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.DosageForms.ToList();
                }
            }
            catch (Exception ex) { error = ex; return null; }
        }

        public Boolean createMRP()
        {
            try
            {
                using (ProductionPlanningEntities db = new ProductionPlanningEntities())
                {
                    db.Database.CommandTimeout = 600000;
                    db.Database.ExecuteSqlCommand("updateMaterialMonthlyShortage");
                }
                return true;
            }
            catch (Exception ex) { error = ex; return false; }
        }

        public Boolean saveProductionScheduleProduct(int ScheduleID, int ProductID, int BatchNo)
        {
            try
            {
                var scheduleID = new SqlParameter("@ProductionScheduleID", ScheduleID);
                var productID = new SqlParameter("@ProductID", ProductID);
                var batchNo = new SqlParameter("@BatchNo", BatchNo);

                using (MISEntities db = new MISEntities())
                {
                    db.Database.ExecuteSqlCommand("updateProductionScheduleBatch @ProductionScheduleID, @ProductID, @BatchNo", scheduleID, productID, batchNo);
                    return true;
                }
            }
            catch (Exception ex) { error = ex; return false; }
        }

        public object getMaterialShortageReport(int YearNo, int MonthNo)
        {
            try
            {
                MaterialRepositories mRepo = new MaterialRepositories();
                ProductRepositories pRepo = new ProductRepositories();

                var materials = getMaterialMonthlyShortageReport(YearNo, MonthNo);

                var materialFreeStock = mRepo.getMaterialFreeStock("0");
                var materialProductionFloorStock = mRepo.getMaterialProductionFloorStock("0");

                var requisitionQuantity = mRepo.getMaterialRequisitionQuantity("0");
                var purchaseOrderQuantity = mRepo.getMaterialPurchaseOrderQuantity("0");
                var bookingQuantity = pRepo.getProductMaterialBookingQuantity(0);
                var quarantineQuantity = pRepo.getProductMaterialQuarantineQuantity(0);
                var intermediateMaterials = mRepo.getIntermediateMaterials();
                var materialVersion = mRepo.getMaterialVersion("0");
                var partialPO = mRepo.getProductMaterialPendingPOOrLCQuantity(0);
                var retestQuantity = mRepo.getMaterialRetestQuantity("0");

                foreach (var material in materials)
                {
                    material.IsIntermediateMaterial = false;

                    if (material.MaterialCode == "PS-SC-020")
                    {
                    }

                    if (materialVersion != null)
                    {
                        var version = materialVersion.Where(m => m.MaterialCode == material.MaterialCode).FirstOrDefault();
                        if (version != null)
                        {
                            material.VersionNo = version.VersionNo;
                        }
                    }

                    var ims = intermediateMaterials.Where(m => m.MaterialCodeFrom == material.MaterialCode).FirstOrDefault();
                    if (ims != null) material.IsIntermediateMaterial = true;

                    // Current Free Stock
                    var currentFreeStock = materialFreeStock.Where(m => m.MaterialCode == material.MaterialCode).FirstOrDefault();
                    if (currentFreeStock != null) material.CurrentFreeStock = currentFreeStock.FreeStockQuantity;

                    // Free Stock
                    var freeStock = materialFreeStock.Where(m => m.MaterialCode == material.MaterialCode).FirstOrDefault();
                    if (freeStock != null) material.FreeStock = freeStock.FreeStockQuantity;

                    // Production Floor Stock
                    var pfStock = materialProductionFloorStock.Where(m => m.MaterialCode == material.MaterialCode).FirstOrDefault();
                    if (pfStock != null) material.ProductionFloorStock = pfStock.ProductFloorStock;

                    // Requisition Quantity
                    var requistion = requisitionQuantity.Where(m => m.MaterialCode == material.MaterialCode).FirstOrDefault();
                    if (requistion != null)
                    {
                        material.RequisitionQuantity = requistion.RequisitionQuantity;
                        material.RequisitionDate = requistion.RequisitionDate;
                    }

                    // Purchase Order Quantity
                    var poQuantity = purchaseOrderQuantity.Where(m => m.MaterialCode == material.MaterialCode).FirstOrDefault();
                    if (poQuantity != null) material.POQuantity = poQuantity.POQuantity;

                    // Booking Quantity
                    var booking = bookingQuantity.Where(m => m.MaterialCode == material.MaterialCode).FirstOrDefault();
                    if (booking != null) material.BookingQuantity = booking.BookingQty;

                    // Quarantine Quantity
                    var quarantine = quarantineQuantity.Where(m => m.MaterialCode == material.MaterialCode).FirstOrDefault();
                    if (quarantine != null) material.QuarantineQuantity = quarantine.QuarantineQty;

                    if (retestQuantity != null)
                    {
                        var retestQty = retestQuantity.FirstOrDefault(r => r.Materialcode == material.MaterialCode);
                        if (retestQty != null) material.RetestQuantity = retestQty.ReTestQty;
                    }

                    var POR = partialPO.FirstOrDefault(p => p.MaterialCode == material.MaterialCode);
                    if (POR != null)
                    {
                        material.PORequisitionQuantity = POR.RequisitionQuantity;
                        material.PODoneQuantity = POR.POQuantity;

                        material.PORemainingQuantity = ProductionPlanning.getPORemainingQuantity(POR.RequisitionQuantity, POR.POQuantity);
                        if (material.PORemainingQuantity < 0) material.PORemainingQuantity = 0;
                    }

                    material.ActualStockQuantity = ProductionPlanning.getActualFreeStockQuantity(material.FreeStock, material.QuarantineQuantity, material.BookingQuantity);
                    material.AvailableQuantity = ProductionPlanning.getMaterialAvailableQuantity(material.ActualStockQuantity, material.TotalBatchRequiredQuantity);
                    material.NewRequisitionQuantity = ProductionPlanning.getMaterialNewRequisitionQuantity(material.AvailableQuantity, material.RequisitionQuantity, material.POQuantity, material.PORemainingQuantity);

                    if (material.NewRequisitionQuantity < 0) material.NewRequisitionQuantity = 0;
                }

                return materials;
            }
            catch (Exception ex) { error = ex; return null; }
        }

        public object getMaterialShortageReport()
        {
            try
            {
                List<PPICMaterialShortageReport> report = new List<PPICMaterialShortageReport>();

                MaterialRepositories mrepo = new MaterialRepositories();
                ProductionPlanningRepositories repo = new ProductionPlanningRepositories();
                RequisitionRepositories rRepo = new RequisitionRepositories();
                ProductRepositories pRepo = new ProductRepositories();

                var materialFreeStock = mrepo.getMaterialFreeStock("0");
                var materialProductionFloorStock = mrepo.getMaterialProductionFloorStock("0");

                var requisitionQuantity = mrepo.getMaterialRequisitionQuantity("0");
                var purchaseOrderQuantity = mrepo.getMaterialPurchaseOrderQuantity("0");

                var bookingQuantity = pRepo.getProductMaterialBookingQuantity(0);
                var quarantineQuantity = pRepo.getProductMaterialQuarantineQuantity(0);
                var intermediateMaterials = mrepo.getIntermediateMaterials();
                var materialPurchaseStatus = rRepo.getRequisitionAllMaterialPurchaseStatus();
                var retestQuantity = mrepo.getMaterialRetestQuantity("0");

                var materials = mrepo.getMaterialList("0");
                var materialShortage = repo.getMaterialShortageList();

                DateTime reportMonth = DateTime.Now;

                foreach (var material in materials)
                {
                    PPICMaterialShortageReport rpt = new PPICMaterialShortageReport();

                    rpt.MaterialCode = material.MaterialCode;
                    rpt.MaterialName = material.MaterialName;
                    rpt.UOM = material.UOM;
                    rpt.MaterialType = material.ProductTypeName;
                    rpt.MaterialCategory = material.CategoryName;
                    rpt.ProductPriorityCode = material.ProductPriorityCode;

                    rpt.MOQ = material.MOQ;
                    rpt.SourceType = material.SourceType;
                    rpt.LeadTime = material.LeadTime;
                    rpt.IsIntermediateMaterial = false;

                    if (material.MaterialCode == "PS-IS-009")
                    {
                    }

                    if (materialPurchaseStatus != null)
                    {
                        var mps = materialPurchaseStatus.Where(m => m.MaterialCode == material.MaterialCode).FirstOrDefault();
                        if (mps != null) rpt.PurchaseStatus = mps.PurchaseStatus;
                    }

                    // Intermediate Material

                    if (intermediateMaterials != null)
                    {
                        var ims = intermediateMaterials.Where(m => m.MaterialCodeFrom == material.MaterialCode).FirstOrDefault();
                        if (ims != null) rpt.IsIntermediateMaterial = true;
                    }

                    // Current Free Stock
                    var currentFreeStock = materialFreeStock.Where(m => m.MaterialCode == material.MaterialCode).FirstOrDefault();
                    if (currentFreeStock != null) rpt.CurrentFreeStock = currentFreeStock.FreeStockQuantity;

                    // Free Stock
                    var freeStock = materialFreeStock.Where(m => m.MaterialCode == material.MaterialCode).FirstOrDefault();
                    if (freeStock != null) rpt.FreeStock = freeStock.FreeStockQuantity;

                    // Production Floor Stock
                    if (materialProductionFloorStock != null)
                    {
                        var floorStock = materialProductionFloorStock.Where(m => m.MaterialCode == material.MaterialCode).FirstOrDefault();
                        if (floorStock != null) rpt.ProductionFloorStock = floorStock.ProductFloorStock;
                    }

                    // Requisition Quantity
                    var requistion = requisitionQuantity.Where(m => m.MaterialCode == rpt.MaterialCode).FirstOrDefault();
                    if (requistion != null)
                    {
                        rpt.RequisitionQuantity = requistion.RequisitionQuantity;
                        rpt.RequisitionDate = requistion.RequisitionDate;
                    }

                    // Purchase Order Quantity
                    var poQuantity = purchaseOrderQuantity.Where(m => m.MaterialCode == rpt.MaterialCode).FirstOrDefault();
                    if (poQuantity != null) rpt.POQuantity = poQuantity.POQuantity;

                    // Booking Quantity
                    var booking = bookingQuantity.Where(m => m.MaterialCode == rpt.MaterialCode).FirstOrDefault();
                    if (booking != null) rpt.BookingQuantity = booking.BookingQty;

                    // Quarantine Quantity
                    var quarantine = quarantineQuantity.Where(m => m.MaterialCode == rpt.MaterialCode).FirstOrDefault();
                    if (quarantine != null) rpt.QuarantineQuantity = quarantine.QuarantineQty;

                    if (retestQuantity != null)
                    {
                        var retestQty = retestQuantity.FirstOrDefault(r => r.Materialcode == rpt.MaterialCode);
                        if (retestQty != null) rpt.RetestQuantity = retestQty.ReTestQty;
                    }

                    reportMonth = DateTime.Now;

                    // Month 1
                    var stock = materialShortage.Where(m => m.MaterialCode == material.MaterialCode && m.YearNo == reportMonth.Year && m.MonthNo == reportMonth.Month).FirstOrDefault();
                    if (stock != null) rpt.Month1Stock = stock.FreeStockAfterBatch;

                    // Month 2
                    reportMonth = reportMonth.AddMonths(1);
                    stock = materialShortage.Where(m => m.MaterialCode == material.MaterialCode && m.YearNo == reportMonth.Year && m.MonthNo == reportMonth.Month).FirstOrDefault();
                    if (stock != null) rpt.Month2Stock = stock.FreeStockAfterBatch;

                    // Month 3
                    reportMonth = reportMonth.AddMonths(1);
                    stock = materialShortage.Where(m => m.MaterialCode == material.MaterialCode && m.YearNo == reportMonth.Year && m.MonthNo == reportMonth.Month).FirstOrDefault();
                    if (stock != null) rpt.Month3Stock = stock.FreeStockAfterBatch;

                    // Month 4
                    reportMonth = reportMonth.AddMonths(1);
                    stock = materialShortage.Where(m => m.MaterialCode == material.MaterialCode && m.YearNo == reportMonth.Year && m.MonthNo == reportMonth.Month).FirstOrDefault();
                    if (stock != null) rpt.Month4Stock = stock.FreeStockAfterBatch;

                    // Month 5
                    reportMonth = reportMonth.AddMonths(1);
                    stock = materialShortage.Where(m => m.MaterialCode == material.MaterialCode && m.YearNo == reportMonth.Year && m.MonthNo == reportMonth.Month).FirstOrDefault();
                    if (stock != null) rpt.Month5Stock = stock.FreeStockAfterBatch;

                    // Month 6
                    reportMonth = reportMonth.AddMonths(1);
                    stock = materialShortage.Where(m => m.MaterialCode == material.MaterialCode && m.YearNo == reportMonth.Year && m.MonthNo == reportMonth.Month).FirstOrDefault();
                    if (stock != null) rpt.Month6Stock = stock.FreeStockAfterBatch;

                    report.Add(rpt);
                }

                return report;
            }
            catch (Exception ex) { error = ex; return null; }
        }
    }
}