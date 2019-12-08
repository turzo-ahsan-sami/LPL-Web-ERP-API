using System;
using System.Net.Http;
using System.Web.Http;
using WebERPAPI.Data.Repository;

namespace WebERPAPI.Controllers.Sales
{
    [Authorize]
    public class BrandController : ApiController
    {
        private BrandRepositories repo = new BrandRepositories();

        [HttpGet]
        [Route("~/api/inventory/brand/list")]
        public HttpResponseMessage getBrandList()
        {
            try
            {
                return MISResponse.Return(repo.getBrandList(), repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/brand/with/current/month/sales/list")]
        public HttpResponseMessage getBrandWithCurrentMonthSalesList()
        {
            try
            {
                return MISResponse.Return(repo.getBrandAndCurrentSales(), repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }
    }
}