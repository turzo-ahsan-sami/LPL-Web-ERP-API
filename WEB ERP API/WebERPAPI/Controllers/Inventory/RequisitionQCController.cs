using System.Net.Http;
using System.Web.Http;
using WebERPAPI.BusinessLogic.Inventory.QC;

namespace WebERPAPI.Controllers.Inventory
{
    public class RequisitionQCController : ApiController
    {
        private RequisitionQC service = new RequisitionQC();

        [HttpGet]
        [Route("~/api/inventory/store/list")]
        public HttpResponseMessage getStores()
        {
            return MISResponse.Return(service.getStores(), service.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/qc/item/group/list")]
        public HttpResponseMessage getQCItemGroupList()
        {
            return MISResponse.Return(service.getQCItemGroupList(), service.Error, Request);
        }

        [HttpDelete]
        [Route("~/api/inventory/qc/group/item/delete/{id}/{employeeid}")]
        public HttpResponseMessage deleteStoreGroupItem(int id, string employeeid)
        {
            return MISResponse.Return(service.deleteStoreGroupItem(id, employeeid), service.Error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/qc/item/group/save")]
        public HttpResponseMessage saveStoreItem([FromBody]  CommonDataEntryClass Data)
        {
            return MISResponse.Return(service.saveStoreItemGroup(Data), service.Error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/qc/item/save")]
        public HttpResponseMessage saveStoreItem([FromBody] StoreItemNew Data)
        {
            return MISResponse.Return(service.saveStoreItem(Data), service.Error, Request);
        }
    }
}