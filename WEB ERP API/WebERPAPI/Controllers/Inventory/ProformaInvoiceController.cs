using System;
using System.Collections.Generic;
using System.Net.Http;
using System.Web.Http;
using System.Web.Script.Serialization;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.DTO.Inventory.ProformaInvoice;
using WebERPAPI.Data.Repository.Inventory;

namespace WebERPAPI.Controllers.Inventory
{
    [Authorize]
    public class ProformaInvoiceController : ApiController
    {
        private ProformaInvoiceRepositories repo = new ProformaInvoiceRepositories();

        [HttpPost]
        [Route("~/api/inventory/proforma/invoice/invite")]
        public HttpResponseMessage inviteProformaInvoice([FromBody] ProformaInvoiceInvite Proforma)
        {
            try
            {
                if (repo.checkInvitationAlreadyExists(Proforma))
                {
                    return MISResponse.Error(new Exception("Duplicate proforma invitation found"), Request);
                }

                // Saving Proforma Invitation
                int PIID = repo.saveProformaInvoiceInvitation(Proforma.EmployeeID);

                if (PIID > 0)
                {
                    // Saving Proforma Details
                    if (repo.saveProformaInvoiceInvitationDetails(PIID, Proforma))
                    {
                        return MISResponse.Return(true, repo.error, Request, "Successfully invited");
                    }
                }

                return MISResponse.Error(repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/inventory/proforma/invoice/invitations/{receivestatus}")]
        public HttpResponseMessage getProformaInvitations(int receivestatus)
        {
            return MISResponse.Return(repo.getProformaInvitations("0", receivestatus), repo.error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/proforma/invoice/receive")]
        public HttpResponseMessage saveProformaInvoice([FromBody] ProformaInvoiceEntry Proforma)
        {
            try
            {
                string jsonString = Library.JSONSerialize.DecodeBase64(Proforma.Data);
                JavaScriptSerializer ser = new JavaScriptSerializer();
                List<ProformaInvoiceDetails> logs = ser.Deserialize<List<ProformaInvoiceDetails>>(jsonString);

                // Saving new
                int PIID = repo.saveProformaInvoice(Proforma);

                // Saving details
                if (PIID > 0)
                {
                    foreach (ProformaInvoiceDetails item in logs) repo.saveProformaInvoiceDetails(item, PIID);
                }

                if (PIID > 0) return MISResponse.Return(true, repo.error, Request, "Successfully saved");
                else return MISResponse.Return(false, repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/inventory/proforma/invitation/{picode}")]
        public HttpResponseMessage getProformaInvitation(string picode)
        {
            return MISResponse.Return(repo.getProformaInvitation(picode), repo.error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/proforma/block/list/save")]
        public HttpResponseMessage saveProformaBlockList([FromBody] ProformaBlockListEntry Proforma)
        {
            return MISResponse.Return(repo.saveProformaBlockList(Proforma), repo.error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/proforma/block/list/update")]
        public HttpResponseMessage updateProformaBlockList([FromBody] ProformaBlockListUpdate Proforma)
        {
            return MISResponse.Return(repo.updateProformaBlockList(Proforma), repo.error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/proforma/block/details/save")]
        public HttpResponseMessage saveProformaBlockListDetails([FromBody] ProformaBlockDetailsEntry BlockDetails)
        {
            try
            {
                string jsonString = Library.JSONSerialize.DecodeBase64(BlockDetails.Data);
                JavaScriptSerializer ser = new JavaScriptSerializer();
                List<ProformaEntryDetails> logs = ser.Deserialize<List<ProformaEntryDetails>>(jsonString);

                foreach (ProformaEntryDetails item in logs) repo.saveProformaBlockListDetails(item, BlockDetails.CreatedByID);

                return MISResponse.Return(true, repo.error, Request, "Successfully saved");

                //if (repo.error==null) return MISResponse.Return(true, repo.error, Request, "Successfully saved");
                //else return MISResponse.Error(repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/inventory/proforma/block/list/{blocklistcode}/{approvestatus}")]
        public HttpResponseMessage getProformaBlockList(string blocklistcode, int approvestatus)
        {
            return MISResponse.Return(repo.getProformaBlockList(blocklistcode, approvestatus), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/proforma/block/list/report/{blocklistcode}")]
        public HttpResponseMessage getProformaBlockListReport(string blocklistcode)
        {
            return MISResponse.Return(repo.getProformaBlockListReport(blocklistcode), repo.error, Request);
        }

        [HttpDelete]
        [Route("~/api/inventory/proforma/block/list/delete/{blocklistcode}")]
        public HttpResponseMessage deleteProformaBlockList(string blocklistcode)
        {
            return MISResponse.Return(repo.deleteProformaBlockList(blocklistcode), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/proforma/invoice/received/materials/{picode}")]
        public HttpResponseMessage getProformaInvoiceReceivedMaterials(string picode)
        {
            return MISResponse.Return(repo.getProformaInvoiceReceivedMaterials(picode), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/block/list/ledger/{materialcode}")]
        public HttpResponseMessage getProformaBlockListApprovedMaterials(string materialcode)
        {
            return MISResponse.Return(repo.getProformaBlockListApprovedMaterials(materialcode), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/proforma/invoice/credit/term/list")]
        public HttpResponseMessage getProformaInvoiceCreditTermList()
        {
            return MISResponse.Return(repo.getProformaInvoiceCreditTermList(), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/proforma/bankofsupplier/list")]
        public HttpResponseMessage getBankOfSupplier()
        {
            return MISResponse.Return(repo.getBankOfSupplier(), repo.error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/proforma/bankofsupplier/save")]
        public HttpResponseMessage saveBankOfSupplier([FromBody] BankOfSupplierEntry BS)
        {
            return MISResponse.Return(repo.saveBankOfSupplier(BS), repo.error, Request);
        }
    }
}