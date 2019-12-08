using System;
using System.IO;
using System.Net.Http;
using System.Web;
using System.Web.Http;
using WebERPAPI.Data.Repository.IT;

namespace WebERPAPI.Controllers
{
    [Authorize]
    public class MISAgentController : ApiController
    {
        private MISAgentRepositories repo = new MISAgentRepositories();

        [HttpPost]
        [Route("~/api/inventory/material/latest/grn/email")]
        public HttpResponseMessage sendMaterialLatestGRNMail()
        {
            try
            {
                var fullPath = HttpContext.Current.Server.MapPath("~/StaticContent/emailformat");
                var filePath = Path.Combine(fullPath, "GRN Notify.html");
                return MISResponse.Return(repo.sendMaterialLatestGRNMail(fullPath, filePath), repo.error, Request);

                //return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }
    }
}