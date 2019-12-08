using System.Net.Http;
using System.Web.Http;
using WebERPAPI.BusinessLogic.Inventory.Material;

namespace WebERPAPI.Controllers.Inventory
{
    [Authorize]
    public class BlockListController : ApiController
    {
        private BlockList blockList = new BlockList();

        [HttpGet]
        [Route("~/api/block/list/material/status/{datefrom}")]
        public HttpResponseMessage getBlockListMaterialStatus(string datefrom)
        {
            return MISResponse.Return(blockList.getBlockListMaterialStatus(datefrom), blockList.Error, Request);
        }

        [HttpGet]
        [Route("~/api/block/list/material/status/details/{materialcode}/{datefrom}")]
        public HttpResponseMessage getBlockListMaterialStatusDetails(string materialcode, string datefrom)
        {
            return MISResponse.Return(blockList.getBlockListMaterialStatusDetails(materialcode, datefrom), blockList.Error, Request);
        }
    }
}