using LabaidMIS.Classes;
using LabaidMIS.Classes.Product;
using LabaidMIS.Classes.SalesAnalysis;
using LabaidMIS.Data.Models.PROCESSERVER;
using LabaidMIS.Data.Repository;
using LabaidMIS.Data.Repository.Depo;
using LabaidMIS.Data.Repository.Sales;
using LabaidMIS.Data.Repository.SalesReportRepos;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;

namespace LabaidMIS.Controllers
{
    [Authorize]
    public class SalesReportController : ApiController
    {
        private SalesReportRepositories repo = new SalesReportRepositories();

        [HttpGet]
        [Route("~/api/sales/report/{year}/{month}")]
        public HttpResponseMessage Get(string year, string month)
        {
            try
            {
                var data = "";

                using (SDEntities db = new SDEntities())
                {
                    var YEAR = new SqlParameter("@year", year);
                    var MONTH = new SqlParameter("@month", month);

                    var results = db.Database.SqlQuery<SalesReport>("getRegionSalesReport @year, @month", YEAR, MONTH).ToList<SalesReport>();

                    foreach (SalesReport r in results)
                    {
                        data += r.RegionName + "," + r.TotalSale.ToString() + ";";
                    }
                }

                using (SDEntities db = new SDEntities())
                {
                    var YEAR = new SqlParameter("@year", year);
                    var MONTH = new SqlParameter("@month", month);

                    var salesCompare = db.Database.SqlQuery<SalesCompareReport>("getRegionSalesComparison @year,@month", YEAR, MONTH).ToList();

                    data += "?";

                    foreach (SalesCompareReport r in salesCompare)
                    {
                        data += r.RegionName + "," + r.TargetValue.ToString() + "," + r.SalesValue.ToString() + ";";
                    }

                    return Request.CreateResponse(HttpStatusCode.OK, data);
                }
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/region/sales/{startdate}/{enddate}")]
        public HttpResponseMessage regionSales(string startdate, string enddate)
        {
            try
            {
                SalesReportRepositories sales = new SalesReportRepositories();
                var result = sales.getRegionWiseSalesOrder(startdate, enddate);

                if (result != null) return Request.CreateResponse(HttpStatusCode.OK, result);
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, sales.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/brand/wise/sales/analysis")]
        public HttpResponseMessage brandWiseSalesAnalysis()
        {
            try
            {
                BrandWiseSalesRepositories sales = new BrandWiseSalesRepositories();
                List<Data.Models.MIS.BrandWiseYearlyComparison> result = sales.getSalesAnalysis();
                List<BrandWiseSalesTotal> totalSales = sales.getBrandSalesTotal();

                List<BrandWiseSalesAnalysis> list = new List<BrandWiseSalesAnalysis>();

                BrandRepositories br = new BrandRepositories();
                var brands = br.getBrandList().OrderBy(b => b.BrandName);

                int PrvMonthYearNo = DateTime.Now.AddMonths(-1).Year;
                int PrvMonthNo = DateTime.Now.AddMonths(-1).Month;

                DateTime lastMonth = DateTime.Now.AddMonths(-1);
                var lastMonthSales = sales.getBrandWiseMonthlySales(lastMonth.Year, lastMonth.Month);

                var yesterdaySales = br.getBrandWiseDailySales(DateTime.Now.AddDays(-1));
                var lastMonthDailySales = br.getBrandWiseDailySales(DateTime.Now.AddMonths(-1).AddDays(-1));
                var lastYearMonthDailySales = br.getBrandWiseDailySales(DateTime.Now.AddYears(-1).AddDays(-1));

                var idx = 0;

                foreach (var brand in brands)
                {
                    BrandWiseSalesAnalysis ba = new BrandWiseSalesAnalysis();

                    ba.BrandId = brand.BrandId;
                    ba.BrandName = brand.BrandName;

                    // Value
                    var r = result.Where(b => b.BrandId == brand.BrandId && b.ReportColumnTypeId == 2).OrderBy(b => b.YearNo);
                    idx = 0;

                    foreach (var cv in r)
                    {
                        idx++;
                        if (idx == 1) ba.Value1 = cv.ColumnValue;
                        else if (idx == 2) ba.Value2 = cv.ColumnValue;
                        else if (idx == 3) ba.Value3 = cv.ColumnValue;
                    }

                    // Monthly
                    var lmSales = lastMonthSales.Where(z => z.BrandId == brand.BrandId).FirstOrDefault();
                    if (lmSales != null)
                    {
                        ba.ValueLastMonth = lmSales.SoldValue;
                    }

                    // Value Up to
                    r = result.Where(b => b.BrandId == brand.BrandId && b.ReportColumnTypeId == 1 && b.MonthNo != PrvMonthNo).OrderBy(b => b.YearNo);
                    idx = 0;
                    foreach (var cv in r)
                    {
                        idx++;
                        if (idx == 1) ba.ValueUp1 = cv.ColumnValue;
                        else if (idx == 2) ba.ValueUp2 = cv.ColumnValue;
                        else if (idx == 3) ba.ValueUp3 = cv.ColumnValue;
                    }

                    var prvMonth = result.Where(b => b.BrandId == brand.BrandId && b.ReportColumnTypeId == 1 && b.ReportDurationTypeId == 1 && b.YearNo == PrvMonthYearNo && b.MonthNo == PrvMonthNo).FirstOrDefault();
                    if (prvMonth != null)
                    {
                        ba.ValueUpPrvMonth = prvMonth.ColumnValue;
                    }

                    // Daily Sales

                    var dSale = new BrandDailySales();

                    if (lastYearMonthDailySales != null) dSale = lastYearMonthDailySales.Where(s => s.BrandID == brand.BrandId).FirstOrDefault();

                    if (dSale != null)
                    {
                        ba.DailySalesLastYear = dSale.TotalSales;
                    }

                    dSale = lastMonthDailySales.Where(s => s.BrandID == brand.BrandId).FirstOrDefault();
                    if (dSale != null)
                    {
                        ba.DailySalesLastMonth = dSale.TotalSales;
                    }

                    dSale = yesterdaySales.Where(s => s.BrandID == brand.BrandId).FirstOrDefault();
                    if (dSale != null)
                    {
                        ba.DailySalesYesterday = dSale.TotalSales;
                    }

                    // Growth
                    r = result.Where(b => b.BrandId == brand.BrandId && b.ReportColumnTypeId == 3).OrderBy(b => b.YearNo);
                    idx = 0;
                    foreach (var cv in r)
                    {
                        if (idx == 1) ba.Growth1 = cv.ColumnValue;
                        else if (idx == 2) ba.Growth2 = cv.ColumnValue;
                        idx++;
                    }

                    // Rank
                    r = result.Where(b => b.BrandId == brand.BrandId && b.ReportColumnTypeId == 4).OrderBy(b => b.YearNo);
                    idx = 0;
                    foreach (var cv in r)
                    {
                        idx++;
                        if (idx == 1) ba.Rank1 = cv.ColumnValue;
                        else if (idx == 2)
                        {
                            ba.Rank2 = cv.ColumnValue;
                            if (ba.Rank2 > ba.Rank1) ba.RankChange = -1;
                            else if (ba.Rank2 < ba.Rank1) ba.RankChange = 1;
                            else ba.RankChange = 0;
                        }
                    }

                    // Contribution
                    r = result.Where(b => b.BrandId == brand.BrandId && b.ReportColumnTypeId == 5 && b.ReportDurationTypeId == 2).OrderBy(b => b.YearNo);
                    idx = 0;
                    foreach (var cv in r)
                    {
                        idx++;
                        if (idx == 1) ba.Contribution1 = cv.ColumnValue;
                        else if (idx == 2)
                        {
                            ba.Contribution2 = cv.ColumnValue;

                            if (ba.Contribution2 > ba.Contribution1) ba.ContributionChange = 1;
                            else if (ba.Contribution2 < ba.Contribution1) ba.ContributionChange = -1;
                            else ba.ContributionChange = 0;
                        }
                    }

                    list.Add(ba);
                }

                if (list != null) return Request.CreateResponse(HttpStatusCode.OK, new { list, totalSales });
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, sales.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/product/wise/sales/analysis/{brandid}")]
        public HttpResponseMessage productWiseSalesAnalysis(string brandid)
        {
            try
            {
                ProductWiseSalesRepositories sales = new ProductWiseSalesRepositories();
                List<Data.Models.MIS.ProductWiseYearlyComparison> result = sales.getSalesAnalysis(brandid);

                List<ProductWiseSalesAnalysis> yearlySales = new List<ProductWiseSalesAnalysis>();

                var products = sales.getBrandProducts(brandid);

                var idx = 0;
                DateTime invoiceDate = DateTime.Now.AddDays(-(DateTime.Now.Day - 1));

                foreach (var product in products)
                {
                    ProductWiseSalesAnalysis ba = new ProductWiseSalesAnalysis();

                    ba.BrandId = product.BrandId;
                    ba.ProductId = product.ProductID;
                    ba.ProductName = product.ProductName;
                    ba.PackSize = product.PackSize;
                    ba.TP = product.TP;
                    ba.VAT = product.Vat;

                    ba.Qty1 = 0;
                    ba.Qty2 = 0;
                    ba.Qty3 = 0;

                    // Quantity
                    var r = result.Where(b => b.BrandId == product.BrandId && b.ProductID == product.ProductID && b.ReportColumnTypeId == 6 && b.ReportDurationTypeId == 2 && b.YearNo > (DateTime.Now.AddYears(-3).Year)).OrderBy(b => b.YearNo);
                    idx = 0;

                    foreach (var cv in r)
                    {
                        idx++;
                        if (idx == 1) ba.Qty1 = cv.ColumnValue;
                        else if (idx == 2)
                        {
                            ba.Qty2 = cv.ColumnValue;
                            if (ba.Qty2 < ba.Qty1) ba.QtyChange = -1;
                            else if (ba.Qty2 > ba.Qty1) ba.QtyChange = 1;
                            else ba.QtyChange = 0;
                        }
                        else if (idx == 3) ba.Qty3 = cv.ColumnValue;
                    }

                    // Quantity Up to
                    r = result.Where(b => b.BrandId == product.BrandId && b.ProductID == product.ProductID && b.ReportColumnTypeId == 6 && b.ReportDurationTypeId == 4).OrderBy(b => b.YearNo);
                    idx = 0;

                    foreach (var cv in r)
                    {
                        idx++;
                        if (idx == 1) ba.QtyUp1 = cv.ColumnValue;
                        else if (idx == 2)
                        {
                            ba.QtyUp2 = cv.ColumnValue;

                            if (ba.QtyUp2 < ba.QtyUp1) ba.QtyUpChange = -1;
                            else if (ba.QtyUp2 > ba.QtyUp1) ba.QtyUpChange = 1;
                            else ba.QtyUpChange = 0;
                        }
                        else if (idx == 3)
                        {
                            ba.QtyUp3 = cv.ColumnValue;

                            if (ba.QtyUp3 < ba.QtyUp2) ba.QtyUp2Change = -1;
                            else if (ba.QtyUp3 > ba.QtyUp2) ba.QtyUp2Change = 1;
                            else ba.QtyUp2Change = 0;
                        }
                    }

                    // Value
                    r = result.Where(b => b.BrandId == product.BrandId && b.ProductID == product.ProductID && b.ReportColumnTypeId == 2 && b.YearNo > (DateTime.Now.Year - 3)).OrderBy(b => b.YearNo);
                    idx = 0;

                    foreach (var cv in r)
                    {
                        idx++;
                        if (idx == 1) ba.Value1 = cv.ColumnValue;
                        else if (idx == 2)
                        {
                            ba.Value2 = cv.ColumnValue;
                            if (ba.Value2 < ba.Value1) ba.ValueChange = -1;
                            else if (ba.Value2 > ba.Value1) ba.ValueChange = 1;
                            else ba.ValueChange = 0;
                        }
                        else if (idx == 3) ba.Value3 = cv.ColumnValue;
                    }

                    // Value Up to
                    r = result.Where(b => b.BrandId == product.BrandId && b.ProductID == product.ProductID && b.ReportColumnTypeId == 1).OrderBy(b => b.YearNo);
                    idx = 0;
                    foreach (var cv in r)
                    {
                        idx++;
                        if (idx == 1) ba.ValueUp1 = cv.ColumnValue;
                        else if (idx == 2)
                        {
                            ba.ValueUp2 = cv.ColumnValue;
                            if (ba.ValueUp2 < ba.ValueUp1) ba.ValueUpChange = -1;
                            else if (ba.ValueUp2 > ba.ValueUp1) ba.ValueUpChange = 1;
                            else ba.ValueUpChange = 0;
                        }
                        //else if (idx == 3) ba.ValueUpLastMonth = cv.ColumnValue;
                        else if (idx == 3) ba.ValueUp3 = cv.ColumnValue;
                    }

                    // Growth
                    r = result.Where(b => b.BrandId == product.BrandId && b.ProductID == product.ProductID && b.ReportColumnTypeId == 3).OrderBy(b => b.YearNo);
                    idx = 0;
                    foreach (var cv in r)
                    {
                        idx++;
                        if (idx == 2) ba.Growth1 = cv.ColumnValue;
                        else if (idx == 3) ba.Growth2 = cv.ColumnValue;
                    }

                    //// Rank
                    //r = result.Where(b => b.BrandId == product.BrandId && b.ProductID == product.ProductID && b.ReportColumnTypeId == 4).OrderBy(b => b.YearNo);
                    //idx = 0;
                    //foreach (var cv in r)
                    //{
                    //    idx++;
                    //    if (idx == 1) ba.Rank1 = cv.ColumnValue;
                    //    else if (idx == 2)
                    //    {
                    //        ba.Rank2 = cv.ColumnValue;
                    //        if (ba.Rank2 > ba.Rank1) ba.RankChange = -1;
                    //        else if (ba.Rank2 < ba.Rank1) ba.RankChange = 1;
                    //        else ba.RankChange = 0;
                    //    }
                    //}

                    yearlySales.Add(ba);
                }

                var data = sales.getProductDailySales(brandid);

                List<ProductDailySalesReport> dailySales = new List<ProductDailySalesReport>();

                DateTime dtDate = new DateTime();
                DateTime dateFrom = DateTime.Now.AddDays(-2);
                int x = 0;

                string headers = "";
                while (dateFrom <= DateTime.Now)
                {
                    headers += dateFrom.AddMonths(-2).ToString("MMM yy dd") + "," + dateFrom.AddMonths(-1).ToString("MMM yy dd") + "," + dateFrom.ToString("MMM yy dd") + ";";
                    dateFrom = dateFrom.AddDays(1);
                }

                foreach (var product in products)
                {
                    ProductDailySalesReport psale = new ProductDailySalesReport();
                    dateFrom = DateTime.Now.AddDays(-2);
                    x = 0;

                    psale.ProductID = product.ProductID;
                    psale.ProductName = product.ProductName;

                    while (dateFrom <= DateTime.Now)
                    {
                        x++;

                        dtDate = Convert.ToDateTime(dateFrom.ToString("yyyy-MM-dd"));

                        var d = data.Where(s => s.ProductID == product.ProductID && s.ReportDate == dtDate).FirstOrDefault();

                        dtDate = Convert.ToDateTime(dateFrom.AddMonths(-1).ToString("yyyy-MM-dd"));
                        var d2 = data.Where(s => s.ProductID == product.ProductID && s.ReportDate == dtDate).FirstOrDefault();

                        dtDate = Convert.ToDateTime(dateFrom.AddMonths(-2).ToString("yyyy-MM-dd"));
                        var d3 = data.Where(s => s.ProductID == product.ProductID && s.ReportDate == dtDate).FirstOrDefault();

                        if (d == null)
                        {
                            dateFrom = dateFrom.AddDays(1);
                            continue;
                        }

                        psale.ProductID = d.ProductID;
                        if (x == 1)
                        {
                            psale.Day1 = d.ColumnValue;
                            if (d2 != null) psale.OldDay1 = d2.ColumnValue;
                            if (d3 != null) psale.PrvOldDay1 = d3.ColumnValue;
                        }
                        else if (x == 2)
                        {
                            psale.Day2 = d.ColumnValue;
                            if (d2 != null) psale.OldDay2 = d2.ColumnValue;
                            if (d3 != null) psale.PrvOldDay2 = d3.ColumnValue;
                        }
                        else if (x == 3)
                        {
                            psale.Day3 = d.ColumnValue;
                            if (d2 != null) psale.OldDay3 = d2.ColumnValue;
                            if (d3 != null) psale.PrvOldDay3 = d3.ColumnValue;
                        }

                        dateFrom = dateFrom.AddDays(1);
                    }

                    dailySales.Add(psale);
                }

                ZoneWiseSalesRepositories zoneRepo = new ZoneWiseSalesRepositories();
                var zoneDetials = zoneRepo.getZoneDetails(brandid);

                var zoneSaleAverage = zoneRepo.getZoneAverage(brandid);

                if (yearlySales != null) return Request.CreateResponse(HttpStatusCode.OK, new { yearlySales, dailySales, headers, zoneDetials, zoneSaleAverage });
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, sales.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/region/sales/details/{brandid}/{zoneid}")]
        public HttpResponseMessage regionWiseSales(string brandid, string zoneid)
        {
            try
            {
                RegionWiseSalesRepositories regionRepo = new RegionWiseSalesRepositories();
                var regionDetials = regionRepo.getRegionDetails(brandid, zoneid);
                var regionAverage = regionRepo.getRegionAverage(brandid, zoneid);

                if (regionDetials != null) return Request.CreateResponse(HttpStatusCode.OK, new { regionDetials, regionAverage });
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, regionRepo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/brand/wise/sales/sync/{userid}")]
        public HttpResponseMessage syncBrandWiseSales(string userid)
        {
            try
            {
                BrandWiseSalesRepositories sales = new BrandWiseSalesRepositories();
                var result = sales.syncBrandWiseSalesAnalysis(userid);

                if (result) return Request.CreateResponse(HttpStatusCode.OK, result);
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, sales.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/brand/wise/sales/sync/info")]
        public HttpResponseMessage getSyncInfo()
        {
            try
            {
                BrandWiseSalesRepositories sales = new BrandWiseSalesRepositories();
                return Request.CreateResponse(HttpStatusCode.OK, sales.getSyncInfo());
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/product/sales/last3months/{brandid}")]
        public HttpResponseMessage getProductSales(string brandid)
        {
            try
            {
                ProductWiseSalesRepositories sales = new ProductWiseSalesRepositories();
                var salesData = sales.getProductLastThreeMonthReport(brandid);

                var productNames = sales.getBrandProducts(brandid).Select(p => p.ProductName);

                if (salesData != null) return Request.CreateResponse(HttpStatusCode.OK, new { productNames, salesData });
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, sales.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/depot/sales/closing")]
        public HttpResponseMessage getDepotSalesClosingProducts()
        {
            try
            {
                List<DepotSalesClosingProductReport> report = new List<DepotSalesClosingProductReport>();

                DepotSalesClosingRepositories sales = new DepotSalesClosingRepositories();

                var cwhData = sales.getDepotSalesClosingCWHProducts();
                var transitQuantity = sales.getDepotTransitQuantity("");

                BrandRepositories brand = new BrandRepositories();
                var products = brand.getAllBrandProductList();

                DepotLocationRepositories dRepo = new DepotLocationRepositories();

                List<ProductStockDepo> depots = new List<ProductStockDepo>();
                var depos = dRepo.getDepotLocations();

                depos.Add(new Location { LocationID = "0", LocationName = "CWH" });
                Nullable<decimal> productTotalClosing = 0;
                Nullable<decimal> productTotalTransitQuantity = 0;

                // Loading last data
                List<DepotSalesLastData> DepoLastStock = new List<DepotSalesLastData>();
                List<DepotSalesClosingProduct> LastData = new List<DepotSalesClosingProduct>();

                DateTime closingDate = DateTime.Now;

                foreach (var depot in depos)
                {
                    ProductStockDepo depo = new ProductStockDepo();

                    depo.LocationID = depot.LocationID;
                    depo.LocationName = depot.LocationName;
                    depo.LocationType = depot.LocationType;

                    closingDate = DateTime.Now;

                    DepotSalesLastData d = new DepotSalesLastData();
                    d.DepotID = depot.LocationID;
                    d.LastData = sales.getDepotSalesClosingProducts(depot.LocationID);

                    try
                    {
                        if (d.LastData.Count > 0) closingDate = d.LastData[0].ToDate.GetValueOrDefault();
                    }
                    catch { }

                    LastData.AddRange(d.LastData);

                    d.ClosingDate = closingDate;
                    DepoLastStock.Add(d);

                    depo.ClosingDate = closingDate;
                    depots.Add(depo);
                }

                foreach (var product in products)
                {
                    DepotSalesClosingProductReport rpt = new DepotSalesClosingProductReport();

                    productTotalTransitQuantity = productTotalClosing = 0;

                    rpt.ProductCode = product.ProductCode;
                    rpt.ProductName = product.ProductName;
                    rpt.PackSize = product.PackSize;

                    rpt.DepotDetails = new List<DepotSalesClosingDetails>();

                    foreach (var depot in depots)
                    {
                        DepotSalesClosingDetails sd = new DepotSalesClosingDetails();

                        if (depot.LocationID != "0")
                        {
                            sd.DepotID = depot.LocationID;
                            sd.DepoName = depot.LocationName;

                            var qty = LastData.Where(d => d.ProductID == product.ProductCode && d.DepotID == depot.LocationID).FirstOrDefault();

                            if (qty != null)
                            {
                                sd.ReceiveQty = qty.ReceiveQty;
                                sd.SoldQty = qty.SoldQty;
                                sd.TotalClosing = qty.TotalClosing;
                                productTotalClosing += sd.TotalClosing;
                            }
                            else if (LastData.Where(dp => dp.DepotID == depot.LocationID).Count() == 0)
                            {
                                var depoData = LastData.Where(d => d.DepotID == depot.LocationID && d.ProductID == product.ProductCode).FirstOrDefault();

                                if (qty != null)
                                {
                                    sd.ReceiveQty = qty.ReceiveQty;
                                    sd.SoldQty = qty.SoldQty;
                                    sd.TotalClosing = qty.TotalClosing;
                                    productTotalClosing += sd.TotalClosing;
                                }
                            }

                            var tQty = transitQuantity.Where(t => t.LocationID == sd.DepotID && t.ProductCode == product.ProductCode).FirstOrDefault();
                            if (tQty != null)
                            {
                                sd.TransitQty = tQty.TransitQty;
                                productTotalTransitQuantity += tQty.TransitQty;
                            }
                        }
                        else
                        {
                            sd.DepotID = depot.LocationID;
                            sd.DepoName = depot.LocationName;

                            var qty = cwhData.Where(d => d.ProductID == product.ProductCode).FirstOrDefault();

                            if (qty != null)
                            {
                                sd.ReceiveQty = qty.TotalReceiveQty;
                                sd.SoldQty = qty.TotalIssueQty;
                                sd.TotalClosing = qty.ClosingQty;
                                productTotalClosing += sd.TotalClosing;
                            }

                            var tQty = transitQuantity.Where(t => (t.LocationID == "CWH" || t.LocationID == "FAC") && t.ProductCode == product.ProductCode).Sum(t => t.TransitQty).Value;
                            if (tQty != null)
                            {
                                sd.TransitQty = tQty;
                                productTotalTransitQuantity += tQty;
                            }
                        }

                        rpt.DepotDetails.Add(sd);
                    }

                    rpt.ProductTotalClosing = productTotalClosing;
                    rpt.ProductTotalTransitQuantity = productTotalTransitQuantity;
                    report.Add(rpt);
                }

                if (report != null) return Request.CreateResponse(HttpStatusCode.OK, new { products, report, depots });
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, sales.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/sales/difference/details")]
        public HttpResponseMessage getSalesDifferenceDetails()
        {
            return MISResponse.Return(repo.getSalesDifferenceDetails(), repo.error, Request);
        }
    }

    public class SalesReport
    {
        public string RegionId { get; set; }
        public string RegionName { get; set; }
        public Nullable<decimal> TotalSale { get; set; }
    }

    public class SalesCompareReport
    {
        public string RegionId { get; set; }
        public string RegionName { get; set; }
        public Nullable<decimal> TargetValue { get; set; }
        public Nullable<decimal> SalesValue { get; set; }
    }
}