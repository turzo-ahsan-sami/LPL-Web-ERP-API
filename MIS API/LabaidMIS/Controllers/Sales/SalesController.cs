using LabaidMIS.Data.Repository.Sales;
using LabaidMIS.Data.Repository.SalesReportRepos;
using System;
using System.Net.Http;
using System.Web.Http;

namespace LabaidMIS.Controllers.Sales
{
    [Authorize]
    public class SalesController : ApiController
    {
        private SalesRepositories repo = new SalesRepositories();

        [HttpGet]
        [Route("~/api/sales/employee/sales/summary/{employeecode}")]
        public HttpResponseMessage getEmployeeSalesSummary(string employeecode)
        {
            return MISResponse.Return(repo.getEmployeeSalesSummary(employeecode), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/brand/wise/target/sales/{datefrom}/{dateto}")]
        public HttpResponseMessage getBrandWiseSalesTarget(string datefrom, string dateto)
        {
            return MISResponse.Return(repo.getBrandWiseTargetSales(datefrom, dateto), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/product/wise/target/sales/{datefrom}/{dateto}")]
        public HttpResponseMessage getProductWiseSalesTarget(string datefrom, string dateto)
        {
            return MISResponse.Return(repo.getProductWiseSalesTarget(datefrom, dateto), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/zone/wise/target/achievement/{productid}/{datefrom}/{dateto}")]
        public HttpResponseMessage getZoneProductWiseTargetAchievement(string productid, string datefrom, string dateto)
        {
            return MISResponse.Return(repo.getZoneProductWiseTargetAchievement(productid, datefrom, dateto), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/region/wise/target/achievement/{productid}/{zoneid}/{employeeid}/{datefrom}/{dateto}")]
        public HttpResponseMessage getRegionProductWiseTargetAchievement(string productid, string employeeid, string zoneid, string datefrom, string dateto)
        {
            return MISResponse.Return(repo.getRegionProductWiseTargetAchievement(productid, zoneid, employeeid, datefrom, dateto), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/area/wise/target/achievement/{productid}/{regionid}/{datefrom}/{dateto}")]
        public HttpResponseMessage getAreaProductWiseTargetAchievement(string productid, string regionid, string datefrom, string dateto)
        {
            return MISResponse.Return(repo.getAreaProductWiseTargetAchievement(productid, regionid, datefrom, dateto), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/territory/wise/target/achievement/{productid}/{areaid}/{datefrom}/{dateto}")]
        public HttpResponseMessage getTerritoryProductWiseAnalysis(string productid, string areaid, string datefrom, string dateto)
        {
            return MISResponse.Return(repo.getTerritoryProductWiseAnalysis(productid, areaid, datefrom, dateto), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/depot/due/list/{depotid}/{fromdate}/{todate}")]
        public HttpResponseMessage getDepotDueList(string depotid, string fromdate, string todate)
        {
            return MISResponse.Return(repo.getDepotDueList(depotid, fromdate, todate), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/depot/due/details/{depotid}/{fromdate}/{todate}")]
        public HttpResponseMessage getDepotDueDetails(string depotid, string fromdate, string todate)
        {
            return MISResponse.Return(repo.getDepotDueDetails(depotid, fromdate, todate), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/region/due/list/{regionid}/{fromdate}/{todate}")]
        public HttpResponseMessage getRegionDueList(string regionid, string fromdate, string todate)
        {
            return MISResponse.Return(repo.getRegionDueList(regionid, fromdate, todate), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/region/due/details/{regionid}/{fromdate}/{todate}")]
        public HttpResponseMessage getRegionDueDetails(string regionid, string fromdate, string todate)
        {
            return MISResponse.Return(repo.getRegionDueDetails(regionid, fromdate, todate), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/product/employee/sales/brand/{datefrom}/{dateto}")]
        public HttpResponseMessage getBrandWiseSalesAchievement(string datefrom, string dateto)
        {
            return MISResponse.Return(repo.getBrandWiseSalesAchievement(datefrom, dateto), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/product/employee/sales/product/{brandid}/{datefrom}/{dateto}")]
        public HttpResponseMessage getProductEmployeeWiseSalesAchievement(int brandid, string datefrom, string dateto)
        {
            return MISResponse.Return(repo.getProductEmployeeWiseSalesAchievement(brandid, datefrom, dateto), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/product/employee/sales/zone/{employeecode}/{productid}/{datefrom}/{dateto}")]
        public HttpResponseMessage getProductEmployeeWiseZoneSalesAchievement(string employeecode, int productid, string datefrom, string dateto)
        {
            return MISResponse.Return(repo.getProductEmployeeZoneSalesAchievement(employeecode, productid.ToString(), datefrom, dateto), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/product/employee/sales/region/{employeecode}/{productid}/{zoneid}/{datefrom}/{dateto}")]
        public HttpResponseMessage getProductEmployeeRegionSalesAchievement(string employeecode, string productid, string zoneid, string datefrom, string dateto)
        {
            return MISResponse.Return(repo.getProductEmployeeRegionSalesAchievement(employeecode, productid, zoneid, datefrom, dateto), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/product/employee/sales/area/{employeecode}/{productid}/{regionid}/{datefrom}/{dateto}")]
        public HttpResponseMessage getProductEmployeeWiseAreaSalesAchievement(string employeecode, int productid, string regionid, string datefrom, string dateto)
        {
            return MISResponse.Return(repo.getProductEmployeeAreaSalesAchievement(employeecode, productid.ToString(), regionid, datefrom, dateto), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/product/employee/sales/territory/{employeecode}/{productid}/{areaid}/{datefrom}/{dateto}")]
        public HttpResponseMessage getProductEmployeeTerritorySalesAchievement(string employeecode, int productid, string areaid, string datefrom, string dateto)
        {
            return MISResponse.Return(repo.getProductEmployeeTerritorySalesAchievement(employeecode, productid.ToString(), areaid, datefrom, dateto), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/chemist/credit/summary/{locationtype}/{locationid}")]
        public HttpResponseMessage getProductEmployeeWiseSalesAchievement(string locationtype, string locationid)
        {
            return MISResponse.Return(repo.getLocationWiseChemistCreditSummary(locationtype, locationid), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/chemist/credit/details/{locationtype}/{locationid}")]
        public HttpResponseMessage getLocationWiseChemistCreditDetails(string locationtype, string locationid)
        {
            return MISResponse.Return(repo.getLocationWiseChemistCreditDetails(locationtype, locationid), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/daily/analysis/{salesdate}/{locationlevel}/{locationid}")]
        public HttpResponseMessage getDailySalesAnalysis(string salesdate, string locationlevel, int locationid)
        {
            try
            {
                DailySalesRepositories repo = new DailySalesRepositories();
                return MISResponse.Return(repo.getDailySalesAnalysis(salesdate, locationlevel, locationid), repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/daily/sales/for/all/location/{salesdate}/{employeecode}")]
        public HttpResponseMessage getDailySalesForAllLocations(string salesdate, string employeecode)
        {
            try
            {
                DailySalesRepositories repo = new DailySalesRepositories();
                return MISResponse.Return(repo.getDailySalesForAllLocations(salesdate, employeecode), repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/sales/national/forecast")]
        public HttpResponseMessage getSalesNationalForecast()
        {
            return MISResponse.Return(repo.getSalesNationalForecast(), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/monthly/comparison/{employeeid}/{datefrom}/{dateto}")]
        public HttpResponseMessage getMonthlySalesComparisonForAllLocationsList(string employeeid, string datefrom, string dateto)
        {
            return MISResponse.Return(repo.getMonthlySalesComparisonReport(employeeid, datefrom, dateto), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/growth/{yearno}/{monthno}")]
        public HttpResponseMessage getSalesGrowth(int yearno, int monthno)
        {
            return MISResponse.Return(repo.getSalesGrowth(yearno, monthno), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/brand/wise/zonal/sales/upto/{brandid}")]
        public HttpResponseMessage getBrandWiseZonalSalesList(string brandid)
        {
            return MISResponse.Return(new BrandWiseSalesRepositories().getBrandWiseZonalSales(brandid), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/brand/wise/region/sales/upto/{brandid}")]
        public HttpResponseMessage getBrandWiseRegionSalesList(string brandid)
        {
            return MISResponse.Return(new BrandWiseSalesRepositories().getBrandWiseRegionSales(brandid), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/brand/wise/area/sales/upto/{brandid}")]
        public HttpResponseMessage getBrandWiseAreaSalesList(string brandid)
        {
            return MISResponse.Return(new BrandWiseSalesRepositories().getBrandWiseAreaSales(brandid), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/territory/wise/mis/sd/sales/difference")]
        public HttpResponseMessage getTerritorySalesDifference()
        {
            return MISResponse.Return(repo.getTerritorySalesDifference(), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/region/due/summary/report/{fromdate}/{todate}")]
        public HttpResponseMessage getRegionDueSummary(string fromdate, string todate)
        {
            DueListSummaryRepositories repo = new DueListSummaryRepositories();
            return MISResponse.Return(repo.getRegionDueSummaryUpdate(fromdate, todate), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/depot/due/summary/report/{fromdate}/{todate}")]
        public HttpResponseMessage getDepotDueSummary(string fromdate, string todate)
        {
            DueListSummaryRepositories repo = new DueListSummaryRepositories();
            return MISResponse.Return(repo.getDepotDueSummary(fromdate, todate), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/labaid/due/summary/report/{fromdate}/{todate}")]
        public HttpResponseMessage getLabaidDueSummary(string fromdate, string todate)
        {
            DueListSummaryRepositories repo = new DueListSummaryRepositories();
            return MISResponse.Return(repo.getLabaidDueSummary(fromdate, todate), repo.error, Request);
        }
    }
}