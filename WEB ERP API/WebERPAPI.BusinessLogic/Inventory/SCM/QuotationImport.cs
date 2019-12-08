using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.DTO.Inventory.Material;
using WebERPAPI.DTO.Inventory.Requisitions;
using WebERPAPI.Data;
using WebERPAPI.Data.Models.PROCESSERVER;
using WebERPAPI.Data.Repository;
using WebERPAPI.Data.Repository.Inventory;
using WebERPAPI.Library;

namespace WebERPAPI.BusinessLogic.Inventory.SCM
{
    public class QuotationImport : LogRepositories
    {
        public QuotationImportRepositories repo = new QuotationImportRepositories();
        private UserRepositories uRepo = new UserRepositories();
        private SupplierRepositories sRepo = new SupplierRepositories();

        private string fullPath = "";

        public QuotationImport()
        {
            try
            {
                fullPath = System.Web.Hosting.HostingEnvironment.MapPath("~/StaticContent/emailformat");
            }
            catch { }
        }

        public Quotation_Received_Import saveQuotationReceive(QuotationImportReceiveData QData)
        {
            try
            {
                List<QuotationImportReceivedDetails> logs = JSONSerialize.getJSON<QuotationImportReceivedDetails>(QData.Data);

                Quotation_Received_Import qr = repo.saveQuotationReceive(QData.QuotationInvitationID, QData.EmployeeID, QData.Remarks, QData.IsReceiveComplete);

                if (qr == null) { return null; }

                foreach (QuotationImportReceivedDetails item in logs)
                {
                    repo.saveQuotationReceivedDetails(QData.QuotationInvitationID, item.RequisitionCode, item, qr.ID);
                }

                return qr;
            }
            catch (Exception ex)
            {
                setError(ex);
                return null;
            }
        }

        public Quotation_Invitations_Import sendQuotationInvitation(EmailSupplierDetails QData)
        {
            try
            {
                if (string.IsNullOrEmpty(QData.LastReceiveDate))
                {
                    Error = new Exception("Last receive date is required");
                    return null;
                }

                MaterialRepositories mRepo = new MaterialRepositories();
                RequisitionRepositories rRepo = new RequisitionRepositories();
                SupplierRepositories sRepo = new SupplierRepositories();

                var filePath = Path.Combine(fullPath, "Quatition Invitation Email Format Import.html");

                Boolean isSent = false;
                DateTime LastSubmissionDate = Convert.ToDateTime(QData.LastReceiveDate);
                string QuotationInvitationNumber = repo.getNewQuotationInvitationCode("import");

                List<MaterialApprovedSourceDTO> suppliers = JSONSerialize.getJSON<MaterialApprovedSourceDTO>(QData.SelectedSuppliers);

                string[] requisitions = QData.RequisitionCodes.Split(';');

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
                        rm.ModeOfShipment = codes[3];

                        if (codes[0].IndexOf("_NEW") > -1) rm.RequisitionID = rRepo.createSplitRequisition(rm.RequisitionID, rm.MaterialCode, rm.Quantity.GetValueOrDefault(), rm.ModeOfShipment);

                        requisitionMaterials.Add(rm);
                    }
                }

                //repo.SentEmailRequisitionIDs = "";

                //// Saving new quotation invitation
                Quotation_Invitations_Import QI = repo.saveQuotationInvitationImport(QData.EmployeeID, QData.TermsAndCondition, QData.MandatoryCheckList, QuotationInvitationNumber, "", QData.Remarks);

                //if (QuotationInvitationID == 0) return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);

                foreach (MaterialApprovedSourceDTO Indentor in suppliers)
                {
                    if (string.IsNullOrEmpty(Indentor.IndentorCode)) continue;

                    //System.Threading.Thread.Sleep(200);
                    Supplier supplier = sRepo.getSupplierDetails(Indentor.IndentorCode);

                    rms = new List<RequisitionAndMaterial>();
                    rms.AddRange(requisitionMaterials);

                    List<SupplierMaterialList> supplierMaterials = sRepo.getSupplierMaterialList(Indentor.IndentorCode);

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
                        string token = repo.generateNewWebToken(Indentor.IndentorCode, QData.LastReceiveDate, QuotationInvitationNumber);

                        //Making Email format
                        var content = repo.getEmailFormatImport(QData, rms, fullPath, filePath, QData.LastReceiveDate, QuotationInvitationNumber, token, QData.FOB, QData.CPT, QData.Remarks);

                        // SEND EMAIL
                        //var sentSuccess = uRepo.sendEmail(esd.EmployeeID, "mehedi.sun@gmail.com", "softadmin@labaidpharma.com;", "QI Import for " + supplier.SupplierName + " ", content);
                        //var sentSuccess = uRepo.sendEmail(esd.EmployeeID, "mehedi.sun@gmail.com", "softadmin@labaidpharma.com;zakir@labaidpharma.com", "Quotation Invitation for " + supplier.SupplierName + " ", content);
                        var emailSentSuccess = uRepo.sendEmail(QData.EmployeeID, supplier.Email, "softadmin@labaidpharma.com", repo.EmailSubject, content);

                        // Saving email log
                        if (emailSentSuccess)
                        {
                            // Saving quotation invitation details
                            foreach (RequisitionAndMaterial mat in rms)
                            {
                                //System.Threading.Thread.Sleep(50);
                                repo.saveQuotationInvitationDetailsImport(QI.ID, Indentor.IndentorCode, Indentor.SupplierCode, Indentor.ManufacturerCode, mat.RequisitionID, mat.MaterialCode, mat.ModeOfShipment, QData.FOB, QData.CPT, LastSubmissionDate);
                            }
                        }
                        else
                        {
                            //Error = new Exception("Email sent failed.");
                            //return null;
                        }
                    }

                    isSent = true;
                }

                if (isSent)
                {
                    repo.updateEmailSentRequisition();
                    return QI;
                }

                return null;
            }
            catch (Exception ex)
            {
                setError(ex);
                return null;
            }
        }

        public List<Quotation_Received_Import_Details> getQuotationReceiveDetails(int QuotationID)
        {
            return repo.getQuotationReceiveDetails(QuotationID);
        }

        public Quotation_Invitations_Import getQuotation(string QuotationCode)
        {
            return repo.getQuotation(QuotationCode);
        }

        public Boolean cancelQuotation(CommonDataEntryClass QData)
        {
            return repo.cancelQuotation(QData);
        }

        public Quotation_Received_Import getQuotationReceive(string QuotationCode)
        {
            return repo.getQuotationReceive(QuotationCode);
        }

        public List<QuotationMaterialsForCS> getQuotationMaterialsForCS(int QuotationID, string RequisitionCode)
        {
            return repo.getQuotationMaterialsForCS(QuotationID, RequisitionCode);
        }

        // QUOTATION DELETE
        public Boolean deleteQuotationReceive(int QuotationID)
        {
            return repo.deleteQuotationReceive(QuotationID);
        }
    }
}