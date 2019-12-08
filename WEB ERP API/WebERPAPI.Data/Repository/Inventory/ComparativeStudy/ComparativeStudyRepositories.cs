using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.DTO.Inventory.ComparativeStudy;
using WebERPAPI.DTO.Inventory.Material;
using WebERPAPI.DTO.Inventory.Quotation;
using WebERPAPI.Data.Models.PROCESSERVER;

namespace WebERPAPI.Data.Repository.Inventory.ComparativeStudy
{
    public class ComparativeStudyRepositories
    {
        public Exception error = new Exception();
        public ActivityData data = new ActivityData();

        public int saveComparativeStudy(string EmployeeID, string Remarks)
        {
            try
            {
                string NewCSCode = getNewCSCode();
                data.ModuleCode = NewCSCode;
                data.EmployeeCode = EmployeeID;

                if (string.IsNullOrEmpty(NewCSCode)) return 0;

                using (InventoryEntities db = new InventoryEntities())
                {
                    Comparative_Study Study = new Comparative_Study();

                    Study.CSCode = NewCSCode;
                    Study.CreatedOn = DateTime.Now;
                    Study.CreatedByID = EmployeeID;
                    Study.Remarks = Remarks;
                    Study.IsAccountsApproved = false;
                    Study.IsManagementApproved = false;
                    Study.IsReviewed = false;
                    Study.IsMarketingGMVerified = false;

                    db.Comparative_Study.Add(Study);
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

        public string getNewCSCode()
        {
            try
            {
                int total = 0;
                string newCSCode = "";
                using (InventoryEntities db = new InventoryEntities())
                {
                    DateTime firstDate = DateTime.Now.AddDays(-(DateTime.Now.Day - 1));
                    total = db.Comparative_Study.Where(c => c.CreatedOn >= firstDate).Count();

                    newCSCode = "CS-L-" + DateTime.Now.ToString("yyMM") + (total + 1).ToString("D3");
                    for (int x = 2; x < 1500; x++)
                    {
                        var ns = db.Comparative_Study.Where(c => c.CSCode == newCSCode).FirstOrDefault();
                        if (ns == null) return newCSCode;
                        else newCSCode = "CS-L-" + DateTime.Now.ToString("yyMM") + (total + x).ToString("D3");
                    }
                }

                return newCSCode;
            }
            catch (Exception ex)
            {
                error = ex;
                return "";
            }
        }

        public Boolean saveComparativeStudyDetails(int CSID, ComparativeStudyDetails newCSD)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    Comparative_Study_Details csd = db.Comparative_Study_Details.Where(c => c.RequisitionCode == newCSD.RequisitionCode &&
                            c.MaterialCode == newCSD.MaterialCode &&
                            c.SupplierCode == newCSD.SupplierCode).FirstOrDefault();

                    if (csd == null)
                    {
                        Comparative_Study_Details Details = new Comparative_Study_Details();

                        Details.CSID = CSID;

                        Details.RequisitionCode = newCSD.RequisitionCode;
                        Details.MaterialCode = newCSD.MaterialCode;
                        Details.SupplierCode = newCSD.SupplierCode;
                        Details.Quantity = newCSD.Quantity;

                        if (newCSD.Price.GetValueOrDefault() > 0) Details.Price = newCSD.Price;

                        Details.Remarks = newCSD.Remarks;
                        Details.IsActive = true;

                        db.Comparative_Study_Details.Add(Details);
                        db.SaveChanges();
                    }
                    else
                    {
                        csd.Quantity = newCSD.Quantity;
                        if (newCSD.Price.GetValueOrDefault() > 0) csd.Price = newCSD.Price;
                        csd.Remarks = newCSD.Remarks;
                        csd.IsActive = true;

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

        public Boolean approveComparativeStudy(ComparativeStudyData csData, ComparativeStudyDetails CSDetails, int CSID, int ApprovalId = 1)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    Comparative_Study CS = db.Comparative_Study.Where(c => c.ID == CSID).FirstOrDefault();
                    Comparative_Study_Details CSD = db.Comparative_Study_Details.Where(c => c.CSID == CSID &&
                            c.MaterialCode == CSDetails.MaterialCode && c.RequisitionCode == CSDetails.RequisitionCode &&
                            c.SupplierCode == CSDetails.SupplierCode).FirstOrDefault();

                    // CS Review
                    if (ApprovalId == 1)
                    {
                        CSD.ReviewRemarks = csData.Remarks;
                        CSD.IsReviewed = true;
                        CSD.ReviewedByID = csData.EmployeeID;
                        CSD.ReviewedOn = DateTime.Now;

                        saveComparativeStudyDetails(CSID, CSDetails);
                    }

                    // Accounts Approval
                    else if (ApprovalId == 2)
                    {
                        CSD.AccountsApprovalRemarks = csData.Remarks;
                        CSD.IsAccountsApproved = true;
                        CSD.AccountsApprovedByID = csData.EmployeeID;
                        CSD.AccountsApprovedOn = DateTime.Now;

                        // Temporary
                        CSD.MarketingGMVerifiedRemarks = csData.Remarks;
                        CSD.IsMarketingGMVerified = true;
                        //CS.MarketingGMVerifiedByID = csData.EmployeeID;
                        CSD.MarketingGMVerifiedOn = DateTime.Now;
                    }

                    // Marketing GM Approval
                    else if (ApprovalId == 3)
                    {
                        CSD.MarketingGMVerifiedRemarks = csData.Remarks;
                        CSD.IsMarketingGMVerified = true;
                        CSD.MarketingGMVerifiedByID = csData.EmployeeID;
                        CSD.MarketingGMVerifiedOn = DateTime.Now;
                    }

                    // Management Approval
                    else if (ApprovalId == 4)
                    {
                        CSD.ManagementApprovalRemarks = csData.Remarks;
                        CSD.IsManagementApproved = true;
                        CSD.ManagementApprovedById = csData.EmployeeID;
                        CSD.ManagementApprovedOn = DateTime.Now;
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

        public Boolean deleteComparativeStudy(int CSID)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    Comparative_Study cs = db.Comparative_Study.Where(c => c.ID == CSID).FirstOrDefault();

                    db.Comparative_Study.Remove(cs);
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

        public Boolean deleteComparativeStudyMaterial(int CSID, string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    Comparative_Study_Details cs = db.Comparative_Study_Details.Where(c => c.CSID == CSID && c.MaterialCode == MaterialCode).FirstOrDefault();
                    if (cs == null) return true;
                    db.Comparative_Study_Details.Remove(cs);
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

        public Boolean deleteComparativeStudyMaterialSupplier(int CSID, string MaterialCode, string SupplierCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    Comparative_Study_Details cs = db.Comparative_Study_Details.Where(c => c.CSID == CSID &&
                        c.MaterialCode == MaterialCode &&
                        c.SupplierCode == SupplierCode).FirstOrDefault();

                    if (cs == null) return true;
                    db.Comparative_Study_Details.Remove(cs);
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

        public string sendComparativeStudyEmail(List<ComparativeStudyApprovalData> logs, string EmployeeCode, string TemplateFilepath, string Message)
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
                    foreach (ComparativeStudyApprovalData item in logs)
                    {
                        index++;
                        Material mat = mRepo.getMaterialDetails(item.MaterialCode);

                        var CSDetails = getComparativeStudyDetails(item.CSID, item.MaterialCode);

                        amount = (CSDetails.Quantity.GetValueOrDefault() * CSDetails.Price.GetValueOrDefault());
                        totalAmount += amount;

                        productDescription += "<tr>";

                        productDescription += "<td style='max-width: 50px; text-align: center'>" + index + "</td>";

                        productDescription += "<td style='max-width: 500px; word-wrap: break-word; text-align: left;'><strong>" + mat.MaterialName + "</strong>";
                        if (!string.IsNullOrEmpty(mat.ShortSpec)) productDescription += "<br/><br/><br/> Specification: " + mat.ShortSpec + "</td>";

                        productDescription += "<td style='max-width: 100px; text-align: center'>" + CSDetails.Quantity.GetValueOrDefault().ToString("#,##0") + "</td>";
                        productDescription += "<td style='max-width: 50px; text-align: center'>" + mat.UOM + "</td>";
                        productDescription += "<td style='max-width: 100px; text-align: center'>" + CSDetails.Price.GetValueOrDefault().ToString("#,##0") + "</td>";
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

        public List<ComparativeStudyLocal> getComparativeStudyLocal(string CSCode, int ReviewedStatus)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var cSCode = new SqlParameter("@CSCode", CSCode);
                    var reviewedStatus = new SqlParameter("@ReviewedStatus", ReviewedStatus);

                    return db.Database.SqlQuery<ComparativeStudyLocal>("getComparativeStudyLocal @CSCode, @ReviewedStatus", cSCode, reviewedStatus).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Comparative_Study_Details getComparativeStudyDetails(int CSID, string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.Comparative_Study_Details.Where(c => c.CSID == CSID && c.MaterialCode == MaterialCode).FirstOrDefault();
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
                QuotationLocalRepositories repo = new QuotationLocalRepositories();

                using (InventoryEntities db = new InventoryEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;
                    var CS = getComparativeStudy(CSCode);

                    string RequisitionCode = "";
                    string MaterialCode = "";

                    List<ComparativeStudyLocalMaterial> CSMaterials = getComparativeStudyLocalMaterial(CSApprovalStep.ManagementApproval, CSCode);

                    List<ComparativeStudyLocalReport> Materials = new List<ComparativeStudyLocalReport>();

                    foreach (ComparativeStudyLocalMaterial mat in CSMaterials)
                    {
                        ComparativeStudyLocalReport rpt = new ComparativeStudyLocalReport();

                        RequisitionCode = mat.RequisitionCode;
                        MaterialCode = mat.MaterialCode;

                        rpt.MaterialCode = mat.MaterialCode;
                        rpt.MaterialName = mat.MaterialName;
                        rpt.VersionNo = mat.VersionNo;
                        rpt.RequisitionCode = mat.RequisitionCode;

                        rpt.SupplierCode = mat.SupplierCode;
                        rpt.SupplierName = mat.SupplierName;

                        rpt.Quantity = mat.Quantity;
                        rpt.Rate = mat.Rate;

                        List<ComparativeStudyLocalQuotation> Quotations = repo.getComparativeStudyLocalQuotation(mat.RequisitionCode, mat.MaterialCode);

                        if (Quotations != null && Quotations.Count() > 0)
                        {
                            // Setting selected supplier
                            ComparativeStudyLocalQuotation quot = Quotations.FirstOrDefault(q => q.RequisitionCode == mat.RequisitionCode && q.SupplierCode == mat.SupplierCode);
                            if (quot != null) quot.IsSelected = true;

                            rpt.QuotationDetails = new List<ComparativeStudyLocalQuotation>();
                            rpt.QuotationDetails.AddRange(Quotations);
                        }

                        Materials.Add(rpt);
                    }

                    List<GRNDetailsByRequisition> GRNDetails = new GRNRepositories().getGRNDetailsByRequisition(RequisitionCode, MaterialCode);
                    var PODetails = new PurchaseOrderRepositories().getPurchaseOrderDetailsByRequisition(RequisitionCode);

                    return new { CS, Materials, PODetails, GRNDetails };
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean rollbackComparativeStudy(CommonDataEntryClass Data)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    Comparative_Study cs = db.Comparative_Study.FirstOrDefault(c => c.ID == Data.ID);

                    if (cs != null)
                    {
                        cs.IsAccountsApproved = false;
                        cs.IsReviewed = false;

                        cs.ReviewedOn = null;
                        cs.AccountsApprovedOn = null;

                        cs.AccountsApprovedByID = null;
                        cs.ReviewedByID = null;

                        db.SaveChanges();
                    }

                    // CS DETAILS

                    Comparative_Study_Details csd = db.Comparative_Study_Details.FirstOrDefault(c => c.CSID == Data.ID && c.IsActive == true);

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

        public ComparativeStudyReport getComparativeStudy(string CSCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var cSCode = new SqlParameter("@CSCode", CSCode);
                    return db.Database.SqlQuery<ComparativeStudyReport>("getComparativeStudyReport @CSCode", cSCode).FirstOrDefault();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public int saveInternalApproval(string EmployeeID)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    Comparative_Study_Internal_Approval internalApproval = new Comparative_Study_Internal_Approval();

                    internalApproval.InternalApprovalCode = getNewInternalApprovalCode();
                    internalApproval.CreatedOn = DateTime.Now;
                    internalApproval.CreatedByID = EmployeeID;
                    internalApproval.ReportDate = DateTime.Now;

                    db.Comparative_Study_Internal_Approval.Add(internalApproval);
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

        public Boolean saveInternalApprovalDetails(int InternalApprovalID, int CSID, string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    Comparative_Study_Internal_Approval_Details internalApproval = new Comparative_Study_Internal_Approval_Details();

                    internalApproval.CSID = CSID;
                    internalApproval.MaterialCode = MaterialCode;
                    internalApproval.CreatedOn = DateTime.Now;
                    internalApproval.InternalApprovalID = InternalApprovalID;

                    db.Comparative_Study_Internal_Approval_Details.Add(internalApproval);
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

                    newIACode = "IA-" + DateTime.Now.ToString("yyMM") + (total + 1).ToString("D3");
                    for (int x = 2; x < 50; x++)
                    {
                        var ns = db.Comparative_Study_Internal_Approval.Where(c => c.InternalApprovalCode == newIACode).FirstOrDefault();
                        if (ns == null) return newIACode;
                        else newIACode = "CS-" + DateTime.Now.ToString("yyMM") + (total + x).ToString("D3");
                    }
                }
                return newIACode;
            }
            catch { return "DEFAULT"; }
        }

        public List<ComparativeStudyInternalApprovalMaterials> getComparativeStudyInternalApprovalMaterials(string DateFrom, string DateTo)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var dateFrom = new SqlParameter("@DateFrom", DateFrom);
                    var dateTo = new SqlParameter("@DateTo", DateTo);

                    return db.Database.SqlQuery<ComparativeStudyInternalApprovalMaterials>("getComparativeStudyInternalApprovalMaterials @DateFrom, @DateTo", dateFrom, dateTo).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ComparativeStudyLocalMaterial> getComparativeStudyLocalMaterial(string DepartmentCode, string CSCode = "0")
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    PurchaseOrderRepositories PORepo = new PurchaseOrderRepositories();

                    var cSCode = new SqlParameter("@CSCode", CSCode);
                    var departmentcode = new SqlParameter("@DepartmentCode", DepartmentCode);

                    return db.Database.SqlQuery<ComparativeStudyLocalMaterial>("getComparativeStudyLocalMaterial @CSCode, @DepartmentCode", cSCode, departmentcode).ToList();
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
                        if (string.IsNullOrEmpty(ID)) continue;

                        int CSID = Scripting.valueInt(ID);

                        saveComparativeStudyRemarks(CSID, "", Data.EmployeeCode, Data.Remarks, true);

                        Comparative_Study csi = db.Comparative_Study.FirstOrDefault(c => c.ID == CSID);
                        Comparative_Study_Details csd = db.Comparative_Study_Details.FirstOrDefault(c => c.CSID == CSID);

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

        public Boolean saveComparativeStudyRemarks(int CSID, string RequisitionCode, string EmployeeID, string Remarks, Boolean IsImportant)
        {
            try
            {
                if (string.IsNullOrEmpty(Remarks)) return false;

                using (InventoryEntities db = new InventoryEntities())
                {
                    Comparative_Study_Remarks newRemarks = new Comparative_Study_Remarks();

                    newRemarks.CSID = CSID;
                    newRemarks.RequisitionCode = RequisitionCode;
                    newRemarks.Remarks = Remarks;
                    newRemarks.IsImportant = IsImportant;

                    newRemarks.IsActive = true;
                    newRemarks.CreatedByID = EmployeeID;
                    newRemarks.CreatedOn = DateTime.Now;

                    db.Comparative_Study_Remarks.Add(newRemarks);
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

        public Boolean cancelComparativeStudy(CommonDataEntryClass Data)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    Comparative_Study csi = db.Comparative_Study.FirstOrDefault(c => c.ID == Data.ID);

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

        public Comparative_Study_Details getComparativeStudyDetails(string RequisitionCode, string MaterialCode, string IndentorCode, string SupplierCode, string ManufacturerCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    Comparative_Study_Details CSD = (from csd in db.Comparative_Study_Details
                                                     join cs in db.Comparative_Study on csd.CSID equals cs.ID
                                                     where csd.RequisitionCode == RequisitionCode &&
                                                         csd.MaterialCode == MaterialCode &&
                                                         csd.SupplierCode == SupplierCode //&&
                                                                                          //csd.ManufacturerCode == ManufacturerCode
                                                         && (cs.IsCanceled == null || cs.IsCanceled == false)
                                                     select csd).FirstOrDefault<Comparative_Study_Details>();

                    return CSD;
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