using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;
using System.Web.Script.Serialization;
using WebERPAPI.BusinessLogic.Inventory.PPIC;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.DTO.Product;
using WebERPAPI.Data.Models.MIS;
using WebERPAPI.Data.Repository;
using WebERPAPI.Data.Repository.Inventory;
using WebERPAPI.Data.Repository.Product;
using WebERPAPI.Data.Repository.Sales;

namespace WebERPAPI.Controllers.Inventory
{
    [Authorize]
    public class ProductionPlanningController : ApiController
    {
        private ProductRepositories pRepo = new ProductRepositories();
        private ProductionPlanningRepositories repo = new ProductionPlanningRepositories();

        private ProductionPlanning planning = new ProductionPlanning();

        [HttpGet]
        [Route("~/api/production/planning/products")]
        public HttpResponseMessage getProductionPlanningProducts()
        {
            return MISResponse.Return(repo.getProductionPlanningReport(), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/forecast/product/list/{yearno}/{monthno}")]
        public HttpResponseMessage getProductForecast(int yearno, int monthno)
        {
            try
            {
                List<ProductForecastQuantity> report = new List<ProductForecastQuantity>();

                BrandRepositories brand = new BrandRepositories();
                var products = brand.getAllBrandProductList();

                var forecastProducts = pRepo.getProductForecastQuantity(yearno, monthno);
                var forecastSamples = pRepo.getProductForecastSampleQuantity(yearno, monthno);

                foreach (var product in products)
                {
                    ProductForecastQuantity rpt = new ProductForecastQuantity();

                    rpt.ID = product.ProductID;
                    rpt.ProductCode = product.ProductCode;
                    rpt.ProductName = product.ProductName;
                    rpt.CommercialPackSize = product.PackSize;
                    rpt.ProductPriorityCode = product.ProductPriorityCode;

                    var q = forecastProducts.Where(p => p.ProductID == product.ProductID).FirstOrDefault();

                    //if (q != null)
                    //{
                    if (q != null) rpt.CommercialQuantity = q.CommercialQuantity;

                    var productSample = pRepo.getProductSampleList(rpt.ProductCode);
                    rpt.SampleDetails = new List<ProductForecastSampleQuantity>();
                    var count = 0;

                    foreach (var item in productSample)
                    {
                        ProductForecastSampleQuantity ps = new ProductForecastSampleQuantity();
                        ps.SampleID = item.SampleID;
                        ps.PackSize = item.PackSize;
                        ps.SPS = item.SPS;

                        var psq = forecastSamples.Where(fs => fs.ProductID == product.ProductID && fs.SampleID == ps.SampleID).FirstOrDefault();
                        if (psq != null) ps.Quantity = psq.Quantity;

                        rpt.SampleDetails.Add(ps);
                        count++;
                    }

                    for (int x = 0; x < 3 - count; x++)
                    {
                        ProductForecastSampleQuantity ps = new ProductForecastSampleQuantity();
                        rpt.SampleDetails.Add(ps);
                    }
                    //}

                    report.Add(rpt);
                }

                return Request.CreateResponse(HttpStatusCode.OK, report);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/forecast/product/details/{productid}/{yearno}/{monthno}")]
        public HttpResponseMessage getForecastProductDetails(int productid, int yearno, int monthno)
        {
            try
            {
                List<ProductForecastQuantity> report = new List<ProductForecastQuantity>();

                BrandRepositories brand = new BrandRepositories();
                var product = brand.getBrandProductDetails(productid);

                var forecastProducts = pRepo.getProductForecastQuantity(yearno, monthno);
                var forecastSamples = pRepo.getProductForecastSampleQuantity(yearno, monthno);

                ProductForecastQuantity rpt = new ProductForecastQuantity();

                rpt.ID = product.ProductID;
                rpt.ProductCode = product.ProductCode;
                rpt.ProductName = product.ProductName;
                rpt.CommercialPackSize = product.PackSize;

                var q = forecastProducts.Where(p => p.ProductID == product.ProductID).FirstOrDefault();

                //if (q != null)
                //{
                if (q != null) rpt.CommercialQuantity = q.CommercialQuantity;

                var productSample = pRepo.getProductSampleList(rpt.ProductCode);
                rpt.SampleDetails = new List<ProductForecastSampleQuantity>();
                var count = 0;

                foreach (var item in productSample)
                {
                    ProductForecastSampleQuantity ps = new ProductForecastSampleQuantity();
                    ps.SampleID = item.SampleID;
                    ps.PackSize = item.PackSize;
                    ps.SPS = item.SPS;

                    var psq = forecastSamples.Where(fs => fs.ProductID == product.ProductID && fs.SampleID == ps.SampleID).FirstOrDefault();
                    if (psq != null) ps.Quantity = psq.Quantity;

                    rpt.SampleDetails.Add(ps);
                    count++;
                }

                for (int x = 0; x < 3 - count; x++)
                {
                    ProductForecastSampleQuantity ps = new ProductForecastSampleQuantity();
                    rpt.SampleDetails.Add(ps);
                }
                //}

                report.Add(rpt);

                return Request.CreateResponse(HttpStatusCode.OK, report);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpPost]
        [Route("~/api/product/forecast/create/{yearno}/{monthno}/{createdby}")]
        public HttpResponseMessage createNewForecast([FromBody] ProductList productList, int yearno, int monthno, int createdby)
        {
            try
            {
                string jsonString = Library.JSONSerialize.DecodeBase64(productList.data);

                JavaScriptSerializer ser = new JavaScriptSerializer();
                List<ProductForecastQuantity> logs = ser.Deserialize<List<ProductForecastQuantity>>(jsonString);

                foreach (ProductForecastQuantity product in logs)
                {
                    ProductRepositories prds = new ProductRepositories();
                    prds.saveProductForecast(product, yearno, monthno, createdby);
                }

                return Request.CreateResponse(HttpStatusCode.OK, "Successfully saved");
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpPost]
        [Route("~/api/product/forecast/create")]
        public HttpResponseMessage saveForecast([FromBody] ProductForecastEntry forecast)
        {
            try
            {
                string jsonString = Library.JSONSerialize.DecodeBase64(forecast.Data);

                JavaScriptSerializer ser = new JavaScriptSerializer();
                List<ProductForecastList> logs = ser.Deserialize<List<ProductForecastList>>(jsonString);

                foreach (ProductForecastList product in logs)
                {
                    ProductRepositories prds = new ProductRepositories();
                    //prds.saveProductForecast(product, yearno, monthno, createdby);
                }

                return Request.CreateResponse(HttpStatusCode.OK, "Successfully saved");
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/product/material/details/{productid}")]
        public HttpResponseMessage getProductMaterialDetails(int productid)
        {
            try
            {
                MaterialRepositories repo = new MaterialRepositories();

                var materials = pRepo.getProductMaterialDetails(productid);

                List<ProductMaterialReport> report = new List<ProductMaterialReport>();

                var materialFreeStock = pRepo.getProductMaterialClosingQuantity(productid);
                var materialProductionFloorStock = repo.getMaterialProductionFloorStock("0");

                var requisitionQuantity = pRepo.getProductMaterialRequisitionQuantity(productid);

                var bookingQuantity = pRepo.getProductMaterialBookingQuantity(productid);
                var quarantineQuantity = pRepo.getProductMaterialQuarantineQuantity(productid);

                var retestQuantity = repo.getMaterialRetestQuantity("0");

                var intermediateMaterials = repo.getIntermediateMaterials();

                foreach (var material in materials)
                {
                    ProductMaterialReport pr = new ProductMaterialReport();

                    pr.MaterialCode = material.MaterialCode;
                    pr.MaterialName = material.MaterialName;
                    pr.MaterialGrade = material.MaterialGrade;

                    pr.UOM = material.UOM;
                    pr.Quantity = material.Quantity;
                    pr.LeadTime = material.LeadTime;
                    pr.LeadTimeDetails = material.LeadTimeDetails;
                    pr.IsIntermediateMaterial = false;

                    if (intermediateMaterials != null)
                    {
                        var ims = intermediateMaterials.Where(m => m.MaterialCodeFrom == material.MaterialCode).FirstOrDefault();
                        if (ims != null) pr.IsIntermediateMaterial = true;
                    }

                    var fs = materialFreeStock.Where(m => m.MaterialCode == material.MaterialCode).FirstOrDefault();

                    if (fs != null)
                    {
                        pr.FreeStockQuantity = fs.ClosingQty;
                    }

                    var pfs = materialProductionFloorStock.Where(m => m.MaterialCode == material.MaterialCode).FirstOrDefault();

                    if (pfs != null)
                    {
                        pr.ProductionFloorStockQuantity = pfs.ProductFloorStock;
                    }

                    if (requisitionQuantity != null)
                    {
                        var rs = requisitionQuantity.Where(r => r.MaterialCode == material.MaterialCode).FirstOrDefault();
                        if (rs != null)
                        {
                            pr.RequisitionQuantity = rs.RequisitionQty;
                        }
                    }

                    // BOOKING Quantity
                    var bs = bookingQuantity.Where(m => m.MaterialCode == material.MaterialCode).FirstOrDefault();
                    if (bs != null)
                    {
                        pr.BookingQuantity = bs.BookingQty;
                    }

                    // ReTest Quantity
                    var retest = retestQuantity.Where(m => m.Materialcode == material.MaterialCode).FirstOrDefault();
                    if (retest != null)
                    {
                        pr.ReTestQuantity = retest.ReTestQty;
                    }

                    // Quarantine Quantity
                    var qs = quarantineQuantity.Where(m => m.MaterialCode == material.MaterialCode).FirstOrDefault();
                    if (qs != null)
                    {
                        pr.QuarantineQuantity = qs.QuarantineQty;
                    }

                    // ACCESS Short

                    //pr.RequiredQuantity =  ((pr.FreeStockQuantity.GetValueOrDefault() + pr.QuarantineQuantity.GetValueOrDefault()) - pr.BookingQuantity.GetValueOrDefault()) - pr.batch //  - ( + );

                    report.Add(pr);
                }

                return Request.CreateResponse(HttpStatusCode.OK, report);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/material/product/list/{materialcode}")]
        public HttpResponseMessage getMaterialProductList(string materialcode)
        {
            return MISResponse.Return(pRepo.getMaterialProductList(materialcode), pRepo.error, Request);
        }

        [HttpGet]
        [Route("~/api/material/closing/quantity/{productid}")]
        public HttpResponseMessage getMaterialClosingQuantity(int productid)
        {
            return MISResponse.Return(pRepo.getProductMaterialClosingQuantity(productid), pRepo.error, Request);
        }

        [HttpGet]
        [Route("~/api/material/requisition/details/{materialcode}")]
        public HttpResponseMessage getProductMaterialRequisitionDetails(string materialcode)
        {
            return MISResponse.Return(pRepo.getProductMaterialRequisitionDetails(materialcode), pRepo.error, Request);
        }

        [HttpGet]
        [Route("~/api/product/free/stocks/{productid}")]
        public HttpResponseMessage getProductFreeStocks(string productid)
        {
            return MISResponse.Return(pRepo.getProductFreeStockDetails(productid), pRepo.error, Request);
        }

        [HttpGet]
        [Route("~/api/material/booking/details/{productid}/{materialcode}")]
        public HttpResponseMessage getProductMaterialBookingDetails(int productid, string materialcode)
        {
            return MISResponse.Return(pRepo.getProductMaterialBookingDetails(productid, materialcode), pRepo.error, Request);
        }

        [HttpGet]
        [Route("~/api/product/material/inprogress/batch/details/{productid}/{materialcode}")]
        public HttpResponseMessage getProductMaterialBatchDetailsForInProgress(int productid, string materialcode)
        {
            return MISResponse.Return(pRepo.getProductMaterialBatchDetailsForInProgress(productid, materialcode), pRepo.error, Request);
        }

        [HttpGet]
        [Route("~/api/material/quarantine/details/{productid}/{materialcode}")]
        public HttpResponseMessage getProductMaterialQuarantineDetails(int productid, string materialcode)
        {
            return MISResponse.Return(pRepo.getProductMaterialQuarantineDetails(productid, materialcode), pRepo.error, Request);
        }

        [HttpGet]
        [Route("~/api/product/batch/progress/details/{productid}/{batchstatus}")]
        public HttpResponseMessage getProductBatchInProgressDetails(int productid, int batchstatus)
        {
            return MISResponse.Return(pRepo.getProductBatchInProgressDetails(productid, batchstatus), pRepo.error, Request);
        }

        [HttpPost]
        [Route("~/api/production/planning/create")]
        public HttpResponseMessage createProductionPlanning([FromBody] MasterProductionScheduleData mps)
        {
            try
            {
                string jsonString = Library.JSONSerialize.DecodeBase64(mps.Data);

                JavaScriptSerializer ser = new JavaScriptSerializer();
                List<MasterProductionSchedule> logs = ser.Deserialize<List<MasterProductionSchedule>>(jsonString);

                ProductionPlanningRepositories ppr = new ProductionPlanningRepositories();

                DateTime ScheduleDate = DateTime.Now;

                string MPSCode = ppr.getNewMPSCode(mps.YearNo, mps.MonthNo);

                int BatchInProgress = (int)logs.Sum(p => p.TotalBatchInProgress).Value;
                int TotalBatchRequired = (int)logs.Sum(p => p.NoOfBatchRequired).Value;

                var MPS = ppr.saveProductionPlanningMaster(MPSCode, ScheduleDate, mps.YearNo, mps.MonthNo, BatchInProgress, TotalBatchRequired, mps.UserID);

                if (MPS != null)
                {
                    foreach (MasterProductionSchedule ps in logs)
                    {
                        int detailsID = ppr.saveProductionPlanningDetails(MPS.MPSID, ps);

                        var materials = pRepo.getProductMaterialDetails(ps.ProductID);

                        var materialFreeStock = pRepo.getProductMaterialClosingQuantity(ps.ProductID);

                        var requisitionQuantity = pRepo.getProductMaterialRequisitionQuantity(ps.ProductID);

                        var bookingQuantity = pRepo.getProductMaterialBookingQuantity(ps.ProductID);
                        var quarantineQuantity = pRepo.getProductMaterialQuarantineQuantity(ps.ProductID);

                        foreach (var material in materials)
                        {
                            Nullable<decimal> totalBatchQuantity = 0, FreeStockQuantity = 0, RequisitionQuantity = 0, BookingQuantity = 0, QuarantineQuantity = 0;

                            totalBatchQuantity = material.Quantity * ps.NoOfBatchRequired;

                            // Booking Quantity
                            var fs = materialFreeStock.Where(m => m.MaterialCode == material.MaterialCode).FirstOrDefault();
                            if (fs != null) FreeStockQuantity = fs.ClosingQty;

                            // Requisition Quantity
                            if (requisitionQuantity != null)
                            {
                                var rs = requisitionQuantity.Where(r => r.MaterialCode == material.MaterialCode).FirstOrDefault();
                                if (rs != null) RequisitionQuantity = rs.RequisitionQty;
                            }

                            // BOOKING Quantity
                            var bs = bookingQuantity.Where(m => m.MaterialCode == material.MaterialCode).FirstOrDefault();
                            if (bs != null) BookingQuantity = bs.BookingQty;

                            // Quarantine Quantity
                            var qs = quarantineQuantity.Where(m => m.MaterialCode == material.MaterialCode).FirstOrDefault();
                            if (qs != null) QuarantineQuantity = qs.QuarantineQty;

                            ppr.saveProductionPlanningMaterialDetails(detailsID, ps.ProductID, material.MaterialCode, totalBatchQuantity, FreeStockQuantity, RequisitionQuantity, BookingQuantity, QuarantineQuantity);
                        }
                    }

                    ProductionPlanningRepositories repo = new ProductionPlanningRepositories();
                    repo.updateMaterialShortage(MPS.MPSCode);
                }
                else
                {
                    return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Duplicate MPS code exists or unable to save");
                }

                return Request.CreateResponse(HttpStatusCode.OK, "OK");
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/inventory/production/schedule/list")]
        public HttpResponseMessage getProductionScheduleList()
        {
            try
            {
                ProductionPlanningRepositories ppr = new ProductionPlanningRepositories();
                return MISResponse.Return(ppr.getProductionScheduleList(), ppr.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/inventory/production/schedule/details/{mpsid}")]
        public HttpResponseMessage getProductionScheduleReport(int mpsid)
        {
            try
            {
                ProductionPlanningRepositories ppr = new ProductionPlanningRepositories();
                var mpsDetails = ppr.getProductionScheduleDetails(mpsid);

                List<ProductionPlanningReport> report = new List<ProductionPlanningReport>();

                BrandRepositories brand = new BrandRepositories();
                var products = brand.getAllBrandProductList().OrderBy(p => p.ProductName);

                foreach (var product in products)
                {
                    ProductionPlanningReport rpt = new ProductionPlanningReport();

                    rpt.PID = product.ProductCode;
                    rpt.ProductID = product.ProductID.GetValueOrDefault();
                    rpt.ProductName = product.ProductName;
                    rpt.PackSize = product.PackSize;
                    rpt.ProductPriorityCode = product.ProductPriorityCode;

                    var details = mpsDetails.Where(d => d.ProductID == product.ProductID).FirstOrDefault();

                    if (details != null)
                    {
                        rpt.ID = details.ID;
                        rpt.TotalBatchInProgress = details.TotalBatchInProgress;
                        rpt.TotalBatchOutputInProgress = details.TotalBatchOutputInProgress;

                        rpt.TotalFreeStock = details.TotalFreeStock;
                        rpt.TotalInProgress = details.TotalInProgress;

                        rpt.SalesUptoQty = details.SalesUptoQty;
                        rpt.LastMonthSalesQty = details.LastMonthSalesQty;
                        rpt.TwoMonthsAgoSalesQty = details.TwoMonthsAgoSalesQty;

                        rpt.ForecastMonth1SampleQty = details.ForecastMonth1SampleQty;
                        rpt.ForecastMonth1CommercialQty = details.ForecastMonth1CommercialQty;

                        rpt.ForecastMonth2SampleQty = details.ForecastMonth2SampleQty;
                        rpt.ForecastMonth2CommercialQty = details.ForecastMonth2CommercialQty;

                        rpt.ForecastMonth3SampleQty = details.ForecastMonth3SampleQty;
                        rpt.ForecastMonth3CommercialQty = details.ForecastMonth3CommercialQty;

                        //rpt.ForecastMonth4SampleQty = details.ForecastMonth4SampleQty;
                        //rpt.ForecastMonth4CommercialQty = details.ForecastMonth4CommercialQty;

                        rpt.BatchUnitQuantity = details.BatchUnitQuantity;
                        rpt.DayCoverSale = details.DayCoverSale;

                        rpt.DayCoverForecast = details.DayCoverForecast;
                        rpt.NoOfBatchRequired = details.NoOfBatchRequired;

                        rpt.NoOfBatchRequiredOutput = details.NoOfBatchRequiredOutput;
                        rpt.TotalQuantityDayCoverSale = details.TotalQuantityDayCoverSale;
                        rpt.TotalQuantityDayCoverForecast = details.TotalQuantityDayCoverForecast;

                        report.Add(rpt);
                    }
                }

                return MISResponse.Return(report, ppr.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/product/material/report/{productid}/{detailsid}")]
        public HttpResponseMessage getProductMaterialReport(int productid, int detailsid)
        {
            try
            {
                var materials = pRepo.getProductMaterialDetails(productid);

                List<PMSMaterialReport> report = new List<PMSMaterialReport>();

                ProductionPlanningRepositories ppr = new ProductionPlanningRepositories();
                var materialDetails = ppr.getProductionScheduleMaterialDetails(detailsid);

                foreach (var material in materials)
                {
                    PMSMaterialReport pr = new PMSMaterialReport();

                    pr.MaterialCode = material.MaterialCode;
                    pr.MaterialName = material.MaterialName;
                    pr.UOM = material.UOM;
                    pr.Quantity = material.Quantity;

                    var details = materialDetails.Where(m => m.MaterialCode == material.MaterialCode).FirstOrDefault();

                    if (details != null)
                    {
                        pr.TotalBatchQuantity = details.TotalBatchQuantity;
                        pr.FreeStockQuantity = details.FreeStock;
                        pr.RequisitionQuantity = details.RequisitionQuantity;
                        pr.BookingQuantity = details.BookingQuantity;
                        pr.QuarantineQuantity = details.QuarantineQuantity;
                    }

                    report.Add(pr);
                }

                return MISResponse.Return(report, pRepo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/product/material/available/report/{mspcode}")]
        public HttpResponseMessage getProductMaterialAvailabilityReport(string mspcode)
        {
            try
            {
                var materials = pRepo.getProductAllActiveMaterial().OrderBy(m => m.MaterialName);

                List<PMSMaterialAvailableReport> report = new List<PMSMaterialAvailableReport>();

                ProductionPlanningRepositories ppr = new ProductionPlanningRepositories();
                var materialDetails = ppr.getProductionScheduleMaterialDetails(mspcode);

                foreach (var material in materials)
                {
                    PMSMaterialAvailableReport pr = new PMSMaterialAvailableReport();

                    pr.MaterialCode = material.MaterialCode;
                    pr.MaterialName = material.MaterialName;
                    pr.UOM = material.UOM;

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

                        pr.ActualFreeStockQuantity = WebERPAPI.Data.BusinessLogic.ProductionPlanning.getActualFreeStock(pr.FreeStockQuantity.GetValueOrDefault(), pr.QuarantineQuantity.GetValueOrDefault(), pr.BookingQuantity.GetValueOrDefault());

                        pr.TotalAvailableQuantity = WebERPAPI.Data.BusinessLogic.ProductionPlanning.getAvailableQuantity(pr.ActualFreeStockQuantity.GetValueOrDefault(), pr.TotalBatchRequiredQuantity.GetValueOrDefault());

                        report.Add(pr);
                    }
                }

                //var positiveMaterial = report.Where(p=> p.TotalAvailableQuantity>0).ToList();
                //var negativeMaterial = report.Where(p => p.TotalAvailableQuantity <=0).ToList();

                return Request.CreateResponse(HttpStatusCode.OK, report);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/inventory/material/free/stock")]
        public HttpResponseMessage getMaterialFreeStock()
        {
            return MISResponse.Return(pRepo.getProductMaterialClosingQuantity(0), pRepo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/four/month/forecast/product/list")]
        public HttpResponseMessage getFourMonthForecastProduct()
        {
            try
            {
                List<ProductFourMonthForecastQuantity> report = new List<ProductFourMonthForecastQuantity>();

                BrandRepositories brand = new BrandRepositories();
                var products = brand.getAllBrandProductList();

                SalesRepositories sRepo = new SalesRepositories();
                var salesTwoMonth = sRepo.getProductLastTwoMonthSales();

                var forecastProducts = pRepo.getProductNMonthForecastQuantity(4);
                var forecastSamples = pRepo.getProductNMonthForecastSampleQuantity(4);

                int MonthNo = 0, currentMonth = DateTime.Now.Month;
                int index = 1;

                foreach (var product in products)
                {
                    index = 1;

                    ProductFourMonthForecastQuantity rpt = new ProductFourMonthForecastQuantity();

                    rpt.ID = product.ProductID;
                    rpt.ProductCode = product.ProductCode;
                    rpt.ProductName = product.ProductName;
                    rpt.CommercialPackSize = product.PackSize;
                    rpt.ProductPriorityCode = product.ProductPriorityCode;

                    var psale = salesTwoMonth.Where(p => p.ProductID == product.ProductID).FirstOrDefault();
                    if (psale != null)
                    {
                        rpt.TotalQuantity = psale.TotalQuantity;
                        rpt.LastMonthQuantity = psale.LastMonthQuantity;
                    }

                    for (MonthNo = currentMonth; MonthNo < (currentMonth + 4); MonthNo++)
                    {
                        var q = forecastProducts.Where(p => p.ProductID == product.ProductID && p.MonthNo == MonthNo).FirstOrDefault();

                        //if (q != null)
                        //{
                        if (q != null)
                        {
                            if (index == 1) rpt.CommercialQuantity1 = q.CommercialQuantity;
                            if (index == 2) rpt.CommercialQuantity2 = q.CommercialQuantity;
                            if (index == 3) rpt.CommercialQuantity3 = q.CommercialQuantity;
                            if (index == 4) rpt.CommercialQuantity4 = q.CommercialQuantity;
                        }

                        var productSample = pRepo.getProductSampleList(rpt.ProductCode);

                        if (index == 1) rpt.SampleDetails1 = new List<ProductForecastSampleQuantity>();
                        else if (index == 2) rpt.SampleDetails2 = new List<ProductForecastSampleQuantity>();
                        else if (index == 3) rpt.SampleDetails3 = new List<ProductForecastSampleQuantity>();
                        else if (index == 4) rpt.SampleDetails4 = new List<ProductForecastSampleQuantity>();

                        var count = 0;

                        foreach (var item in productSample)
                        {
                            ProductForecastSampleQuantity ps = new ProductForecastSampleQuantity();
                            ps.SampleID = item.SampleID;
                            ps.PackSize = item.PackSize;
                            ps.SPS = item.SPS;

                            var psq = forecastSamples.Where(fs => fs.ProductID == product.ProductID && fs.SampleID == ps.SampleID && fs.MonthNo == MonthNo).FirstOrDefault();
                            if (psq != null) ps.Quantity = psq.Quantity;

                            if (index == 1) rpt.SampleDetails1.Add(ps);
                            else if (index == 2) rpt.SampleDetails2.Add(ps);
                            else if (index == 3) rpt.SampleDetails3.Add(ps);
                            else if (index == 4) rpt.SampleDetails4.Add(ps);

                            count++;
                        }

                        for (int N = 0; N < 3 - count; N++)
                        {
                            ProductForecastSampleQuantity ps = new ProductForecastSampleQuantity();
                            if (index == 1) rpt.SampleDetails1.Add(ps);
                            if (index == 2) rpt.SampleDetails2.Add(ps);
                            if (index == 3) rpt.SampleDetails3.Add(ps);
                            if (index == 4) rpt.SampleDetails4.Add(ps);
                        }
                        //}

                        index++;
                    }

                    report.Add(rpt);
                }

                return Request.CreateResponse(HttpStatusCode.OK, report);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/inventory/six/month/forecast/product/list")]
        public HttpResponseMessage getSixMonthForecastProduct()
        {
            try
            {
                List<ProductTwelveMonthForecastQuantity> report = new List<ProductTwelveMonthForecastQuantity>();

                BrandRepositories brand = new BrandRepositories();
                var products = brand.getAllBrandProductList();

                SalesRepositories sRepo = new SalesRepositories();
                var salesTwoMonth = sRepo.getProductLastTwoMonthSales();

                int MonthNo = 0, YearNo = 0, currentMonth = DateTime.Now.AddMonths(-2).Month;
                int index = 1, reportMonth = 18;

                var forecastProducts = pRepo.getProductNMonthForecastQuantity(reportMonth);
                var forecastSamples = pRepo.getProductNMonthForecastSampleQuantity(reportMonth);

                var productSamples = pRepo.getProductSampleList("0");

                DateTime dateFrom = DateTime.Now.AddMonths(-2);

                foreach (var product in products)
                {
                    index = 1;

                    ProductTwelveMonthForecastQuantity rpt = new ProductTwelveMonthForecastQuantity();

                    rpt.ID = product.ProductID;
                    rpt.BrandName = product.BrandName;

                    rpt.ProductCode = product.ProductCode;
                    rpt.ProductName = product.ProductName;
                    rpt.CommercialPackSize = product.PackSize;
                    rpt.ProductLocation = product.ProductionLocation;
                    rpt.ProductPriorityCode = product.ProductPriorityCode;

                    if (rpt.ID == 98)
                    {
                    }

                    var psale = salesTwoMonth.Where(p => p.ProductID == product.ProductID).FirstOrDefault();
                    if (psale != null)
                    {
                        rpt.TotalQuantity = psale.TotalQuantity;
                        rpt.LastMonthQuantity = psale.LastMonthQuantity;
                    }

                    YearNo = dateFrom.Year;
                    MonthNo = dateFrom.Month;

                    for (int x = 0; x < reportMonth; x++)
                    {
                        if (MonthNo > 12)
                        {
                            YearNo++;
                            MonthNo = 1;
                        }

                        var q = forecastProducts.Where(p => p.ProductID == product.ProductID && p.YearNo == YearNo && p.MonthNo == MonthNo).FirstOrDefault();

                        //if (q != null)
                        //{
                        if (q != null)
                        {
                            if (index == 1) rpt.CommercialQuantity1 = q.CommercialQuantity;
                            else if (index == 2) rpt.CommercialQuantity2 = q.CommercialQuantity;
                            else if (index == 3) rpt.CommercialQuantity3 = q.CommercialQuantity;
                            else if (index == 4) rpt.CommercialQuantity4 = q.CommercialQuantity;
                            else if (index == 5) rpt.CommercialQuantity5 = q.CommercialQuantity;
                            else if (index == 6) rpt.CommercialQuantity6 = q.CommercialQuantity;
                            else if (index == 7) rpt.CommercialQuantity7 = q.CommercialQuantity;
                            else if (index == 8) rpt.CommercialQuantity8 = q.CommercialQuantity;
                            else if (index == 9) rpt.CommercialQuantity9 = q.CommercialQuantity;
                            else if (index == 10) rpt.CommercialQuantity10 = q.CommercialQuantity;
                            else if (index == 11) rpt.CommercialQuantity11 = q.CommercialQuantity;
                            else if (index == 12) rpt.CommercialQuantity12 = q.CommercialQuantity;
                            else if (index == 13) rpt.CommercialQuantity13 = q.CommercialQuantity;
                            else if (index == 14) rpt.CommercialQuantity14 = q.CommercialQuantity;
                            else if (index == 15) rpt.CommercialQuantity15 = q.CommercialQuantity;
                            else if (index == 16) rpt.CommercialQuantity16 = q.CommercialQuantity;
                            else if (index == 17) rpt.CommercialQuantity17 = q.CommercialQuantity;
                            else if (index == 18) rpt.CommercialQuantity18 = q.CommercialQuantity;
                        }

                        var productSample = productSamples.Where(s => s.ProductCode == rpt.ProductCode);

                        if (index == 1) rpt.SampleDetails1 = new List<ProductForecastSampleQuantity>();
                        else if (index == 2) rpt.SampleDetails2 = new List<ProductForecastSampleQuantity>();
                        else if (index == 3) rpt.SampleDetails3 = new List<ProductForecastSampleQuantity>();
                        else if (index == 4) rpt.SampleDetails4 = new List<ProductForecastSampleQuantity>();
                        else if (index == 5) rpt.SampleDetails5 = new List<ProductForecastSampleQuantity>();
                        else if (index == 6) rpt.SampleDetails6 = new List<ProductForecastSampleQuantity>();
                        else if (index == 7) rpt.SampleDetails7 = new List<ProductForecastSampleQuantity>();
                        else if (index == 8) rpt.SampleDetails8 = new List<ProductForecastSampleQuantity>();
                        else if (index == 9) rpt.SampleDetails9 = new List<ProductForecastSampleQuantity>();
                        else if (index == 10) rpt.SampleDetails10 = new List<ProductForecastSampleQuantity>();
                        else if (index == 11) rpt.SampleDetails11 = new List<ProductForecastSampleQuantity>();
                        else if (index == 12) rpt.SampleDetails12 = new List<ProductForecastSampleQuantity>();
                        else if (index == 13) rpt.SampleDetails13 = new List<ProductForecastSampleQuantity>();
                        else if (index == 14) rpt.SampleDetails14 = new List<ProductForecastSampleQuantity>();
                        else if (index == 15) rpt.SampleDetails15 = new List<ProductForecastSampleQuantity>();
                        else if (index == 16) rpt.SampleDetails16 = new List<ProductForecastSampleQuantity>();
                        else if (index == 17) rpt.SampleDetails17 = new List<ProductForecastSampleQuantity>();
                        else if (index == 18) rpt.SampleDetails18 = new List<ProductForecastSampleQuantity>();

                        var count = 0;

                        foreach (var item in productSample)
                        {
                            ProductForecastSampleQuantity ps = new ProductForecastSampleQuantity();
                            ps.SampleID = item.SampleID;
                            ps.PackSize = item.PackSize;
                            ps.SPS = item.SPS;

                            var psq = forecastSamples.Where(fs => fs.ProductID == product.ProductID && fs.SampleID == ps.SampleID && fs.YearNo == YearNo && fs.MonthNo == MonthNo).FirstOrDefault();
                            if (psq != null) ps.Quantity = psq.Quantity;

                            if (index == 1) rpt.SampleDetails1.Add(ps);
                            else if (index == 2) rpt.SampleDetails2.Add(ps);
                            else if (index == 3) rpt.SampleDetails3.Add(ps);
                            else if (index == 4) rpt.SampleDetails4.Add(ps);
                            else if (index == 5) rpt.SampleDetails5.Add(ps);
                            else if (index == 6) rpt.SampleDetails6.Add(ps);
                            else if (index == 7) rpt.SampleDetails7.Add(ps);
                            else if (index == 8) rpt.SampleDetails8.Add(ps);
                            else if (index == 9) rpt.SampleDetails9.Add(ps);
                            else if (index == 10) rpt.SampleDetails10.Add(ps);
                            else if (index == 11) rpt.SampleDetails11.Add(ps);
                            else if (index == 12) rpt.SampleDetails12.Add(ps);
                            else if (index == 13) rpt.SampleDetails13.Add(ps);
                            else if (index == 14) rpt.SampleDetails14.Add(ps);
                            else if (index == 15) rpt.SampleDetails15.Add(ps);
                            else if (index == 16) rpt.SampleDetails16.Add(ps);
                            else if (index == 17) rpt.SampleDetails17.Add(ps);
                            else if (index == 18) rpt.SampleDetails18.Add(ps);

                            count++;
                        }

                        for (int N = 0; N < 3 - count; N++)
                        {
                            ProductForecastSampleQuantity ps = new ProductForecastSampleQuantity();
                            if (index == 1) rpt.SampleDetails1.Add(ps);
                            else if (index == 2) rpt.SampleDetails2.Add(ps);
                            else if (index == 3) rpt.SampleDetails3.Add(ps);
                            else if (index == 4) rpt.SampleDetails4.Add(ps);
                            else if (index == 5) rpt.SampleDetails5.Add(ps);
                            else if (index == 6) rpt.SampleDetails6.Add(ps);
                            else if (index == 7) rpt.SampleDetails7.Add(ps);
                            else if (index == 8) rpt.SampleDetails8.Add(ps);
                            else if (index == 9) rpt.SampleDetails9.Add(ps);
                            else if (index == 10) rpt.SampleDetails10.Add(ps);
                            else if (index == 11) rpt.SampleDetails11.Add(ps);
                            else if (index == 12) rpt.SampleDetails12.Add(ps);
                            else if (index == 13) rpt.SampleDetails13.Add(ps);
                            else if (index == 14) rpt.SampleDetails14.Add(ps);
                            else if (index == 15) rpt.SampleDetails15.Add(ps);
                            else if (index == 16) rpt.SampleDetails16.Add(ps);
                            else if (index == 17) rpt.SampleDetails17.Add(ps);
                            else if (index == 18) rpt.SampleDetails18.Add(ps);
                        }
                        //}

                        MonthNo++;
                        index++;
                    }

                    report.Add(rpt);
                }

                return Request.CreateResponse(HttpStatusCode.OK, report);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/inventory/forecast/products/{datefrom}/{dateto}")]
        public HttpResponseMessage getSixMonthForecastProduct(string datefrom, string dateto)
        {
            try
            {
                List<ProductTwelveMonthForecastQuantity> Report = new List<ProductTwelveMonthForecastQuantity>();

                BrandRepositories brand = new BrandRepositories();
                var products = brand.getAllBrandProductList();

                List<string> ReportMonths = new List<string>();

                DateTime ReportDateFrom = Convert.ToDateTime(datefrom);
                DateTime dateFrom = Convert.ToDateTime(datefrom);
                DateTime dateTo = Convert.ToDateTime(dateto);

                while (dateFrom < dateTo)
                {
                    ReportMonths.Add(dateFrom.ToString("MMM, yy"));
                    dateFrom = dateFrom.AddMonths(1);
                }

                int MonthNo = 0, YearNo = 0, currentMonth = dateFrom.Month;
                int index = 1, reportMonth = 12;

                var forecastProducts = pRepo.getProductNMonthForecastQuantity(ReportDateFrom, reportMonth);
                var forecastSamples = pRepo.getProductNMonthForecastSampleQuantity(ReportDateFrom, reportMonth);

                var productSamples = pRepo.getProductSampleList("0");

                dateFrom = ReportDateFrom;

                foreach (var product in products)
                {
                    index = 1;

                    ProductTwelveMonthForecastQuantity rpt = new ProductTwelveMonthForecastQuantity();

                    rpt.ID = product.ProductID;
                    rpt.BrandName = product.BrandName;

                    rpt.ProductCode = product.ProductCode;
                    rpt.ProductName = product.ProductName;
                    rpt.CommercialPackSize = product.PackSize;
                    rpt.ProductLocation = product.ProductionLocation;
                    rpt.ProductPriorityCode = product.ProductPriorityCode;

                    YearNo = dateFrom.Year;
                    MonthNo = dateFrom.Month;

                    for (int x = 0; x < reportMonth; x++)
                    {
                        if (MonthNo > 12)
                        {
                            YearNo++;
                            MonthNo = 1;
                        }

                        var q = forecastProducts.Where(p => p.ProductID == product.ProductID && p.YearNo == YearNo && p.MonthNo == MonthNo).FirstOrDefault();

                        //if (q != null)
                        //{
                        if (q != null)
                        {
                            if (index == 1) rpt.CommercialQuantity1 = q.CommercialQuantity;
                            else if (index == 2) rpt.CommercialQuantity2 = q.CommercialQuantity;
                            else if (index == 3) rpt.CommercialQuantity3 = q.CommercialQuantity;
                            else if (index == 4) rpt.CommercialQuantity4 = q.CommercialQuantity;
                            else if (index == 5) rpt.CommercialQuantity5 = q.CommercialQuantity;
                            else if (index == 6) rpt.CommercialQuantity6 = q.CommercialQuantity;
                            else if (index == 7) rpt.CommercialQuantity7 = q.CommercialQuantity;
                            else if (index == 8) rpt.CommercialQuantity8 = q.CommercialQuantity;
                            else if (index == 9) rpt.CommercialQuantity9 = q.CommercialQuantity;
                            else if (index == 10) rpt.CommercialQuantity10 = q.CommercialQuantity;
                            else if (index == 11) rpt.CommercialQuantity11 = q.CommercialQuantity;
                            else if (index == 12) rpt.CommercialQuantity12 = q.CommercialQuantity;
                            else if (index == 13) rpt.CommercialQuantity13 = q.CommercialQuantity;
                            else if (index == 14) rpt.CommercialQuantity14 = q.CommercialQuantity;
                            else if (index == 15) rpt.CommercialQuantity15 = q.CommercialQuantity;
                            else if (index == 16) rpt.CommercialQuantity16 = q.CommercialQuantity;
                            else if (index == 17) rpt.CommercialQuantity17 = q.CommercialQuantity;
                            else if (index == 18) rpt.CommercialQuantity18 = q.CommercialQuantity;
                        }

                        var productSample = productSamples.Where(s => s.ProductCode == rpt.ProductCode);

                        if (index == 1) rpt.SampleDetails1 = new List<ProductForecastSampleQuantity>();
                        else if (index == 2) rpt.SampleDetails2 = new List<ProductForecastSampleQuantity>();
                        else if (index == 3) rpt.SampleDetails3 = new List<ProductForecastSampleQuantity>();
                        else if (index == 4) rpt.SampleDetails4 = new List<ProductForecastSampleQuantity>();
                        else if (index == 5) rpt.SampleDetails5 = new List<ProductForecastSampleQuantity>();
                        else if (index == 6) rpt.SampleDetails6 = new List<ProductForecastSampleQuantity>();
                        else if (index == 7) rpt.SampleDetails7 = new List<ProductForecastSampleQuantity>();
                        else if (index == 8) rpt.SampleDetails8 = new List<ProductForecastSampleQuantity>();
                        else if (index == 9) rpt.SampleDetails9 = new List<ProductForecastSampleQuantity>();
                        else if (index == 10) rpt.SampleDetails10 = new List<ProductForecastSampleQuantity>();
                        else if (index == 11) rpt.SampleDetails11 = new List<ProductForecastSampleQuantity>();
                        else if (index == 12) rpt.SampleDetails12 = new List<ProductForecastSampleQuantity>();
                        else if (index == 13) rpt.SampleDetails13 = new List<ProductForecastSampleQuantity>();
                        else if (index == 14) rpt.SampleDetails14 = new List<ProductForecastSampleQuantity>();
                        else if (index == 15) rpt.SampleDetails15 = new List<ProductForecastSampleQuantity>();
                        else if (index == 16) rpt.SampleDetails16 = new List<ProductForecastSampleQuantity>();
                        else if (index == 17) rpt.SampleDetails17 = new List<ProductForecastSampleQuantity>();
                        else if (index == 18) rpt.SampleDetails18 = new List<ProductForecastSampleQuantity>();

                        var count = 0;

                        foreach (var item in productSample)
                        {
                            ProductForecastSampleQuantity ps = new ProductForecastSampleQuantity();
                            ps.SampleID = item.SampleID;
                            ps.PackSize = item.PackSize;
                            ps.SPS = item.SPS;

                            var psq = forecastSamples.Where(fs => fs.ProductID == product.ProductID && fs.SampleID == ps.SampleID && fs.YearNo == YearNo && fs.MonthNo == MonthNo).FirstOrDefault();
                            if (psq != null) ps.Quantity = psq.Quantity;

                            if (index == 1) rpt.SampleDetails1.Add(ps);
                            else if (index == 2) rpt.SampleDetails2.Add(ps);
                            else if (index == 3) rpt.SampleDetails3.Add(ps);
                            else if (index == 4) rpt.SampleDetails4.Add(ps);
                            else if (index == 5) rpt.SampleDetails5.Add(ps);
                            else if (index == 6) rpt.SampleDetails6.Add(ps);
                            else if (index == 7) rpt.SampleDetails7.Add(ps);
                            else if (index == 8) rpt.SampleDetails8.Add(ps);
                            else if (index == 9) rpt.SampleDetails9.Add(ps);
                            else if (index == 10) rpt.SampleDetails10.Add(ps);
                            else if (index == 11) rpt.SampleDetails11.Add(ps);
                            else if (index == 12) rpt.SampleDetails12.Add(ps);
                            else if (index == 13) rpt.SampleDetails13.Add(ps);
                            else if (index == 14) rpt.SampleDetails14.Add(ps);
                            else if (index == 15) rpt.SampleDetails15.Add(ps);
                            else if (index == 16) rpt.SampleDetails16.Add(ps);
                            else if (index == 17) rpt.SampleDetails17.Add(ps);
                            else if (index == 18) rpt.SampleDetails18.Add(ps);

                            count++;
                        }

                        for (int N = 0; N < 3 - count; N++)
                        {
                            ProductForecastSampleQuantity ps = new ProductForecastSampleQuantity();
                            if (index == 1) rpt.SampleDetails1.Add(ps);
                            else if (index == 2) rpt.SampleDetails2.Add(ps);
                            else if (index == 3) rpt.SampleDetails3.Add(ps);
                            else if (index == 4) rpt.SampleDetails4.Add(ps);
                            else if (index == 5) rpt.SampleDetails5.Add(ps);
                            else if (index == 6) rpt.SampleDetails6.Add(ps);
                            else if (index == 7) rpt.SampleDetails7.Add(ps);
                            else if (index == 8) rpt.SampleDetails8.Add(ps);
                            else if (index == 9) rpt.SampleDetails9.Add(ps);
                            else if (index == 10) rpt.SampleDetails10.Add(ps);
                            else if (index == 11) rpt.SampleDetails11.Add(ps);
                            else if (index == 12) rpt.SampleDetails12.Add(ps);
                            else if (index == 13) rpt.SampleDetails13.Add(ps);
                            else if (index == 14) rpt.SampleDetails14.Add(ps);
                            else if (index == 15) rpt.SampleDetails15.Add(ps);
                            else if (index == 16) rpt.SampleDetails16.Add(ps);
                            else if (index == 17) rpt.SampleDetails17.Add(ps);
                            else if (index == 18) rpt.SampleDetails18.Add(ps);
                        }
                        //}

                        MonthNo++;
                        index++;
                    }

                    Report.Add(rpt);
                }

                return Request.CreateResponse(HttpStatusCode.OK, new { ReportMonths, Report });
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/inventory/production/transfer/statement/{fromdate}/{todate}")]
        public HttpResponseMessage getProductionTransferStatement(string fromdate, string todate)
        {
            try
            {
                ProductionPlanningRepositories repo = new ProductionPlanningRepositories();
                return MISResponse.Return(repo.getProductionTransferStatement(fromdate, todate), repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/inventory/material/free/stock/grn/details/{materialcode}")]
        public HttpResponseMessage getMaterialGRNDetails(string materialcode)
        {
            try
            {
                MaterialRepositories repo = new MaterialRepositories();
                return MISResponse.Return(repo.getMaterialGRNDetailsList(materialcode), repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/inventory/material/current/free/stock/details/{materialcode}")]
        public HttpResponseMessage getMaterialFreeStockDetails(string materialcode)
        {
            try
            {
                MaterialRepositories repo = new MaterialRepositories();

                var material = repo.getMaterialDetails(materialcode);
                var freeStock = repo.getMaterialGRNDetailsList(materialcode);

                var productDetails = pRepo.getMaterialProductList(materialcode);

                //var requisitionQuantity = repo.getMaterialRequisitionQuantity(materialcode);
                var requisition = pRepo.getProductMaterialRequisitionDetails(materialcode);

                var quarantineQuantity = repo.getMaterialQuarantineQuantity(materialcode);

                var purchaseHistory = repo.getMaterialPurchaseHistory(materialcode);

                return MISResponse.Return(new { material, freeStock, productDetails, requisition, quarantineQuantity, purchaseHistory }, repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpPost]
        [Route("~/api/inventory/ppic/product/schedule/save")]
        public HttpResponseMessage savePPICProductSchedule([FromBody] ProductScheduleData BatchData)
        {
            try
            {
                string jsonString = Library.JSONSerialize.DecodeBase64(BatchData.Data);

                JavaScriptSerializer ser = new JavaScriptSerializer();
                List<ProductScheduleBatchDetails> logs = ser.Deserialize<List<ProductScheduleBatchDetails>>(jsonString);

                ProductionPlanningRepositories repo = new ProductionPlanningRepositories();

                int scheduleID = repo.savePPICSchedule(DateTime.Now, BatchData.CreatedByID, BatchData.ProductID);

                if (scheduleID <= 0)
                {
                    return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
                }

                foreach (ProductScheduleBatchDetails item in logs)
                {
                    repo.savePPICScheduleDetails(scheduleID, BatchData.ProductID, item);
                }

                return MISResponse.Return(true, repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/inventory/ppic/product/batch/schedule/list/{productid}")]
        public HttpResponseMessage getPPICProductBatchScheduleList(int productid)
        {
            try
            {
                ProductionPlanningRepositories repo = new ProductionPlanningRepositories();
                return MISResponse.Return(repo.getPPICProductBatchScheduleList(productid), repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/inventory/ppic/product/batch/schedule/report")]
        public HttpResponseMessage getPPICProductBatchScheduleList()
        {
            try
            {
                ProductionPlanningRepositories repo = new ProductionPlanningRepositories();

                BrandRepositories brand = new BrandRepositories();
                var products = brand.getAllBrandProductList().OrderBy(p => p.ProductName);

                var scheduleList = repo.getPPICProductBatchScheduleListForAllProducts();

                DateTime currentMonth = DateTime.Now.AddDays(-(DateTime.Now.Day - 1));
                DateTime dtFrom, dtTo;

                List<PPICProductBatchScheduleReport> report = new List<PPICProductBatchScheduleReport>();

                foreach (var product in products)
                {
                    PPICProductBatchScheduleReport rpt = new PPICProductBatchScheduleReport();

                    rpt.ProductID = product.ProductID;
                    rpt.ProductCode = product.ProductCode;
                    rpt.ProductName = product.ProductName;
                    rpt.ProductPriorityCode = product.ProductPriorityCode;

                    //Month 1
                    dtFrom = currentMonth;
                    dtTo = dtFrom.AddMonths(1).AddDays(-1).Date;

                    var schedules = scheduleList.Where(p => p.ProductID == rpt.ProductID && p.BatchScheduleDate >= dtFrom.Date && p.BatchScheduleDate <= dtTo);
                    rpt.Month1 = new List<ProductScheduleBatchDetails>();
                    foreach (var item in schedules)
                    {
                        rpt.Month1.Add(new ProductScheduleBatchDetails { ScheduleStartDate = item.BatchScheduleDate, ScheduleQuantity = item.TotalBatchQuantity });
                    }

                    //Month 2
                    dtFrom = dtFrom.AddMonths(1);
                    dtTo = dtFrom.AddMonths(1).AddDays(-1).Date;

                    schedules = scheduleList.Where(p => p.ProductID == rpt.ProductID && p.BatchScheduleDate >= dtFrom.Date && p.BatchScheduleDate <= dtTo);
                    rpt.Month2 = new List<ProductScheduleBatchDetails>();
                    foreach (var item in schedules)
                    {
                        rpt.Month2.Add(new ProductScheduleBatchDetails { ScheduleStartDate = item.BatchScheduleDate, ScheduleQuantity = item.TotalBatchQuantity });
                    }

                    //Month 3
                    dtFrom = dtFrom.AddMonths(1);
                    dtTo = dtFrom.AddMonths(1).AddDays(-1).Date;

                    schedules = scheduleList.Where(p => p.ProductID == rpt.ProductID && p.BatchScheduleDate >= dtFrom.Date && p.BatchScheduleDate <= dtTo);
                    rpt.Month3 = new List<ProductScheduleBatchDetails>();
                    foreach (var item in schedules)
                    {
                        rpt.Month3.Add(new ProductScheduleBatchDetails { ScheduleStartDate = item.BatchScheduleDate, ScheduleQuantity = item.TotalBatchQuantity });
                    }

                    //Month 4
                    dtFrom = dtFrom.AddMonths(1);
                    dtTo = dtFrom.AddMonths(1).AddDays(-1).Date;

                    schedules = scheduleList.Where(p => p.ProductID == rpt.ProductID && p.BatchScheduleDate >= dtFrom.Date && p.BatchScheduleDate <= dtTo);
                    rpt.Month4 = new List<ProductScheduleBatchDetails>();
                    foreach (var item in schedules)
                    {
                        rpt.Month4.Add(new ProductScheduleBatchDetails { ScheduleStartDate = item.BatchScheduleDate, ScheduleQuantity = item.TotalBatchQuantity });
                    }

                    //Month 5
                    dtFrom = dtFrom.AddMonths(1);
                    dtTo = dtFrom.AddMonths(1).AddDays(-1).Date;

                    schedules = scheduleList.Where(p => p.ProductID == rpt.ProductID && p.BatchScheduleDate >= dtFrom.Date && p.BatchScheduleDate <= dtTo);
                    rpt.Month5 = new List<ProductScheduleBatchDetails>();
                    foreach (var item in schedules)
                    {
                        rpt.Month5.Add(new ProductScheduleBatchDetails { ScheduleStartDate = item.BatchScheduleDate, ScheduleQuantity = item.TotalBatchQuantity });
                    }

                    //Month 6
                    dtFrom = dtFrom.AddMonths(1);
                    dtTo = dtFrom.AddMonths(1).AddDays(-1).Date;

                    schedules = scheduleList.Where(p => p.ProductID == rpt.ProductID && p.BatchScheduleDate >= dtFrom.Date && p.BatchScheduleDate <= dtTo);
                    rpt.Month6 = new List<ProductScheduleBatchDetails>();
                    foreach (var item in schedules)
                    {
                        rpt.Month6.Add(new ProductScheduleBatchDetails { ScheduleStartDate = item.BatchScheduleDate, ScheduleQuantity = item.TotalBatchQuantity });
                    }

                    report.Add(rpt);
                }

                return MISResponse.Return(report, repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/inventory/ppic/product/batch/monthly/schedule/quantity/")]
        public HttpResponseMessage getPPICProductBatchMonthlyScheduleQuantity()
        {
            try
            {
                ProductionPlanningRepositories repo = new ProductionPlanningRepositories();
                var statements = repo.getPPICProductBatchScheduleList(0);

                PPICProductBatchMonthlyScheduleQuantityReport report = new PPICProductBatchMonthlyScheduleQuantityReport();

                DateTime reportDate = DateTime.Now;

                var item = statements.Where(d => d.ScheduleYear == reportDate.Year && d.ScheduleMonth == reportDate.Month).Sum(p => p.ScheduleQuantity);
                if (item != null) report.Month1 = item.GetValueOrDefault();

                reportDate = reportDate.AddMonths(1);
                item = statements.Where(d => d.ScheduleYear == reportDate.Year && d.ScheduleMonth == reportDate.Month).Sum(p => p.ScheduleQuantity);
                if (item != null) report.Month2 = item.GetValueOrDefault();

                reportDate = reportDate.AddMonths(1);
                item = statements.Where(d => d.ScheduleYear == reportDate.Year && d.ScheduleMonth == reportDate.Month).Sum(p => p.ScheduleQuantity);
                if (item != null) report.Month3 = item.GetValueOrDefault();

                reportDate = reportDate.AddMonths(1);
                item = statements.Where(d => d.ScheduleYear == reportDate.Year && d.ScheduleMonth == reportDate.Month).Sum(p => p.ScheduleQuantity);
                if (item != null) report.Month4 = item.GetValueOrDefault();

                reportDate = reportDate.AddMonths(1);
                item = statements.Where(d => d.ScheduleYear == reportDate.Year && d.ScheduleMonth == reportDate.Month).Sum(p => p.ScheduleQuantity);
                if (item != null) report.Month5 = item.GetValueOrDefault();

                reportDate = reportDate.AddMonths(1);
                item = statements.Where(d => d.ScheduleYear == reportDate.Year && d.ScheduleMonth == reportDate.Month).Sum(p => p.ScheduleQuantity);
                if (item != null) report.Month6 = item.GetValueOrDefault();

                return MISResponse.Return(report, repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpPost]
        [Route("~/api/inventory/ppic/material/shortage/save")]
        public HttpResponseMessage saveShortageReport([FromBody] ProductScheduleData BatchData)
        {
            try
            {
                string jsonString = Library.JSONSerialize.DecodeBase64(BatchData.Data);

                JavaScriptSerializer ser = new JavaScriptSerializer();
                List<MaterialShortageReportData> logs = ser.Deserialize<List<MaterialShortageReportData>>(jsonString);

                ProductionPlanningRepositories repo = new ProductionPlanningRepositories();

                foreach (MaterialShortageReportData item in logs)
                {
                    repo.saveMaterialShortageReport(item, BatchData.CreatedByID);
                }

                // CREATE MRP
                repo.createMRP();

                return MISResponse.Return(true, repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/inventory/ppic/material/shortage/report")]
        public HttpResponseMessage getMaterialShortageReport()
        {
            return MISResponse.Return(repo.getMaterialShortageReport(), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/ppic/material/shortage/product/list/{materialcode}")]
        public HttpResponseMessage getMaterialShortageProductList(string materialcode)
        {
            try
            {
                var products = pRepo.getMaterialProductList(materialcode);
                ProductionPlanningRepositories repo = new ProductionPlanningRepositories();

                var productBatch = repo.getMaterialProductMonthlyBatch(materialcode);

                List<PPICMaterialProductMonthlyDetails> report = new List<PPICMaterialProductMonthlyDetails>();
                DateTime reportMonth = DateTime.Now;

                foreach (var product in products)
                {
                    PPICMaterialProductMonthlyDetails rpt = new PPICMaterialProductMonthlyDetails();

                    rpt.ProductCode = product.ProductCode;
                    rpt.ProductName = product.ProductName;
                    rpt.StandardQuantity = product.StandardQuantity;
                    //rpt.ProductPriorityCode = product.ProductPriorityCode;

                    reportMonth = DateTime.Now;

                    // Month 1
                    var stock = productBatch.Where(m => m.ProductID == product.ID && m.YearNo == reportMonth.Year && m.MonthNo == reportMonth.Month).FirstOrDefault();
                    if (stock != null) rpt.Month1BatchQuantity = stock.TotalBatchQuantity;

                    // Month 2
                    reportMonth = reportMonth.AddMonths(1);
                    stock = productBatch.Where(m => m.ProductID == product.ID && m.YearNo == reportMonth.Year && m.MonthNo == reportMonth.Month).FirstOrDefault();
                    if (stock != null) rpt.Month2BatchQuantity = stock.TotalBatchQuantity;

                    // Month 3
                    reportMonth = reportMonth.AddMonths(1);
                    stock = productBatch.Where(m => m.ProductID == product.ID && m.YearNo == reportMonth.Year && m.MonthNo == reportMonth.Month).FirstOrDefault();
                    if (stock != null) rpt.Month3BatchQuantity = stock.TotalBatchQuantity;

                    // Month 4
                    reportMonth = reportMonth.AddMonths(1);
                    stock = productBatch.Where(m => m.ProductID == product.ID && m.YearNo == reportMonth.Year && m.MonthNo == reportMonth.Month).FirstOrDefault();
                    if (stock != null) rpt.Month4BatchQuantity = stock.TotalBatchQuantity;

                    // Month 5
                    reportMonth = reportMonth.AddMonths(1);
                    stock = productBatch.Where(m => m.ProductID == product.ID && m.YearNo == reportMonth.Year && m.MonthNo == reportMonth.Month).FirstOrDefault();
                    if (stock != null) rpt.Month5BatchQuantity = stock.TotalBatchQuantity;

                    // Month 6
                    reportMonth = reportMonth.AddMonths(1);
                    stock = productBatch.Where(m => m.ProductID == product.ID && m.YearNo == reportMonth.Year && m.MonthNo == reportMonth.Month).FirstOrDefault();
                    if (stock != null) rpt.Month6BatchQuantity = stock.TotalBatchQuantity;

                    report.Add(rpt);
                }

                return MISResponse.Return(report, repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/PPIC/product/material/monthly/shortage/{year}/{month}")]
        public HttpResponseMessage getMaterialMonthlyShortageList(int year, int month)
        {
            return MISResponse.Return(planning.getMaterialShortageReport(year, month), planning.error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/production/schedule/new")]
        public HttpResponseMessage newProductionSchedule([FromBody] Inventory_PPIC_ProductionSchedule schedule)
        {
            try
            {
                ProductionPlanningRepositories repo = new ProductionPlanningRepositories();
                return MISResponse.Return(repo.saveNewPPICProductionSchedule(schedule), repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpPut]
        [Route("~/api/inventory/production/schedule/update")]
        public HttpResponseMessage updateProductionSchedule([FromBody] Inventory_PPIC_ProductionSchedule schedule)
        {
            return MISResponse.Return(repo.updateProductionSchedule(schedule), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/ppic/production/schedule/list")]
        public HttpResponseMessage getInventoryPPICProductionScheduleList()
        {
            try
            {
                ProductionPlanningRepositories repo = new ProductionPlanningRepositories();
                return MISResponse.Return(repo.getInventoryPPICProductionScheduleList(), repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/inventory/ppic/production/schedule/details/{scheduleid}")]
        public HttpResponseMessage getInventoryPPICProductionScheduleDetails(int scheduleid)
        {
            try
            {
                ProductionPlanningRepositories repo = new ProductionPlanningRepositories();
                var result = repo.getInventoryPPICProductionScheduleDetails(scheduleid);

                decimal freeStockQuantity = 0;
                decimal quarantineQuantity = 0;
                decimal bookingQuantity = 0;
                decimal BatchRequireQuantity = 0;

                MaterialRepositories mRepo = new MaterialRepositories();

                List<MaterialQualify> mqList = new List<MaterialQualify>();
                var allMaterials = mRepo.getMaterialList("0");
                var ignoredMaterials = mRepo.getIgnoredMaterialList();

                var batchProgressData = pRepo.getProductBatchInProgress("0");

                var freeStock = mRepo.getMaterialFreeStock("0");
                var quarantine = mRepo.getMaterialQuarantineQuantity("0");
                var materialProducts = pRepo.getMaterialInBatchProductList("0");
                var booking = mRepo.getMaterialBookingQuantity("0");

                int qualifyQuantity = 0;

                foreach (MaterialList mf in allMaterials)
                {
                    qualifyQuantity = 0;
                    freeStockQuantity = 0;
                    quarantineQuantity = 0;
                    bookingQuantity = 0;

                    MaterialQualify mq = new MaterialQualify();
                    mq.MaterialCode = mf.MaterialCode;

                    var fs = freeStock.Where(m => m.MaterialCode == mf.MaterialCode).FirstOrDefault();
                    var qs = quarantine.Where(m => m.MaterialCode == mf.MaterialCode).FirstOrDefault();
                    var bq = booking.Where(m => m.MaterialCode == mf.MaterialCode).FirstOrDefault();

                    if (fs != null) freeStockQuantity = fs.FreeStockQuantity.GetValueOrDefault();
                    if (qs != null) quarantineQuantity = qs.QuarantineQty.GetValueOrDefault();
                    if (bq != null) bookingQuantity = bq.BookingQuantity.GetValueOrDefault();

                    var ignoredMat = ignoredMaterials.Where(m => m.MaterialCode == mf.MaterialCode).FirstOrDefault();

                    if (ignoredMat == null)
                    {
                        List<MaterialInBatchProductList> products = materialProducts.Where(m => m.MaterialCode == mf.MaterialCode).ToList();
                        qualifyQuantity = mRepo.getMaterialMaximumBatchQualifyQuantity(products, freeStockQuantity, bookingQuantity, quarantineQuantity, out BatchRequireQuantity);
                    }
                    mq.TotalQualify = qualifyQuantity;

                    mqList.Add(mq);
                }

                var productMaterials = pRepo.getProductMaterialList(0);
                // BOM MASTER
                var bomProducts = pRepo.getProductBOMDetails();

                int qualifyBatch = 0;
                decimal SPS = 0;

                foreach (InventoryPPICProductionScheduleDetails details in result)
                {
                    var materials = productMaterials.Where(p => p.ProductID == details.ProductID);
                    qualifyBatch = 99999;

                    var batch = batchProgressData.Where(b => b.ProductCode == details.ProductCode).FirstOrDefault();
                    if (batch != null)
                    {
                        details.TotalBatchInProgress = batch.NoofBatchInProcess;
                        details.TotalBatchOutputInProgress = batch.BatchOutputInProcess;
                        details.TotalBatchInRelease = batch.BatchInRelease;
                        details.TotalBatchOutputInRelease = batch.BatchInReleaseOutput;
                    }

                    var bom = bomProducts.Where(b => b.CommercialProductID == details.ProductID).FirstOrDefault();
                    SPS = 0;

                    if (bom != null)
                    {
                        if (details.SPS != null) SPS = (decimal)Scripting.valueInt(details.SPS.ToString());
                        if (SPS > 0) details.BatchUnitQuantity = bom.BatchQty / SPS;
                    }

                    foreach (ProductMaterialList pm in materials)
                    {
                        var tr = mqList.Where(m => m.MaterialCode == pm.MaterialCode).FirstOrDefault();

                        var ignoredMat = ignoredMaterials.Where(m => m.MaterialCode == pm.MaterialCode).FirstOrDefault();

                        if (tr != null && ignoredMat == null && qualifyBatch > tr.TotalQualify) qualifyBatch = tr.TotalQualify;
                    }

                    if (qualifyBatch == 99999) qualifyBatch = 0;
                    details.TotalBatchQualify = qualifyBatch;
                }

                return MISResponse.Return(result, repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/inventory/ppic/production/schedule/material/qualify/status/{productid}")]
        public HttpResponseMessage getInventoryPPICProductionScheduleQualifyStatus(int productid)
        {
            try
            {
                decimal freeStockQuantity = 0;
                decimal quarantineQuantity = 0;
                decimal bookingQuantity = 0;
                decimal BatchRequireQuantity = 0;

                MaterialRepositories mRepo = new MaterialRepositories();

                var freeStock = mRepo.getMaterialFreeStock("0");
                var quarantine = mRepo.getMaterialQuarantineQuantity("0");
                var booking = mRepo.getMaterialBookingQuantity("0");

                int qualifyQuantity = 0;

                var productMaterials = pRepo.getProductMaterialList(productid);

                List<ProductMaterialQualifyDetails> report = new List<ProductMaterialQualifyDetails>();

                foreach (ProductMaterialList material in productMaterials)
                {
                    qualifyQuantity = 0;
                    freeStockQuantity = 0;
                    quarantineQuantity = 0;
                    BatchRequireQuantity = 0;
                    bookingQuantity = 0;

                    ProductMaterialQualifyDetails rpt = new ProductMaterialQualifyDetails();

                    rpt.MaterialCode = material.MaterialCode;
                    rpt.MaterialName = material.MaterialName;
                    rpt.STDQuantity = material.STDQuantity;

                    var fs = freeStock.Where(m => m.MaterialCode == material.MaterialCode).FirstOrDefault();
                    var qs = quarantine.Where(m => m.MaterialCode == material.MaterialCode).FirstOrDefault();
                    var bq = booking.Where(m => m.MaterialCode == material.MaterialCode).FirstOrDefault();

                    if (fs != null) freeStockQuantity = fs.FreeStockQuantity.GetValueOrDefault();
                    if (qs != null) quarantineQuantity = qs.QuarantineQty.GetValueOrDefault();
                    if (bq != null) bookingQuantity = bq.BookingQuantity.GetValueOrDefault();

                    rpt.FreeStockQuantity = freeStockQuantity;
                    rpt.QuarantineQuantity = quarantineQuantity;
                    rpt.BookingQuantity = bookingQuantity;

                    qualifyQuantity = mRepo.getMaterialMaximumBatchQualifyQuantity(material.MaterialCode, freeStockQuantity, bookingQuantity, quarantineQuantity, out BatchRequireQuantity);

                    rpt.BatchRequireQuantity = BatchRequireQuantity;
                    rpt.TotalBatchQualify = qualifyQuantity;

                    report.Add(rpt);
                }

                return MISResponse.Return(report, pRepo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpPost]
        [Route("~/api/inventory/production/schedule/details/save")]
        public HttpResponseMessage saveProductionScheduleDetails([FromBody] ProductionScheduleData schedule)
        {
            try
            {
                ProductionPlanningRepositories repo = new ProductionPlanningRepositories();

                string jsonString = Library.JSONSerialize.DecodeBase64(schedule.Data);

                JavaScriptSerializer ser = new JavaScriptSerializer();
                List<ProductionScheduleDetails> logs = ser.Deserialize<List<ProductionScheduleDetails>>(jsonString);

                if (schedule.ScheduleID == 0) schedule.ScheduleID = repo.getLastScheduleID();

                foreach (ProductionScheduleDetails item in logs)
                {
                    repo.saveProductionScheduleDetails(item, schedule.ScheduleID, schedule.CreatedBy);
                }

                return MISResponse.Return(true, repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/inventory/PPIC/production/status/{productionlocation}")]
        public HttpResponseMessage getProductionStatus(string productionlocation)
        {
            try
            {
                ProductionPlanningRepositories repo = new ProductionPlanningRepositories();
                var result = repo.getProductionStatus(productionlocation);

                List<ProductionStatusReport> report = new List<ProductionStatusReport>();

                var products = result.GroupBy(p => p.ProductName).OrderBy(p => p.FirstOrDefault().ProductName).Select(p => p.First()).ToList();  //.Select(p=> new { ProductID = p.FirstOrDefault().ProductID, ProductName = p.FirstOrDefault().ProductName }).ToList();

                var processList = result.GroupBy(p => p.ProcessID).Select(p => p.First()).ToList(); // .Select(p => new { ProcessID = p.FirstOrDefault().ProcessID, ProcessName = p.FirstOrDefault().ProcessName, SLNO = p.FirstOrDefault().SLNo });

                foreach (var product in products)
                {
                    var batches = result.Where(b => b.ProductID == product.ProductID).GroupBy(b => b.BatchID).ToList();

                    foreach (var btch in batches)
                    {
                        ProductionStatusReport rpt = new ProductionStatusReport();

                        rpt.ProductID = product.ProductID;
                        rpt.ProductName = product.ProductName;
                        rpt.BatchID = btch.FirstOrDefault().BatchID;
                        rpt.BatchNo = btch.FirstOrDefault().BatchNo;
                        rpt.DosageForm = btch.FirstOrDefault().DosageForm;
                        rpt.ProductionLocation = btch.FirstOrDefault().ProductionLocation;

                        rpt.BatchDetails = new List<ProductionStatus>();
                        var processes = result.Where(b => b.ProductID == product.ProductID && b.BatchID == btch.FirstOrDefault().BatchID).OrderBy(b => b.SLNo).ToList();

                        foreach (var pl in processes)
                        {
                            ProductionStatus ps = new ProductionStatus();

                            ps.ProcessID = pl.ProcessID.ToString();
                            ps.ProcessName = pl.ProcessName;

                            var batch = result.Where(p => p.ProductID == product.ProductID && p.ProcessID == pl.ProcessID.ToString() && p.BatchID == rpt.BatchID).FirstOrDefault();

                            if (batch != null)
                            {
                                ps.BatchID = batch.BatchID;
                                ps.BatchNo = batch.BatchNo;
                                ps.DosageForm = batch.DosageForm;
                                ps.EndTime = batch.EndTime;
                                ps.SLNo = batch.SLNo;
                            }

                            rpt.BatchDetails.Add(ps);
                        }

                        report.Add(rpt);
                    }
                }

                return MISResponse.Return(new { products, processList, report }, repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/inventory/dosage/form/list")]
        public HttpResponseMessage getDosageFormList()
        {
            try
            {
                ProductionPlanningRepositories pRepo = new ProductionPlanningRepositories();
                var dosageForms = pRepo.getDosageForm();

                return Request.CreateResponse(HttpStatusCode.OK, dosageForms);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/inventory/material/stock/verify")]
        public HttpResponseMessage getMaterialStockVerify()
        {
            try
            {
                ProductionPlanningRepositories repo = new ProductionPlanningRepositories();

                decimal freeStockQuantity = 0;
                decimal quarantineQuantity = 0;
                decimal bookingQuantity = 0;
                decimal BatchRequireQuantity = 0;
                decimal requisitionQuantity = 0;

                MaterialRepositories mRepo = new MaterialRepositories();

                List<MaterialBatchStockVerification> mqList = new List<MaterialBatchStockVerification>();
                var allMaterials = mRepo.getMaterialList("0");

                var freeStock = mRepo.getMaterialFreeStock("0");
                var quarantine = mRepo.getMaterialQuarantineQuantity("0");
                var materialProducts = pRepo.getMaterialInBatchProductList("0");
                var booking = mRepo.getMaterialBookingQuantity("0");
                var materialProfile = mRepo.getMaterialProfileList();
                var requisition = mRepo.getMaterialRequisitionQuantity("0");

                int qualifyQuantity = 0;

                foreach (MaterialList mf in allMaterials)
                {
                    qualifyQuantity = 0;
                    freeStockQuantity = 0;
                    quarantineQuantity = 0;
                    bookingQuantity = 0;

                    if (mf.MaterialCode == "RMA0004")
                    {
                    }

                    MaterialBatchStockVerification mq = new MaterialBatchStockVerification();
                    mq.MaterialCode = mf.MaterialCode;
                    mq.MaterialName = mf.MaterialName;
                    mq.ProductType = mf.ProductType;
                    mq.ProductCategory = mf.ProductCategory;
                    mq.MOQ = mf.MOQ;
                    mq.ProductTypeName = mf.ProductTypeName;
                    mq.SourceType = mf.SourceType;
                    mq.UOM = mf.UOM;
                    mq.CategoryName = mf.CategoryName;
                    mq.LeadTime = mf.LeadTime;

                    var fs = freeStock.Where(m => m.MaterialCode == mf.MaterialCode).FirstOrDefault();
                    var qs = quarantine.Where(m => m.MaterialCode == mf.MaterialCode).FirstOrDefault();
                    var bq = booking.Where(m => m.MaterialCode == mf.MaterialCode).FirstOrDefault();
                    var mprofile = materialProfile.Where(m => m.MaterialCode == mf.MaterialCode).FirstOrDefault();
                    var rq = requisition.Where(m => m.MaterialCode == mf.MaterialCode).FirstOrDefault();

                    if (fs != null) freeStockQuantity = fs.FreeStockQuantity.GetValueOrDefault();
                    if (qs != null) quarantineQuantity = qs.QuarantineQty.GetValueOrDefault();
                    if (bq != null) bookingQuantity = bq.BookingQuantity.GetValueOrDefault();
                    if (rq != null) requisitionQuantity = rq.RequisitionQuantity.GetValueOrDefault();

                    mq.FreeStock = freeStockQuantity;
                    mq.QuarantineQuantity = quarantineQuantity;
                    mq.BookingQuantity = bookingQuantity;
                    mq.RequisitionQuantity = requisitionQuantity;

                    if (mprofile != null)
                    {
                        mq.OneBatchRequiredQuantity = mprofile.OneBatchRequiredQuantity;
                        mq.TotalRunningBatch = mprofile.TotalRunningBatch;
                    }

                    List<MaterialInBatchProductList> products = materialProducts.Where(m => m.MaterialCode == mf.MaterialCode).ToList();
                    qualifyQuantity = mRepo.getMaterialMaximumBatchQualifyQuantity(products, freeStockQuantity, bookingQuantity, quarantineQuantity, out BatchRequireQuantity);

                    mq.TotalQualify = qualifyQuantity;

                    mqList.Add(mq);
                }

                if (mqList != null) return Request.CreateResponse(HttpStatusCode.OK, mqList);
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/inventory/ppic/product/schedule/batch/details/{productcode}/{schedulecode}")]
        public HttpResponseMessage getProductionScheduleList(string productcode, string schedulecode)
        {
            return MISResponse.Return(pRepo.getProductScheduledBatchDetails(productcode, schedulecode), pRepo.error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/product/forecast/update")]
        public HttpResponseMessage saveProductionScheduleDetails([FromBody] ProductForecastNew newForecast)
        {
            try
            {
                string jsonString = Library.JSONSerialize.DecodeBase64(newForecast.Data);

                JavaScriptSerializer ser = new JavaScriptSerializer();
                List<ProductForecastDetails> logs = ser.Deserialize<List<ProductForecastDetails>>(jsonString);

                foreach (ProductForecastDetails item in logs)
                {
                    pRepo.updateProductForecastCommercialQuantity(newForecast.ProductID, item, newForecast.EmployeeID);
                }

                return MISResponse.Return(true, pRepo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpPost]
        [Route("~/api/inventory/production/schedule/product/add")]
        public HttpResponseMessage saveProductionScheduleProduct([FromBody] ProductionScheduleProduct product)
        {
            try
            {
                string jsonString = Library.JSONSerialize.DecodeBase64(product.Data);

                JavaScriptSerializer ser = new JavaScriptSerializer();
                List<ProductionScheduleProductData> logs = ser.Deserialize<List<ProductionScheduleProductData>>(jsonString);

                foreach (ProductionScheduleProductData item in logs)
                {
                    repo.saveProductionScheduleProduct(product.ScheduleID, item.ProductID, item.BatchNo);
                }

                return MISResponse.Return(true, pRepo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }
    }

    public class ProductList
    {
        public string data { get; set; }
    }
}