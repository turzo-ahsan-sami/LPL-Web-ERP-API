using System.Net.Http;
using System.Web.Http;
using WebERPAPI.BusinessLogic.Inventory.SCM;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.DTO.Inventory.Requisitions;

namespace WebERPAPI.Controllers.Inventory
{
    [Authorize]
    public class QuotationImport_Controller : ApiController
    {
        private QuotationImport QI = new QuotationImport();

        // QUOTATION INVITATION

        [HttpPost]
        [Route("~/api/inventory/send/quotation/invitation/email/import")]
        public HttpResponseMessage sendQuotationInvitationEmailImport([FromBody] EmailSupplierDetails QData)
        {
            return MISResponse.Return(QI.sendQuotationInvitation(QData), QI.Error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/quotation/import/receive/save")]
        public HttpResponseMessage saveQuotationReceive([FromBody] QuotationImportReceiveData QData)
        {
            QI.Error = null;
            return MISResponse.Return(QI.saveQuotationReceive(QData), QI.Error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/quotation/import/cancel")]
        public HttpResponseMessage cancelComparativeStudy([FromBody] CommonDataEntryClass Data)
        {
            return MISResponse.Return(QI.cancelQuotation(Data), QI.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/quotation/import/material/{quotationid}/{requisitioncode}")]
        public HttpResponseMessage getQuotationImportMaterialsForCS(int quotationid, string requisitioncode)
        {
            return MISResponse.Return(QI.getQuotationMaterialsForCS(quotationid, requisitioncode), QI.Error, Request);
        }
    }
}