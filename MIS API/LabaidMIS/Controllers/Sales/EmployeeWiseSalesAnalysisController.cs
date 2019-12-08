using LabaidMIS.Classes.SalesAnalysis;
using LabaidMIS.Data.Repository;
using LabaidMIS.Data.Repository.Sales;
using LabaidMIS.Data.Repository.SalesReportRepos;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;

namespace LabaidMIS.Controllers.SalesAnalysis
{
    [Authorize]
    public class EmployeeWiseSalesAnalysisController : ApiController
    {
        [HttpGet]
        [Route("~/api/employee/wise/sales/{employeecode}/{locationlevel}/{locationcode}/{datefrom}/{dateto}")]
        public HttpResponseMessage getEmployeeWiseSalesReport(string employeecode, string locationlevel, string locationcode, string datefrom, string dateto)
        {
            try
            {
                EmployeeSalesRepositories repo = new EmployeeSalesRepositories();
                var sales = repo.getEmployeeWiseSalesReport(employeecode.Trim(), locationlevel.Trim(), locationcode.Trim(), datefrom, dateto);
                if (sales != null) return Request.CreateResponse(HttpStatusCode.OK, sales);
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/employee/wise/sales/privilege/{userid}")]
        public HttpResponseMessage getEmployeeWiseSalesPrivilege(string userid)
        {
            try
            {
                EmployeeWiseSalesAnalysisRepositories repo = new EmployeeWiseSalesAnalysisRepositories();
                var privilege = repo.getEmployeeAssignedLocation(userid);
                return Request.CreateResponse(HttpStatusCode.OK, privilege);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/employee/wise/sales/oa/{datefrom}/{dateto}")]
        public HttpResponseMessage getOperationalAreaSalesAnalysis(string datefrom, string dateto)
        {
            try
            {
                EmployeeWiseSalesAnalysisRepositories repo = new EmployeeWiseSalesAnalysisRepositories();
                List<EmployeeSalesAnalysisReport> report = new List<EmployeeSalesAnalysisReport>();

                var sales = repo.getSalesAnalysisOperationalArea(datefrom, dateto);
                DateTime doj;

                foreach (var sale in sales)
                {
                    EmployeeSalesAnalysisReport empSale = new EmployeeSalesAnalysisReport();

                    empSale.ID = sale.LocationID;
                    empSale.LocationName = sale.LocationName;
                    empSale.EmployeeName = sale.EmployeeName;
                    empSale.PositionName = sale.Designation;
                    empSale.Mobile = sale.Mobile;

                    if (sale.DOJ != null)
                    {
                        doj = (DateTime)sale.DOJ;
                        empSale.DateOfJoining = doj.ToString("dd MMM yyyy");
                    }

                    empSale.STPercent = sale.STPercent;

                    empSale.TargetValue = sale.TargetValue;
                    empSale.CurrentMonthUptoSales = sale.TotalSales;
                    empSale.PreviousMonthUptoSales = sale.LastMonthUptoSales;
                    empSale.PreviousMonthTotalSales = sale.LastMonthTotalSales;

                    if (empSale.TargetValue > 0) empSale.Achievement = (empSale.CurrentMonthUptoSales / empSale.TargetValue) * 100;
                    if (empSale.STPercent > 0) empSale.Average = (empSale.CurrentMonthUptoSales / empSale.STPercent) * 100;
                    if (empSale.PreviousMonthUptoSales > 0) empSale.Growth = ((empSale.CurrentMonthUptoSales - empSale.PreviousMonthUptoSales) / empSale.PreviousMonthUptoSales) * 100;

                    report.Add(empSale);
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
        [Route("~/api/employee/wise/sales/zone/{oaid}/{employeeid}/{datefrom}/{dateto}")]
        public HttpResponseMessage getSalesAnalysisZone(string oaid, string employeeid, string datefrom, string dateto)
        {
            try
            {
                EmployeeWiseSalesAnalysisRepositories repo = new EmployeeWiseSalesAnalysisRepositories();
                List<EmployeeSalesAnalysisReport> report = new List<EmployeeSalesAnalysisReport>();

                var sales = repo.getSalesAnalysisZone(oaid, employeeid, datefrom, dateto);
                DateTime doj;

                foreach (var sale in sales)
                {
                    EmployeeSalesAnalysisReport empSale = new EmployeeSalesAnalysisReport();

                    empSale.ID = sale.LocationID;
                    empSale.LocationName = sale.LocationName;
                    empSale.EmployeeName = sale.EmployeeName;
                    empSale.PositionName = sale.Designation;
                    empSale.Mobile = sale.Mobile;
                    if (sale.DOJ != null)
                    {
                        doj = (DateTime)sale.DOJ;
                        empSale.DateOfJoining = doj.ToString("dd MMM yyyy");
                    }

                    empSale.STPercent = sale.STPercent;

                    empSale.TargetValue = sale.TargetValue;
                    empSale.CurrentMonthUptoSales = sale.TotalSales;
                    empSale.PreviousMonthUptoSales = sale.LastMonthUptoSales;
                    empSale.PreviousMonthTotalSales = sale.LastMonthTotalSales;

                    if (empSale.TargetValue > 0) empSale.Achievement = (empSale.CurrentMonthUptoSales / empSale.TargetValue) * 100;
                    if (empSale.STPercent > 0) empSale.Average = (empSale.CurrentMonthUptoSales / empSale.STPercent) * 100;
                    if (empSale.PreviousMonthUptoSales > 0) empSale.Growth = ((empSale.CurrentMonthUptoSales - empSale.PreviousMonthUptoSales) / empSale.PreviousMonthUptoSales) * 100;

                    report.Add(empSale);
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
        [Route("~/api/employee/wise/sales/region/{zoneid}/{employeeid}/{datefrom}/{dateto}")]
        public HttpResponseMessage getSalesAnalysisRegion(string zoneid, string employeeid, string datefrom, string dateto)
        {
            try
            {
                EmployeeWiseSalesAnalysisRepositories repo = new EmployeeWiseSalesAnalysisRepositories();
                List<EmployeeSalesAnalysisReport> report = new List<EmployeeSalesAnalysisReport>();

                var sales = repo.getSalesAnalysisRegion(zoneid, employeeid, datefrom, dateto);
                DateTime doj;
                string DuplicateValue = "";

                foreach (var sale in sales)
                {
                    EmployeeSalesAnalysisReport empSale = new EmployeeSalesAnalysisReport();

                    empSale.ID = sale.LocationID;
                    empSale.LocationName = sale.LocationName;
                    empSale.EmployeeName = sale.EmployeeName;
                    empSale.PositionName = sale.Designation;
                    empSale.Mobile = sale.Mobile;
                    if (sale.DOJ != null)
                    {
                        doj = (DateTime)sale.DOJ;
                        empSale.DateOfJoining = doj.ToString("dd MMM yyyy");
                    }

                    empSale.STPercent = sale.STPercent;

                    empSale.TargetValue = sale.TargetValue;

                    if (DuplicateValue.IndexOf(sale.TotalSales.ToString() + "," + sale.EmployeeName.ToString()) == -1)
                    {
                        empSale.CurrentMonthUptoSales = sale.TotalSales;
                        empSale.PreviousMonthUptoSales = sale.LastMonthUptoSales;
                        empSale.PreviousMonthTotalSales = sale.LastMonthTotalSales;
                    }

                    if (empSale.TargetValue > 0) empSale.Achievement = (empSale.CurrentMonthUptoSales / empSale.TargetValue) * 100;
                    if (empSale.STPercent > 0) empSale.Average = (empSale.CurrentMonthUptoSales / empSale.STPercent) * 100;
                    if (empSale.PreviousMonthUptoSales > 0) empSale.Growth = ((empSale.CurrentMonthUptoSales - empSale.PreviousMonthUptoSales) / empSale.PreviousMonthUptoSales) * 100;

                    report.Add(empSale);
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
        [Route("~/api/employee/wise/sales/area/{regionid}/{employeeid}/{datefrom}/{dateto}")]
        public HttpResponseMessage getSalesAnalysisArea(string regionid, string employeeid, string datefrom, string dateto)
        {
            try
            {
                EmployeeWiseSalesAnalysisRepositories repo = new EmployeeWiseSalesAnalysisRepositories();
                List<EmployeeSalesAnalysisReport> report = new List<EmployeeSalesAnalysisReport>();

                var sales = repo.getSalesAnalysisArea(regionid, employeeid, datefrom, dateto);
                DateTime doj;

                string DuplicateValue = "";

                foreach (var sale in sales)
                {
                    EmployeeSalesAnalysisReport empSale = new EmployeeSalesAnalysisReport();

                    empSale.ID = sale.LocationID;
                    empSale.LocationName = sale.LocationName;
                    empSale.EmployeeName = sale.EmployeeName;
                    empSale.PositionName = sale.Designation;
                    empSale.Mobile = sale.Mobile;
                    if (sale.DOJ != null)
                    {
                        doj = (DateTime)sale.DOJ;
                        empSale.DateOfJoining = doj.ToString("dd MMM yyyy");
                    }

                    empSale.STPercent = sale.STPercent;

                    empSale.TargetValue = sale.TargetValue;

                    if (DuplicateValue.IndexOf(sale.TotalSales.ToString() + "," + sale.EmployeeName.ToString()) == -1)
                    {
                        empSale.CurrentMonthUptoSales = sale.TotalSales;
                        empSale.PreviousMonthUptoSales = sale.LastMonthUptoSales;
                        empSale.PreviousMonthTotalSales = sale.LastMonthTotalSales;

                        DuplicateValue = sale.TotalSales.ToString() + "," + sale.EmployeeName.ToString();
                    }

                    if (empSale.TargetValue > 0) empSale.Achievement = (empSale.CurrentMonthUptoSales / empSale.TargetValue) * 100;
                    if (empSale.STPercent > 0) empSale.Average = (empSale.CurrentMonthUptoSales / empSale.STPercent) * 100;
                    if (empSale.PreviousMonthUptoSales > 0) empSale.Growth = ((empSale.CurrentMonthUptoSales - empSale.PreviousMonthUptoSales) / empSale.PreviousMonthUptoSales) * 100;

                    report.Add(empSale);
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
        [Route("~/api/employee/wise/sales/territory/{areaid}/{datefrom}/{dateto}")]
        public HttpResponseMessage getSalesAnalysisTerritory(string areaid, string datefrom, string dateto)
        {
            try
            {
                EmployeeWiseSalesAnalysisRepositories repo = new EmployeeWiseSalesAnalysisRepositories();
                List<EmployeeSalesAnalysisReport> report = new List<EmployeeSalesAnalysisReport>();

                var sales = repo.getSalesAnalysisTerritory(areaid, datefrom, dateto);
                DateTime doj;
                string DuplicateValue = "";

                foreach (var sale in sales)
                {
                    EmployeeSalesAnalysisReport empSale = new EmployeeSalesAnalysisReport();

                    empSale.ID = sale.LocationID;
                    empSale.LocationName = sale.LocationName;
                    empSale.EmployeeName = sale.EmployeeName;
                    empSale.PositionName = sale.Designation;
                    empSale.Mobile = sale.Mobile;

                    if (sale.DOJ != null)
                    {
                        doj = (DateTime)sale.DOJ;
                        empSale.DateOfJoining = doj.ToString("dd MMM yyyy");
                    }

                    empSale.STPercent = sale.STPercent;

                    empSale.TargetValue = sale.TargetValue;
                    empSale.CurrentMonthUptoSales = sale.TotalSales;

                    if (DuplicateValue.IndexOf("[" + sale.LastMonthUptoSales.ToString() + "," + sale.EmployeeName.ToString() + "]") == -1)
                    {
                        DuplicateValue += "[" + sale.LastMonthUptoSales.ToString() + "," + sale.EmployeeName.ToString() + "]";
                        empSale.PreviousMonthUptoSales = sale.LastMonthUptoSales;
                        empSale.PreviousMonthTotalSales = sale.LastMonthTotalSales;
                    }

                    if (empSale.TargetValue > 0) empSale.Achievement = (empSale.CurrentMonthUptoSales / empSale.TargetValue) * 100;
                    if (empSale.STPercent > 0) empSale.Average = (empSale.CurrentMonthUptoSales / empSale.STPercent) * 100;
                    if (empSale.PreviousMonthUptoSales > 0) empSale.Growth = ((empSale.CurrentMonthUptoSales - empSale.PreviousMonthUptoSales) / empSale.PreviousMonthUptoSales) * 100;

                    report.Add(empSale);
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
        [Route("~/api/employee/achievement/wise/sales/oa/{datefrom}/{dateto}")]
        public HttpResponseMessage getOperationalAreaAchievementSalesAnalysis(string datefrom, string dateto)
        {
            try
            {
                EmployeeWiseSalesAnalysisRepositories repo = new EmployeeWiseSalesAnalysisRepositories();
                List<EmployeeSalesAnalysisAchievementReport> report = new List<EmployeeSalesAnalysisAchievementReport>();

                var sales = repo.getSalesAnalysisOperationalArea(datefrom, dateto);
                var achievements = repo.getEmployeeMPOAchievementList(Convert.ToDateTime(datefrom).Year, Convert.ToDateTime(datefrom).Month);
                DateTime doj;

                foreach (var sale in sales)
                {
                    EmployeeSalesAnalysisAchievementReport empSale = new EmployeeSalesAnalysisAchievementReport();

                    empSale.ID = sale.LocationID;
                    empSale.LocationName = sale.LocationName;
                    empSale.EmployeeName = sale.EmployeeName;
                    empSale.PositionName = sale.Designation;
                    empSale.Mobile = sale.Mobile;

                    if (sale.DOJ != null)
                    {
                        doj = (DateTime)sale.DOJ;
                        empSale.DateOfJoining = doj.ToString("dd MMM yyyy");
                    }

                    empSale.STPercent = sale.STPercent;

                    empSale.TargetValue = sale.TargetValue;
                    empSale.CurrentMonthUptoSales = sale.TotalSales;
                    empSale.PreviousMonthUptoSales = sale.LastMonthUptoSales;
                    empSale.PreviousMonthTotalSales = sale.LastMonthTotalSales;

                    if (empSale.TargetValue > 0) empSale.Achievement = (empSale.CurrentMonthUptoSales / empSale.TargetValue) * 100;
                    if (empSale.STPercent > 0) empSale.Average = (empSale.CurrentMonthUptoSales / empSale.STPercent) * 100;
                    if (empSale.PreviousMonthUptoSales > 0) empSale.Growth = ((empSale.CurrentMonthUptoSales - empSale.PreviousMonthUptoSales) / empSale.PreviousMonthUptoSales) * 100;

                    var ach = achievements.Where(a => a.OAID == sale.LocationID && a.Achievement == 120).FirstOrDefault();
                    if (ach != null) empSale.Achievement120 = ach.TotalEmployee;

                    ach = achievements.Where(a => a.OAID == sale.LocationID && a.Achievement == 100).FirstOrDefault();
                    if (ach != null) empSale.Achievement100 = ach.TotalEmployee;

                    ach = achievements.Where(a => a.OAID == sale.LocationID && a.Achievement == 80).FirstOrDefault();
                    if (ach != null) empSale.Achievement80 = ach.TotalEmployee;

                    ach = achievements.Where(a => a.OAID == sale.LocationID && a.Achievement == 50).FirstOrDefault();
                    if (ach != null) empSale.Achievement50 = ach.TotalEmployee;

                    ach = achievements.Where(a => a.OAID == sale.LocationID && a.Achievement == 49).FirstOrDefault();
                    if (ach != null) empSale.AchievementOthers = ach.TotalEmployee;

                    report.Add(empSale);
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
        [Route("~/api/employee/achievement/wise/sales/zone/{oaid}/{achievementvalue}/{datefrom}/{dateto}")]
        public HttpResponseMessage getSalesAnalysisAchievementZone(int oaid, int achievementvalue, string datefrom, string dateto)
        {
            try
            {
                ZoneRepositories zrepo = new ZoneRepositories();

                EmployeeWiseSalesAnalysisRepositories repo = new EmployeeWiseSalesAnalysisRepositories();
                List<EmployeeSalesAnalysisZoneAchievementReport> report = new List<EmployeeSalesAnalysisZoneAchievementReport>();

                var zones = zrepo.getZoneList(oaid).Where(z => z.ID != 9);

                var sales = repo.getEmployeeZoneAchievementDetails(oaid, achievementvalue, datefrom, dateto);

                foreach (var zone in zones)
                {
                    EmployeeSalesAnalysisZoneAchievementReport rpt = new EmployeeSalesAnalysisZoneAchievementReport();
                    rpt.ID = zone.ID;
                    rpt.ZoneName = zone.ZoneName;

                    var temp = sales.Where(z => z.ID == zone.ID).FirstOrDefault();
                    if (temp != null) rpt.TotalEmployee = temp.TotalEmployee;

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
        [Route("~/api/employee/achievement/wise/sales/territory/{oaid}/{zoneid}/{achievementvalue}/{datefrom}/{dateto}")]
        public HttpResponseMessage getSalesAnalysisAchievementTerritory(int oaid, int zoneid, int achievementvalue, string datefrom, string dateto)
        {
            try
            {
                EmployeeWiseSalesAnalysisRepositories repo = new EmployeeWiseSalesAnalysisRepositories();
                List<EmployeeSalesAnalysisAchievementDetailsReport> report = new List<EmployeeSalesAnalysisAchievementDetailsReport>();

                var sales = repo.getEmployeeAchievementDetails(oaid, zoneid, achievementvalue, datefrom, dateto);
                DateTime doj;
                string DuplicateValue = "";

                foreach (var sale in sales)
                {
                    EmployeeSalesAnalysisAchievementDetailsReport empSale = new EmployeeSalesAnalysisAchievementDetailsReport();

                    empSale.ZoneName = sale.ZoneName;
                    empSale.RegionName = sale.RegionName;
                    empSale.AreaName = sale.AreaName;

                    empSale.EmployeeID = sale.EmployeeID;
                    empSale.LocationID = sale.LocationID;
                    empSale.LocationName = sale.LocationName;
                    empSale.EmployeeName = sale.EmployeeName;
                    empSale.Designation = sale.Designation;
                    empSale.Mobile = sale.Mobile;

                    if (sale.DOJ != null)
                    {
                        doj = (DateTime)sale.DOJ;
                        empSale.DateOfJoining = doj.ToString("dd MMM yyyy");
                    }

                    empSale.STPercent = sale.STPercent;

                    empSale.TargetValue = sale.TargetValue;

                    if (DuplicateValue.IndexOf(sale.TotalSales.ToString() + "," + sale.EmployeeName.ToString()) == -1)
                    {
                        empSale.TotalSales = sale.TotalSales;
                        empSale.LastMonthUptoSales = sale.LastMonthUptoSales;
                        empSale.LastMonthTotalSales = sale.LastMonthTotalSales;
                    }

                    if (empSale.TargetValue > 0) empSale.Achievement = (empSale.TotalSales / empSale.TargetValue) * 100;
                    if (empSale.STPercent > 0) empSale.Average = (empSale.TotalSales / empSale.STPercent) * 100;
                    if (empSale.LastMonthUptoSales > 0) empSale.Growth = ((empSale.TotalSales - empSale.LastMonthUptoSales) / empSale.LastMonthUptoSales) * 100;

                    report.Add(empSale);
                }

                report = report.OrderBy(r => r.ZoneName)
                        .ThenByDescending(r => r.Achievement).ToList();

                if (report != null) return Request.CreateResponse(HttpStatusCode.OK, report);
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/employee/product/wise/sales/analysis/{territoryid}/{datefrom}/{dateto}")]
        public HttpResponseMessage getEmployeeProductSalesAnalysis(int territoryid, string datefrom, string dateto)
        {
            try
            {
                EmployeeWiseSalesAnalysisRepositories repo = new EmployeeWiseSalesAnalysisRepositories();

                List<EmployeeProductSalesAnalysisReport> report = new List<EmployeeProductSalesAnalysisReport>();
                BrandRepositories brepo = new BrandRepositories();

                var products = brepo.getAllBrandProductList();

                var sales = repo.getEmployeeProductSalesSummary(territoryid, datefrom, dateto);
                var salesTarget = repo.getTerritoryProductTargetQuantity(territoryid, datefrom);

                foreach (var product in products)
                {
                    EmployeeProductSalesAnalysisReport rpt = new EmployeeProductSalesAnalysisReport();

                    rpt.ProductID = product.ProductID.GetValueOrDefault();
                    rpt.ProductName = product.ProductName;
                    rpt.PackSize = product.PackSize;
                    rpt.TP = product.TP;

                    var qty = salesTarget.Where(t => t.ProductID == product.ProductID).FirstOrDefault();
                    if (qty != null)
                    {
                        rpt.TargetQty = qty.TargetQty;
                        rpt.TargetValue = rpt.TargetQty * rpt.TP;
                    }

                    // Current month upto
                    var sale = sales.Where(s => s.ProductID == product.ProductID && s.MonthNo == Convert.ToDateTime(datefrom).Month).FirstOrDefault();
                    if (sale != null)
                    {
                        rpt.TotalSales = sale.SoldValue;
                        rpt.TotalSalesQty = sale.SoldQuantity;
                    }

                    // Last Month upto
                    sale = sales.Where(s => s.ProductID == product.ProductID && s.MonthNo == Convert.ToDateTime(datefrom).AddMonths(-1).Month).FirstOrDefault();
                    if (sale != null)
                    {
                        rpt.LastMonthUptoSales = sale.SoldValue;
                        rpt.LastMonthUptoSalesQty = sale.SoldQuantity;
                    }

                    // Last Month total
                    sale = sales.Where(s => s.ProductID == product.ProductID && s.MonthNo == 0).FirstOrDefault();
                    if (sale != null)
                    {
                        rpt.LastMonthTotalSales = sale.SoldValue;
                        rpt.LastMonthTotalSalesQty = sale.SoldQuantity;
                    }

                    if (rpt.TargetQty > 0) rpt.Achievement = (rpt.TotalSalesQty / rpt.TargetQty) * 100;

                    if (rpt.LastMonthUptoSalesQty > 0) rpt.Growth = ((rpt.TotalSalesQty - rpt.LastMonthUptoSalesQty) / rpt.LastMonthUptoSalesQty) * 100;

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
    }
}