using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Inventory.Procurement;
using WebERPAPI.DTO.Inventory.Procurement.Quotation;
using WebERPAPI.Data.Models.PROCESSERVER;

namespace WebERPAPI.Data.Repository.InventoryNonProduction
{
    public class QuotationNPRepositories
    {
        public List<InventoryTypes> getUserInventoryTypeList(string EmployeeID)
        {
            using (NonProductionCSEntities db = new NonProductionCSEntities())
            {
                var employeeID = new SqlParameter("@EmployeeID", EmployeeID);
                var inventoryTypeID = new SqlParameter("@InventoryTypeID", "0");

                return db.Database.SqlQuery<InventoryTypes>("getUserInventoryTypeList @EmployeeID, @InventoryTypeID", employeeID, inventoryTypeID).ToList();
            }
        }

        public List<UserMainGroup> getUserMainGroupList(string EmployeeID, int InventoryTypeID)
        {
            using (NonProductionCSEntities db = new NonProductionCSEntities())
            {
                var employeeID = new SqlParameter("@EmployeeID", EmployeeID);
                var inventoryTypeID = new SqlParameter("@InventoryTypeID", InventoryTypeID);

                return db.Database.SqlQuery<UserMainGroup>("getUserInventoryTypeList @EmployeeID, @InventoryTypeID", employeeID, inventoryTypeID).ToList();
            }
        }

        public List<RequisitionSuppliersNP> getRequisitionSuppliersNP(int RequisitionID)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                var requisitionID = new SqlParameter("@RequisitionID", RequisitionID);

