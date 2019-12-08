using LabaidMIS.Classes.SalesAnalysis;
using LabaidMIS.Data.Models.MIS;
using LabaidMIS.Data.Repository;
using LabaidMIS.Data.Repository.SalesReportRepos;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;

namespace LabaidMIS.Controllers
{
    [Authorize]
    public class ProductMarketMonitorController : ApiController
    {
        [HttpGet]
        [Route("~/api/product/market/monitoring")]
        public HttpResponseMessage getProductMarketMonitoring()
        {
            try
            {
                List<ProductMonitorReport> salesReport = new List<ProductMonitorReport>();

                BrandRepositories bRepo = new BrandRepositories();
                var products = bRepo.getAllBrandProductList();

                var targets = bRepo.getAllBrandProductTarget();
                var sales = bRepo.getAllProductSalesDetails();

                foreach (var product in products)
                {
                    ProductMonitorReport pm = new ProductMonitorReport();
                    pm.BrandId = product.BrandId.GetValueOrDefault();
                    pm.BrandName = product.BrandName;
                    pm.ProductID = product.ProductID.GetValueOrDefault();
                    pm.ProductName = product.ProductName;
                    pm.SalesCode = product.SalesCode;
                    pm.PackSize = product.PackSize;
                    pm.TP = product.TP;
                    pm.Vat = product.Vat;

                    var r = targets.Where(t => t.ID == product.ProductID).FirstOrDefault();
                    if (r != null) pm.TargetQty = r.ActualQty;

                    // Sales upto previous month
                    var sale = sales.Where(s => s.ProductId == product.ProductID && s.MonthNo == DateTime.Now.AddMonths(-1).Month).FirstOrDefault();
                    if (sale != null) pm.SalesUpToPrevMonth = sale.SoldQuantity;

                    // Sales upto current month
                    sale = sales.Where(s => s.ProductId == product.ProductID && s.MonthNo == DateTime.Now.Month).FirstOrDefault();
                    if (sale != null)
                    {
                        pm.SalesUpTo = sale.SoldQuantity;
                        if (pm.TargetQty > 0) pm.Ach = (pm.SalesUpTo / pm.TargetQty) * 100;
                    }

                    // Sales upto value
                    sale = sales.Where(s => s.ProductId == product.ProductID && s.MonthNo == DateTime.Now.AddMonths(-1).Month).FirstOrDefault();
                    if (sale != null) pm.SalesUpToValuePrevMonth = sale.SoldValue;

                    sale = sales.Where(s => s.ProductId == product.ProductID && s.MonthNo == DateTime.Now.Month).FirstOrDefault();
                    if (sale != null) pm.SalesUptoValue = sale.SoldValue;

                    // Sales prev month todays
                    sale = sales.Where(s => s.ProductId == product.ProductID && s.MonthNo == -2).FirstOrDefault();
                    if (sale != null) pm.TodaysSalesPrevMonth = sale.SoldQuantity;

                    // Sales prev month
                    sale = sales.Where(s => s.ProductId == product.ProductID && s.MonthNo == -3).FirstOrDefault();
                    if (sale != null) pm.SalesPrevMonth = sale.SoldQuantity;

                    // Sales todays
                    sale = sales.Where(s => s.ProductId == product.ProductID && s.MonthNo == -1).FirstOrDefault();
                    pm.TodaysSales = 0;
                    if (sale != null) pm.TodaysSales = sale.SoldQuantity;

                    if (pm.SalesUpTo != null && pm.SalesUpToPrevMonth > 0) pm.Growth = (((pm.SalesUpTo - pm.SalesUpToPrevMonth) / pm.SalesUpToPrevMonth) * 100);

                    salesReport.Add(pm);
                }

                if (salesReport != null) return Request.CreateResponse(HttpStatusCode.OK, new { salesReport });
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, bRepo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/product/zonal/quantity/{productid}")]
        public HttpResponseMessage getProductZonalQuantity(string productid)
        {
            try
            {
                List<LocationProductQuantityReport> salesReport = new List<LocationProductQuantityReport>();
                List<ZoneMaster> zoneList;
                int ProductID = int.Parse(productid);

                using (MISEntities db = new MISEntities())
                {
                    zoneList = db.ZoneMasters.Where(z => z.IsInActive == false).ToList();
                }
                ProductMarketMonitorRepositories pRepo = new ProductMarketMonitorRepositories();

                var zoneSalesQuantity = pRepo.getLocationSalesTargetQuantity("zone", "0", productid);
                var sales = pRepo.getProductMarketMonitorReportLocationWise(productid, "zone", "0");

                using (Data.Models.PROCESSERVER.SDEntities db = new Data.Models.PROCESSERVER.SDEntities())
                {
                    foreach (var zone in zoneList)
                    {
                        LocationProductQuantityReport zp = new LocationProductQuantityReport();

                        zp.ID = zone.ID;
                        zp.LocationName = zone.ZoneName;

                        var zq = zoneSalesQuantity.Where(z => z.ID == zone.ZoneCode).FirstOrDefault();
                        if (zq != null) zp.TargetQty = zq.TargetQuantity;

                        // Sales upto previous month
                        var sale = sales.Where(s => s.ID == zone.ID && s.MonthNo == DateTime.Now.AddMonths(-1).Month).FirstOrDefault();
                        if (sale != null) zp.SalesUpToPrevMonth = sale.SoldQuantity;

                        // Sales upto current month
                        sale = sales.Where(s => s.ID == zone.ID && s.MonthNo == DateTime.Now.Month).FirstOrDefault();
                        if (sale != null)
                        {
                            zp.SalesUpTo = sale.SoldQuantity;
                            if (zp.TargetQty > 0) zp.Ach = (zp.SalesUpTo / zp.TargetQty) * 100;
                            if (sale.SoldQuantity > 0 && zone.STPercent > 0) zp.SalesAverage = (sale.SoldQuantity / zone.STPercent) * 100;
                        }

                        // Sales upto value
                        sale = sales.Where(s => s.ID == zone.ID && s.MonthNo == DateTime.Now.AddMonths(-1).Month).FirstOrDefault();
                        if (sale != null) zp.SalesUpToValuePrevMonth = sale.SoldValue;

                        sale = sales.Where(s => s.ID == zone.ID && s.MonthNo == DateTime.Now.Month).FirstOrDefault();
                        if (sale != null) zp.SalesUptoValue = sale.SoldValue;

                        // Sales prev month todays
                        sale = sales.Where(s => s.ID == zone.ID && s.MonthNo == -2).FirstOrDefault();
                        if (sale != null) zp.TodaysSalesPrevMonth = sale.SoldQuantity;

                        // Sales todays
                        sale = sales.Where(s => s.ID == zone.ID && s.MonthNo == -1).FirstOrDefault();
                        zp.TodaysSales = 0;
                        if (sale != null) zp.TodaysSales = sale.SoldQuantity;

                        if (zp.SalesUpTo != null)
                        {
                            if (zp.SalesUpToPrevMonth > 0) zp.Growth = (((zp.SalesUpTo - zp.SalesUpToPrevMonth) / zp.SalesUpToPrevMonth) * 100);
                        }

                        salesReport.Add(zp);
                    }
                }

                if (salesReport != null) return Request.CreateResponse(HttpStatusCode.OK, new { salesReport });
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "");
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/product/regional/quantity/{productid}/{zoneid}")]
        public HttpResponseMessage getProductRegionalQuantity(string productid, string zoneid)
        {
            try
            {
                List<LocationProductQuantityReport> salesReport = new List<LocationProductQuantityReport>();
                List<RegionMaster> regionList;
                int ProductID = int.Parse(productid);
                int ZoneID = int.Parse(zoneid);

                using (MISEntities db = new MISEntities())
                {
                    regionList = db.RegionMasters.Where(z => z.ZoneID == ZoneID && z.IsInActive == false).ToList();
                }

                ProductMarketMonitorRepositories pRepo = new ProductMarketMonitorRepositories();

                var salesQuantity = pRepo.getLocationSalesTargetQuantity("region", zoneid, productid);
                var sales = pRepo.getProductMarketMonitorReportLocationWise(productid, "region", zoneid);

                using (Data.Models.PROCESSERVER.SDEntities db = new Data.Models.PROCESSERVER.SDEntities())
                {
                    foreach (var region in regionList)
                    {
                        LocationProductQuantityReport zp = new LocationProductQuantityReport();

                        zp.ID = region.ID;
                        zp.LocationName = region.RegionName;

                        var zq = salesQuantity.Where(z => z.ID == region.RegionCode).FirstOrDefault();
                        if (zq != null) zp.TargetQty = zq.TargetQuantity;

                        // Sales upto previous month
                        var sale = sales.Where(s => s.ID == region.ID && s.MonthNo == DateTime.Now.AddMonths(-1).Month).FirstOrDefault();
                        if (sale != null) zp.SalesUpToPrevMonth = sale.SoldQuantity;

                        // Sales upto current month
                        sale = sales.Where(s => s.ID == region.ID && s.MonthNo == DateTime.Now.Month).FirstOrDefault();
                        if (sale != null)
                        {
                            zp.SalesUpTo = sale.SoldQuantity;
                            if (zp.TargetQty > 0) zp.Ach = (zp.SalesUpTo / zp.TargetQty) * 100;
                            if (sale.SoldQuantity > 0 && region.STPercent > 0) zp.SalesAverage = (sale.SoldQuantity / region.STPercent) * 100;
                        }

                        // Sales upto value
                        sale = sales.Where(s => s.ID == region.ID && s.MonthNo == DateTime.Now.AddMonths(-1).Month).FirstOrDefault();
                        if (sale != null) zp.SalesUpToValuePrevMonth = sale.SoldValue;

                        sale = sales.Where(s => s.ID == region.ID && s.MonthNo == DateTime.Now.Month).FirstOrDefault();
                        if (sale != null) zp.SalesUptoValue = sale.SoldValue;

                        // Sales prev month todays
                        sale = sales.Where(s => s.ID == region.ID && s.MonthNo == -2).FirstOrDefault();
                        if (sale != null) zp.TodaysSalesPrevMonth = sale.SoldQuantity;

                        // Sales todays
                        sale = sales.Where(s => s.ID == region.ID && s.MonthNo == -1).FirstOrDefault();
                        zp.TodaysSales = 0;
                        if (sale != null) zp.TodaysSales = sale.SoldQuantity;

                        if (zp.SalesUpTo != null)
                        {
                            if (zp.SalesUpToPrevMonth > 0) zp.Growth = (((zp.SalesUpTo - zp.SalesUpToPrevMonth) / zp.SalesUpToPrevMonth) * 100);
                        }

                        salesReport.Add(zp);
                    }
                }

                if (salesReport != null) return Request.CreateResponse(HttpStatusCode.OK, new { salesReport });
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "");
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/product/area/quantity/{productid}/{regionid}")]
        public HttpResponseMessage getProductAreaQuantity(string productid, string regionid)
        {
            try
            {
                List<LocationProductQuantityReport> salesReport = new List<LocationProductQuantityReport>();
                List<AreaMaster> regionList;
                int ProductID = int.Parse(productid);
                int RegionID = int.Parse(regionid);

                using (MISEntities db = new MISEntities())
                {
                    regionList = db.AreaMasters.Where(z => z.RegionID == RegionID && z.IsInActive == false).ToList();
                }

                ProductMarketMonitorRepositories pRepo = new ProductMarketMonitorRepositories();

                var salesQuantity = pRepo.getLocationSalesTargetQuantity("area", regionid, productid);
                var sales = pRepo.getProductMarketMonitorReportLocationWise(productid, "area", regionid);

                using (Data.Models.PROCESSERVER.SDEntities db = new Data.Models.PROCESSERVER.SDEntities())
                {
                    foreach (var region in regionList)
                    {
                        LocationProductQuantityReport zp = new LocationProductQuantityReport();

                        zp.ID = region.ID;
                        zp.LocationName = region.AreaName;

                        var zq = salesQuantity.Where(z => z.ID == region.RegionCode).FirstOrDefault();
                        if (zq != null) zp.TargetQty = zq.TargetQuantity;

                        // Sales upto previous month
                        var sale = sales.Where(s => s.ID == region.ID && s.MonthNo == DateTime.Now.AddMonths(-1).Month).FirstOrDefault();
                        if (sale != null) zp.SalesUpToPrevMonth = sale.SoldQuantity;

                        // Sales upto current month
                        sale = sales.Where(s => s.ID == region.ID && s.MonthNo == DateTime.Now.Month).FirstOrDefault();
                        if (sale != null)
                        {
                            zp.SalesUpTo = sale.SoldQuantity;
                            if (zp.TargetQty > 0) zp.Ach = (zp.SalesUpTo / zp.TargetQty) * 100;
                            if (sale.SoldQuantity > 0) zp.SalesAverage = (sale.SoldQuantity / region.STPercent) * 100;
                        }

                        // Sales upto value
                        sale = sales.Where(s => s.ID == region.ID && s.MonthNo == DateTime.Now.AddMonths(-1).Month).FirstOrDefault();
                        if (sale != null) zp.SalesUpToValuePrevMonth = sale.SoldValue;

                        sale = sales.Where(s => s.ID == region.ID && s.MonthNo == DateTime.Now.Month).FirstOrDefault();
                        if (sale != null) zp.SalesUptoValue = sale.SoldValue;

                        // Sales prev month todays
                        sale = sales.Where(s => s.ID == region.ID && s.MonthNo == -2).FirstOrDefault();
                        if (sale != null) zp.TodaysSalesPrevMonth = sale.SoldQuantity;

                        // Sales todays
                        sale = sales.Where(s => s.ID == region.ID && s.MonthNo == -1).FirstOrDefault();
                        zp.TodaysSales = 0;
                        if (sale != null) zp.TodaysSales = sale.SoldQuantity;

                        if (zp.SalesUpTo != null)
                        {
                            if (zp.SalesUpToPrevMonth > 0) zp.Growth = (((zp.SalesUpTo - zp.SalesUpToPrevMonth) / zp.SalesUpToPrevMonth) * 100);
                        }

                        salesReport.Add(zp);
                    }
                }

                if (salesReport != null) return Request.CreateResponse(HttpStatusCode.OK, new { salesReport });
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "");
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/product/territory/quantity/{productid}/{areaid}")]
        public HttpResponseMessage getProductTerritoryQuantity(string productid, string areaid)
        {
            try
            {
                List<LocationProductQuantityReport> salesReport = new List<LocationProductQuantityReport>();
                List<TerritoryMaster> regionList;
                int ProductID = int.Parse(productid);
                int AreaID = int.Parse(areaid);

                using (MISEntities db = new MISEntities())
                {
                    regionList = db.TerritoryMasters.Where(z => z.AreaID == AreaID && z.IsInActive == false).ToList();
                }

                ProductMarketMonitorRepositories pRepo = new ProductMarketMonitorRepositories();

                var salesQuantity = pRepo.getLocationSalesTargetQuantity("territory", areaid, productid);
                var sales = pRepo.getProductMarketMonitorReportLocationWise(productid, "territory", areaid);

                using (Data.Models.PROCESSERVER.SDEntities db = new Data.Models.PROCESSERVER.SDEntities())
                {
                    foreach (var region in regionList)
                    {
                        LocationProductQuantityReport zp = new LocationProductQuantityReport();

                        zp.ID = region.ID;
                        zp.LocationName = region.TerritoryName;

                        var zq = salesQuantity.Where(z => z.ID == region.TerritoryName).FirstOrDefault();
                        if (zq != null) zp.TargetQty = zq.TargetQuantity;

                        // Sales upto previous month
                        var sale = sales.Where(s => s.ID == region.ID && s.MonthNo == DateTime.Now.AddMonths(-1).Month).FirstOrDefault();
                        if (sale != null) zp.SalesUpToPrevMonth = sale.SoldQuantity;

                        // Sales upto current month
                        sale = sales.Where(s => s.ID == region.ID && s.MonthNo == DateTime.Now.Month).FirstOrDefault();
                        if (sale != null)
                        {
                            zp.SalesUpTo = sale.SoldQuantity;
                            if (zp.TargetQty > 0) zp.Ach = (zp.SalesUpTo / zp.TargetQty) * 100;
                            if (sale.SoldQuantity > 0 && region.STPercent > 0) zp.SalesAverage = (sale.SoldQuantity / region.STPercent) * 100;
                        }

                        // Sales upto value
                        sale = sales.Where(s => s.ID == region.ID && s.MonthNo == DateTime.Now.AddMonths(-1).Month).FirstOrDefault();
                        if (sale != null) zp.SalesUpToValuePrevMonth = sale.SoldValue;

                        sale = sales.Where(s => s.ID == region.ID && s.MonthNo == DateTime.Now.Month).FirstOrDefault();
                        if (sale != null) zp.SalesUptoValue = sale.SoldValue;

                        // Sales prev month todays
                        sale = sales.Where(s => s.ID == region.ID && s.MonthNo == -2).FirstOrDefault();
                        if (sale != null) zp.TodaysSalesPrevMonth = sale.SoldQuantity;

                        // Sales todays
                        sale = sales.Where(s => s.ID == region.ID && s.MonthNo == -1).FirstOrDefault();
                        zp.TodaysSales = 0;
                        if (sale != null) zp.TodaysSales = sale.SoldQuantity;

                        if (zp.SalesUpTo != null)
                        {
                            if (zp.SalesUpToPrevMonth > 0) zp.Growth = (((zp.SalesUpTo - zp.SalesUpToPrevMonth) / zp.SalesUpToPrevMonth) * 100);
                        }

                        salesReport.Add(zp);
                    }
                }

                if (salesReport != null) return Request.CreateResponse(HttpStatusCode.OK, new { salesReport });
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "");
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }
    }
}