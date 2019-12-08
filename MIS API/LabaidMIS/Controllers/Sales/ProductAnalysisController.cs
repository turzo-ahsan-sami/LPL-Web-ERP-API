using LabaidMIS.Data.Repository.Sales;
using System.Net.Http;
using System.Web.Http;

namespace LabaidMIS.Controllers.Sales
{
    [Authorize]
    public class ProductAnalysisController : ApiController
    {
        private ProductAnalysisRepositories repo = new ProductAnalysisRepositories();

        [HttpGet]
        [Route("~/api/sales/product/analysis/{productid}")]
        public HttpResponseMessage getProductAnalysis(int productid)
        {
            return MISResponse.Return(repo.getProductAnalysis(productid), repo.error, Request);
        }
    }
}