                return db.Database.SqlQuery<RequisitionSuppliersNP>("getRequisitionSuppliersNP @RequisitionID", requisitionID).ToList();
            }
        }

        public List<RequisitionNPPending> getRequisitionNPPending(int MainGroupID)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                var mainGroupID = new SqlParameter("@MainGroupID", MainGroupID);

                return db.Database.SqlQuery<RequisitionNPPending>("getRequisitionNPPending @MainGroupID", mainGroupID).ToList();
            }
        }

        // QUOTATION INVITATION

        public Inventory_Quotation_Invitations saveQuotation(CommonDataEntryClass Quotation)
        {
            using (NonProductionCSEntities db = new NonProductionCSEntities())
            {
                Inventory_Quotation_Invitations invitation = new Inventory_Quotation_Invitations();

                string quotationCode = getNewQuotationCode();

                if (string.IsNullOrEmpty(quotationCode))
                {
                    throw new Exception("Failed to generate quotation code. Please try again.");
                }

                invitation.MainGroupID = Quotation.TypeID;
                invitation.QuotationCode = quotationCode;
                invitation.LastReceiveDate = Quotation.Date;
                invitation.Remarks = Quotation.Remarks;
                invitation.CreatedByID = Quotation.EmployeeCode;
                invitation.CreatedOn = DateTime.Now;

                db.Inventory_Quotation_Invitations.Add(invitation);
                db.SaveChanges();

                return invitation;
            }
        }

        private string getNewQuotationCode()
        {
            using (NonProductionCSEntities db = new NonProductionCSEntities())
            {
                int count = 0;
                string quotationCode = "";
                DateTime monthFirstDate = DateTime.Now.AddDays(-(DateTime.Now.Day));

                int quotationNo = db.Inventory_Quotation_Invitations.Where(q => q.CreatedOn >= monthFirstDate).Count();
                quotationNo++;

                while (count < 999)
                {
                    quotationCode = "QT-" + DateTime.Now.ToString("YYMM") + quotationCode;

                    if (quotationNo < 10) quotationCode = "QNP-" + DateTime.Now.ToString("yyMM") + "000" + quotationNo.ToString();
                    else if (quotationNo < 100) quotationCode = "QNP-" + DateTime.Now.ToString("yyMM") + "00" + quotationNo.ToString();
                    else if (quotationNo < 1000) quotationCode = "QNP-" + DateTime.Now.ToString("yyMM") + "0" + quotationNo.ToString();
                    else quotationCode = "QNP-" + DateTime.Now.ToString("yyMM") + quotationNo.ToString();

                    //if (quotationNo < 10) quotationCode = "QNP-" + "000" + quotationNo.ToString();
                    //else if (quotationNo < 100) quotationCode = "QNP-" + "00" + quotationNo.ToString();
                    //else if (quotationNo < 1000) quotationCode = "QNP-" + "0" + quotationNo.ToString();
                    //else quotationCode = "QNP-" + quotationNo.ToString();

                    if (db.Inventory_Quotation_Invitations.Where(i => i.QuotationCode == quotationCode).FirstOrDefault() == null) return quotationCode;

                    quotationNo++;
                    count++;
                }

                return quotationCode;
            }
        }

        public Boolean saveQuotationInvitationDetails(int QuotationID, QuotationInvitationSendDetails QDetails)
        {
            using (NonProductionCSEntities db = new NonProductionCSEntities())
            {
                Inventory_Quotation_Invitation_Details iqi = new Inventory_Quotation_Invitation_Details();

                iqi.QuotationID = QuotationID;
                iqi.RequisitionID = QDetails.RequisitionID;
                iqi.ItemID = QDetails.ItemID;
                iqi.SupplierCode = QDetails.SupplierCode;
                iqi.ManufacturerCode = QDetails.ManufacturerCode;

                iqi.Quantity = QDetails.Quantity;
                iqi.CreatedOn = DateTime.Now;

                db.Inventory_Quotation_Invitation_Details.Add(iqi);
                db.SaveChanges();

                return true;
            }
        }

        public Inventory_Quotation_Invitations cancelQuotation(CommonDataEntryClass Data)
        {
            using (NonProductionCSEntities db = new NonProductionCSEntities())
            {
                Inventory_Quotation_Invitations quotation = db.Inventory_Quotation_Invitations.FirstOrDefault(q => q.ID == Data.ID);

                if (quotation != null)
                {
                    quotation.IsCanceled = true;

                    quotation.ReasonToCanceled = Data.Remarks;
                    quotation.CanceledBy = Data.EmployeeCode;
                    quotation.CanceledOn = DateTime.Now;

                    db.SaveChanges();

                    return quotation;
                }

                return null;
            }
        }

        public Inventory_Quotation_Invitations getActiveExistingQuotation(int RequisitionID)
        {
            using (NonProductionCSEntities db = new NonProductionCSEntities())
            {
                Inventory_Quotation_Invitation_Details quotationDetials = db.Inventory_Quotation_Invitation_Details.Where(q => q.RequisitionID == RequisitionID).OrderByDescending(c => c.ID).FirstOrDefault();

                if (quotationDetials != null) return db.Inventory_Quotation_Invitations.FirstOrDefault(q => q.ID == quotationDetials.QuotationID && (q.IsCanceled == false || q.IsCanceled == null));
                return null;
            }
        }

        public List<QuotationsNonProduction> getQuotationsNonProduction(int MainGroupID, int ActionGroupID)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                var mainGroupID = new SqlParameter("@MainGroupID", MainGroupID);
                var actionID = new SqlParameter("@ActionGroupID", ActionGroupID);
                return db.Database.SqlQuery<QuotationsNonProduction>("getQuotationsNonProduction @MainGroupID, @ActionGroupID", mainGroupID, actionID).ToList();
            }
        }

        public List<QuotationItemsNP> getQuotationItemsNP(int QuotationID, string QuotationCode)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                var quotationID = new SqlParameter("@QuotationID", QuotationID);
                var quotationCode = new SqlParameter("@QuotationCode", QuotationCode);

                return db.Database.SqlQuery<QuotationItemsNP>("getQuotationItemsNP @QuotationID, @QuotationCode", quotationID, quotationCode).ToList();
            }
        }

        public List<QuotationSuppliersNP> getQuotationSuppliersNP(int QuotationID, string QuotationCode)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                var quotationID = new SqlParameter("@QuotationID", QuotationID);
                var quotationCode = new SqlParameter("@QuotationCode", QuotationCode);

                return db.Database.SqlQuery<QuotationSuppliersNP>("getQuotationSuppliersNP @QuotationID, @QuotationCode", quotationID, quotationCode).ToList();
            }
        }

        public List<Inventory_Quotation_Invitation_Details> getQuotationDetails(int QuotationID)
        {
            using (NonProductionCSEntities db = new NonProductionCSEntities())
            {
                return db.Inventory_Quotation_Invitation_Details.Where(q => q.QuotationID == QuotationID).ToList();
            }
        }

        public List<Bill_PaymentType> getBillPaymentTypes()
        {
            using (InventoryEntities db = new InventoryEntities())
            {
                return db.Bill_PaymentType.Where(q => q.IsActive == true).ToList();
            }
        }

        // QUOTATION RECEIVE

        public Inventory_Quotation_Received receiveQuotation(int QuotationID, CommonDataEntryClass Quotation)
        {
            using (NonProductionCSEntities db = new NonProductionCSEntities())
            {
                Inventory_Quotation_Received quotation = new Inventory_Quotation_Received();

                if (Quotation.ActionGroupID == ActionGroup.RECEIVED)
                {
                    quotation.IsReceiveComplete = true;
                    setQuotationReceived(QuotationID);
                }

                quotation.Remarks = Quotation.Remarks;
                quotation.CreatedByID = Quotation.EmployeeCode;
                quotation.CreatedOn = DateTime.Now;

                db.Inventory_Quotation_Received.Add(quotation);
                db.SaveChanges();

                return quotation;
            }
        }

        public Inventory_Quotation_Received updateQuotationReceive(int ReceiveID, int QuotationID, CommonDataEntryClass Quotation)
        {
            using (NonProductionCSEntities db = new NonProductionCSEntities())
            {
                Inventory_Quotation_Received quotation = db.Inventory_Quotation_Received.FirstOrDefault(q => q.ID == ReceiveID);

                if (quotation != null)
                {
                    if (Quotation.ActionGroupID == ActionGroup.RECEIVED)
                    {
                        quotation.IsReceiveComplete = true;
                        setQuotationReceived(QuotationID);
                    }

                    if (!string.IsNullOrEmpty(Quotation.Remarks)) quotation.Remarks = Quotation.Remarks;

                    quotation.UpdatedByID = Quotation.EmployeeCode;
                    quotation.UpdatedOn = DateTime.Now;

                    db.SaveChanges();
                }

                return quotation;
            }
        }

        public Boolean saveQuotationReceiveDetails(int ReceiveID, Inventory_Quotation_Received_Details Details, string EmployeeCode)
        {
            using (NonProductionCSEntities db = new NonProductionCSEntities())
            {
                Inventory_Quotation_Received_Details qr = new Inventory_Quotation_Received_Details();

                qr.QuotationID = Details.QuotationID;
                qr.ReceiveID = ReceiveID;
                qr.RequisitionID = Details.RequisitionID;
                qr.ItemID = Details.ItemID;
                qr.SupplierCode = Details.SupplierCode;

                qr.ManufacturerCode = Details.ManufacturerCode;
                qr.Quantity = Details.Quantity;
                qr.Rate = Details.Rate;
                qr.CreditDays = Details.CreditDays;
                qr.BillPaymentTypeID = Details.BillPaymentTypeID;

                qr.IsActive = true;

                qr.VendorRemarks = Details.VendorRemarks;
                qr.CreatedByID = EmployeeCode;
                qr.CreatedOn = DateTime.Now;

                db.Inventory_Quotation_Received_Details.Add(qr);
                db.SaveChanges();

                return true;
            }
        }

        public Inventory_Quotation_Received getExistingQuotationReceive(int QuotationID)
        {
            using (NonProductionCSEntities db = new NonProductionCSEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;
                Inventory_Quotation_Received_Details qrd = db.Inventory_Quotation_Received_Details.FirstOrDefault(q => q.QuotationID == QuotationID && q.IsActive == true);

                if (qrd != null) return db.Inventory_Quotation_Received.FirstOrDefault(q => q.ID == qrd.ReceiveID);
                return null;
            }
        }

        public Boolean cancelAllReceive(int QuotationID, string EmployeeID)
        {
            using (NonProductionCSEntities db = new NonProductionCSEntities())
            {
                List<Inventory_Quotation_Received_Details> details = db.Inventory_Quotation_Received_Details.Where(q => q.QuotationID == QuotationID && q.IsActive == true).ToList();

                foreach (Inventory_Quotation_Received_Details qrd in details)
                {
                    if (qrd != null)
                    {
                        qrd.IsActive = false;
                        qrd.UpdatedByID = EmployeeID;
                        qrd.UpdatedOn = DateTime.Now;
                        db.SaveChanges();
                    }
                }

                return true;
            }
        }

        private Boolean setQuotationReceived(int QuotationID)
        {
            using (NonProductionCSEntities db = new NonProductionCSEntities())
            {
                Inventory_Quotation_Invitations qi = db.Inventory_Quotation_Invitations.FirstOrDefault(q => q.ID == QuotationID);
                if (qi != null) qi.IsQuotationReceived = true;
                db.SaveChanges();

                return true;
            }
        }

        public List<Inventory_Quotation_Received_Details> getQuotationReceiveDetails(int QuotationID)
        {
            using (NonProductionCSEntities db = new NonProductionCSEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;
                return db.Inventory_Quotation_Received_Details.Where(q => q.QuotationID == QuotationID
                    //&& q.RequisitionID == RequisitionID
                    && q.IsActive == true).ToList();
            }
        }
    }
}