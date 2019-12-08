using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Inventory.Procurement.CS;
using WebERPAPI.Data.GenericRepository;
using WebERPAPI.Data.Models.PROCESSERVER;

namespace WebERPAPI.Data.Repository.InventoryNonProduction
{
    public class ComparativeStudyNPRepositories
    {
        private NonProductionCSRepository<Inventory_Comparative_Study> CSMaster = null;
        private NonProductionCSRepository<Inventory_Comparative_Study_Details> CSDetails = null;

        public ComparativeStudyNPRepositories()
        {
            CSMaster = new NonProductionCSRepository<Inventory_Comparative_Study>();
            CSDetails = new NonProductionCSRepository<Inventory_Comparative_Study_Details>();
        }

        public Inventory_Comparative_Study saveComparativeStudy(Inventory_Comparative_Study newCS)
        {
            string CSCode = getNewComparativeStudyCode();
            if (string.IsNullOrEmpty(CSCode)) throw new Exception("Failed to generate CS code. Please try again.");

            newCS.CSCode = CSCode;
            newCS.CreatedOn = DateTime.Now;
            return CSMaster.Insert(newCS);
        }

        public Inventory_Comparative_Study updateComparativeStudy(int CSID, Inventory_Comparative_Study CSData)
        {
            return CSMaster.Update(CSData, p => p.ID == CSID);
        }

        public Boolean saveComparativeStudyDetails(int CSID, ComparativeStudyDetailsNew Details, string EmployeeCode)
        {
            using (NonProductionCSEntities db = new NonProductionCSEntities())
            {
                Inventory_Comparative_Study_Details CSD = new Inventory_Comparative_Study_Details();

                CSD.CSID = CSID;
                CSD.RequisitionID = Details.RequisitionID;
                CSD.ItemID = Details.ItemID;
                CSD.SupplierCode = Details.SupplierCode;

                CSD.ManufacturerCode = Details.ManufacturerCode;
                CSD.Quantity = Details.Quantity;
                CSD.Rate = Details.Rate;

                CSD.IsActive = true;

                CSD.CreatedByID = EmployeeCode;
                CSD.CreatedOn = DateTime.Now;

                db.Inventory_Comparative_Study_Details.Add(CSD);
                db.SaveChanges();

                return true;
            }
        }

        public Inventory_Comparative_Study getExistingComparativeStudy(int RequisitionID)
        {
            using (NonProductionCSEntities db = new NonProductionCSEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;
                Inventory_Comparative_Study_Details csd = db.Inventory_Comparative_Study_Details.FirstOrDefault(q => q.RequisitionID == RequisitionID && q.IsActive == true);

                if (csd != null) return db.Inventory_Comparative_Study.FirstOrDefault(
                        q => q.ID == csd.CSID
                        && (q.IsCanceled == false || q.IsCanceled == null));
                return null;
            }
        }

        private string getNewComparativeStudyCode()
        {
            using (NonProductionCSEntities db = new NonProductionCSEntities())
            {
                int count = 0;
                string CSCode = "";
                DateTime monthFirstDate = DateTime.Now.AddDays(-(DateTime.Now.Day));

                int csNo = db.Inventory_Comparative_Study.Where(q => q.CreatedOn >= monthFirstDate).Count();
                csNo++;

                while (count < 999)
                {
                    if (csNo < 10) CSCode = "CSN-" + DateTime.Now.ToString("yyMM") + "000" + csNo.ToString();
                    else if (csNo < 100) CSCode = "CSN-" + DateTime.Now.ToString("yyMM") + "00" + csNo.ToString();
                    else if (csNo < 1000) CSCode = "CSN-" + DateTime.Now.ToString("yyMM") + "0" + csNo.ToString();
                    else CSCode = "CSN-" + DateTime.Now.ToString("yyMM") + csNo.ToString();

                    if (db.Inventory_Comparative_Study.Where(i => i.CSCode == CSCode).FirstOrDefault() == null) return CSCode;

                    csNo++;
                    count++;
                }

                return CSCode;
            }
        }

        public Boolean updateQuotationReceiveDetails(ComparativeStudyDetailsNew Details, string EmployeeCode)
        {
            using (NonProductionCSEntities db = new NonProductionCSEntities())
            {
                Inventory_Quotation_Received_Details qrd = db.Inventory_Quotation_Received_Details.FirstOrDefault(
                        q => q.QuotationID == Details.QuotationID
                        && q.RequisitionID == Details.RequisitionID
                        && q.ItemID == Details.ItemID
                        && q.SupplierCode == Details.SupplierCode
                        && q.IsActive == true);

                if (qrd != null)
                {
                    qrd.Quantity = Details.Quantity.GetValueOrDefault();
                    qrd.Rate = Details.Rate.GetValueOrDefault();
                    qrd.CreditDays = Details.CreditDays;
                    qrd.BillPaymentTypeID = Details.BillPaymentTypeID;

                    qrd.VendorRemarks = Details.VendorRemarks;
                    qrd.UpdatedByID = EmployeeCode;
                    qrd.UpdatedOn = DateTime.Now;

                    db.SaveChanges();
                    return true;
                }
                else return false;
            }
        }

        public List<ComparativeStudyListNP> getComparativeStudy(string CSCode, int ActionGroupID)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                var cSCode = new SqlParameter("@CSCode", CSCode);
                var actionGroupID = new SqlParameter("@ActionGroupID", ActionGroupID);

