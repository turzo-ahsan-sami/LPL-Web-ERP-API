using System.Net.Http;
using System.Web.Http;
using WebERPAPI.BusinessLogic.Inventory.PMD;
using WebERPAPI.Classes;
using WebERPAPI.Classes.Inventory.PMD;

namespace WebERPAPI.Controllers.Inventory
{
    [Authorize]
    public class RequisitionPromotionalController : ApiController
    {
        private RequisitionPromotional service = new RequisitionPromotional();

        [HttpGet]
        [Route("~/api/inventory/promotional/main/group/item")]
        public HttpResponseMessage getPromotionalGroupItem()
        {
            return MISResponse.Return(service.getPromotionalMainGroupItem(), service.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/promotional/sub/group/item/{maingroupid}")]
        public HttpResponseMessage getPromotionalGroupItem(int maingroupid)
        {
            return MISResponse.Return(service.getPromotionalSubGroupItem(maingroupid), service.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/promotional/item/search/{subgroupid}/{searchtext}")]
        public HttpResponseMessage getPromotionalItemBySearch(int subgroupid, string searchtext)
        {
            return MISResponse.Return(service.getPromotionalItemBySearch(subgroupid, searchtext), service.Error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/promotional/main/group/save")]
        public HttpResponseMessage saveMainGroup([FromBody] CommonDataEntryClass Data)
        {
            return MISResponse.Return(service.saveMainGroup(Data), service.Error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/promotional/sub/group/save")]
        public HttpResponseMessage saveSubGroup([FromBody] CommonDataEntryClass Data)
        {
            return MISResponse.Return(service.saveSubGroup(Data), service.Error, Request);
        }

        [HttpDelete]
        [Route("~/api/inventory/promotional/main/group/delete/{id}/{employeeid}")]
        public HttpResponseMessage removeMainGroup(int id, string employeeid)
        {
            return MISResponse.Return(service.removeMainGroup(id, employeeid), service.Error, Request);
        }

        [HttpDelete]
        [Route("~/api/inventory/promotional/sub/group/delete/{id}/{employeeid}")]
        public HttpResponseMessage removeSubGroup(int id, string employeeid)
        {
            return MISResponse.Return(service.removeSubGroup(id, employeeid), service.Error, Request);
        }

        // PROMO ITEM
        [HttpPost]
        [Route("~/api/inventory/promotional/item/save")]
        public HttpResponseMessage savePromotionalItem([FromBody] PromotionalItemNew Data)
        {
            return MISResponse.Return(service.savePromotionalItem(Data), service.Error, Request);
        }
    }
}