using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Accounts;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.DTO.Inventory.Quotation;
using WebERPAPI.DTO.Inventory.Requisitions;
using WebERPAPI.Data.Models.PROCESSERVER;

namespace WebERPAPI.Data.Repository.Inventory
{
    public class QuotationLocalRepositories //: IQuotationRepositories
    {
        public Exception error = new Exception();

        public string SentEmailRequisitionIDs = "";
        public string SentEmailMaterialCodes = "";
        public List<SentRequisition> SentRequsitions = new List<SentRequisition>();

        public string EmailSubject = "Quotation Invitation";

        public List<QuotationPending> getQuotationLocalPending(int ReceiveStatus)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var receiveStatus = new SqlParameter("@ReceiveStatus", ReceiveStatus);
                    return db.Database.SqlQuery<QuotationPending>("getQuotationsLocal @ReceiveStatus", receiveStatus).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<QuotationMaterialList> getQuotationMaterialList(int QuotationID)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var quotationID = new SqlParameter("@QuotationID", QuotationID);
                    var quotationCode = new SqlParameter("@QuotationCode", "0");
                    return db.Database.SqlQuery<QuotationMaterialList>("getQuotationMaterialList @QuotationID, @QuotationCode", quotationID, quotationCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<QuotationMaterialList> getQuotationMaterialList(string QuotationCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var quotationID = new SqlParameter("@QuotationID", "0");
                    var quotationCode = new SqlParameter("@QuotationCode", QuotationCode);
                    return db.Database.SqlQuery<QuotationMaterialList>("getQuotationMaterialList @QuotationID,@QuotationCode", quotationID, quotationCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public string getEmailFormat(string EmployeeCode, List<RequisitionAndMaterial> materials, string TemplatePath, string TemplateFilepath, string LastReceiveDate, string QuotationInvitationNumber, string Token, string Remarks)
        {
            try
            {
                UserRepositories repo = new UserRepositories();
                MaterialRepositories mRepo = new MaterialRepositories();
                RequisitionRepositories rRepo = new RequisitionRepositories();

                string emailContent = "";
                DateTime lastReceiveDate = DateTime.Now;

                if (!string.IsNullOrEmpty(LastReceiveDate))
                {
                    try
                    {
                        lastReceiveDate = Convert.ToDateTime(LastReceiveDate);
                    }
                    catch { }
                }

                Scripting.readFile(ref emailContent, TemplateFilepath);

                string productDescription = "";
                int index = 1;

                string remarks = "", subject = "Quotation Invitation : ";

                foreach (RequisitionAndMaterial material in materials)
                {
                    Material mat = mRepo.getMaterialDetails(material.MaterialCode);

                    var MaterialRequisition = rRepo.getMaterialRequisitionDetails(material.RequisitionID, material.MaterialCode);

                    productDescription += "<tr>";

                    productDescription += "<td style='max-width: 50px; text-align: center'>" + index + "</td>";
                    productDescription += "<td style='max-width: 100px; text-align: center'>" + material.RequisitionID + "</td>";

                    productDescription += "<td style='max-width: 500px; word-wrap: break-word; text-align: left;'><strong>" + mat.MaterialName + "</strong>";
                    if (!string.IsNullOrEmpty(mat.MaterialGrade)) productDescription += "<br/>Material Grade: <small>" + mat.MaterialGrade + "</small>";
                    if (!string.IsNullOrEmpty(MaterialRequisition.VersionNo)) productDescription += "<br/><strong>Version: " + MaterialRequisition.VersionNo + "</strong>";
                    if (!string.IsNullOrEmpty(mat.ShortSpec)) productDescription += "<br/><br/><br/> Specification: " + mat.ShortSpec;

                    try
                    {
                        var pr = rRepo.getMaterialRequisition(material.RequisitionID);
                        if (pr != null && !string.IsNullOrEmpty(pr.Remarks) && remarks.IndexOf(pr.Remarks) == -1) remarks += pr.Remarks + "<br/>";
                        if (pr != null)
                        {
                            productDescription += "<br/><br/>" + pr.Remarks + "";
                        }
                    }
                    catch { }

                    productDescription += "</td>";

                    if (subject.Length < 150) subject += mat.MaterialName + ", ";

                    productDescription += "<td style='max-width: 80px; text-align: center'>" + MaterialRequisition.VersionNo + "</td>";

                    productDescription += "<td style='max-width: 100px; text-align: center'>" + material.Quantity + "</td>";
                    productDescription += "<td style='max-width: 50px; text-align: center'>" + mat.UOM + "</td>";
                    productDescription += "<td style='max-width: 100px; text-align: center'></td>";
                    productDescription += "<td style='max-width: 100px; text-align: center'>" + MaterialRequisition.DeliveryDate.ToString("dd MMM yyyy") + "</td>";

                    productDescription += "</tr>";

                    index++;

                    if (SentEmailRequisitionIDs.IndexOf(material.RequisitionID) == -1) SentEmailRequisitionIDs += material.RequisitionID + ",";
                }

                EmailSubject = Library.TextConvert.ShortSubject(Scripting.removeLastComma(subject));

                emailContent = emailContent.Replace("[REMARKS]", "Remarks: <br/>" + remarks + "<br/>" + Remarks);

                emailContent = emailContent.Replace("[TOKEN_LINK]", "https://www.lplmis.com/#/vendor/quotation/entry?Token=" + Token);

                emailContent = emailContent.Replace("[PRODUCT_DESCRIPTION]", productDescription);
                emailContent = emailContent.Replace("[QUOTATION_DATE]", DateTime.Now.ToString("dd MMM yyyy"));
                emailContent = emailContent.Replace("[QUOTATION_RECEIVE_DATE]", lastReceiveDate.ToString("dd MMM yyyy"));
                emailContent = emailContent.Replace("[QUOTATION_NO]", QuotationInvitationNumber);

                emailContent = emailContent.Replace("[SIGNATURE]", repo.getEmailSignature(EmployeeCode));

                //Scripting.writeFile(ref emailContent, Path.Combine(TemplatePath, "quotationinvitation.html"));
                return emailContent;
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean updateEmailSentRequisition()
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var reqIDs = SentEmailRequisitionIDs.Split(',');
                    foreach (var reqID in reqIDs)
                    {
                        if (!string.IsNullOrEmpty(reqID))
                        {
                            var PR = db.POReqs.Where(p => p.RequisitionID == reqID).FirstOrDefault();
                            PR.IsEmailSent = true;
                            PR.EmailSentOn = DateTime.Now;
                            db.SaveChanges();
                        }
                    }
                }

                return true;
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public int saveQuotationInvitation(string SentByID, string QuotationInvitationNumber, string SupplierID, string Remarks)
        {
            try
            {
                Quotation_Invitations quotation = new Quotation_Invitations();

                using (InventoryEntities db = new InventoryEntities())
                {
                    //quotation.SupplierID = SupplierID;
                    quotation.QuotationCode = QuotationInvitationNumber;
                    quotation.SentByID = SentByID;
                    quotation.CreatedOn = DateTime.Now;
                    quotation.Remarks = Remarks;

                    db.Quotation_Invitations.Add(quotation);
                    db.SaveChanges();
                }

                return quotation.ID;
            }
            catch (Exception ex)
            {
                error = ex;
                return 0;
            }
        }

        public Boolean saveQuotationInvitationDetails(int QuotationInvitationID, string SupplierID, string RequisitionID, string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    Quotation_Invitation_Details qid = db.Quotation_Invitation_Details.Where(q => q.QuotationInvitationID == QuotationInvitationID &&
                        q.SupplierCode == SupplierID &&
                        q.MaterialCode == MaterialCode &&
                        q.RequisitionCode == RequisitionID).FirstOrDefault();

                    // Save if not exists
                    if (qid == null)
                    {
                        Quotation_Invitation_Details details = new Quotation_Invitation_Details();

                        details.SupplierCode = SupplierID;
                        details.RequisitionCode = RequisitionID;
                        details.QuotationInvitationID = QuotationInvitationID;
                        details.MaterialCode = MaterialCode;
                        details.CreatedOn = DateTime.Now;

                        db.Quotation_Invitation_Details.Add(details);
                        db.SaveChanges();

                        setQuotationCodeForRequisition(QuotationInvitationID, SupplierID, RequisitionID, MaterialCode);
                    }
                    else
                    {
                    }
                }

                return true;
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public Boolean setQuotationCodeForRequisition(int QuotationInvitationID, string SupplierID, string RequisitionID, string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var pd = db.POReqDetails.Where(p => p.RequisitionID == RequisitionID && p.MaterialCode == MaterialCode).FirstOrDefault();
                    if (pd != null)
                    {
                        pd.QuotationInvitationID = QuotationInvitationID;
                        db.SaveChanges();
                        return true;
                    }
                    else return false;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        //public string getNextQuotationInvitationNumber(string SourceType="local")
        //{
        //    try
        //    {
        //        using (InventoryEntities db = new InventoryEntities())
        //        {
        //            var sourceType = new SqlParameter("@SourceType", SourceType);
        //            var ret = db.Database.SqlQuery<NextQuotationInvitationNumber>("getNextQuotationInvitationNumber @SourceType", sourceType).FirstOrDefault();
        //            return (ret.NextNumber + 1).ToString("D3");
        //        }
        //    }
        //    catch (Exception ex)
        //    {
        //        error = ex;
        //        return "00" + 1;
        //    }
        //}

        public string getNewQuotationInvitationCode(string SourceType = "local")
        {
            try
            {
                int total = 0;
                string newQICode = "";

                using (InventoryEntities db = new InventoryEntities())
                {
                    DateTime firstDate = DateTime.Now.AddDays(-(DateTime.Now.Day - 1));

                    if (SourceType == "local")
                    {
                        total = db.Quotation_Invitations.Where(c => c.CreatedOn >= firstDate).Count();

                        newQICode = "LPL-L-" + DateTime.Now.ToString("yyMM") + (total + 1).ToString("D3");
                        for (int x = 2; x < 50; x++)
                        {
                            var ns = db.Quotation_Invitations.Where(c => c.QuotationCode == newQICode).FirstOrDefault();
                            if (ns == null) return newQICode;
                            else newQICode = "LPL-L-" + DateTime.Now.ToString("yyMM") + (total + x).ToString("D3");
                        }
                    }
                    else
                    {
                        total = db.Quotation_Invitations_Import.Where(c => c.CreatedOn >= firstDate).Count();

                        newQICode = "LPL-I-" + DateTime.Now.ToString("yyMM") + (total + 1).ToString("D3");
                        for (int x = 2; x < 50; x++)
                        {
                            var ns = db.Quotation_Invitations_Import.Where(c => c.QuotationCode == newQICode).FirstOrDefault();
                            if (ns == null) return newQICode;
                            else newQICode = "LPL-I-" + DateTime.Now.ToString("yyMM") + (total + x).ToString("D3");
                        }
                    }
                }

                return newQICode;
            }
            catch (Exception ex)
            {
                error = ex;
                return "";
            }
        }

        public Boolean deleteQuotation(int QuotationID)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    string RequisitionCode = "";
                    Quotation_Invitation_Details qd = db.Quotation_Invitation_Details.Where(q => q.QuotationInvitationID == QuotationID).FirstOrDefault();

                    try
                    {
                        if (qd != null)
                        {
                            RequisitionCode = qd.RequisitionCode;
                            var requisition = db.POReqs.Where(r => r.RequisitionID == RequisitionCode).FirstOrDefault();

                            if (requisition != null)
                            {
                                requisition.IsEmailSent = false;
                                db.SaveChanges();
                            }

                            var requisitionDetails = db.POReqDetails.Where(r => r.RequisitionID == RequisitionCode).ToList();

                            foreach (POReqDetail pd in requisitionDetails)
                            {
                                pd.QuotationInvitationID = null;
                                db.SaveChanges();
                            }
                        }
                    }
                    catch { }

                    //if (qd == null)
                    //{
                    var quotation = db.Quotation_Invitations.Where(q => q.ID == QuotationID).FirstOrDefault();
                    db.Quotation_Invitations.Remove(quotation);
                    db.SaveChanges();
                    return true;
                    //}
                    //else
                    //{
                    //    error = new Exception("Unable to delete quotation. This quotation has quotation details.");
                    //    return false;
                    //}
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public List<QuotationReceiveDetails> getQuotationReceiveDetails(int QuotationID, string QuotationCode, int ReceiveStatus)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var quotationID = new SqlParameter("@QuotationID", QuotationID);
                    var quotationCode = new SqlParameter("@QuotationCode", QuotationCode);
                    var receiveStatus = new SqlParameter("@ReceiveStatus", ReceiveStatus);

                    SupplierRepositories repo = new SupplierRepositories();

                    var data = db.Database.SqlQuery<QuotationReceiveDetails>("getQuotationReceiveDetails @QuotationID, @QuotationCode, @ReceiveStatus", quotationID, quotationCode, receiveStatus).ToList();

                    decimal LowestRate = 0;
                    var qout = data.Where(p => p.ReceivedPrice > 0).OrderBy(p => p.ReceivedPrice).FirstOrDefault();
                    if (qout != null) LowestRate = qout.ReceivedPrice.GetValueOrDefault();

                    foreach (QuotationReceiveDetails details in data)
                    {
                        var purchase = repo.getSupplierPurchaseHistory(details.SupplierCode, details.MaterialCode);

                        if (purchase != null && purchase.Count() > 0)
                        {
                            details.LastPurchaseQuantity = purchase[0].ReceiveQty;
                            details.LastPurchaseRate = purchase[0].Rate;
                            details.LastPurchasedOn = purchase[0].GRNDate;
                        }

                        if (details.ReceivedPrice == LowestRate && LowestRate > 0) details.IsLowestRate = true;
                    }

                    return data;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Quotation_Received saveQuotationReceive(int QuotationInvitationID, string QuotationReceivedOn, string ReceivedById, string Remarks, Boolean IsReceiveCompleted)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    Quotation_Received QR = getQuotationReceive(QuotationInvitationID);

                    if (QR != null) return QR;

                    Quotation_Received Received = new Quotation_Received();

                    Received.QuotationReceivedOn = Convert.ToDateTime(QuotationReceivedOn);
                    Received.ReceivedById = ReceivedById;
                    Received.Remarks = Remarks;
                    Received.IsReceiveComplete = IsReceiveCompleted;
                    Received.CreatedOn = DateTime.Now;

                    db.Quotation_Received.Add(Received);
                    db.SaveChanges();
                    return Received;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean saveVendorQuotationReceive(List<VendorQuotationDetails> Quotations, string Token, string VendorRemarks)
        {
            try
            {
                WebTokenManager token = new WebTokenRepositories().getWebTokenDetails(Token);

                using (InventoryEntities db = new InventoryEntities())
                {
                    Quotation_Invitations qi = db.Quotation_Invitations.Where(q => q.QuotationCode == token.QuotationCode).FirstOrDefault();

                    if (qi == null)
                    {
                        error = new Exception("No quotation invitation found");
                        return false;
                    }

                    int receivedID = 0;

                    Quotation_Received_Details qrd = db.Quotation_Received_Details.Where(q => q.QuotationInvitationID == qi.ID).FirstOrDefault();

                    if (qrd == null)
                    {
                        Quotation_Received Received = new Quotation_Received();

                        Received.QuotationReceivedOn = DateTime.Now;
                        Received.ReceivedById = "0";
                        Received.Remarks = "Generated by vendor";
                        Received.CreatedOn = DateTime.Now;

                        db.Quotation_Received.Add(Received);
                        db.SaveChanges();
                        receivedID = Received.ID;
                    }
                    else
                    {
                        receivedID = qrd.QuotationReceiveID.GetValueOrDefault();
                    }

                    List<Quotation_Invitation_Details> qIDs = db.Quotation_Invitation_Details.Where(q => q.QuotationInvitationID == qi.ID).ToList();

                    foreach (Quotation_Invitation_Details qid in qIDs)
                    {
                        QuotationReceivedDetails newQRD = new QuotationReceivedDetails();

                        VendorQuotationDetails vqd = Quotations.Where(q => q.MaterialCode == qid.MaterialCode && q.RequisitionCode == qid.RequisitionCode).FirstOrDefault();

                        newQRD.RequisitionCode = qid.RequisitionCode;
                        newQRD.MaterialCode = qid.MaterialCode;
                        newQRD.ReceivedQty = vqd.Quantity;
                        newQRD.ReceivedPrice = vqd.Rate;
                        newQRD.SupplierCode = qid.SupplierCode;

                        saveQuotationReceivedDetails(qi.ID, qid.RequisitionCode, newQRD, receivedID, VendorRemarks);
                    }

                    return true;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public Boolean saveQuotationReceivedDetails(int QuotationInvitationID, string RequisitionCode, QuotationReceivedDetails qrDetails, int QuotationReceiveID, string VendorRemarks = "")
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    Quotation_Received_Details qrd = db.Quotation_Received_Details
                            .Where(q => q.QuotationInvitationID == QuotationInvitationID
                                && q.RequisitionCode == RequisitionCode
                                && q.MaterialCode == qrDetails.MaterialCode
                                && q.SupplierCode == qrDetails.SupplierCode).FirstOrDefault();

                    if (qrd == null)
                    {
                        if (qrDetails.ReceivedPrice > 0)
                        {
                            Quotation_Received_Details Details = new Quotation_Received_Details();

                            Details.QuotationInvitationID = QuotationInvitationID;
                            Details.QuotationReceiveID = QuotationReceiveID;
                            Details.RequisitionCode = qrDetails.RequisitionCode;
                            Details.SupplierCode = qrDetails.SupplierCode;
                            Details.MaterialCode = qrDetails.MaterialCode;
                            Details.ReceivedQuantity = qrDetails.ReceivedQty;
                            Details.ReceivedPrice = qrDetails.ReceivedPrice;
                            Details.VendorRemarks = VendorRemarks;

                            Details.CreatedOn = DateTime.Now;
                            Details.UpdatedOn = DateTime.Now;

                            db.Quotation_Received_Details.Add(Details);
                            db.SaveChanges();
                        }
                    }
                    else
                    {
                        if (qrDetails.ReceivedPrice > 0)
                        {
                            qrd.ReceivedQuantity = qrDetails.ReceivedQty;
                            qrd.ReceivedPrice = qrDetails.ReceivedPrice;
                            qrd.UpdatedOn = DateTime.Now;
                        }
                        else
                        {
                            db.Quotation_Received_Details.Remove(qrd);
                        }

                        db.SaveChanges();
                    }

                    return true;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public List<RequisitionItemForCS> getRequisitionItemForCSList()
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.Database.SqlQuery<RequisitionItemForCS>("getRequisitionItemForCS").ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ComparativeStudyNewInternalApprovalMaterialDetails> getComparativeStudyNewInternalApprovalMaterials()
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.Database.SqlQuery<ComparativeStudyNewInternalApprovalMaterialDetails>("getComparativeStudyMaterialDetails").ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<QuotationDetailsForCS> getQuotationDetailsForCS(string QuotationID)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var quotationID = new SqlParameter("@QuotationID", QuotationID);
                    return db.Database.SqlQuery<QuotationDetailsForCS>("getQuotationDetailsForCS @QuotationID", quotationID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<QuotationDetailsForCS> getQuotationMaterialSupplier(string RequisitionCode, string MaterialCode, short ShowPriceOnly)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var requisitionCode = new SqlParameter("@RequisitionCode", RequisitionCode);
                    var materialCode = new SqlParameter("@MaterialCode", MaterialCode);
                    var showPriceOnly = new SqlParameter("@PriceOnly", ShowPriceOnly);

                    var data = db.Database.SqlQuery<QuotationDetailsForCS>("getQuotationMaterialSupplier @RequisitionCode, @MaterialCode, @PriceOnly", requisitionCode, materialCode, showPriceOnly).ToList();

                    // Setting Lowest Bidder
                    if (data != null && ShowPriceOnly == 1)
                    {
                        var lowestBidder = data.Where(s => s.ReceivedPrice > 0).OrderBy(s => s.ReceivedPrice).FirstOrDefault();
                        if (lowestBidder != null) data.FirstOrDefault(s => s.SupplierCode == lowestBidder.SupplierCode).IsLowestBidder = true;
                    }
                    return data;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<QuotationMaterialsForCS> getQuotationMaterialsForCS(string QuotationID)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var quotationID = new SqlParameter("@QuotationID", QuotationID);
                    return db.Database.SqlQuery<QuotationMaterialsForCS>("getQuotationMaterialsForCS @QuotationID", quotationID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public int updateComparativeStudyReview(int CSID, string EmployeeID, string Remarks)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    Comparative_Study Study = db.Comparative_Study.Where(c => c.ID == CSID).FirstOrDefault();

                    Study.ReviewedOn = DateTime.Now;
                    Study.ReviewedByID = EmployeeID;
                    Study.ReviewRemarks = Remarks;
                    Study.IsReviewed = true;

                    db.SaveChanges();
                    return Study.ID;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return 0;
            }
        }

        public bool deleteQuotationReceive(int QuotationID)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    Quotation_Received_Details qrd = db.Quotation_Received_Details.FirstOrDefault(q => q.QuotationInvitationID == QuotationID);

                    if (qrd != null)
                    {
                        Quotation_Received qr = db.Quotation_Received.Where(c => c.ID == qrd.QuotationReceiveID).FirstOrDefault();

                        if (qr != null)
                        {
                            db.Quotation_Received.Remove(qr);
                            db.SaveChanges();
                        }
                    }
                    return true;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public bool rollbackComparativeStudy(int CSID, string Department)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    Comparative_Study CS = db.Comparative_Study.Where(c => c.ID == CSID).FirstOrDefault();

                    // CS Review
                    if (Department == "SCM")
                    {
                        CS.ReviewRemarks = null;
                        CS.IsReviewed = false;
                        CS.ReviewedByID = null;
                        CS.ReviewedOn = null;
                    }

                    // Accounts Approval
                    else if (Department == "ACCOUNTS")
                    {
                        CS.AccountsApprovalRemarks = null;
                        CS.IsAccountsApproved = false;
                        CS.AccountsApprovedByID = null;
                        CS.AccountsApprovedOn = null;
                    }

                    // Marketing GM Approval
                    else if (Department == "MARKETING")
                    {
                        CS.MarketingGMVerifiedRemarks = null;
                        CS.IsMarketingGMVerified = false;
                        CS.MarketingGMVerifiedByID = null;
                        CS.MarketingGMVerifiedOn = null;
                    }

                    // Management Approval
                    else if (Department == "MANAGEMENT")
                    {
                        CS.ManagementApprovalRemarks = null;
                        CS.IsManagementApproved = false;
                        CS.ManagementApprovedById = null;
                        CS.ManagementApprovedOn = null;
                    }

                    db.SaveChanges();
                    return true;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public List<ComparativeStudyReviewedMaterials> getComparativeStudyReviewedMaterials(int AccountsApproveStatus, int MarketingVerificationStatus, int ManagementApproveStatus)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var accountsApproveStatus = new SqlParameter("@AccountsApproveStatus", AccountsApproveStatus);
                    var marketingVerificationStatus = new SqlParameter("@MarketingVerificationStatus", MarketingVerificationStatus);
                    var managementApproveStatus = new SqlParameter("@ManagementApproveStatus", ManagementApproveStatus);

                    return db.Database.SqlQuery<ComparativeStudyReviewedMaterials>("getComparativeStudyReviewedMaterials @AccountsApproveStatus, @MarketingVerificationStatus, @ManagementApproveStatus", accountsApproveStatus, marketingVerificationStatus, managementApproveStatus).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ComparativeStudyDetailsForReview> getComparativeStudyDetailsForReview(string CSCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var cSCode = new SqlParameter("@CSCode", CSCode);

                    return db.Database.SqlQuery<ComparativeStudyDetailsForReview>("getComparativeStudyDetails @CSCode", cSCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ComparativeStudySupplierPriceList> getComparativeStudySupplierPriceList(string CSCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var cSCode = new SqlParameter("@CSCode", CSCode);
                    return db.Database.SqlQuery<ComparativeStudySupplierPriceList>("getComparativeStudySupplierPriceList @CSCode", cSCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public string getQuotationEmailFormat(string EmployeeCode, MaterialSupplierDetails supplier, List<RequisitionDetails> materials, string TemplatePath, string TemplateFilepath, string LastReceiveDate, string QuotationInvitationNumber)
        {
            try
            {
                UserRepositories repo = new UserRepositories();

                string emailContent = "";
                DateTime lastReceiveDate = DateTime.Now.AddDays(7);

                if (!string.IsNullOrEmpty(LastReceiveDate))
                {
                    try
                    {
                        lastReceiveDate = Convert.ToDateTime(LastReceiveDate);
                    }
                    catch { }
                }

                Scripting.readFile(ref emailContent, TemplateFilepath);

                string productDescription = "";
                int index = 1;

                string remarks = "";

                foreach (RequisitionDetails mat in materials)
                {
                    if (mat.SupplierIDList.IndexOf(supplier.SupplierID) > -1)
                    {
                        productDescription += "<tr>";

                        productDescription += "<td style='max-width: 50px; text-align: center'>" + index + "</td>";

                        productDescription += "<td style='max-width: 500px; word-wrap: break-word; text-align: left;'><strong>" + mat.MaterialName + "</strong>";
                        if (!string.IsNullOrEmpty(mat.ShortSpec)) productDescription += "<br/><br/><br/> Specification: " + mat.ShortSpec + "</td>";

                        productDescription += "<td style='max-width: 100px; text-align: center'>" + mat.Qty + "</td>";
                        productDescription += "<td style='max-width: 50px; text-align: center'>" + mat.UOM + "</td>";
                        productDescription += "<td style='max-width: 100px; text-align: center'></td>";
                        productDescription += "<td style='max-width: 100px; text-align: center'>" + lastReceiveDate.ToString("dd MMM yyyy") + "</td>";

                        productDescription += "</tr>";

                        index++;

                        if (!string.IsNullOrEmpty(mat.Remarks) && remarks.IndexOf(mat.Remarks) == -1) remarks += mat.Remarks + "<br/>";

                        if (SentEmailRequisitionIDs.IndexOf(mat.RequisitionID) == -1) SentEmailRequisitionIDs += mat.RequisitionID + ",";
                        if (SentEmailMaterialCodes.IndexOf(mat.MaterialCode) == -1) SentEmailMaterialCodes += mat.MaterialCode + ",";
                    }
                }

                emailContent = emailContent.Replace("[REMARKS]", "Remarks: <br/>" + remarks);

                emailContent = emailContent.Replace("[PRODUCT_DESCRIPTION]", productDescription);
                emailContent = emailContent.Replace("[QUOTATION_DATE]", DateTime.Now.ToString("dd MMM yyyy"));
                emailContent = emailContent.Replace("[QUOTATION_RECEIVE_DATE]", DateTime.Now.AddDays(4).ToString("dd MMM yyyy"));
                emailContent = emailContent.Replace("[QUOTATION_NO]", QuotationInvitationNumber);

                emailContent = emailContent.Replace("[SIGNATURE]", repo.getEmailSignature(EmployeeCode));

                //Scripting.writeFile(ref emailContent, Path.Combine(TemplatePath, "quotationinvitation.html"));
                return emailContent;
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ComparativeStudyMaterialSupplier> getComparativeStudyMaterialSupplier2(string CSCode, string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var materialcode = new SqlParameter("@MaterialCode", MaterialCode);
                    var csID = new SqlParameter("@CSCode", CSCode);

                    return db.Database.SqlQuery<ComparativeStudyMaterialSupplier>("getComparativeStudyMaterialSupplier2 @CSCode, @MaterialCode", csID, materialcode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ComparativeStudyMaterialSupplier> getComparativeStudyMaterialSupplier(int CSID, string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var materialcode = new SqlParameter("@MaterialCode", MaterialCode);
                    var csID = new SqlParameter("@CSID", CSID);

                    return db.Database.SqlQuery<ComparativeStudyMaterialSupplier>("getComparativeStudyMaterialSupplier @CSID, @MaterialCode", csID, materialcode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ComparativeStudyInternalApproval> getComparativeStudyInternalApproval(string DateFrom, string DateTo)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var dateFrom = new SqlParameter("@DateFrom", DateFrom);
                    var dateTo = new SqlParameter("@DateTo", DateTo);

                    var data = db.Database.SqlQuery<ComparativeStudyInternalApproval>("getComparativeStudyInternalApproval @DateFrom, @DateTo", dateFrom, dateTo).ToList();

                    foreach (ComparativeStudyInternalApproval ia in data)
                    {
                        var cslist = getInternalApprovalCSList(ia.ID.GetValueOrDefault());
                        ia.CSList = new List<InternalApprovalCSList>();
                        ia.CSList.AddRange(cslist);
                    }

                    return data;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ComparativeStudyInternalApprovalReport> getComparativeStudyInternalApprovalReport(int InternalApprovalID)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    // Materials
                    var internalApprovalID = new SqlParameter("@InternalApprovalID", InternalApprovalID);
                    var suppliers = db.Database.SqlQuery<ComparativeStudyInternalApprovalSupplier>("getComparativeStudyInternalApprovalSupplier @InternalApprovalID", internalApprovalID).ToList();

                    // Materials
                    var approvalID = new SqlParameter("@InternalApprovalID", InternalApprovalID);
                    var materials = db.Database.SqlQuery<ComparativeStudyInternalApprovalDetails>("getComparativeStudyInternalApprovalDetails @InternalApprovalID", approvalID).ToList();

                    List<ComparativeStudyInternalApprovalReport> report = new List<ComparativeStudyInternalApprovalReport>();

                    foreach (ComparativeStudyInternalApprovalSupplier supplier in suppliers)
                    {
                        ComparativeStudyInternalApprovalReport rpt = new ComparativeStudyInternalApprovalReport();

                        rpt.SupplierCode = supplier.SupplierCode;
                        rpt.SupplierName = supplier.SupplierName;

                        rpt.Materials = new List<ComparativeStudyInternalApprovalMaterial>();

                        var mats = materials.Where(m => m.SupplierCode == supplier.SupplierCode).ToList();

                        foreach (ComparativeStudyInternalApprovalDetails mat in mats)
                        {
                            if (rpt.Materials.Count() > 0 && rpt.Materials.Where(a => a.MaterialCode == mat.MaterialCode).FirstOrDefault() != null) continue;

                            ComparativeStudyInternalApprovalMaterial spMat = new ComparativeStudyInternalApprovalMaterial();

                            spMat.MaterialCode = mat.MaterialCode;
                            spMat.MaterialName = mat.MaterialName;
                            spMat.Quantity = mat.Quantity;
                            spMat.Price = mat.Price;

                            rpt.Materials.Add(spMat);
                        }

                        report.Add(rpt);
                    }

                    return report;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<Quotation_Invitations> getCSQuotations(int CSID)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var csID = new SqlParameter("@CSID", CSID);
                    return db.Database.SqlQuery<Quotation_Invitations>("getCSQuotations @CSID", csID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<QuotationByToken> getQuotationDetailsByToken(string Token)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var token = new SqlParameter("@Token", Token);
                    return db.Database.SqlQuery<QuotationByToken>("getQuotationByToken @Token", token).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public string generateNewWebToken(string SupplierCode, string LastReceiveDate, string QuotationInvitationNumber)
        {
            try
            {
                WebTokenRepositories repo = new WebTokenRepositories();

                WebTokenManager newToken = new WebTokenManager();

                DateTime lastReceiveDate = DateTime.Now;

                if (!string.IsNullOrEmpty(LastReceiveDate))
                {
                    try
                    {
                        lastReceiveDate = Convert.ToDateTime(LastReceiveDate);
                    }
                    catch { }
                }

                newToken.QuotationCode = QuotationInvitationNumber;
                newToken.ExpiredOn = lastReceiveDate;
                newToken.SupplierCode = SupplierCode;

                return repo.generateNewWebToken(newToken);
            }
            catch (Exception ex)
            {
                error = ex;
                return "";
            }
        }

        public List<InternalApprovalCSList> getInternalApprovalCSList(int InternalApprovalID)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var cscode = new SqlParameter("@InternalApprovalID", InternalApprovalID);
                    return db.Database.SqlQuery<InternalApprovalCSList>("getInternalApprovalCSList @InternalApprovalID", cscode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ComparativeStudyLocalQuotation> getComparativeStudyLocalQuotation(string RequisitionCode, string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var requisitionCode = new SqlParameter("@RequisitionCode", RequisitionCode);
                    var materialCode = new SqlParameter("@MaterialCode", MaterialCode);

                    var data = db.Database.SqlQuery<ComparativeStudyLocalQuotation>("getComparativeStudyLocalQuotation @RequisitionCode, @MaterialCode", requisitionCode, materialCode).ToList();

                    // Setting Lowest Bidder
                    if (data != null)
                    {
                        var lowestBidder = data.OrderBy(l => l.OfferedRate).FirstOrDefault();
                        if (lowestBidder != null) data.Where(s => s.SupplierCode == lowestBidder.SupplierCode).FirstOrDefault().IsLowestBidder = true;
                    }

                    return data;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean cancelQuotation(CommonDataEntryClass Data)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    int QuotationInvitationID = 0;

                    Quotation_Invitations quot = db.Quotation_Invitations.FirstOrDefault(c => c.QuotationCode == Data.Code);
                    QuotationInvitationID = quot.ID;

                    quot.IsCanceled = true;
                    quot.CanceledOn = DateTime.Now;
                    quot.CanceledBy = Data.EmployeeCode;
                    quot.ReasonToCanceled = Data.Remarks;

                    Quotation_Received_Details qrd = db.Quotation_Received_Details.FirstOrDefault(q => q.QuotationInvitationID == QuotationInvitationID);

                    if (qrd != null)
                    {
                        int QuotationReceiveID = qrd.QuotationReceiveID.GetValueOrDefault();

                        Quotation_Received quotr = db.Quotation_Received.FirstOrDefault(q => q.ID == QuotationReceiveID);

                        quotr.IsCanceled = true;
                        quotr.CanceledOn = DateTime.Now;
                        quotr.CanceledBy = Data.EmployeeCode;
                        quotr.ReasonToCanceled = Data.Remarks;
                    }

                    db.SaveChanges();

                    return true;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public Boolean isReceiveCompleted(List<QuotationReceivedDetails> QuotationDetails)
        {
            try
            {
                foreach (QuotationReceivedDetails item in QuotationDetails)
                {
                    if (item.ReceivedPrice == null || item.ReceivedPrice == 0)
                    {
                        return false;
                    }
                }
                return true;
            }
            catch { return false; }
        }

        public List<Quotation_Received_Details> getQuotationReceiveDetails(int QuotationID)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.Quotation_Received_Details.Where(q => q.QuotationInvitationID == QuotationID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Quotation_Invitations getQuotation(string QuotationCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.Quotation_Invitations.FirstOrDefault(q => q.QuotationCode == QuotationCode);
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Quotation_Received getQuotationReceive(string QuotationCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    return (from qr in db.Quotation_Received
                            join qrd in db.Quotation_Received_Details on qr.ID equals qrd.QuotationReceiveID
                            join qi in db.Quotation_Invitations on qrd.QuotationInvitationID equals qi.ID
                            where qi.QuotationCode == QuotationCode
                            select qr).FirstOrDefault();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Quotation_Received getQuotationReceive(int QuotationInvitationID)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;
                    return (from qr in db.Quotation_Received
                            join qrd in db.Quotation_Received_Details on qr.ID equals qrd.QuotationReceiveID
                            join qi in db.Quotation_Invitations on qrd.QuotationInvitationID equals qi.ID
                            where qi.ID == QuotationInvitationID
                            select qr).FirstOrDefault();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }
    }
}