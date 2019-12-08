using System.Net.Http;
using System.Web.Http;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.Data.Models.PROCESSERVER;

namespace WebERPAPI.Controllers.Inventory
{
    [Authorize]
    public class PurchaseOrder_Controller : ApiController
    {
        private BusinessLogic.Inventory.SCM.PurchaseOrder PO = new BusinessLogic.Inventory.SCM.PurchaseOrder();

        [HttpGet]
        [Route("~/api/inventory/Internal/Approval/Materials/ForPurchaseOrder")]
        public HttpResponseMessage getInternalApprovalMaterialsForPurchaseOrder()
        {
            return MISResponse.Return(PO.getInternalApprovalMaterialsForPurchaseOrder(), PO.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/terms/conditions")]
        public HttpResponseMessage getTermsAndConditions()
        {
            return MISResponse.Return(PO.getTermsAndConditions(), PO.Error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/purchase/order/save")]
        public HttpResponseMessage savePurchaseOrder([FromBody] PurchaseOrderNew purchaseOrder)
        {
            return MISResponse.Return(PO.savePurchaseOrder(purchaseOrder), PO.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/purchase/order/list/{datefrom}/{dateto}")]
        public HttpResponseMessage getPurchaseOrders(string datefrom, string dateto)
        {
            return MISResponse.Return(PO.getPurchaseOrders(datefrom, dateto), PO.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/purchase/order/details/{poid}")]
        public HttpResponseMessage getPurchaseOrderDetails(string poid)
        {
            return MISResponse.Return(PO.getPurchaseOrderDetails(poid), PO.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/purchase/order/report/{poid}")]
        public HttpResponseMessage getPurchaseOrderReport(string poid)
        {
            return MISResponse.Return(PO.getPurchaseOrderReport(poid), PO.Error, Request);
        }

        [HttpDelete]
        [Route("~/api/inventory/purchase/order/delete/{poid}")]
        public HttpResponseMessage deleteQuotation(string poid)
        {
            return MISResponse.Return(PO.deletePurchaseOrder(poid), PO.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/purchase/orders/forclose/{suppliercode}/{ispoclosed}")]
        public HttpResponseMessage getPurchaseOrdersForClose(string suppliercode, int ispoclosed)
        {
            return MISResponse.Return(PO.getPurchaseOrdersForClose(suppliercode, ispoclosed), PO.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/purchase/orders/for/bill/submit/{suppliercode}")]
        public HttpResponseMessage getPurchaseOrdersForBillSubmit(string suppliercode)
        {
            return MISResponse.Return(PO.getPurchaseOrdersForBillSubmit(suppliercode), PO.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/purchase/order/material/{poid}")]
        public HttpResponseMessage getPurchaseOrderMaterials(string poid)
        {
            return MISResponse.Return(PO.getPurchaseOrderMaterials(poid), PO.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/purchase/order/suppliers/forclose/{ispoclosed}")]
        public HttpResponseMessage getPurchaseOrderSuppliersForClose(int ispoclosed)
        {
            return MISResponse.Return(PO.getPurchaseOrderSuppliersForClose(ispoclosed), PO.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/purchase/orders/grn/details/{poid}")]
        public HttpResponseMessage getPurchaseOrdersGRNDetails(string poid)
        {
            return MISResponse.Return(PO.getPurchaseOrdersGRNDetails(poid), PO.Error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/purchase/order/close")]
        public HttpResponseMessage closePurchaseOrder([FromBody] POMaster PODetails)
        {
            return MISResponse.Return(PO.closePurchaseOrder(PODetails), PO.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/purchase/order/{requisitioncode}/{materialcode}")]
        public HttpResponseMessage getPurchaseOrderByRequisitionCode(string requisitioncode, string materialcode)
        {
            return MISResponse.Return(PO.getPurchaseOrderByRequisitionCode(requisitioncode, materialcode), PO.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/purchase/orders/qc/report")]
        public HttpResponseMessage getPurchaseOrderQCPassReport()
        {
            return MISResponse.Return(PO.getPurchaseOrderQCPassReport(), PO.Error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/purchase/order/cancel")]
        public HttpResponseMessage cancelPurchaseOrder([FromBody] CommonDataEntryClass Data)
        {
            return MISResponse.Return(PO.cancelPurchaseOrder(Data), PO.Error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/purchase/order/unlock")]
        public HttpResponseMessage unlockPurchaseOrder([FromBody] CommonDataEntryClass Data)
        {
            return MISResponse.Return(PO.unlockPurchaseOrder(Data), PO.Error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/purchase/order/force/close")]
        public HttpResponseMessage forceClosePurchaseOrder([FromBody] CommonDataEntryClass Data)
        {
            return MISResponse.Return(PO.forceClosePurchaseOrder(Data), PO.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/purchase/orders/closed/{supplierid}/{datefrom}/{dateto}")]
        public HttpResponseMessage getPurchaseOrdersClosed(string supplierid, string datefrom, string dateto)
        {
            return MISResponse.Return(PO.getPurchaseOrdersClosed(supplierid, datefrom, dateto), PO.Error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/purchase/order/verify")]
        public HttpResponseMessage verifyPurchaseOrder([FromBody] CommonDataEntryClass Data)
        {
            return MISResponse.Return(PO.verifyPurchaseOrder(Data), PO.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/purchase/orders/for/verification")]
        public HttpResponseMessage getPurchaseOrderForVerification()
        {
            return MISResponse.Return(PO.getPurchaseOrderForVerification(), PO.Error, Request);
        }
    }
}