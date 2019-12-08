using LabaidMIS.Data.Repository.Sales;
using System;
using System.Net;
using System.Net.Http;
using System.Web.Http;

namespace LabaidMIS.Controllers.Sales
{
    [Authorize]
    public class ProductSalesController : ApiController
    {
        private ProductSalesRepositories repo = new ProductSalesRepositories();

        [HttpGet]
        [Route("~/api/sales/product/weekly/wise/report/{locationlevel}/{parentlocationcode}/{reportdate}")]
        public HttpResponseMessage getProductWeeklyWiseReport(string locationlevel, string parentlocationcode, string reportdate)
        {
            try
            {
                SalesLocationRepositories sRepo = new SalesLocationRepositories();

                var salesLocationEmployees = sRepo.getSalesLocationEmployees(locationlevel, 0, parentlocationcode);

                var quantityReport = repo.getProductWeeklyWiseReport(locationlevel, parentlocationcode, reportdate);
                var salesValueReport = repo.getProductWiseWeeklySales(locationlevel, parentlocationcode, reportdate);

                if (quantityReport != null) return Request.CreateResponse(HttpStatusCode.OK, new { salesLocationEmployees, quantityReport, salesValueReport });
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/sales/product/weekly/value/report/{locationlevel}/{parentlocationcode}/{reportdate}")]
        public HttpResponseMessage getProductWeeklyValueReport(string locationlevel, string parentlocationcode, string reportdate)
        {
            try
            {
                SalesLocationRepositories sRepo = new SalesLocationRepositories();

                var salesLocationEmployees = sRepo.getSalesLocationEmployees(locationlevel, 0, parentlocationcode);

                var valueReport = repo.getProductWeeklyValueReport(locationlevel, parentlocationcode, reportdate);

                if (valueReport != null) return Request.CreateResponse(HttpStatusCode.OK, new { salesLocationEmployees, valueReport });
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/sales/product/daily/details/{productid}/{reportdate}")]
        public HttpResponseMessage getProductDailySalesQuantity(string productid, string reportdate)
        {
            try
            {
                var report = repo.getProductDailySalesQuantity(productid, reportdate);

                if (report != null) return Request.CreateResponse(HttpStatusCode.OK, report);
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/sales/product/monthly/quantity/average/report/{locationlevel}/{parentlocationcode}")]
        public HttpResponseMessage getProductWiseMonthlySalesAverage(string locationlevel, string parentlocationcode)
        {
            try
            {
                SalesLocationRepositories sRepo = new SalesLocationRepositories();

                var salesLocationEmployees = sRepo.getSalesLocationEmployees(locationlevel, 0, parentlocationcode);

                string reportdate = "2018-01-01";

                //var quantityReport = repo.getProductWeeklyWiseReport(locationlevel, parentlocationcode, reportdate);
                var quantityReport = repo.getProductMonthlyAverageReport(locationlevel, parentlocationcode, reportdate, "0");
                var salesValueReport = repo.getProductWiseMonthlySales(locationlevel, parentlocationcode, reportdate);

                if (quantityReport != null) return Request.CreateResponse(HttpStatusCode.OK, new { salesLocationEmployees, quantityReport, salesValueReport });
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/sales/product/monthly/value/average/report/{locationlevel}/{parentlocationcode}")]
        public HttpResponseMessage getProductWiseMonthlySalesValueAverage(string locationlevel, string parentlocationcode)
        {
            try
            {
                SalesLocationRepositories sRepo = new SalesLocationRepositories();

                var salesLocationEmployees = sRepo.getSalesLocationEmployees(locationlevel, 0, parentlocationcode);

                string reportdate = "2018-01-01";

                //var quantityReport = repo.getProductWeeklyWiseReport(locationlevel, parentlocationcode, reportdate);
                var valueReport = repo.getProductMonthlySalesValueAverageReport(locationlevel, parentlocationcode, reportdate);
                //var salesValueReport = repo.getProductWiseMonthlySales(locationlevel, parentlocationcode, reportdate);

                if (valueReport != null) return Request.CreateResponse(HttpStatusCode.OK, new { salesLocationEmployees, valueReport });
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/sales/product/monthly/value/report/quantity/details/{locationlevel}/{parentlocationcode}/{brandid}")]
        public HttpResponseMessage getProductWiseMonthlySalesValueQuantityDetails(string locationlevel, string parentlocationcode, string brandid)
        {
            try
            {
                SalesLocationRepositories sRepo = new SalesLocationRepositories();

                var salesLocationEmployees = sRepo.getSalesLocationEmployees(locationlevel, 0, parentlocationcode);

                string reportdate = "2018-01-01";

                var quantityReport = repo.getProductMonthlyAverageReport(locationlevel, parentlocationcode, reportdate, brandid);

                if (quantityReport != null) return Request.CreateResponse(HttpStatusCode.OK, new { salesLocationEmployees, quantityReport });
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/sales/product/location/wise/target/{employeeid}/{locationid}/{locationlevel}")]
        public HttpResponseMessage getSalesTargetReport(string employeeid, string locationid, string locationlevel)
        {
            try
            {
                SalesSearchReositories repo = new SalesSearchReositories();
                var result = repo.getSalesTargetReport(employeeid, locationid, locationlevel);

                if (result != null) return Request.CreateResponse(HttpStatusCode.OK, result);
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }
    }
}