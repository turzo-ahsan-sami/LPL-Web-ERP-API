using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web;
using System.Web.Http;
using WebERPAPI.BusinessLogic.Inventory.SCM;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.DTO.Inventory.Requisitions;
using WebERPAPI.Data.Models.PROCESSERVER;
using WebERPAPI.Data.Repository;
using WebERPAPI.Data.Repository.Inventory;

namespace WebERPAPI.Controllers.Inventory
{
    [Authorize]
    public class QuotationController : ApiController
    {
        private QuotationLocalRepositories repo = new QuotationLocalRepositories();
        private QuotationImportRepositories iRepo = new QuotationImportRepositories();

        private QuotationLocal QL = new QuotationLocal();

        [HttpDelete]
        [Route("~/api/inventory/quotation/delete/{quotationid}")]
        public HttpResponseMessage deleteQuotation(int quotationid)
        {
            return MISResponse.Return(repo.deleteQuotation(quotationid), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/quotation/pending/{sourcetype}/{receivestatus}")]
        public HttpResponseMessage getQuotationPending(string sourcetype, int receivestatus)
        {
            if (sourcetype == "local") return MISResponse.Return(repo.getQuotationLocalPending(receivestatus), repo.error, Request);
            else return MISResponse.Return(iRepo.getQuotationImportPending(receivestatus), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/quotation/material/list/{quotationid}")]
        public HttpResponseMessage getQuotationMaterialList(int quotationid)
        {
            return MISResponse.Return(repo.getQuotationMaterialList(quotationid), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/quotation/material/list/by/code/{quotationcode}")]
        public HttpResponseMessage getQuotationMaterialList(string quotationcode)
        {
            return MISResponse.Return(repo.getQuotationMaterialList(quotationcode), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/quotation/import/material/list/by/code/{quotationcode}")]
        public HttpResponseMessage getQuotationImportMaterialList(string quotationcode)
        {
            return MISResponse.Return(iRepo.getQuotationMaterialList(quotationcode), repo.error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/quotation/receive/save")]
        public HttpResponseMessage saveQuotationReceive([FromBody] QuotationReceiveData QData)
        {
            return MISResponse.Return(QL.saveQuotationReceive(QData), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/quotation/receive/details/{quotationid}/{receivestatus}")]
        public HttpResponseMessage getQuotationReceiveDetails(int quotationid, int receivestatus)
        {
            return MISResponse.Return(repo.getQuotationReceiveDetails(quotationid, "0", receivestatus), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/quotation/receive/details/by/code/{quotationcode}/{receivestatus}")]
        public HttpResponseMessage getQuotationReceiveDetails(string quotationcode, int receivestatus)
        {
            return MISResponse.Return(repo.getQuotationReceiveDetails(0, quotationcode, receivestatus), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/quotation/requisition/cs/item")]
        public HttpResponseMessage getRequisitionItemForCSList()
        {
            return MISResponse.Return(repo.getRequisitionItemForCSList(), repo.error, Request);
        }

        // -----------------------------  Comparative Study

        [HttpGet]
        [Route("~/api/inventory/quotation/details/for/cs/{quotationids}")]
        public HttpResponseMessage getQuotationDetailsForCS(string quotationids)
        {
            try
            {
                List<QuotationDetailsForCS> materials = new List<QuotationDetailsForCS>();

                string[] qIDs = quotationids.Split(',');
                foreach (string QuotationID in qIDs)
                {
                    if (!string.IsNullOrEmpty(QuotationID))
                    {
                        var mats = repo.getQuotationDetailsForCS(QuotationID);
                        materials.AddRange(mats);
                    }
                }

                return MISResponse.Return(materials, repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/inventory/quotation/material/supplier/{requisitioncode}/{materialcode}")]
        public HttpResponseMessage getQuotationDetailsForCS(string requisitioncode, string materialcode)
        {
            try
            {
                List<QuotationDetailsForCS> materials = new List<QuotationDetailsForCS>();

                materials = repo.getQuotationMaterialSupplier(requisitioncode, materialcode, 1);
                var notPriced = repo.getQuotationMaterialSupplier(requisitioncode, materialcode, 0);

                if (notPriced != null && notPriced.Count() > 0) materials.AddRange(notPriced);
                return MISResponse.Return(materials, repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/inventory/quotation/materials/for/cs/{quotationids}")]
        public HttpResponseMessage getQuotationMaterialsForCS(string quotationids)
        {
            try
            {
                List<QuotationMaterialsForCS> materials = new List<QuotationMaterialsForCS>();

                string[] qIDs = quotationids.Split(',');
                foreach (string QuotationID in qIDs)
                {
                    if (!string.IsNullOrEmpty(QuotationID))
                    {
                        List<QuotationMaterialsForCS> mats = repo.getQuotationMaterialsForCS(QuotationID);
                        materials.AddRange(mats);
                    }
                }

                return MISResponse.Return(materials, repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        //--- SAVE

        [HttpGet]
        [Route("~/api/inventory/comparative/study/material/supplier/{csid}/{materialcode}")]
        public HttpResponseMessage getComparativeStudyMaterialSupplier(int csid, string materialcode)
        {
            return MISResponse.Return(repo.getComparativeStudyMaterialSupplier(csid, materialcode), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/comparative/study/material/supplier/2/{cscode}/{materialcode}")]
        public HttpResponseMessage getComparativeStudyMaterialSupplier2(string cscode, string materialcode)
        {
            return MISResponse.Return(repo.getComparativeStudyMaterialSupplier2(cscode, materialcode), repo.error, Request);
        }

        //[HttpGet]
        //[Route("~/api/inventory/comparative/study/list/{approvestatus}")]
        //public HttpResponseMessage getComparativeStudyList(int approvestatus)
        //{
        //    return MISResponse.Return(repo.getComparativeStudyList(approvestatus), repo.error, Request);
        //}

        [HttpGet]
        [Route("~/api/inventory/comparative/study/accounts/list/{approvestatus}")]
        public HttpResponseMessage getComparativeStudyReviewedMaterials(int approvestatus)
        {
            return MISResponse.Return(repo.getComparativeStudyReviewedMaterials(approvestatus, -1, -1), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/comparative/study/new/internal/approval/material/list")]
        public HttpResponseMessage getComparativeStudyNewInternalApprovalMaterials()
        {
            return MISResponse.Return(repo.getComparativeStudyNewInternalApprovalMaterials(), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/comparative/study/marketing/list/{approvestatus}")]
        public HttpResponseMessage getComparativeStudyMaterialsForMarketingGM(int approvestatus)
        {
            return MISResponse.Return(repo.getComparativeStudyReviewedMaterials(1, approvestatus, -1), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/comparative/study/management/list/{approvestatus}")]
        public HttpResponseMessage getComparativeStudyForManagement(int approvestatus)
        {
            return MISResponse.Return(repo.getComparativeStudyReviewedMaterials(1, 1, approvestatus), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/comparative/study/material/details/{cscode}")]
        public HttpResponseMessage getComparativeStudyDetails(string cscode)
        {
            return MISResponse.Return(repo.getComparativeStudyDetailsForReview(cscode), repo.error, Request);
        }

        // IMPROVED

        [HttpPost]
        [Route("~/api/inventory/send/quotation/invitation/email")]
        public HttpResponseMessage sendQuotationInvitationEmail([FromBody] EmailSupplierDetails esd)
        {
            try
            {
                if (string.IsNullOrEmpty(esd.LastReceiveDate))
                {
                    return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Last receive date is required");
                }

                MaterialRepositories mRepo = new MaterialRepositories();

                SupplierRepositories sRepo = new SupplierRepositories();

                UserRepositories uRepo = new UserRepositories();

                var fullPath = HttpContext.Current.Server.MapPath("~/StaticContent/emailformat");
                var filePath = Path.Combine(fullPath, "Quatition Invitation Email Format.html");

                string[] suppliers = esd.SelectedSuppliers.Split(',');

                Boolean isSent = false;
                Boolean isAnyMailSent = false;

                string QuotationInvitationNumber = repo.getNewQuotationInvitationCode();

                string[] requisitions = esd.RequisitionCodes.Split(';');

                List<RequisitionAndMaterial> requisitionMaterials = new List<RequisitionAndMaterial>();
                List<RequisitionAndMaterial> rms = new List<RequisitionAndMaterial>();

                foreach (string st in requisitions)
                {
                    if (!string.IsNullOrEmpty(st))
                    {
                        string[] codes = st.Split(',');
                        RequisitionAndMaterial rm = new RequisitionAndMaterial();
                        rm.RequisitionID = codes[0];
                        rm.MaterialCode = codes[1];
                        rm.Quantity = Scripting.valueDouble(codes[2]);
                        requisitionMaterials.Add(rm);
                    }
                }

                repo.SentEmailRequisitionIDs = "";

                // Saving new quotation invitation
                var QuotationInvitationID = repo.saveQuotationInvitation(esd.EmployeeID, QuotationInvitationNumber, "", esd.Remarks);

                if (QuotationInvitationID == 0) return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);

                foreach (string supplierID in suppliers)
                {
                    if (string.IsNullOrEmpty(supplierID)) continue;

                    //System.Threading.Thread.Sleep(200);
                    Supplier supplier = sRepo.getSupplierDetails(supplierID);

                    rms = new List<RequisitionAndMaterial>();
                    rms.AddRange(requisitionMaterials);

                    List<SupplierMaterialList> supplierMaterials = sRepo.getSupplierMaterialList(supplierID);

                    // Checking supplier selected material
                    foreach (RequisitionAndMaterial sm in requisitionMaterials)
                    {
                        if (supplierMaterials != null)
                        {
                            var delRMS = supplierMaterials.Where(m => m.MaterialCode == sm.MaterialCode).FirstOrDefault();
                            if (delRMS == null) rms.Remove(rms.Where(m => m.MaterialCode == sm.MaterialCode).FirstOrDefault());
                        }
                    }

                    if (rms.Count() == 0) rms = requisitionMaterials;

                    // Checking Supplier material exists
                    if (rms.Count() > 0)
                    {
                        string token = repo.generateNewWebToken(supplierID, esd.LastReceiveDate, QuotationInvitationNumber);

                        //Making Email format
                        var content = repo.getEmailFormat(esd.EmployeeID, rms, fullPath, filePath, esd.LastReceiveDate, QuotationInvitationNumber, token, esd.Remarks);

                        // SEND EMAIL
                        //var sentSuccess = uRepo.sendEmail(esd.EmployeeID, "mehedi.sun@gmail.com", "softadmin@labaidpharma.com", "Quotation Invitation for " + supplier.SupplierName + " ", content);
                        //var sentSuccess = uRepo.sendEmail(esd.EmployeeID, "mehedi.sun@gmail.com", "softadmin@labaidpharma.com;zakir@labaidpharma.com", "Quotation Invitation for " + supplier.SupplierName + " ", content);
                        var sentSuccess = uRepo.sendEmail(esd.EmployeeID, supplier.Email, "softadmin@labaidpharma.com;", repo.EmailSubject, content);

                        // Saving email log
                        if (sentSuccess)
                        {
                            isAnyMailSent = true;
                            // Saving quotation invitation details
                            foreach (RequisitionAndMaterial mat in rms)
                            {
                                //System.Threading.Thread.Sleep(50);
                                repo.saveQuotationInvitationDetails(QuotationInvitationID, supplierID, mat.RequisitionID, mat.MaterialCode);
                            }
                        }
                    }

                    isSent = true;
                }

                // Failed to sent atleast one mail
                if (!isAnyMailSent)
                {
                    string emailError = "";
                    if (uRepo.error != null) emailError = uRepo.error.Message;
                    return MISResponse.Error(new Exception("Unable to send email. Please try again. Error details: " + emailError), Request);
                }

                // Mail sent successfully
                if (isSent)
                {
                    repo.updateEmailSentRequisition();
                    return Request.CreateResponse(HttpStatusCode.OK, "Successfully sent");
                }
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/inventory/comparative/study/internal/approval/list/{datefrom}/{dateto}")]
        public HttpResponseMessage getComparativeStudyDetails(string datefrom, string dateto)
        {
            return MISResponse.Return(repo.getComparativeStudyInternalApproval(datefrom, dateto), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/comparative/study/internal/approval/report/{internalapprovalid}")]
        public HttpResponseMessage getComparativeStudyInternalApprovalReport(int internalapprovalid)
        {
            return MISResponse.Return(repo.getComparativeStudyInternalApprovalReport(internalapprovalid), repo.error, Request);
        }

        [HttpDelete]
        [Route("~/api/inventory/comparative/study/rollback/review/{csid}/{department}")]
        public HttpResponseMessage rollbackComparativeStudy(int csid, string department)
        {
            return MISResponse.Return(repo.rollbackComparativeStudy(csid, department), repo.error, Request, "Successfully Deleted");
        }

        [HttpDelete]
        [Route("~/api/inventory/quotation/receive/delete/{receiveid}")]
        public HttpResponseMessage deleteQuotationReceive(int receiveid)
        {
            return MISResponse.Return(repo.deleteQuotationReceive(receiveid), repo.error, Request, "Successfully Deleted");
        }

        [HttpGet]
        [Route("~/api/inventory/quotation/import/receive/details/{quotationcode}/{requisitioncode}/{materialcode}")]
        public HttpResponseMessage getQuotationImportReceiveDetails(string quotationcode, string requisitioncode, string materialcode)
        {
            return MISResponse.Return(iRepo.getQuotationReceiveDetails(quotationcode, requisitioncode, materialcode), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/quotation/import/material/supplier/{requisitioncode}/{materialcode}")]
        public HttpResponseMessage getQuotationImportDetailsForCS(string requisitioncode, string materialcode)
        {
            try
            {
                List<QuotationDetailsForCS> materials = new List<QuotationDetailsForCS>();

                materials = iRepo.getQuotationMaterialSupplier(requisitioncode, materialcode, 1);
                var notPriced = iRepo.getQuotationMaterialSupplier(requisitioncode, materialcode, 0);

                if (notPriced != null && notPriced.Count() > 0) materials.AddRange(notPriced);
                return MISResponse.Return(materials, repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpPost]
        [Route("~/api/inventory/quotation/local/cancel")]
        public HttpResponseMessage cancelComparativeStudyLocal([FromBody] CommonDataEntryClass QData)
        {
            return MISResponse.Return(QL.cancelQuotation(QData), QL.Error, Request);
        }
    }
}