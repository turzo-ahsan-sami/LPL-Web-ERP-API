using LabaidMIS.Classes.SalesAnalysis;
using LabaidMIS.Data.Repository;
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
    public class ZoneWiseSalesController : ApiController
    {
        [HttpGet]
        [Route("~/api/zone/wise/sales/{brandid}")]
        public HttpResponseMessage syncBrandWiseSales(string brandid)
        {
            try
            {
                string FromDate = DateTime.Now.ToString("yyyy-MM-dd");
                string ToDate = DateTime.Now.AddDays(-7).ToString("yyyy-MM-dd");

                ZoneWiseSalesRepositories repo = new ZoneWiseSalesRepositories();
                var result = repo.getZoneDetails(brandid);

                if (result != null) return Request.CreateResponse(HttpStatusCode.OK, result);
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/zonal/product/quantity/{brandid}/{zoneid}")]
        public HttpResponseMessage syncBrandWiseSales(string brandid, string zoneid)
        {
            try
            {
                RegionWiseSalesRepositories repo = new RegionWiseSalesRepositories();
                var result = repo.getZonalProductQuantity(brandid, zoneid);

                List<ZonalProductQuantityReport> dailyQuantity = new List<ZonalProductQuantityReport>();

                var products = new ProductWiseSalesRepositories().getBrandProducts(brandid);

                foreach (var product in products)
                {
                    var rlist = result.Where(p => p.ProductID == product.ProductID);

                    foreach (var r in rlist)
                    {
                        ZonalProductQuantityReport zp = new ZonalProductQuantityReport();

                        zp.ProductID = product.ProductID;
                        zp.ProductName = product.ProductName;
                        zp.PackSize = product.PackSize;

                        zp.InvoiceDate = r.InvoiceDate;
                        zp.TotalQuantity = r.TotalQuantity;

                        dailyQuantity.Add(zp);
                    }
                }

                // Up to
                List<ZonalProductQuantityReport> quantityUpto = new List<ZonalProductQuantityReport>();
                var resultUpto = repo.getZonalProductQuantityUpto(brandid, zoneid);

                foreach (var product in products)
                {
                    var rlist = resultUpto.Where(p => p.ProductID == product.ProductID);

                    foreach (var r in rlist)
                    {
                        ZonalProductQuantityReport zp = new ZonalProductQuantityReport();

                        zp.ProductID = product.ProductID;
                        zp.ProductName = product.ProductName;
                        zp.PackSize = product.PackSize;

                        zp.Year = r.Year;
                        zp.Month = r.Month;
                        zp.TotalQuantity = r.TotalQuantity;

                        quantityUpto.Add(zp);
                    }
                }

                if (dailyQuantity != null) return Request.CreateResponse(HttpStatusCode.OK, new { dailyQuantity, quantityUpto });
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }
    }
}