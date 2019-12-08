using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.DTO.Inventory.Material;
using WebERPAPI.DTO.Inventory.Quotation;
using WebERPAPI.Data.Models.PROCESSERVER;

namespace WebERPAPI.Data.Repository.Inventory.ComparativeStudy
{
    public class ComparativeStudyImportRepositories
    {
        public Exception error = new Exception();
        public ActivityData data = new ActivityData();

        public Comparative_Study_Import saveComparativeStudy(string EmployeeID, string Remarks)
        {
            try
            {
                string CSCode = getNewCSCode();
                data.ModuleCode = CSCode;
                data.EmployeeCode = EmployeeID;

                using (InventoryEntities db = new InventoryEntities())
                {
                    Comparative_Study_Import CS = new Comparative_Study_Import();

                    CS.CSCode = CSCode;
                    CS.CreatedOn = DateTime.Now;
                    CS.CreatedByID = EmployeeID;
                    CS.Remarks = Remarks;
                    CS.IsAccountsApproved = false;
                    CS.IsManagementApproved = false;
                    CS.IsReviewed = false;

                    db.Comparative_Study_Import.Add(CS);
                    db.SaveChanges();

                    return CS;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<Comparative_Study_Import_Details> getComparativeStudyByCSID(int CSID)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.Comparative_Study_Import_Details.Where(c => c.CSID == CSID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean saveComparativeStudyDetails(int CSID, ComparativeStudyImportDetails newCSD, string EmployeeID, Boolean IsReviewed)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    Comparative_Study_Import_Details csd = getComparativeStudyDetails(newCSD.RequisitionCode, newCSD.MaterialCode, newCSD.IndentorCode, newCSD.SupplierCode, newCSD.ManufacturerCode);

                    // Checking CS is Canceled
                    if (csd != null)
                    {
                        Comparative_Study_Import cs = db.Comparative_Study_Import.FirstOrDefault(c => c.ID == csd.CSID && c.IsCanceled == true);
                        if (cs != null) csd = null;
                    }

                    if (csd == null || IsReviewed == true)
                    {
                        Comparative_Study_Import_Details Details = new Comparative_Study_Import_Details();

                        Details.CSID = CSID;

                        Details.RequisitionCode = newCSD.RequisitionCode;
                        Details.MaterialCode = newCSD.MaterialCode;

                        Details.IndentorCode = newCSD.IndentorCode;
                        Details.SupplierCode = newCSD.SupplierCode;
                        Details.ManufacturerCode = newCSD.ManufacturerCode;

                        Details.Quantity = newCSD.Quantity;
                        Details.Rate = newCSD.Rate;
                        Details.CurrencyConversionRate = newCSD.CurrencyConversionRate;
                        Details.DeliveryMode = newCSD.DeliveryMode;
                        Details.IsActive = true;

                        Details.CurrencyID = newCSD.CurrencyID;
                        Details.ModeOfShipment = newCSD.ModeOfShipment;

                        Details.Remarks = newCSD.Remarks;
                        Details.CreatedByID = EmployeeID;
                        Details.CreatedOn = DateTime.Now;

                        db.Comparative_Study_Import_Details.Add(Details);
                        db.SaveChanges();
                    }
                    else
                    {
                        csd.IndentorCode = newCSD.IndentorCode;
                        csd.SupplierCode = newCSD.SupplierCode;
                        csd.ManufacturerCode = newCSD.ManufacturerCode;

                        csd.Quantity = newCSD.Quantity;
                        csd.Rate = newCSD.Rate;
                        csd.CurrencyConversionRate = newCSD.CurrencyConversionRate;
                        csd.DeliveryMode = newCSD.DeliveryMode;
                        csd.IsActive = true;

                        csd.CurrencyID = newCSD.CurrencyID;
                        csd.ModeOfShipment = newCSD.ModeOfShipment;

                        csd.Remarks = newCSD.Remarks;
                        csd.UpdatedOn = DateTime.Now;
                        csd.UpdatedByID = EmployeeID;

                        db.SaveChanges();
                    }

                    updateQuotationReceive(newCSD);

                    return true;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public Comparative_Study_Import_Details getComparativeStudyDetails(string RequisitionCode, string MaterialCode, string IndentorCode, string SupplierCode, string ManufacturerCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    //Comparative_Study_Import_Details csd = db.Comparative_Study_Import_Details.Where(c => c.RequisitionCode == RequisitionCode &&
                    //        c.MaterialCode == MaterialCode &&
                    //        c.IndentorCode == IndentorCode &&
                    //        c.SupplierCode == SupplierCode &&
                    //        c.ManufacturerCode == ManufacturerCode).FirstOrDefault();

                    Comparative_Study_Import_Details CSD = (from csd in db.Comparative_Study_Import_Details
                                                            join cs in db.Comparative_Study_Import on csd.CSID equals cs.ID
                                                            where csd.RequisitionCode == RequisitionCode &&
                                                                csd.MaterialCode == MaterialCode &&
                                                                csd.IndentorCode == IndentorCode &&
                                                                csd.SupplierCode == SupplierCode &&
                                                                csd.ManufacturerCode == ManufacturerCode
                                                                && (cs.IsCanceled == null || cs.IsCanceled == false)
                                                                && (csd.IsActive == true)
                                                            select csd).FirstOrDefault<Comparative_Study_Import_Details>();

                    return CSD;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean updateQuotationReceive(ComparativeStudyImportDetails cs)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var quotation = db.Quotation_Received_Import_Details.FirstOrDefault(q =>
                        q.RequisitionCode == cs.RequisitionCode &&
                        q.MaterialCode == cs.MaterialCode &&
                        q.IndentorCode == cs.IndentorCode &&
                        q.SupplierCode == cs.SupplierCode &&
                        q.ManufacturerCode == cs.ManufacturerCode);

                    if (quotation == null)
                    {
                        Quotation_Received_Import_Details newQuot = new Quotation_Received_Import_Details();

                        var qtd = db.Quotation_Received_Import_Details.FirstOrDefault(q =>
                                q.RequisitionCode == cs.RequisitionCode &&
                                q.MaterialCode == cs.MaterialCode);

                        if (qtd != null)
                        {
                            newQuot.QuotationInvitationID = qtd.QuotationInvitationID;
                            newQuot.QuotationReceiveID = qtd.QuotationReceiveID;

                            newQuot.RequisitionCode = cs.RequisitionCode;
                            newQuot.MaterialCode = cs.MaterialCode;

                            newQuot.IndentorCode = cs.IndentorCode;
                            newQuot.SupplierCode = cs.SupplierCode;
                            newQuot.ManufacturerCode = cs.ManufacturerCode;

                            if (cs.DeliveryMode == "FOB") newQuot.FOBRate = cs.Rate;
                            else newQuot.CPTRate = cs.Rate;

                            newQuot.ModeOfShipment = cs.ModeOfShipment;
                            newQuot.CurrencyID = cs.CurrencyID;
                            newQuot.CurrencyConversionRate = cs.CurrencyConversionRate;

                            db.Quotation_Received_Import_Details.Add(newQuot);

                            db.SaveChanges();
                        }
                    }
                    else
                    {
                        if (cs.DeliveryMode == "FOB") quotation.FOBRate = cs.Rate;
                        else quotation.CPTRate = cs.Rate;

                        db.SaveChanges();
                    }

                    return true;
                }
            }
            catch { return false; }
        }

        public string getNewCSCode()
        {
            try
            {
                int total = 0;
                string newCSCode = "";
                using (InventoryEntities db = new InventoryEntities())
                {
                    DateTime firstDate = DateTime.Now.AddDays(-(DateTime.Now.Day - 1));
                    total = db.Comparative_Study_Import.Where(c => c.CreatedOn >= firstDate).Count();

                    newCSCode = "CS-I-" + DateTime.Now.ToString("yyMM") + (total + 1).ToString("D3");

                    for (int x = 2; x < 1500; x++)
                    {
                        var ns = db.Comparative_Study_Import.Where(c => c.CSCode == newCSCode).FirstOrDefault();
                        if (ns == null) return newCSCode;
                        else newCSCode = "CS-I-" + DateTime.Now.ToString("yyMM") + (total + x).ToString("D3");
                    }
                }

                return newCSCode;
            }
            catch { return "DEFAULT"; }
        }

        public List<ComparativeStudyImportDTO> getComparativeStudyImport(string DepartmentCode, string CSCode = "0")
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var cSCode = new SqlParameter("@CSCode", CSCode);
                    var departmentcode = new SqlParameter("@DepartmentCode", DepartmentCode);

                    return db.Database.SqlQuery<ComparativeStudyImportDTO>("getComparativeStudyImport @CSCode, @DepartmentCode", cSCode, departmentcode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public object getComparativeStudyReport(string CSCode)
        {
            try
            {
                QuotationImportRepositories repo = new QuotationImportRepositories();

                using (InventoryEntities db = new InventoryEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;
                    List<ComparativeStudyImportSummary> CS = getComparativeStudyImportSummary(CSCode);
                    //var CSDetails = db.co

                    List<ComparativeStudyImportDTO> CSMaterials = getComparativeStudyImport(CSApprovalStep.ManagementApproval, CSCode);

                    string MaterialCodes = "";
                    string RequisitionCode = "";
                    string MaterialCode = "";

                    List<ComparativeStudyImportReport> Materials = new List<ComparativeStudyImportReport>();

                    foreach (ComparativeStudyImportDTO mat in CSMaterials)
                    {
                        if (MaterialCodes.IndexOf(mat.MaterialCode) > -1) continue;
                        MaterialCodes += mat.MaterialCode + ", ";

                        ComparativeStudyImportReport rpt = new ComparativeStudyImportReport();
                        RequisitionCode = mat.RequisitionCode;
                        MaterialCode = mat.MaterialCode;

                        rpt.MaterialCode = mat.MaterialCode;
                        rpt.MaterialName = mat.MaterialName;
                        rpt.MaterialGrade = mat.MaterialGrade;
                        rpt.Reference = mat.Reference;
                        rpt.RequisitionCode = mat.RequisitionCode;

                        rpt.IndentorCode = mat.IndentorCode;
                        rpt.IndentorName = mat.IndentorName;
                        rpt.SupplierCode = mat.SupplierCode;
                        rpt.ManufacturerCode = mat.ManufacturerCode;

                        rpt.Quantity = mat.Quantity;
                        rpt.Rate = mat.Rate;
                        rpt.CurrencyConversionRate = mat.CurrencyConversionRate;
                        rpt.CurrencyName = mat.CurrencyName;
                        rpt.DeliveryMode = mat.DeliveryMode;

                        List<ComparativeStudyImportQuotation> Quotations = repo.getComparativeStudyImportQuotation(mat.RequisitionCode, mat.MaterialCode);

                        // Set selected
                        foreach (ComparativeStudyImportQuotation quotation in Quotations)
                        {
                            if (quotation.IndentorCode == mat.IndentorCode && quotation.SupplierCode == mat.SupplierCode && quotation.ManufacturerCode == mat.ManufacturerCode)
                            {
                                quotation.IsSelected = true;
                            }
                        }

                        if (Quotations != null && Quotations.Count() > 0)
                        {
                            rpt.QuotationDetails = new List<ComparativeStudyImportQuotation>();
                            rpt.QuotationDetails.AddRange(Quotations);
                        }

                        rpt.LCS = new List<LCIDs>();
                        rpt.LCS.AddRange(getLCID(rpt.RequisitionCode, rpt.MaterialCode));

                        Materials.Add(rpt);
                    }

                    List<GRNDetailsByRequisition> GRNDetails = new GRNRepositories().getGRNDetailsByRequisition(RequisitionCode, MaterialCode);
                    List<LCDetails> LCDetails = new LCRepositories().getLCDetailsByRequisition(RequisitionCode);

                    return new { CS, Materials, LCDetails, GRNDetails };
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<LCIDs> getLCID(string RequisitionCode, string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    return (from lc in db.LCDetails
                            where lc.RequisitionID == RequisitionCode && lc.MaterialCode == MaterialCode
                            select new LCIDs { LCID = lc.LCID }).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ComparativeStudyImportSummary> getComparativeStudyImportSummary(string CSCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var cSCode = new SqlParameter("@CSCode", CSCode);
                    return db.Database.SqlQuery<ComparativeStudyImportSummary>("getComparativeStudyImportSummary @CSCode", cSCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean approveComparativeStudy(int CSID, string EmployeeID, int ApprovalId = 1)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    Comparative_Study_Import CS = db.Comparative_Study_Import.Where(c => c.ID == CSID).FirstOrDefault();

                    // CS Review
                    if (ApprovalId == 1)
                    {
                        CS.IsReviewed = true;
                        CS.ReviewedByID = EmployeeID;
                        CS.ReviewedOn = DateTime.Now;
                    }

                    // Accounts Approval
                    else if (ApprovalId == 2)
                    {
                        CS.IsAccountsApproved = true;
                        CS.AccountsApprovedByID = EmployeeID;
                        CS.AccountsApprovedOn = DateTime.Now;
                    }

                    // Marketing GM Approval
                    else if (ApprovalId == 3)
                    {
                        CS.IsMarketingGMVerified = true;
                        CS.MarketingGMVerifiedByID = EmployeeID;
                        CS.MarketingGMVerifiedOn = DateTime.Now;
                    }

                    // Management Approval
                    else if (ApprovalId == 4)
                    {
                        CS.IsManagementApproved = true;
                        CS.ManagementApprovedById = EmployeeID;
                        CS.ManagementApprovedOn = DateTime.Now;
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

        public Boolean approveComparativeStudyDetails(ComparativeStudyData csData, ComparativeStudyImportDetails Details, int ApprovalId = 1)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    if (ApprovalId == 1) // Commerical Manager
                    {
                        // First inactive all existing row of that CS
                        deleteExistingCSDetails(Details.CSID.GetValueOrDefault());

                        // Save new CS details
                        saveComparativeStudyDetails(Details.CSID.GetValueOrDefault(), Details, csData.EmployeeID, true);
                    }

                    // Find active CS details
                    Comparative_Study_Import_Details CS = db.Comparative_Study_Import_Details.FirstOrDefault(
                                c => c.CSID == Details.CSID &&
                                c.MaterialCode == Details.MaterialCode &&
                                c.RequisitionCode == Details.RequisitionCode &&
                                c.IsActive == true);

                    // CS Review
                    if (ApprovalId == 1)
                    {
                        CS.ReviewRemarks = csData.Remarks;
                        CS.IsReviewed = true;
                        CS.ReviewedByID = csData.EmployeeID;
                        CS.ReviewedOn = DateTime.Now;
                    }

                    // Accounts Approval
                    else if (ApprovalId == 2)
                    {
                        CS.AccountsApprovalRemarks = csData.Remarks;
                        CS.IsAccountsApproved = true;
                        CS.AccountsApprovedByID = csData.EmployeeID;
                        CS.AccountsApprovedOn = DateTime.Now;
                    }

                    // Marketing GM Approval
                    else if (ApprovalId == 3)
                    {
                        CS.MarketingGMVerifiedRemarks = csData.Remarks;
                        CS.IsMarketingGMVerified = true;
                        CS.MarketingGMVerifiedByID = csData.EmployeeID;
                        CS.MarketingGMVerifiedOn = DateTime.Now;
                    }

                    // Management Approval
                    else if (ApprovalId == 4)
                    {
                        CS.ManagementApprovalRemarks = csData.Remarks;
                        CS.IsManagementApproved = true;
                        CS.ManagementApprovedById = csData.EmployeeID;
                        CS.ManagementApprovedOn = DateTime.Now;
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

        public Boolean approveComparativeStudyImport(ComparativeStudyImportApprovalDetails csData, string EmployeeID, int ApprovalId = 1)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    Comparative_Study_Import_Details CS = db.Comparative_Study_Import_Details.Where(c => c.CSID == csData.CSID &&
                            c.MaterialCode == csData.MaterialCode && c.RequisitionCode == csData.RequisitionCode &&
                            c.IsActive == true).FirstOrDefault();

                    if (CS == null)
                    {
                        error = new Exception("No Comparative Study data found. CSID: " + csData.CSID.ToString() + ", MaterialCode: " + csData.MaterialCode + ", RequisitionCode: " + csData.RequisitionCode);
                        return false;
                    }

                    // CS Review
                    if (ApprovalId == 1)
                    {
                        CS.ReviewRemarks = csData.Remarks;
                        CS.IsReviewed = true;
                        CS.ReviewedByID = EmployeeID;
                        CS.ReviewedOn = DateTime.Now;
                    }

                    // Accounts Approval
                    else if (ApprovalId == 2)
                    {
                        CS.AccountsApprovalRemarks = csData.Remarks;
                        CS.IsAccountsApproved = true;
                        CS.AccountsApprovedByID = EmployeeID;
                        CS.AccountsApprovedOn = DateTime.Now;
                    }

                    // Marketing GM Approval
                    else if (ApprovalId == 3)
                    {
                        CS.MarketingGMVerifiedRemarks = csData.Remarks;
                        CS.IsMarketingGMVerified = true;
                        CS.MarketingGMVerifiedByID = EmployeeID;
                        CS.MarketingGMVerifiedOn = DateTime.Now;
                    }

                    // Management Approval
                    else if (ApprovalId == 4)
                    {
                        CS.ManagementApprovalRemarks = csData.Remarks;
                        CS.IsManagementApproved = true;
                        CS.ManagementApprovedById = EmployeeID;
                        CS.ManagementApprovedOn = DateTime.Now;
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

        public int saveInternalApproval(string EmployeeID)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    Comparative_Study_Import_InternalApproval internalApproval = new Comparative_Study_Import_InternalApproval();

                    internalApproval.InternalApprovalCode = getNewInternalApprovalCode();
                    internalApproval.CreatedOn = DateTime.Now;
                    internalApproval.CreatedByID = EmployeeID;
                    internalApproval.ReportDate = DateTime.Now;

                    db.Comparative_Study_Import_InternalApproval.Add(internalApproval);
                    db.SaveChanges();
                    return internalApproval.ID;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return 0;
            }
        }

        public Boolean saveInternalApprovalDetails(int InternalApprovalID, ComparativeStudyImportApprovalDetails csData)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    Comparative_Study_Import_InternalApproval_Details internalApproval = new Comparative_Study_Import_InternalApproval_Details();

                    internalApproval.CSID = csData.CSID;
                    internalApproval.MaterialCode = csData.MaterialCode;
                    internalApproval.RequisitionCode = csData.RequisitionCode;
                    internalApproval.CreatedOn = DateTime.Now;
                    internalApproval.InternalApprovalID = InternalApprovalID;

                    db.Comparative_Study_Import_InternalApproval_Details.Add(internalApproval);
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

        public string getNewInternalApprovalCode()
        {
            try
            {
                int total = 0;
                string newIACode = "";
                using (InventoryEntities db = new InventoryEntities())
                {
                    DateTime firstDate = DateTime.Now.AddDays(-(DateTime.Now.Day - 1));
                    total = db.Comparative_Study_Internal_Approval.Where(c => c.CreatedOn >= firstDate).Count();

                    newIACode = "IA-I-" + DateTime.Now.ToString("yyMM") + (total + 1).ToString("D3");
                    for (int x = 2; x < 50; x++)
                    {
                        var ns = db.Comparative_Study_Internal_Approval.Where(c => c.InternalApprovalCode == newIACode).FirstOrDefault();
                        if (ns == null) return newIACode;
                        else newIACode = "IA-I-" + DateTime.Now.ToString("yyMM") + (total + x).ToString("D3");
                    }
                }
                return newIACode;
            }
            catch { return "DEFAULT"; }
        }

        public List<InternalApprovalImportMaterials> getInternalApprovalMaterials(string DateFrom, string DateTo)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var dateFrom = new SqlParameter("@DateFrom", DateFrom);
                    var dateTo = new SqlParameter("@DateTo", DateTo);

                    return db.Database.SqlQuery<InternalApprovalImportMaterials>("getInternalApprovalImportMaterials @DateFrom, @DateTo", dateFrom, dateTo).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<InternalApprovalIndentor> getInternalApprovalIndentor()
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.Database.SqlQuery<InternalApprovalIndentor>("getInternalApprovalIndentor").ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<InternalApprovalImportMaterials> getInternalApprovalSupplierAndMaterials(string IndentorCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var indentorCode = new SqlParameter("@IndentorCode", IndentorCode);
                    return db.Database.SqlQuery<InternalApprovalImportMaterials>("getInternalApprovalSupplierAndMaterials @IndentorCode", indentorCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        private void deleteExistingCSDetails(int CSID)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    List<Comparative_Study_Import_Details> csd = db.Comparative_Study_Import_Details.Where(c => c.CSID == CSID).ToList();
                    foreach (Comparative_Study_Import_Details CSD in csd)
                    {
                        CSD.IsActive = false;
                        db.SaveChanges();
                    }
                }
            }
            catch (Exception ex)
            {
                error = ex;
            }
        }

        public string sendComparativeStudyImportEmail(List<ComparativeStudyImportApprovalDetails> logs, string EmployeeCode, string TemplateFilepath, string Message)
        {
            try
            {
                MaterialRepositories mRepo = new MaterialRepositories();
                UserRepositories repo = new UserRepositories();

                string productDescription = "";
                int index = 0;
                decimal totalAmount = 0, amount = 0;

                string emailContent = "";

                Scripting.readFile(ref emailContent, TemplateFilepath);

                using (InventoryEntities db = new InventoryEntities())
                {
                    foreach (ComparativeStudyImportApprovalDetails item in logs)
                    {
                        index++;
                        Material mat = mRepo.getMaterialDetails(item.MaterialCode);

                        var CSDetails = getComparativeStudyDetails(item.CSID, item.MaterialCode);

                        amount = (CSDetails.Quantity.GetValueOrDefault() * CSDetails.Rate.GetValueOrDefault());
                        totalAmount += amount;

                        productDescription += "<tr>";

                        productDescription += "<td style='max-width: 50px; text-align: center'>" + index + "</td>";

                        productDescription += "<td style='max-width: 500px; word-wrap: break-word; text-align: left;'><strong>" + mat.MaterialName + "</strong>";
                        if (!string.IsNullOrEmpty(mat.ShortSpec)) productDescription += "<br/><br/><br/> Specification: " + mat.ShortSpec + "</td>";

                        productDescription += "<td style='max-width: 100px; text-align: center'>" + CSDetails.Quantity.GetValueOrDefault().ToString("#,##0") + "</td>";
                        productDescription += "<td style='max-width: 50px; text-align: center'>" + mat.UOM + "</td>";
                        productDescription += "<td style='max-width: 100px; text-align: center'>" + CSDetails.Rate.GetValueOrDefault().ToString("#,##0") + "</td>";
                        productDescription += "<td style='max-width: 100px; text-align: center'>" + amount.ToString("#,##0") + "</td>";

                        productDescription += "</tr>";
                    }
                }

                emailContent = emailContent.Replace("[MESSAGE]", Message);

                emailContent = emailContent.Replace("[PRODUCT_DESCRIPTION]", productDescription);
                emailContent = emailContent.Replace("[TOTAL_AMOUNT]", totalAmount.ToString("#,##0"));

                emailContent = emailContent.Replace("[SIGNATURE]", repo.getEmailSignature(EmployeeCode));

                return emailContent;
            }
            catch (Exception ex)
            {
                error = ex;
                return "";
            }
        }

        public Comparative_Study_Import_Details getComparativeStudyDetails(int CSID, string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.Comparative_Study_Import_Details.Where(c => c.CSID == CSID && c.MaterialCode == MaterialCode).FirstOrDefault();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean requestForCorrection(CommonDataEntryClass Data)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    string[] CSIDs = Data.Data.Split(';');
                    foreach (string ID in CSIDs)
                    {
                        int CSID = Scripting.valueInt(ID);
                        Comparative_Study_Import csi = db.Comparative_Study_Import.FirstOrDefault(c => c.ID == CSID);
                        Comparative_Study_Import_Details csd = db.Comparative_Study_Import_Details.FirstOrDefault(c => c.CSID == CSID);

                        csi.IsReviewed = false;
                        csi.AccountsApprovalRemarks = Data.Remarks;

                        csd.IsReviewed = false;
                        csd.AccountsApprovalRemarks = Data.Remarks;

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

        public Boolean cancelComparativeStudy(CommonDataEntryClass Data)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    Comparative_Study_Import csi = db.Comparative_Study_Import.FirstOrDefault(c => c.ID == Data.ID);

                    csi.IsCanceled = true;
                    csi.CanceledOn = DateTime.Now;
                    csi.CanceledBy = Data.EmployeeCode;
                    csi.ReasonToCanceled = Data.Remarks;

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

        public Boolean cancelComparativeStudy(string RequisitionCode, string EmployeeCode, string ReasonToCancel)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    Comparative_Study_Import_Details csd = db.Comparative_Study_Import_Details.Where(c => c.RequisitionCode == RequisitionCode).OrderByDescending(c => c.CreatedOn).FirstOrDefault();

                    if (csd != null)
                    {
                        Comparative_Study_Import csi = db.Comparative_Study_Import.FirstOrDefault(c => c.ID == csd.CSID);

                        if (csi != null)
                        {
                            csi.IsCanceled = true;
                            csi.CanceledOn = DateTime.Now;
                            csi.CanceledBy = EmployeeCode;
                            csi.ReasonToCanceled = ReasonToCancel;

                            db.SaveChanges();

                            return true;
                        }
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

        // FOR TEST
        public Boolean deleteComparativeStudy(int CSID)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    Comparative_Study_Import csi = db.Comparative_Study_Import.FirstOrDefault(c => c.ID == CSID);
                    db.Comparative_Study_Import.Remove(csi);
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

        public Boolean rollbackComparativeStudy(CommonDataEntryClass Data)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    Comparative_Study_Import csi = db.Comparative_Study_Import.FirstOrDefault(c => c.ID == Data.ID);

                    if (csi != null)
                    {
                        csi.IsAccountsApproved = false;
                        csi.IsReviewed = false;

                        csi.ReviewedOn = null;
                        csi.AccountsApprovedOn = null;

                        csi.AccountsApprovedByID = null;
                        csi.ReviewedByID = null;

                        db.SaveChanges();
                    }

                    // CS DETAILS

                    Comparative_Study_Import_Details csd = db.Comparative_Study_Import_Details.FirstOrDefault(c => c.CSID == Data.ID && c.IsActive == true);

                    if (csd != null)
                    {
                        csd.IsAccountsApproved = false;
                        csd.IsReviewed = false;

                        csd.ReviewedOn = null;
                        csd.AccountsApprovedOn = null;

                        csd.AccountsApprovedByID = null;
                        csd.ReviewedByID = null;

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
    }
}