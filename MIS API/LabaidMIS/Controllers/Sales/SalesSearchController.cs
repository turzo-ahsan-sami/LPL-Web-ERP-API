using LabaidMIS.Classes.Inventory;
using LabaidMIS.Classes.Product;
using LabaidMIS.Classes.Sales;
using LabaidMIS.Data.Repository;
using LabaidMIS.Data.Repository.LocationRepo;
using LabaidMIS.Data.Repository.Sales;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;

namespace LabaidMIS.Controllers.Sales
{
    [Authorize]
    public class SalesSearchController : ApiController
    {
        private SalesSearchReositories repo = new SalesSearchReositories();

        //NATIONAL

        [HttpGet]
        [Route("~/api/sales/search/national/{brandid}/{productid}/{datefrom}/{dateto}")]
        public HttpResponseMessage getSalesNational(int brandid, int productid, string datefrom, string dateto)
        {
            return MISResponse.Return(repo.getSalesReportNational(brandid, productid, datefrom, dateto), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/search/national/product/individual/{brandid}/{productid}/{datefrom}/{dateto}/{reportdatatype}")]
        public HttpResponseMessage getSalesNationalProductIndividual(int brandid, int productid, string datefrom, string dateto, int reportdatatype)
        {
            return MISResponse.Return(repo.getSalesNationalProductIndividual(brandid, productid, datefrom, dateto, reportdatatype), repo.error, Request);
        }

        // MONTHLY

        [HttpGet]
        [Route("~/api/sales/search/monthly/{brandid}/{productid}/{locationlevel}/{parentlocationcode}/{datefrom}/{dateto}")]
        public HttpResponseMessage getSalesMonthlySearch(int brandid, int productid, string locationlevel, string parentlocationcode, string datefrom, string dateto)
        {
            try
            {
                LocationRepositories lRepo = new LocationRepositories();

                var data = repo.getSalesReportMonthly(brandid, productid, locationlevel, parentlocationcode, datefrom, dateto);

                DateTime dateFrom = Convert.ToDateTime(datefrom);
                DateTime dateTo = Convert.ToDateTime(dateto);
                DateTime reportDate = dateTo;

                List<SalesReportMonthlyReport> report = new List<SalesReportMonthlyReport>();

                List<SalesLocations> locations = new List<SalesLocations>();

                locations = lRepo.getLocationList(locationlevel, parentlocationcode);

                foreach (SalesLocations l in locations)
                {
                    SalesReportMonthlyReport rpt = new SalesReportMonthlyReport();

                    rpt.ParentLocationID = l.ParentId;
                    rpt.ParentLocationCode = l.ParentLocationCode;
                    rpt.ParentLocationName = l.ParentLocationName;

                    rpt.LocationID = l.LocationID;
                    rpt.LocationCode = l.LocationCode;
                    rpt.LocationName = l.LocationName;

                    if (locationlevel == "TM")
                    {
                        rpt.RegionID = l.RegionID;
                        rpt.RegionCode = l.RegionCode;
                        rpt.RegionName = l.RegionName;
                    }

                    rpt.EmployeeName = l.EmployeeName;
                    rpt.EmployeeCode = l.EmployeeCode;

                    rpt.STPercent = l.STPercent;

                    reportDate = dateTo;
                    List<SalesReportMonthlyData> LocationDetails = new List<SalesReportMonthlyData>();

                    while (reportDate >= dateFrom)
                    {
                        SalesReportMonthlyData mdata = new SalesReportMonthlyData();
                        var sale = data.Where(s => s.LocationID == l.LocationID && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).FirstOrDefault();
                        if (sale != null)
                        {
                            mdata.LocationID = sale.LocationID;
                            mdata.YearNo = sale.YearNo;
                            mdata.MonthNo = sale.MonthNo;

                            mdata.TargetQuantity = sale.TargetQuantity;
                            mdata.SoldQuantity = sale.SoldQuantity;
                            mdata.SalesTarget = sale.SalesTarget;
                            mdata.TotalSales = sale.TotalSales;
                        }

                        LocationDetails.Add(mdata);
                        reportDate = reportDate.AddMonths(-1);
                    }

                    rpt.LocationDetails = new List<SalesReportMonthlyData>();
                    rpt.LocationDetails.AddRange(LocationDetails);

                    report.Add(rpt);
                }

                if (report != null) return Request.CreateResponse(HttpStatusCode.OK, report);
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        // WEEKLY

        [HttpGet]
        [Route("~/api/sales/search/weekly/{brandid}/{productid}/{locationlevel}/{parentlocationcode}/{datefrom}/{dateto}")]
        public HttpResponseMessage getSalesReportWeekly(int brandid, int productid, string locationlevel, string parentlocationcode, string datefrom, string dateto)
        {
            try
            {
                LocationRepositories lRepo = new LocationRepositories();

                var data = repo.getSalesReportWeekly(brandid, productid, locationlevel, parentlocationcode, datefrom, dateto);

                DateTime dateFrom = Convert.ToDateTime(datefrom);
                DateTime dateTo = Convert.ToDateTime(dateto);
                DateTime reportDate = dateTo;

                List<SalesReportWeeklyReport> report = new List<SalesReportWeeklyReport>();

                List<SalesLocations> locations = new List<SalesLocations>();

                locations = lRepo.getLocationList(locationlevel, parentlocationcode);

                foreach (SalesLocations l in locations)
                {
                    SalesReportWeeklyReport rpt = new SalesReportWeeklyReport();

                    rpt.ParentLocationID = l.ParentId;
                    rpt.ParentLocationCode = l.ParentLocationCode;
                    rpt.ParentLocationName = l.ParentLocationName;

                    rpt.LocationID = l.LocationID;
                    rpt.LocationCode = l.LocationCode;
                    rpt.LocationName = l.LocationName;

                    if (locationlevel == "TM")
                    {
                        rpt.RegionID = l.RegionID;
                        rpt.RegionCode = l.RegionCode;
                        rpt.RegionName = l.RegionName;
                    }

                    rpt.EmployeeName = l.EmployeeName;
                    rpt.EmployeeCode = l.EmployeeCode;

                    rpt.STPercent = l.STPercent;

                    reportDate = dateTo;
                    List<SalesReportWeekly> LocationDetails = new List<SalesReportWeekly>();

                    while (reportDate >= dateFrom)
                    {
                        SalesReportWeekly mdata = new SalesReportWeekly();
                        var sale = data.Where(s => s.LocationID == l.LocationID && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).FirstOrDefault();
                        if (sale != null)
                        {
                            mdata.LocationID = sale.LocationID;
                            mdata.YearNo = sale.YearNo;
                            mdata.MonthNo = sale.MonthNo;

                            mdata.TargetQuantity = sale.TargetQuantity;
                            mdata.SoldQuantity = sale.SoldQuantity;
                            mdata.SalesTarget = sale.SalesTarget;
                            mdata.TotalSales = sale.TotalSales;
                        }

                        LocationDetails.Add(mdata);
                        reportDate = reportDate.AddMonths(-1);
                    }

                    rpt.LocationDetails = new List<SalesReportWeekly>();
                    rpt.LocationDetails.AddRange(LocationDetails);

                    report.Add(rpt);
                }

                if (report != null) return Request.CreateResponse(HttpStatusCode.OK, report);
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/sales/search/deport/monthly/{brandid}/{productid}/{datefrom}/{dateto}")]
        public HttpResponseMessage getDepotSalesMonthlySearch(int brandid, int productid, string datefrom, string dateto)
        {
            try
            {
                LocationRepositories lRepo = new LocationRepositories();

                var data = repo.getSalesReportDepotMonthly(brandid, productid, datefrom, dateto);

                DateTime dateFrom = Convert.ToDateTime(datefrom);
                DateTime dateTo = Convert.ToDateTime(dateto);
                DateTime reportDate = dateTo;

                List<DepotMonthlySalesReport> report = new List<DepotMonthlySalesReport>();

                List<Locations> locations = new List<Locations>();

                locations = lRepo.getDepotLocations();

                foreach (Locations l in locations)
                {
                    DepotMonthlySalesReport rpt = new DepotMonthlySalesReport();

                    rpt.LocationID = l.LocationID;
                    rpt.LocationCode = l.LocationCode;
                    rpt.LocationName = l.LocationName;

                    reportDate = dateTo;
                    List<SalesReportDepotMonthly> LocationDetails = new List<SalesReportDepotMonthly>();

                    while (reportDate >= dateFrom)
                    {
                        SalesReportDepotMonthly mdata = new SalesReportDepotMonthly();

                        var sale = data.Where(s => s.LocationID == l.LocationID && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).FirstOrDefault();
                        if (sale != null)
                        {
                            mdata.LocationID = sale.LocationID;
                            mdata.YearNo = sale.YearNo;
                            mdata.MonthNo = sale.MonthNo;

                            mdata.TargetQuantity = sale.TargetQuantity;
                            mdata.SoldQuantity = sale.SoldQuantity;
                            mdata.SalesTarget = sale.SalesTarget;
                            mdata.TotalSales = sale.TotalSales;
                        }

                        LocationDetails.Add(mdata);
                        reportDate = reportDate.AddMonths(-1);
                    }

                    rpt.LocationDetails = new List<SalesReportDepotMonthly>();
                    rpt.LocationDetails.AddRange(LocationDetails);

                    report.Add(rpt);
                }

                if (report != null) return Request.CreateResponse(HttpStatusCode.OK, report);
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        // WEEKLY

        // DAILY

        // RANK

        [HttpGet]
        [Route("~/api/sales/search/rank/{brandid}/{productid}/{locationlevel}/{parentlocationcode}/{datefrom}/{dateto}")]
        public HttpResponseMessage getSalesSearchRank(int brandid, int productid, string locationlevel, string parentlocationcode, string datefrom, string dateto)
        {
            try
            {
                LocationRepositories lRepo = new LocationRepositories();

                var data = repo.getSalesReportMonthly(brandid, productid, locationlevel, parentlocationcode, datefrom, dateto);

                DateTime dateFrom = Convert.ToDateTime(datefrom);
                DateTime dateTo = Convert.ToDateTime(dateto);
                DateTime reportDate = dateTo;

                List<SalesReportMonthlyReport> report = new List<SalesReportMonthlyReport>();

                List<SalesLocations> locations = new List<SalesLocations>();

                locations = lRepo.getLocationList(locationlevel, parentlocationcode);

                foreach (SalesLocations l in locations)
                {
                    SalesReportMonthlyReport rpt = new SalesReportMonthlyReport();

                    rpt.ParentLocationID = l.ParentId;
                    rpt.ParentLocationCode = l.ParentLocationCode;
                    rpt.ParentLocationName = l.ParentLocationName;

                    rpt.LocationID = l.LocationID;
                    rpt.LocationCode = l.LocationCode;
                    rpt.LocationName = l.LocationName;

                    if (locationlevel == "TM")
                    {
                        rpt.RegionID = l.RegionID;
                        rpt.RegionCode = l.RegionCode;
                        rpt.RegionName = l.RegionName;
                    }

                    rpt.EmployeeName = l.EmployeeName;
                    rpt.EmployeeCode = l.EmployeeCode;

                    rpt.STPercent = l.STPercent;

                    reportDate = dateTo;
                    List<SalesReportMonthlyData> LocationDetails = new List<SalesReportMonthlyData>();

                    while (reportDate >= dateFrom)
                    {
                        SalesReportMonthlyData mdata = new SalesReportMonthlyData();
                        var sale = data.Where(s => s.LocationID == l.LocationID && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).FirstOrDefault();
                        if (sale != null)
                        {
                            mdata.LocationID = sale.LocationID;
                            mdata.YearNo = sale.YearNo;
                            mdata.MonthNo = sale.MonthNo;

                            mdata.TargetQuantity = sale.TargetQuantity;
                            mdata.SoldQuantity = sale.SoldQuantity;
                            mdata.SalesTarget = sale.SalesTarget;
                            mdata.TotalSales = sale.TotalSales;
                        }

                        LocationDetails.Add(mdata);
                        reportDate = reportDate.AddMonths(-1);
                    }

                    rpt.LocationDetails = new List<SalesReportMonthlyData>();
                    rpt.LocationDetails.AddRange(LocationDetails);

                    report.Add(rpt);
                }

                if (report != null) return Request.CreateResponse(HttpStatusCode.OK, report);
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        /// SALES COMPARISON

        [HttpGet]
        [Route("~/api/sales/brand/comparision/monthly/{brandid}/{locationlevel}/{parentlocationcode}/{reportmonths}")]
        public HttpResponseMessage getBrandSalesMonthlyComparison(int brandid, string locationlevel, string parentlocationcode, string reportmonths)
        {
            try
            {
                LocationRepositories lRepo = new LocationRepositories();
                string[] ReportMonths = reportmonths.Split(';');

                List<SalesReportMonthlyData> salesData = new List<SalesReportMonthlyData>();
                foreach (string st in ReportMonths)
                {
                    if (!string.IsNullOrEmpty(st))
                    {
                        string[] yearMonth = st.Split(',');
                        List<SalesReportMonthlyData> data = repo.getBrandSalesReportMonthly(brandid, locationlevel, parentlocationcode, int.Parse(yearMonth[0]), int.Parse(yearMonth[1]));

                        salesData.AddRange(data);
                    }
                }

                List<BrandSalesComparisonReport> report = new List<BrandSalesComparisonReport>();

                List<SalesLocations> locations = new List<SalesLocations>();
                locations = lRepo.getLocationList(locationlevel, parentlocationcode);

                int YearNo = 0, MonthNo = 0;

                foreach (SalesLocations l in locations)
                {
                    BrandSalesComparisonReport rpt = new BrandSalesComparisonReport();

                    rpt.ParentLocationID = l.ParentId;
                    rpt.ParentLocationCode = l.ParentLocationCode;
                    rpt.ParentLocationName = l.ParentLocationName;

                    rpt.LocationID = l.LocationID;
                    rpt.LocationCode = l.LocationCode;
                    rpt.LocationName = l.LocationName;

                    if (locationlevel == "TM")
                    {
                        rpt.RegionID = l.RegionID;
                        rpt.RegionCode = l.RegionCode;
                        rpt.RegionName = l.RegionName;
                    }

                    rpt.STPercent = l.STPercent;

                    List<BrandSalesComparisonData> LocationDetails = new List<BrandSalesComparisonData>();

                    foreach (string st in ReportMonths)
                    {
                        if (!string.IsNullOrEmpty(st))
                        {
                            string[] yearMonth = st.Split(',');

                            YearNo = int.Parse(yearMonth[0]);
                            MonthNo = int.Parse(yearMonth[1]);

                            BrandSalesComparisonData mdata = new BrandSalesComparisonData();
                            var sale = salesData.Where(s => s.LocationID == l.LocationID && s.YearNo == YearNo && s.MonthNo == MonthNo).FirstOrDefault();
                            if (sale != null)
                            {
                                mdata.LocationID = sale.LocationID;

                                mdata.YearNo = YearNo;
                                mdata.MonthNo = MonthNo;

                                mdata.SalesTarget = sale.SalesTarget;
                                mdata.TotalSales = sale.TotalSales;
                            }

                            LocationDetails.Add(mdata);
                        }
                    }

                    rpt.LocationDetails = new List<BrandSalesComparisonData>();
                    rpt.LocationDetails.AddRange(LocationDetails);

                    report.Add(rpt);
                }

                if (report != null) return Request.CreateResponse(HttpStatusCode.OK, report);
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/sales/all/brand/comparision/monthly/{locationlevel}/{locationcode}/{reportmonths}")]
        public HttpResponseMessage getBrandSalesMonthlyComparisonAllBrand(string locationlevel, string locationcode, string reportmonths)
        {
            try
            {
                if (locationlevel.CompareTo("OA") != 0 && locationcode.CompareTo("0") == 0) return Request.CreateResponse(HttpStatusCode.OK, string.Empty);

                BrandRepositories bRepo = new BrandRepositories();
                string[] ReportMonths = reportmonths.Split(';');

                List<AllBrandSalesReportMonthlyData> salesData = new List<AllBrandSalesReportMonthlyData>();
                foreach (string st in ReportMonths)
                {
                    if (!string.IsNullOrEmpty(st))
                    {
                        string[] yearMonth = st.Split(',');
                        List<AllBrandSalesReportMonthlyData> data = repo.getAllBrandSalesReportMonthly(locationlevel, locationcode, int.Parse(yearMonth[0]), int.Parse(yearMonth[1]));

                        salesData.AddRange(data);
                    }
                }

                List<AllBrandSalesComparisonReport> report = new List<AllBrandSalesComparisonReport>();

                List<Brands> brands = new List<Brands>();
                brands = bRepo.getBrandList();

                int YearNo = 0, MonthNo = 0;

                foreach (Brands b in brands)
                {
                    AllBrandSalesComparisonReport rpt = new AllBrandSalesComparisonReport();

                    rpt.BrandID = b.BrandId;
                    rpt.BrandName = b.BrandName;

                    List<AllBrandSalesReportMonthlyData> LocationDetails = new List<AllBrandSalesReportMonthlyData>();

                    foreach (string st in ReportMonths)
                    {
                        if (!string.IsNullOrEmpty(st))
                        {
                            string[] yearMonth = st.Split(',');

                            YearNo = int.Parse(yearMonth[0]);
                            MonthNo = int.Parse(yearMonth[1]);

                            AllBrandSalesReportMonthlyData mdata = new AllBrandSalesReportMonthlyData();

                            var sale = salesData.Where(s => s.BrandId == b.BrandId && s.YearNo == YearNo && s.MonthNo == MonthNo).FirstOrDefault();
                            if (sale != null)
                            {
                                mdata.BrandId = sale.BrandId;
                                mdata.YearNo = YearNo;
                                mdata.MonthNo = MonthNo;

                                mdata.SalesTarget = sale.SalesTarget;
                                mdata.TotalSales = sale.TotalSales;
                            }

                            LocationDetails.Add(mdata);
                        }
                    }

                    rpt.LocationDetails = new List<AllBrandSalesReportMonthlyData>();
                    rpt.LocationDetails.AddRange(LocationDetails);

                    report.Add(rpt);
                }

                if (report != null) return Request.CreateResponse(HttpStatusCode.OK, report);
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/sales/achievement/wise/mpo/sales/{employeecode}/{datefrom}/{dateto}/{achievementstart}/{achievementend}")]
        public HttpResponseMessage getAchievementWiseMPOSales(string employeecode, string datefrom, string dateto, int achievementstart, int achievementend)
        {
            try
            {
                var result = repo.getAchievementWiseMPOSales(employeecode, datefrom, dateto, achievementstart, achievementend);

                if (result != null) return Request.CreateResponse(HttpStatusCode.OK, result);
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/sales/achievement/wise/mpo/report/{employeecode}/{datefrom}/{dateto}/{achievementstart}/{achievementend}")]
        public HttpResponseMessage getAchievementWiseMPOSalesReport(string employeecode, string datefrom, string dateto, int achievementstart, int achievementend)
        {
            try
            {
                var result = repo.getAchievementWiseMPOSalesReport(employeecode, datefrom, dateto, achievementstart, achievementend);

                if (result != null) return Request.CreateResponse(HttpStatusCode.OK, result);
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/sales/daily/status")]
        public HttpResponseMessage getDailySalesStatus()
        {
            try
            {
                var result = repo.getDailySalesStatus();

                if (result != null) return Request.CreateResponse(HttpStatusCode.OK, result);
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/sales/mpos/performance")]
        public HttpResponseMessage getPerformanceReport()
        {
            try
            {
                LocationRepositories lRepo = new LocationRepositories();

                var currentYearData = repo.getMPOSalesData("2018-01-01", "2018-11-30");
                var lastYearData = repo.getMPOSalesData("2017-01-01", "2017-11-30");

                List<MPOPerformaceReport> report = new List<MPOPerformaceReport>();
                List<SalesLocations> locations = new List<SalesLocations>();

                locations = lRepo.getLocationList("TM", "0");

                foreach (SalesLocations l in locations)
                {
                    MPOPerformaceReport rpt = new MPOPerformaceReport();

                    rpt.EmployeeName = l.EmployeeName;
                    rpt.EmployeeCode = l.EmployeeCode;

                    rpt.LocationCode = l.LocationCode;
                    rpt.LocationName = l.LocationName;
                    rpt.JoiningDate = l.JoiningDate;

                    for (int x = 1; x < 12; x++)
                    {
                        var currentYear = currentYearData.Where(s => s.LocationCode == l.LocationCode && s.MonthNo == x).FirstOrDefault();
                        var lastYear = lastYearData.Where(s => s.LocationCode == l.LocationCode && s.MonthNo == x).FirstOrDefault();

                        decimal growth = 0;

                        if (currentYear == null) continue;

                        if (lastYear != null && lastYear.TotalSales > 0)
                        {
                            if (currentYear.TotalSales > 0) growth = (lastYear.TotalSales.GetValueOrDefault() / currentYear.TotalSales.GetValueOrDefault()) * 100;
                        }

                        if (x == 1)
                        {
                            rpt.Month1 = new MPOsSalesDetails();
                            rpt.Month1.SalesTarget = currentYear.SalesTarget;
                            rpt.Month1.TotalSales = currentYear.TotalSales;
                            rpt.Month1.Achievement = currentYear.Achievement;

                            rpt.Month1.Growth = growth;
                        }
                        else if (x == 2)
                        {
                            rpt.Month2 = new MPOsSalesDetails();
                            rpt.Month2.SalesTarget = currentYear.SalesTarget;
                            rpt.Month2.TotalSales = currentYear.TotalSales;
                            rpt.Month2.Achievement = currentYear.Achievement;

                            rpt.Month2.Growth = growth;
                        }
                        else if (x == 3)
                        {
                            rpt.Month3 = new MPOsSalesDetails();
                            rpt.Month3.SalesTarget = currentYear.SalesTarget;
                            rpt.Month3.TotalSales = currentYear.TotalSales;
                            rpt.Month3.Achievement = currentYear.Achievement;

                            rpt.Month3.Growth = growth;
                        }
                        else if (x == 4)
                        {
                            rpt.Month4 = new MPOsSalesDetails();
                            rpt.Month4.SalesTarget = currentYear.SalesTarget;
                            rpt.Month4.TotalSales = currentYear.TotalSales;
                            rpt.Month4.Achievement = currentYear.Achievement;

                            rpt.Month4.Growth = growth;
                        }
                        else if (x == 5)
                        {
                            rpt.Month5 = new MPOsSalesDetails();
                            rpt.Month5.SalesTarget = currentYear.SalesTarget;
                            rpt.Month5.TotalSales = currentYear.TotalSales;
                            rpt.Month5.Achievement = currentYear.Achievement;

                            rpt.Month5.Growth = growth;
                        }
                        else if (x == 6)
                        {
                            rpt.Month6 = new MPOsSalesDetails();
                            rpt.Month6.SalesTarget = currentYear.SalesTarget;
                            rpt.Month6.TotalSales = currentYear.TotalSales;
                            rpt.Month6.Achievement = currentYear.Achievement;

                            rpt.Month6.Growth = growth;
                        }
                        else if (x == 7)
                        {
                            rpt.Month7 = new MPOsSalesDetails();
                            rpt.Month7.SalesTarget = currentYear.SalesTarget;
                            rpt.Month7.TotalSales = currentYear.TotalSales;
                            rpt.Month7.Achievement = currentYear.Achievement;

                            rpt.Month7.Growth = growth;
                        }
                        else if (x == 8)
                        {
                            rpt.Month8 = new MPOsSalesDetails();
                            rpt.Month8.SalesTarget = currentYear.SalesTarget;
                            rpt.Month8.TotalSales = currentYear.TotalSales;
                            rpt.Month8.Achievement = currentYear.Achievement;

                            rpt.Month8.Growth = growth;
                        }
                        else if (x == 9)
                        {
                            rpt.Month9 = new MPOsSalesDetails();
                            rpt.Month9.SalesTarget = currentYear.SalesTarget;
                            rpt.Month9.TotalSales = currentYear.TotalSales;
                            rpt.Month9.Achievement = currentYear.Achievement;

                            rpt.Month9.Growth = growth;
                        }
                        else if (x == 10)
                        {
                            rpt.Month10 = new MPOsSalesDetails();
                            rpt.Month10.SalesTarget = currentYear.SalesTarget;
                            rpt.Month10.TotalSales = currentYear.TotalSales;
                            rpt.Month10.Achievement = currentYear.Achievement;

                            rpt.Month10.Growth = growth;
                        }
                        else if (x == 11)
                        {
                            rpt.Month11 = new MPOsSalesDetails();
                            rpt.Month11.SalesTarget = currentYear.SalesTarget;
                            rpt.Month11.TotalSales = currentYear.TotalSales;
                            rpt.Month11.Achievement = currentYear.Achievement;

                            rpt.Month11.Growth = growth;
                        }

                        //rpt.TotalSales = rpt.Month1.TotalSales + rpt.Month2.TotalSales + rpt.Month3.TotalSales + rpt.Month4.TotalSales + rpt.Month5.TotalSales +
                        //     rpt.Month6.TotalSales + rpt.Month7.TotalSales + rpt.Month8.TotalSales + rpt.Month9.TotalSales + rpt.Month10.TotalSales + rpt.Month11.TotalSales;
                    }

                    report.Add(rpt);
                }

                if (report != null) return Request.CreateResponse(HttpStatusCode.OK, report);
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/sales/due/{locationlevel}/{parentloctioncode}")]
        public HttpResponseMessage getSalesDue(string locationlevel, string parentloctioncode)
        {
            return MISResponse.Return(repo.getSalesDue(locationlevel, parentloctioncode), repo.error, Request);
        }
    }
}