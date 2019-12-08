using System.Net.Http;
using System.Web.Http;
using WebERPAPI.BusinessLogic.InventoryNonProduction;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Inventory.PurchaseOrdersNP;

namespace WebERPAPI.Controllers.InventoryNonProduction
{
    //[Authorize]
    public class PurchaseOrderNPController : ApiController
    {
        private PurchaseOrderNP service = new PurchaseOrderNP();

        [HttpGet]
        [Route("~/api/inventory/np/cs/suppliers/for/newpo/{employeeid}")]
        public HttpResponseMessage getComparativeStudySuppliersNP(string employeeid)
        {
            return MISResponse.Return(service.getComparativeStudySuppliersNP(employeeid), service.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/np/comparative/study/for/purchase/order/{maingroupid}/{suppliercode}")]
        public HttpResponseMessage getComparativeStudyForPurchaseNP(int maingroupid, string suppliercode)
        {
            return MISResponse.Return(service.getComparativeStudyForPurchaseNP(maingroupid, suppliercode), service.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/np/comparative/study/items/for/purchase/order/{csid}/{suppliercode}")]
        public HttpResponseMessage getComparativeStudyItemsForPurchaseOrder(int csid, string suppliercode)
        {
            return MISResponse.Return(service.getComparativeStudyItemsForPurchaseOrder(csid, suppliercode), service.Error, Request);
        }

        // PURCHASE ORDER
        [HttpPost]
        [Route("~/api/inventory/np/purchase/order/save")]
        public HttpResponseMessage savePurchaseOrder([FromBody] PurchaseOrderNPNew POData)
        {
            return MISResponse.Return(service.savePurchaseOrder(POData), service.Error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/np/purchase/order/update")]
        public HttpResponseMessage updatePurchaseOrder([FromBody] PurchaseOrderNPNew POData)
        {
            return MISResponse.Return(service.updatePurchaseOrder(POData), service.Error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/np/purchase/order/status/update")]
        public HttpResponseMessage updatePurchaseOrderStatus([FromBody] CommonDataEntryClass POData)
        {
            return MISResponse.Return(service.updatePurchaseOrderStatus(POData), service.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/np/purchase/order/to/verify")]
        public HttpResponseMessage getPurchaseOrderToVerify()
        {
            return MISResponse.Return(service.getPurchaseOrderToVerify(), service.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/np/purchase/order/report/{pocode}/{poid}")]
        public HttpResponseMessage getPurchaseOrderReport(string pocode, int poid)
        {
            return MISResponse.Return(service.getPurchaseOrderReport(pocode, poid), service.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/np/purchase/order/status/report/{maingroupid}/{datefrom}/{dateto}")]
        public HttpResponseMessage getPurchaseOrderStatusReport(int maingroupid, string datefrom, string dateto)
        {
            return MISResponse.Return(service.getPurchaseOrderStatusReport(maingroupid, datefrom, dateto, "0"), service.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/np/purchase/order/search/{searchtext}")]
        public HttpResponseMessage getPurchaseOrderStatusReport(string searchtext)
        {
            return MISResponse.Return(service.getPurchaseOrderStatusReport(0, "0", "0", searchtext), service.Error, Request);
        }
    }
}