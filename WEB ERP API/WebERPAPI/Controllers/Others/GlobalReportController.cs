using System;
using System.Net;
using System.Net.Http;
using System.Web.Http;
using WebERPAPI.Data.Repository.Inventory;

namespace WebERPAPI.Controllers
{
    [Authorize]
    public class GlobalReportController : ApiController
    {
        [HttpGet]
        [Route("~/api/global/report/{token}/{datefrom}/{dateto}")]
        public HttpResponseMessage getGlobalReport(string token, string datefrom, string dateto)
        {
            try
            {
                if (token == "EXPIRY_MATERIAL")
                {
                    MaterialRepositories repo = new MaterialRepositories();
                    if (datefrom.CompareTo("0") == 0)
                    {
                        datefrom = DateTime.Now.ToString("yyyy-MM-dd");
                        dateto = DateTime.Now.AddMonths(5).ToString("yyyy-MM-dd");
                    }

                    var result = repo.getMaterialUpcomingExpiry(datefrom, dateto);

                    if (result != null) return Request.CreateResponse(HttpStatusCode.OK, result);
                    else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
                }
                return Request.CreateResponse(HttpStatusCode.OK, "NO VALID TOKEN FOUND");
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/global/report/email/{token}/{datefrom}/{dateto}")]
        public HttpResponseMessage sendGlobalReportEmail(string token, string datefrom, string dateto)
        {
            try
            {
                if (token == "EXPIRY_MATERIAL")
                {
                    MaterialRepositories repo = new MaterialRepositories();
                    if (datefrom.CompareTo("0") == 0)
                    {
                        datefrom = DateTime.Now.ToString("yyyy-MM-dd");
                        dateto = DateTime.Now.AddMonths(5).ToString("yyyy-MM-dd");
                    }

                    var result = repo.getMaterialUpcomingExpiry(datefrom, dateto);

                    if (result != null) return Request.CreateResponse(HttpStatusCode.OK, result);
                    else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
                }
                return Request.CreateResponse(HttpStatusCode.OK, "NO VALID TOKEN FOUND");
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }
    }
}