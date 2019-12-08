using System.Net.Http;
using System.Web.Http;
using WebERPAPI.BusinessLogic.InventoryNonProduction;
using WebERPAPI.DTO;

namespace WebERPAPI.Controllers.InventoryNonProduction
{
    [Authorize]
    public class QuotationNPController : ApiController
    {
        private QuotationNP service = new QuotationNP();

        [HttpGet]
        [Route("~/api/user/inventory/type/list/{employeeid}")]
        public HttpResponseMessage getUserInventoryTypeList(string employeeid)
        {
            return MISResponse.Return(service.getUserInventoryTypeList(employeeid), service.Error, Request);
        }

        [HttpGet]
        [Route("~/api/user/main/group/list/{employeeid}/{inventorytypeid}")]
        public HttpResponseMessage getUserMainGroupList(string employeeid, int inventorytypeid)
        {
            return MISResponse.Return(service.getUserMainGroupList(employeeid, inventorytypeid), service.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/np/requisition/pending/list/{maingroupid}")]
        public HttpResponseMessage getRequisitionNPPending(int maingroupid)
        {
            return MISResponse.Return(service.getRequisitionNPPending(maingroupid), service.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/np/requisition/suppliers/{requisitionid}")]
        public HttpResponseMessage getRequisitionSuppliersNP(int requisitionid)
        {
            return MISResponse.Return(service.getRequisitionSuppliersNP(requisitionid), service.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/np/quotation/new/{requisitionid}")]
        public HttpResponseMessage getQuotationNew(int requisitionid)
        {
            return MISResponse.Return(service.getQuotationNew(requisitionid), service.Error, Request);
        }

        // QUOTATION INVITATION

        [HttpPost]
        [Route("~/api/inventory/np/quotation/invite")]
        public HttpResponseMessage inviteQuotation([FromBody] CommonDataEntryClass Quotation)
        {
            return MISResponse.Return(service.inviteQuotation(Quotation), service.Error, Request);
        }

        // QUOTATION RECEIVE
        [HttpGet]
        [Route("~/api/inventory/np/quotations/{maingroupid}/{actiongroupid}")]
        public HttpResponseMessage getQuotationsNonProduction(int maingroupid, int actiongroupid)
        {
            return MISResponse.Return(service.getQuotationsNonProduction(maingroupid, actiongroupid), service.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/np/quotations/details/{quotationid}/{quotationcode}")]
        public HttpResponseMessage getQuotationsDetailsNP(int quotationid, string quotationcode)
        {
            return MISResponse.Return(service.getQuotationsDetailsNP(quotationid, quotationcode), service.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/np/bill/payment/type/list")]
        public HttpResponseMessage getBillPaymentTypes()
        {
            return MISResponse.Return(service.getBillPaymentTypes(), service.Error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/np/quotation/receive/save")]
        public HttpResponseMessage receiveQuotation([FromBody] CommonDataEntryClass Quotation)
        {
            return MISResponse.Return(service.receiveQuotation(Quotation), service.Error, Request);
        }
    }
}