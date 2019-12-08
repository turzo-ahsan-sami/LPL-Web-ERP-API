using System.Net.Http;
using System.Web.Http;
using WebERPAPI.BusinessLogic.InventoryNonProduction;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Inventory.Procurement;

namespace WebERPAPI.Controllers.Inventorynp
{
    [Authorize]
    public class RequisitionNPController : ApiController
    {
        private RequisitionNP service = new RequisitionNP();

        /// --------------------
        //NEW REQUISITION
        /// --------------------

        [HttpPost]
        [Route("~/api/inventory/requisition/create")]
        public HttpResponseMessage createInventoryRequisition([FromBody] InventoryRequisitionNew Data)
        {
            return MISResponse.Return(service.createInventoryRequisition(Data), service.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/item/report/{itemid}/{itemcode}")]
        public HttpResponseMessage getItemReport(int itemid, string itemcode)
        {
            return MISResponse.Return(service.getItemReport(itemid, itemcode), service.Error, Request);
        }

        // REQUISITION SEARCH

        [HttpGet]
        [Route("~/api/inventory/requisition/search/{inventorytypeid}/{datefrom}/{dateto}/{searchtext}")]
        public HttpResponseMessage getRequisitionsBySearch(int inventorytypeid, string datefrom, string dateto, string searchtext)
        {
            return MISResponse.Return(service.getRequisitionsBySearch(inventorytypeid, datefrom, dateto, searchtext), service.Error, Request);
        }

        // -- 2 = VERIFIED, 3 = APPROVED
        [HttpGet]
        [Route("~/api/inventory/requisition/for/approval/{actionid}")]
        public HttpResponseMessage getRequisitionsForApproval(int actionid)
        {
            return MISResponse.Return(service.getRequisitionsForApproval(actionid), service.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/item/uom/list")]
        public HttpResponseMessage getItemUOM()
        {
            return MISResponse.Return(service.getItemUOM(), service.Error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/requisition/verify")]
        public HttpResponseMessage verifyInventoryRequisition([FromBody] CommonDataEntryClass Data)
        {
            return MISResponse.Return(service.verifyInventoryRequisition(ActionGroup.VERIFIED, Data), service.Error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/requisition/approve")]
        public HttpResponseMessage approveInventoryRequisition([FromBody] CommonDataEntryClass Data)
        {
            return MISResponse.Return(service.verifyInventoryRequisition(ActionGroup.APPROVED, Data), service.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/np/requisition/{requisitionid}")]
        public HttpResponseMessage getRequisitionDetails(int requisitionid)
        {
            return MISResponse.Return(service.getRequisitionDetails(requisitionid), service.Error, Request);
        }

        // REQUISITION REPORT

        [HttpGet]
        [Route("~/api/inventory/np/requisition/report/{requisitioncode}/{requisitionid}")]
        public HttpResponseMessage getRequisitionReport(string requisitioncode, int requisitionid)
        {
            return MISResponse.Return(service.getRequisitionReport(requisitioncode, requisitionid), service.Error, Request);
        }

        // INVENTORY PRIVILEGE

        [HttpGet]
        [Route("~/api/inventory/main/group/privilege/{inventorytypeid}/{userid}")]
        public HttpResponseMessage getInventoryPrivilege(int inventorytypeid, int userid)
        {
            return MISResponse.Return(service.getInventoryPrivilege(inventorytypeid, userid), service.Error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/main/group/privilege/save")]
        public HttpResponseMessage saveInventoryPrivilege([FromBody] InventoryPrivilegeNew Data)
        {
            return MISResponse.Return(service.saveInventoryPrivilege(Data), service.Error, Request);
        }

        //REQUISITION UPDATE

        [HttpPost]
        [Route("~/api/inventory/np/requisition/update")]
        public HttpResponseMessage updateInventoryRequisition([FromBody] InventoryRequisitionNew Data)
        {
            return MISResponse.Return(service.updateInventoryRequisition(Data), service.Error, Request);
        }

        [HttpDelete]
        [Route("~/api/inventory/requisition/item/delete/{requisitionid}/{itemid}/{employeeid}")]
        public HttpResponseMessage deleteRequisitionItem(int requisitionid, int itemid, string employeeid)
        {
            return MISResponse.Return(service.deleteRequisitionItem(requisitionid, itemid, employeeid), service.Error, Request);
        }

        [HttpDelete]
        [Route("~/api/inventory/np/item/delete/{itemid}/{employeeid}")]
        public HttpResponseMessage deleteInventoryItem(int itemid, string employeeid)
        {
            return MISResponse.Return(service.deleteInventoryItem(itemid, employeeid), service.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/requisition/type/list")]
        public HttpResponseMessage getRequisitionTypes()
        {
            return MISResponse.Return(service.getRequisitionTypes(), service.Error, Request);
        }
    }
}