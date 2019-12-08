using LabaidMIS.Data.Repository.SalesReportRepos;
using System.Net.Http;
using System.Web.Http;

namespace LabaidMIS.Controllers.Sales
{
    public class DepotCollectionController : ApiController
    {
        private DepotCollectionRepositories repo = new DepotCollectionRepositories();

        [HttpGet]
        [Route("~/api/sales/depot/collection/{fromdate}/{todate}")]
        public HttpResponseMessage getDepotCollection(string fromdate, string todate)
        {
            return MISResponse.Return(repo.getDepotCollection(fromdate, todate), repo.error, Request);
        }
    }
}