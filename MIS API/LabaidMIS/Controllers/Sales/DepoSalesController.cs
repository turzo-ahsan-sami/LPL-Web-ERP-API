using LabaidMIS.Data.Repository.Sales;
using System.Net.Http;
using System.Web.Http;

namespace LabaidMIS.Controllers.Sales
{
    [Authorize]
    public class DepoSalesController : ApiController
    {
        private DepoSalesRepositories repo = new DepoSalesRepositories();

        [HttpGet]
        [Route("~/api/sales/depo/report/{datefrom}/{dateto}")]
        public HttpResponseMessage getDepoSalesReport(string datefrom, string dateto)
        {
            return MISResponse.Return(repo.getDepoSalesReport(datefrom, dateto), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/depo/product/report")]
        public HttpResponseMessage getDepoSalesProductReport()
        {
            return MISResponse.Return(repo.getDepoSalesProductReport(), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/product/depo/all/{productcode}")]
        public HttpResponseMessage getProductSalesAllDepo(string productcode)
        {
            return MISResponse.Return(repo.getDepoSalesProductAllDepoReport(productcode), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/product/depo/last/week/{productcode}")]
        public HttpResponseMessage getProductSalesAllDepoLastWeek(string productcode)
        {
            return MISResponse.Return(repo.getDepoSalesProductAllDepoReport(productcode), repo.error, Request);
        }
    }
}