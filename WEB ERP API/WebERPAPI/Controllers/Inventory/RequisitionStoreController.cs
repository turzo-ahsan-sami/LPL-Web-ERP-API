using System.Net.Http;
using System.Web.Http;
using WebERPAPI.BusinessLogic.Inventory;
using WebERPAPI.Classes;
using WebERPAPI.Classes.Inventory.Store;

namespace WebERPAPI.Controllers.Inventory
{
    public class RequisitionStoreController : ApiController
    {
        private RequisitionStore service = new RequisitionStore();

        [HttpGet]
        [Route("~/api/inventory/store/group/list")]
        public HttpResponseMessage getStoreGroupList()
        {
            return MISResponse.Return(service.getStoreGroupList(), service.Error, Request);
        }

        [HttpDelete]
        [Route("~/api/inventory/store/group/item/delete/{id}/{employeeid}")]
        public HttpResponseMessage deleteStoreGroupItem(int id, string employeeid)
        {
            return MISResponse.Return(service.deleteStoreGroupItem(id, employeeid), service.Error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/store/item/group/save")]
        public HttpResponseMessage saveStoreItem([FromBody]  CommonDataEntryClass Data)
        {
            return MISResponse.Return(service.saveStoreItemGroup(Data), service.Error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/store/item/save")]
        public HttpResponseMessage saveStoreItem([FromBody] StoreItemNew Data)
        {
            return MISResponse.Return(service.saveStoreItem(Data), service.Error, Request);
        }
    }
}