                return db.Database.SqlQuery<ComparativeStudyListNP>("getComparativeStudyNP @CSCode, @ActionGroupID", cSCode, actionGroupID).ToList();
            }
        }

        public List<ComparativeStudyListNP> getComparativeStudyStatusReport(int MainGroupID)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                var mainGroupID = new SqlParameter("@MainGroupID", MainGroupID);
                return db.Database.SqlQuery<ComparativeStudyListNP>("getComparativeStudyStatusReportNP  @MainGroupID", mainGroupID).ToList();
            }
        }

        public Inventory_Quotation_Invitations getQuotationFromCS(int CSID, string CSCode = "0")
        {
            using (NonProductionCSEntities db = new NonProductionCSEntities())
            {
                Inventory_Comparative_Study CS = getComparativeStudy(CSID, CSCode);
                Inventory_Comparative_Study_Details csd = db.Inventory_Comparative_Study_Details.FirstOrDefault(c => c.CSID == CS.ID && c.IsActive == true);

                if (csd != null)
                {
                    Inventory_Quotation_Invitation_Details qd = db.Inventory_Quotation_Invitation_Details.FirstOrDefault(
                            q => q.RequisitionID == csd.RequisitionID
                            && q.ItemID == csd.ItemID);

                    if (qd != null) return db.Inventory_Quotation_Invitations.FirstOrDefault(q => q.ID == qd.QuotationID);
                }

                return null;
            }
        }

        public Inventory_Comparative_Study getComparativeStudy(int CSID, string CSCode = "0")
        {
            using (NonProductionCSEntities db = new NonProductionCSEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;
                if (CSID == 0) return db.Inventory_Comparative_Study.FirstOrDefault(c => c.CSCode == CSCode);
                return db.Inventory_Comparative_Study.FirstOrDefault(c => c.ID == CSID);
            }
        }

        public List<Inventory_Comparative_Study_Details> getComparativeStudyDetails(int CSID)
        {
            using (NonProductionCSEntities db = new NonProductionCSEntities())
            {
                return db.Inventory_Comparative_Study_Details.Where(c => c.CSID == CSID).ToList();
            }
        }

        public Inventory_Comparative_Study cancelComparativeStudy(CommonDataEntryClass Data)
        {
            using (NonProductionCSEntities db = new NonProductionCSEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;

                Inventory_Comparative_Study CS = db.Inventory_Comparative_Study.FirstOrDefault(c => c.CSCode == Data.Code);
                if (CS != null)
                {
                    CS.CanceledByID = Data.EmployeeCode;
                    CS.CanceledOn = DateTime.Now;
                    CS.ReasonToCancel = Data.Remarks;
                    CS.IsCanceled = true;

                    db.SaveChanges();
                }

                return CS;
            }
        }

        public List<ComparativeStudySignaturesNP> getComparativeStudySignaturesNP(int CSID)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                var cSID = new SqlParameter("@CSID", CSID);
                return db.Database.SqlQuery<ComparativeStudySignaturesNP>("getComparativeStudySignaturesNP @CSID", cSID).ToList();
            }
        }

        public Boolean cancelAllExistingCSDetails(int CSID, string EmployeeID)
        {
            using (NonProductionCSEntities db = new NonProductionCSEntities())
            {
                List<Inventory_Comparative_Study_Details> CSDetails = db.Inventory_Comparative_Study_Details.Where(q => q.CSID == CSID && q.IsActive == true).ToList();

                foreach (Inventory_Comparative_Study_Details csd in CSDetails)
                {
                    if (csd != null)
                    {
                        csd.IsActive = false;
                        csd.UpdatedByID = EmployeeID;
                        csd.UpdatedOn = DateTime.Now;
                        db.SaveChanges();
                    }
                }

                return true;
            }
        }

        public Boolean reviewAndVerifyComparativeStudy(int CSID, CommonDataEntryClass CSData)
        {
            using (NonProductionCSEntities db = new NonProductionCSEntities())
            {
                Inventory_Comparative_Study CS = db.Inventory_Comparative_Study.FirstOrDefault(q => q.ID == CSID);
                if (CS != null)
                {
                    if (ActionGroup.REVIEWED == CSData.ActionGroupID)
                    {
                        CS.IsReviewed = true;
                        CS.ReviewedByID = CSData.EmployeeCode;
                        CS.ReviewedOn = DateTime.Now;
                        CS.ReviewRemarks = CSData.Remarks;
                    }
                    else if (ActionGroup.VERIFIED == CSData.ActionGroupID)
                    {
                        CS.IsAccountsApproved = true;
                        CS.AccountsApprovedByID = CSData.EmployeeCode;
                        CS.AccountsApprovedOn = DateTime.Now;
                        CS.AccountsApprovalRemarks = CSData.Remarks;
                    }
                    else if (ActionGroup.APPROVED == CSData.ActionGroupID)
                    {
                        CS.IsManagementApproved = true;
                        CS.ManagementApprovedById = CSData.EmployeeCode;
                        CS.ManagementApprovedOn = DateTime.Now;
                        CS.ManagementApprovalRemarks = CSData.Remarks;
                    }

                    db.SaveChanges();
                }

                return true;
            }
        }

        public Inventory_Comparative_Study getComparativeStudy(int RequisitionID, int ItemID)
        {
            using (NonProductionCSEntities db = new NonProductionCSEntities())
            {
                Inventory_Comparative_Study_Details CS = db.Inventory_Comparative_Study_Details.FirstOrDefault(
                        p => p.RequisitionID == RequisitionID
                        && p.ItemID == ItemID
                        && p.IsActive == true);

                if (CS != null) return db.Inventory_Comparative_Study.FirstOrDefault(p => p.ID == CS.CSID);
                else return null;
            }
        }
    }
}