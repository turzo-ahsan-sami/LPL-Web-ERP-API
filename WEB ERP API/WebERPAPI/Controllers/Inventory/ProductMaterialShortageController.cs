using System;
using System.Collections.Generic;
using System.Linq;
using System.Net.Http;
using System.Web.Http;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.Data.Repository;
using WebERPAPI.Data.Repository.Depo;
using WebERPAPI.Data.Repository.Inventory;
using WebERPAPI.Data.Repository.Product;

namespace WebERPAPI.Controllers.Inventory
{
    [Authorize]
    public class ProductMaterialShortageController : ApiController
    {
        [HttpGet]
        [Route("~/api/PPIC/product/monthly/shortage/report")]
        public HttpResponseMessage getProductionPlanningProducts()
        {
            try
            {
                List<ProductMonthlyShortageReport> report = new List<ProductMonthlyShortageReport>();

                BrandRepositories brand = new BrandRepositories();
                var products = brand.getAllBrandProductList().OrderBy(p => p.ProductName);

                DepotSalesClosingRepositories sales = new DepotSalesClosingRepositories();

                ProductionPlanningRepositories pRepo = new ProductionPlanningRepositories();
                var data = pRepo.getProductionPlanningProducts();

                var cwhData = sales.getDepotSalesClosingCWHProducts();

                Nullable<decimal> cwhClosing = 0;

                ProductRepositories productRepo = new ProductRepositories();
                var productSalesQty = productRepo.getProduct3MonthsSalesQuantity("0");

                var batchProgressData = productRepo.getProductBatchInProgress("0");

                // Forecast Quantity
                var productForecastQty = productRepo.getProduct3MonthsForecastQuantity("0");
                var transitQuantity = sales.getDepotTransitQuantity("");
                decimal totalTransitQuantity = 0;

                var workingDays = Library.TimeConvert.getCurrentMonthWorkingDayTotal();

                // Batch Schedule List
                var scheduleList = pRepo.getPPICBatchScheduleByProduct();
                List<ProductScheduleBatchDetails> schedules = pRepo.getPPICProductBatchScheduleList(0);

                var batchCreationQuantity = pRepo.getProductBatchCreationSummary();

                DateTime forecastDate = DateTime.Now;
                DateTime dtFrom, dtTo, currentMonth = DateTime.Now.AddDays(-(DateTime.Now.Day - 1));

                var shortagesMaterial = pRepo.getMaterialMonthlyShortageReport(DateTime.Now.Year, DateTime.Now.Month);
                var productMaterials = productRepo.getProductMaterialDetails(0);

                int month1Material = 0;
                int month2Material = 0;
                int month3Material = 0;
                int month4Material = 0;
                int month5Material = 0;
                int month6Material = 0;

                foreach (var product in products)
                {
                    month1Material = month2Material = month3Material = month4Material = month5Material = month6Material = 0;

                    ProductMonthlyShortageReport rpt = new ProductMonthlyShortageReport();

                    rpt.PID = product.ProductCode;
                    rpt.ProductID = product.ProductID.GetValueOrDefault();
                    rpt.ProductName = product.ProductName;
                    rpt.PackSize = product.PackSize;
                    rpt.ProductionLocation = product.ProductionLocation;

                    var batch = batchProgressData.Where(b => b.ProductCode == product.ProductCode).FirstOrDefault();
                    if (batch != null)
                    {
                        rpt.TotalBatchInProgress = batch.NoofBatchInProcess;
                        rpt.TotalBatchOutputInProgress = batch.BatchOutputInProcess;
                        rpt.TotalBatchInRelease = batch.BatchInRelease;
                        rpt.TotalBatchOutputInRelease = batch.BatchInReleaseOutput;
                    }

                    var fs = data.Where(p => p.ProductID == product.ProductCode).FirstOrDefault();
                    cwhClosing = totalTransitQuantity = 0;

                    if (fs != null)
                    {
                        var cwh = cwhData.Where(c => c.ProductID == product.ProductCode).FirstOrDefault();
                        if (cwh != null) cwhClosing = cwh.ClosingQty;

                        var tq = transitQuantity.Where(ts => ts.ProductCode == product.ProductCode);
                        if (tq != null) totalTransitQuantity = tq.Sum(t => t.TransitQty).Value;

                        rpt.TotalFreeStock = fs.TotalClosing + cwhClosing + totalTransitQuantity;
                    }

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

                    var materials = productMaterials.Where(m => m.ProductCode == product.ProductCode);

                    //foreach(var mat in materials)
                    //{
                    //    var sm = shortagesMaterial.Where(m => m.MaterialCode == mat.MaterialCode).FirstOrDefault();
                    //    if (sm != null)
                    //    {
                    //        if (sm.Month1AvailableQuantity.GetValueOrDefault() < 0) month1Material++;
                    //        if (sm.Month2AvailableQuantity.GetValueOrDefault() < 0) month2Material++;
                    //        if (sm.Month3AvailableQuantity.GetValueOrDefault() < 0) month3Material++;
                    //        if (sm.Month4AvailableQuantity.GetValueOrDefault() < 0) month4Material++;
                    //        if (sm.Month5AvailableQuantity.GetValueOrDefault() < 0) month5Material++;
                    //        if (sm.Month6AvailableQuantity.GetValueOrDefault() < 0) month6Material++;
                    //    }
                    //}

                    rpt.Month1MaterialShort = month1Material;
                    rpt.Month2MaterialShort = month2Material;
                    rpt.Month3MaterialShort = month3Material;
                    rpt.Month4MaterialShort = month4Material;
                    rpt.Month5MaterialShort = month5Material;
                    rpt.Month6MaterialShort = month6Material;

                    // Forecast

                    forecastDate = DateTime.Now;
                    dtFrom = currentMonth;
                    dtTo = dtFrom.AddMonths(1).AddDays(-1).Date;

                    //MONTH = 1

                    rpt.Month1BatchQuantity = schedules.Where(p => p.ProductID == rpt.ProductID && p.ScheduleStartDate >= dtFrom.Date && p.ScheduleStartDate <= dtTo.Date).ToList().Sum(b => b.ScheduleQuantity);

                    //MONTH = 2

                    forecastDate = DateTime.Now.AddMonths(1);
                    dtFrom = dtFrom.AddMonths(1);
                    dtTo = dtFrom.AddMonths(1).AddDays(-1).Date;

                    rpt.Month2BatchQuantity = schedules.Where(p => p.ProductID == rpt.ProductID && p.ScheduleStartDate >= dtFrom.Date && p.ScheduleStartDate <= dtTo.Date).ToList().Sum(b => b.ScheduleQuantity);

                    //MONTH = 3
                    forecastDate = DateTime.Now.AddMonths(2);
                    dtFrom = dtFrom.AddMonths(1);
                    dtTo = dtFrom.AddMonths(1).AddDays(-1).Date;

                    rpt.Month3BatchQuantity = schedules.Where(p => p.ProductID == rpt.ProductID && p.ScheduleStartDate >= dtFrom.Date && p.ScheduleStartDate <= dtTo.Date).ToList().Sum(b => b.ScheduleQuantity);

                    // MONTH = 4
                    forecastDate = DateTime.Now.AddMonths(3);
                    dtFrom = dtFrom.AddMonths(1);
                    dtTo = dtFrom.AddMonths(1).AddDays(-1).Date;

                    rpt.Month4BatchQuantity = schedules.Where(p => p.ProductID == rpt.ProductID && p.ScheduleStartDate >= dtFrom.Date && p.ScheduleStartDate <= dtTo.Date).ToList().Sum(b => b.ScheduleQuantity);

                    // MONTH = 5
                    forecastDate = DateTime.Now.AddMonths(4);
                    dtFrom = dtFrom.AddMonths(1);
                    dtTo = dtFrom.AddMonths(1).AddDays(-1).Date;

                    rpt.Month5BatchQuantity = schedules.Where(p => p.ProductID == rpt.ProductID && p.ScheduleStartDate >= dtFrom.Date && p.ScheduleStartDate <= dtTo.Date).ToList().Sum(b => b.ScheduleQuantity);

                    // MONTH = 6
                    forecastDate = DateTime.Now.AddMonths(5);
                    dtFrom = dtFrom.AddMonths(1);
                    dtTo = dtFrom.AddMonths(1).AddDays(-1).Date;

                    rpt.Month6BatchQuantity = schedules.Where(p => p.ProductID == rpt.ProductID && p.ScheduleStartDate >= dtFrom.Date && p.ScheduleStartDate <= dtTo.Date).ToList().Sum(b => b.ScheduleQuantity);

                    // Batch Creation
                    var bs = scheduleList.Where(p => p.ProductID == rpt.ProductID).FirstOrDefault();
                    if (bs != null)
                    {
                        rpt.BatchCreationQuantity = bs.ScheduleQuantity;
                    }

                    report.Add(rpt);
                }

                return MISResponse.Return(report, pRepo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/PPIC/product/material/shortage/details/{productid}")]
        public HttpResponseMessage getMaterialMonthlyShortageList(string productid)
        {
            try
            {
                ProductionPlanningRepositories repo = new ProductionPlanningRepositories();
                return MISResponse.Return(repo.getProductMaterialShortageDetails(productid), repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }
    }
}