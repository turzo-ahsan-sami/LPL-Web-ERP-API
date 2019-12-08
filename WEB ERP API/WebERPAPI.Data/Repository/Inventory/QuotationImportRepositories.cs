using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.DTO.Inventory.Quotation;
using WebERPAPI.DTO.Inventory.Requisitions;
using WebERPAPI.Data.Models.PROCESSERVER;

namespace WebERPAPI.Data.Repository.Inventory
{
    public class QuotationImportRepositories
    {
        public Exception error = new Exception();

        public string SentEmailRequisitionIDs = "";
        public string EmailSubject = "Quotation Invitation";

        public List<QuotationsImport> getQuotationImportPending(int ReceiveStatus)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var receiveStatus = new SqlParameter("@ReceiveStatus", ReceiveStatus);
                    return db.Database.SqlQuery<QuotationsImport>("getQuotationsImport @ReceiveStatus", receiveStatus).ToList();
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
                    var quotationCode = new SqlParameter("@QuotationCode", QuotationCode);
                    return db.Database.SqlQuery<QuotationMaterialList>("getQuotationImportMaterialList  @QuotationCode", quotationCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public object getQuotationReceiveDetails(string QuotationCode, string RequisitionCode, string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var quotationCode = new SqlParameter("@QuotationCode", QuotationCode);
                    var requisitionCode = new SqlParameter("@RequisitionCode", RequisitionCode);
                    var materialCode = new SqlParameter("@MaterialCode", MaterialCode);

                    SupplierRepositories repo = new SupplierRepositories();

                    List<QuotationImportReceiveDetails> SupplierDetails = db.Database.SqlQuery<QuotationImportReceiveDetails>("getQuotationImportReceiveDetails @QuotationCode, @RequisitionCode, @MaterialCode", quotationCode, requisitionCode, materialCode).ToList();

                    decimal LowestRate = 0;
                    var qout = SupplierDetails.Where(p => p.OfferedQuantity > 0).OrderBy(p => p.OfferedQuantity).FirstOrDefault();
                    if (qout != null) LowestRate = qout.OfferedFOBRate.GetValueOrDefault();

                    var PurchaseHistory = new MaterialRepositories().getMaterialImportPurchaseHistory(MaterialCode);

                    return new { SupplierDetails, PurchaseHistory };
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Quotation_Received_Import saveQuotationReceive(int QuotationInvitationID, string ReceivedById, string Remarks, Boolean IsReceiveComplete)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    // Getting existing quotation receive
                    db.Configuration.LazyLoadingEnabled = false;

                    Quotation_Received_Import QR = getQuotationReceive(QuotationInvitationID);

                    if (QR == null)
                    {
                        Quotation_Received_Import Received = new Quotation_Received_Import();

                        Received.QuotationReceivedOn = DateTime.Now;
                        Received.ReceivedById = ReceivedById;
                        Received.Remarks = Remarks;
                        Received.IsReceiveComplete = IsReceiveComplete;
                        Received.CreatedOn = DateTime.Now;

                        db.Quotation_Received_Import.Add(Received);

                        db.SaveChanges();
                        return Received;
                    }
                    else
                    {
                        var quotation = db.Quotation_Received_Import.FirstOrDefault(q => q.ID == QR.ID);
                        if (quotation != null)
                        {
                            quotation.IsReceiveComplete = IsReceiveComplete;
                            quotation.Remarks = Remarks;
                            //QR.up = DateTime.Now;
                            db.SaveChanges();
                        }
                        return QR;
                    }
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean saveQuotationReceivedDetails(int QuotationInvitationID, string RequisitionCode, QuotationImportReceivedDetails qrDetails, int QuotationReceiveID, string VendorRemarks = "")
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    Quotation_Received_Import_Details qrd = db.Quotation_Received_Import_Details
                            .Where(q => q.QuotationInvitationID == QuotationInvitationID
                                && q.RequisitionCode == RequisitionCode
                                && q.MaterialCode == qrDetails.MaterialCode
                                && q.IndentorCode == qrDetails.IndentorCode
                                && q.SupplierCode == qrDetails.SupplierCode
                                && q.ManufacturerCode == qrDetails.ManufacturerCode
                                ).FirstOrDefault();

                    if (string.IsNullOrEmpty(qrDetails.ModeOfShipment)) qrDetails.ModeOfShipment = "Road";

                    if (qrd == null)
                    {
                        if (qrDetails.OfferedFOBRate > 0 || qrDetails.OfferedCPTRate > 0)
                        {
                            Quotation_Received_Import_Details Details = new Quotation_Received_Import_Details();

                            Details.QuotationInvitationID = QuotationInvitationID;
                            Details.QuotationReceiveID = QuotationReceiveID;
                            Details.RequisitionCode = qrDetails.RequisitionCode;

                            Details.IndentorCode = qrDetails.IndentorCode;
                            Details.SupplierCode = qrDetails.SupplierCode;
                            Details.ManufacturerCode = qrDetails.ManufacturerCode;

                            Details.MaterialCode = qrDetails.MaterialCode;
                            Details.Quantity = qrDetails.Quantity;
                            Details.FOBRate = qrDetails.OfferedFOBRate;
                            Details.CPTRate = qrDetails.OfferedCPTRate;
                            Details.VendorRemarks = VendorRemarks;

                            Details.ModeOfShipment = qrDetails.ModeOfShipment;
                            Details.CurrencyID = qrDetails.CurrencyID;
                            Details.CurrencyConversionRate = qrDetails.CurrencyConversionRate;

                            Details.Remarks = qrDetails.Remarks;
                            Details.PackagingInfo = qrDetails.PackagingInfo;

                            Details.CreatedOn = DateTime.Now;
                            Details.UpdatedOn = DateTime.Now;

                            db.Quotation_Received_Import_Details.Add(Details);
                            db.SaveChanges();

                            // When newly added indentor
                            checkAndCreateQuotationInvitationDetails(QuotationInvitationID, qrDetails);
                        }
                    }
                    else
                    {
                        if (qrDetails.OfferedFOBRate > 0 || qrDetails.OfferedCPTRate > 0)
                        {
                            qrd.Quantity = qrDetails.Quantity;
                            qrd.FOBRate = qrDetails.OfferedFOBRate;
                            qrd.CPTRate = qrDetails.OfferedCPTRate;
                            qrd.Remarks = qrDetails.Remarks;
                            qrd.PackagingInfo = qrDetails.PackagingInfo;

                            qrd.ModeOfShipment = qrDetails.ModeOfShipment;
                            qrd.CurrencyID = qrDetails.CurrencyID;
                            qrd.CurrencyConversionRate = qrDetails.CurrencyConversionRate;

                            qrd.UpdatedOn = DateTime.Now;
                        }
                        else
                        {
                            db.Quotation_Received_Import_Details.Remove(qrd);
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

        public Boolean checkAndCreateQuotationInvitationDetails(int QuotationInvitationID, QuotationImportReceivedDetails Data)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var QuotationDetails = db.Quotation_Invitation_Import_Details.FirstOrDefault(
                        q => q.RequisitionCode == Data.RequisitionCode
                        && q.MaterialCode == Data.MaterialCode
                        && q.IndentorCode == Data.IndentorCode
                        && q.SupplierCode == Data.SupplierCode
                        && q.ManufacturerCode == Data.ManufacturerCode);

                    if (QuotationDetails == null)
                    {
                        Quotation_Invitation_Import_Details qd = new Quotation_Invitation_Import_Details();

                        qd.QuotationInvitationID = QuotationInvitationID;
                        qd.RequisitionCode = Data.RequisitionCode;
                        qd.MaterialCode = Data.MaterialCode;
                        qd.IndentorCode = Data.IndentorCode;
                        qd.SupplierCode = Data.SupplierCode;
                        qd.ManufacturerCode = Data.ManufacturerCode;

                        qd.CreatedOn = DateTime.Now;
                        qd.Remarks = "Added new indentor";

                        db.Quotation_Invitation_Import_Details.Add(qd);
                        db.SaveChanges();

                        return true;
                    }
                }

                return false;
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public List<QuotationMaterialsForCS> getQuotationMaterialsForCS(int QuotationID, string RequisitionCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var quotationID = new SqlParameter("@QuotationID", QuotationID);
                    var requisitionCode = new SqlParameter("@RequisitionCode", RequisitionCode);

                    return db.Database.SqlQuery<QuotationMaterialsForCS>("getQuotationImportMaterialsForCS @QuotationID, @RequisitionCode", quotationID, requisitionCode).ToList();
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

                    return db.Database.SqlQuery<QuotationDetailsForCS>("getQuotationImportMaterialSupplier @RequisitionCode, @MaterialCode, @PriceOnly", requisitionCode, materialCode, showPriceOnly).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ComparativeStudyImportQuotation> getComparativeStudyImportQuotation(string RequisitionCode, string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var requisitionCode = new SqlParameter("@RequisitionCode", RequisitionCode);
                    var materialCode = new SqlParameter("@MaterialCode", MaterialCode);

                    return db.Database.SqlQuery<ComparativeStudyImportQuotation>("getComparativeStudyImportQuotation @RequisitionCode, @MaterialCode", requisitionCode, materialCode).ToList();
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

                    Quotation_Invitations_Import quot = db.Quotation_Invitations_Import.FirstOrDefault(c => c.QuotationCode == Data.Code);
                    QuotationInvitationID = quot.ID;

                    quot.IsCanceled = true;
                    quot.CanceledOn = DateTime.Now;
                    quot.CanceledBy = Data.EmployeeCode;
                    quot.ReasonToCanceled = Data.Remarks;

                    Quotation_Received_Import_Details qrd = db.Quotation_Received_Import_Details.FirstOrDefault(q => q.QuotationInvitationID == QuotationInvitationID);
                    if (qrd != null)
                    {
                        int QuotationReceiveID = qrd.QuotationReceiveID.GetValueOrDefault();

                        Quotation_Received_Import quotr = db.Quotation_Received_Import.FirstOrDefault(q => q.ID == QuotationReceiveID);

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

        // IMPORT

        public Quotation_Invitations_Import saveQuotationInvitationImport(string SentByID, string TermAndCondition, string MandatoryCheckList, string QuotationInvitationNumber, string SupplierID, string Remarks)
        {
            try
            {
                Quotation_Invitations_Import quotation = new Quotation_Invitations_Import();

                using (InventoryEntities db = new InventoryEntities())
                {
                    //quotation.SupplierID = SupplierID;
                    quotation.QuotationCode = QuotationInvitationNumber;
                    quotation.TermAndCondition = TermAndCondition;
                    quotation.MandatoryCheckList = MandatoryCheckList;
                    quotation.SentByID = SentByID;
                    quotation.CreatedOn = DateTime.Now;

                    quotation.Remarks = Remarks;

                    db.Quotation_Invitations_Import.Add(quotation);
                    db.SaveChanges();
                }

                return quotation;
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean saveQuotationInvitationDetailsImport(int QuotationInvitationID, string IndentorCode, string SupplierCode, string ManufacturerCode, string RequisitionID, string MaterialCode, string ModeOfShipment, Boolean FOB, Boolean CPT, DateTime LastReceiveDate)
        {
            try
            {
                if (string.IsNullOrEmpty(ModeOfShipment)) ModeOfShipment = "Road";

                using (InventoryEntities db = new InventoryEntities())
                {
                    Quotation_Invitation_Import_Details qid = db.Quotation_Invitation_Import_Details.Where(q => q.QuotationInvitationID == QuotationInvitationID &&
                        q.IndentorCode == IndentorCode &&
                        q.MaterialCode == MaterialCode &&
                        q.RequisitionCode == RequisitionID).FirstOrDefault();

                    // Save if not exists
                    if (qid == null)
                    {
                        Quotation_Invitation_Import_Details details = new Quotation_Invitation_Import_Details();

                        details.IndentorCode = IndentorCode;
                        details.SupplierCode = SupplierCode;
                        details.ManufacturerCode = ManufacturerCode;

                        details.RequisitionCode = RequisitionID;
                        details.QuotationInvitationID = QuotationInvitationID;
                        details.MaterialCode = MaterialCode;
                        details.CreatedOn = DateTime.Now;
                        details.LastDateOfQuotationSubmission = LastReceiveDate;

                        details.ModeOfShipment = ModeOfShipment;

                        details.InviteFOBRate = FOB;
                        details.InviteCPTRate = CPT;

                        db.Quotation_Invitation_Import_Details.Add(details);
                        db.SaveChanges();

                        //setQuotationCodeForRequisitionImport(QuotationInvitationID, SupplierID, RequisitionID, MaterialCode);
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

        public string getEmailFormatImport(EmailSupplierDetails Details, List<RequisitionAndMaterial> materials, string TemplatePath, string TemplateFilepath, string LastReceiveDate, string QuotationInvitationNumber, string Token, Boolean FOB, Boolean CPT, string Remarks)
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

                string productDescription = "", MaterialGrade = "", MoS = "", DeliveryMode = "";
                int index = 1;

                string remarks = "", subject = "Quotation Invitation : ";

                foreach (RequisitionAndMaterial material in materials)
                {
                    MaterialGrade = DeliveryMode = MoS = "";

                    Material mat = mRepo.getMaterialDetails(material.MaterialCode);

                    var MaterialRequisition = rRepo.getMaterialRequisitionDetails(material.RequisitionID, material.MaterialCode);

                    productDescription += "<tr>";

                    productDescription += "<td style='max-width: 50px; text-align: center'>" + index + "</td>";
                    productDescription += "<td style='max-width: 100px; text-align: center'>" + material.RequisitionID + "</td>";

                    if (string.IsNullOrEmpty(MaterialRequisition.MaterialGrade)) MaterialGrade = mat.MaterialGrade;
                    else MaterialGrade = MaterialRequisition.MaterialGrade;

                    productDescription += "<td style='max-width: 500px; word-wrap: break-word; text-align: left;'><strong>" + mat.MaterialName + "</strong>";

                    if (!string.IsNullOrEmpty(MaterialGrade)) productDescription += "<br/><strong>Grade: " + MaterialGrade + "</strong>";
                    if (!string.IsNullOrEmpty(MaterialRequisition.VersionNo)) productDescription += "<br/><strong>Version: " + MaterialRequisition.VersionNo + "</strong>";
                    if (!string.IsNullOrEmpty(mat.ShortSpec)) productDescription += "<br/><br/><br/> Specification: " + mat.ShortSpec;

                    if (string.IsNullOrEmpty(material.ModeOfShipment)) MoS = mat.DefaultModeofShip.Replace("By ", "");
                    else MoS = material.ModeOfShipment;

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
                    if (FOB) DeliveryMode = "FOB, ";
                    if (CPT) DeliveryMode += "CPT";

                    productDescription += "<td style='max-width: 50px; text-align: center'>" + MoS + "</td>";
                    productDescription += "<td style='max-width: 100px; text-align: center'>" + material.Quantity + mat.UOM + "</td>";
                    productDescription += "<td style='max-width: 100px; text-align: center'>" + DeliveryMode + "</td>";
                    //productDescription += "<td style='max-width: 100px; text-align: center'>" + MaterialRequisition.DeliveryDate.ToString("dd MMM yyyy") + "</td>";

                    productDescription += "</tr>";

                    index++;

                    if (SentEmailRequisitionIDs.IndexOf(material.RequisitionID) == -1) SentEmailRequisitionIDs += material.RequisitionID + ",";
                }

                EmailSubject = Library.TextConvert.ShortSubject(Scripting.removeLastComma(subject));

                //emailContent = emailContent.Replace("[REMARKS]", "Remarks: <br/>" + remarks);

                //emailContent = emailContent.Replace("[TOKEN_LINK]", "https://www.lplmis.com/#/vendor/quotation/entry?Token=" + Token);

                emailContent = emailContent.Replace("[PRODUCT_DESCRIPTION]", productDescription);
                emailContent = emailContent.Replace("[TERMS_CONDITION]", Details.TermsAndCondition);
                emailContent = emailContent.Replace("[REMARKS]", Remarks);
                emailContent = emailContent.Replace("[CHECK_LIST]", Details.MandatoryCheckList);

                emailContent = emailContent.Replace("[QUOTATION_DATE]", DateTime.Now.ToString("dd MMM yyyy"));
                emailContent = emailContent.Replace("[QUOTATION_RECEIVE_DATE]", lastReceiveDate.ToString("dd MMM yyyy"));
                emailContent = emailContent.Replace("[QUOTATION_NO]", QuotationInvitationNumber);

                emailContent = emailContent.Replace("[SIGNATURE]", repo.getEmailSignature(Details.EmployeeID));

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

        public Quotation_Invitations_Import getQuotation(string QuotationCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.Quotation_Invitations_Import.FirstOrDefault(q => q.QuotationCode == QuotationCode);
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<Quotation_Received_Import_Details> getQuotationReceiveDetails(int QuotationID)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.Quotation_Received_Import_Details.Where(q => q.QuotationInvitationID == QuotationID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Quotation_Received_Import getQuotationReceive(string QuotationCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    return (from qr in db.Quotation_Received_Import
                            join qrd in db.Quotation_Received_Import_Details on qr.ID equals qrd.QuotationReceiveID
                            join qi in db.Quotation_Invitations_Import on qrd.QuotationInvitationID equals qi.ID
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

        public Quotation_Received_Import getQuotationReceive(int QuotationInvitationID)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    return (from qr in db.Quotation_Received_Import
                            join qrd in db.Quotation_Received_Import_Details on qr.ID equals qrd.QuotationReceiveID
                            join qi in db.Quotation_Invitations_Import on qrd.QuotationInvitationID equals qi.ID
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

        public bool deleteQuotationReceive(int QuotationID)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    Quotation_Received_Import_Details qrd = db.Quotation_Received_Import_Details.FirstOrDefault(q => q.QuotationInvitationID == QuotationID);

                    if (qrd != null)
                    {
                        Quotation_Received_Import qr = db.Quotation_Received_Import.Where(c => c.ID == qrd.QuotationReceiveID).FirstOrDefault();
                        if (qr != null)
                        {
                            db.Quotation_Received_Import.Remove(qr);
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

        public Quotation_Invitations_Import cancelQuotationInvitation(string RequisitionCode, string EmployeeCode, string ReasonToCancel)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    // Getting existing quotation receive
                    db.Configuration.LazyLoadingEnabled = false;

                    var qrd = db.Quotation_Invitation_Import_Details.Where(r => r.RequisitionCode == RequisitionCode).OrderByDescending(r => r.CreatedOn).FirstOrDefault();

                    if (qrd != null)
                    {
                        var quot = db.Quotation_Invitations_Import.FirstOrDefault(r => r.ID == qrd.QuotationInvitationID);
                        if (quot != null)
                        {
                            quot.IsCanceled = true;
                            quot.CanceledBy = EmployeeCode;
                            quot.ReasonToCanceled = ReasonToCancel;
                            quot.CanceledOn = DateTime.Now;

                            db.SaveChanges();

                            return quot;
                        }
                    }
                }

                return null;
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Quotation_Received_Import cancelQuotationReceive(string RequisitionCode, string EmployeeCode, string ReasonToCancel)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    // Getting existing quotation receive
                    db.Configuration.LazyLoadingEnabled = false;

                    var qrd = db.Quotation_Received_Import_Details.Where(r => r.RequisitionCode == RequisitionCode).OrderByDescending(r => r.CreatedOn).FirstOrDefault();

                    if (qrd != null)
                    {
                        var quot = db.Quotation_Received_Import.FirstOrDefault(r => r.ID == qrd.QuotationReceiveID);
                        if (quot != null)
                        {
                            quot.IsCanceled = true;
                            quot.CanceledBy = EmployeeCode;
                            quot.ReasonToCanceled = ReasonToCancel;
                            quot.CanceledOn = DateTime.Now;

                            db.SaveChanges();

                            return quot;
                        }
                    }
                }

                return null;
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }
    }
}