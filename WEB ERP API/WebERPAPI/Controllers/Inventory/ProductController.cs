using System;
using System.Linq;
using System.Net.Http;
using System.Web.Http;
using WebERPAPI.Data.Repository;
using WebERPAPI.Data.Repository.Product;

namespace WebERPAPI.Controllers.Inventory
{
    [Authorize]
    public class ProductController : ApiController
    {
        private ProductRepositories repo = new ProductRepositories();

        [HttpGet]
        [Route("~/api/inventory/product/list")]
        public HttpResponseMessage getProductList()
        {
            try
            {
                BrandRepositories repo = new BrandRepositories();
                return MISResponse.Return(repo.getAllBrandProductList().OrderBy(p => p.ProductName), repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/product/mapping/list")]
        public HttpResponseMessage getProductMapping()
        {
            return MISResponse.Return(repo.getProductMapping("0"), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/product/material/list/{productid}")]
        public HttpResponseMessage getProductMaterialDetails(int productid)
        {
            return MISResponse.Return(repo.getProductMaterialDetails(productid), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/product/top/selling/{orderbyquantity}")]
        public HttpResponseMessage getTopSellingProducts(int orderbyquantity)
        {
            return MISResponse.Return(repo.getTopSellingProducts(orderbyquantity), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/product/sample/stock/summary")]
        public HttpResponseMessage getProductSampleStockReport()
        {
            return MISResponse.Return(repo.getProductSampleStockReport(), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/product/priority/list")]
        public HttpResponseMessage getProductPriorityCodes()
        {
            return MISResponse.Return(repo.getProductPriorities(), repo.error, Request);
        }
    }
}