using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Accounts;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.DTO.Inventory.Requisitions;
using WebERPAPI.Data.Models.PROCESSERVER;
using WebERPAPI.Data.Repository.Accounts;

namespace WebERPAPI.Data.Repository.Inventory
{
    public class BillMasterRepositories : IBillMasterRepositories
    {
        // TEST
        public Exception error = new Exception();

        public object getBillReport(string BillCode)
        {
            try
            {
                SupplierRepositories sRepo = new SupplierRepositories();

                using (InventoryEntities db = new InventoryEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    var Bill = getBill(BillCode);
                    var Supplier = sRepo.getSupplierDetails(Bill.SupplierID);

                    var BillDetails = getBillDetails(BillCode);

                    return new { Bill, Supplier, BillDetails };
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public BillMaster getBillMaster(string BillID)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.BillMasters.Where(b => b.BillID == BillID).FirstOrDefault();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<MasterBill> getBills(string SupplierID, Boolean BillStatus = false, string DateFrom = "", string DateTo = "", string BillCode = "0")
        {
            try
            {
                var billCode = new SqlParameter("@BillCode", BillCode);
                var supplierID = new SqlParameter("@SupplierID", SupplierID);
                var billstatus = new SqlParameter("@BillStatus", BillStatus);
                var dateFrom = new SqlParameter("@DateFrom", DateFrom);
                var dateTo = new SqlParameter("@DateTo", DateTo);

                using (InventoryEntities db = new InventoryEntities())
                {
                    //db.Configuration.LazyLoadingEnabled = false;
                    return db.Database.SqlQuery<MasterBill>("getMasterBills @BillCode, @SupplierID, @BillStatus, @DateFrom, @DateTo", billCode, supplierID, billstatus, dateFrom, dateTo).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<MasterBill> getBillsNotSettled(string SupplierID, string DateFrom = "", string DateTo = "")
        {
            try
            {
                var supplierID = new SqlParameter("@SupplierID", SupplierID);
                var dateFrom = new SqlParameter("@DateFrom", DateFrom);
                var dateTo = new SqlParameter("@DateTo", DateTo);

                using (InventoryEntities db = new InventoryEntities())
                {
                    //db.Configuration.LazyLoadingEnabled = false;
                    return db.Database.SqlQuery<MasterBill>("getMasterBillsNotSettled @SupplierID, @DateFrom, @DateTo", supplierID, dateFrom, dateTo).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public BillInfo getBill(string BillCode)
        {
            try
            {
                var billCode = new SqlParameter("@BillCode", BillCode);

                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.Database.SqlQuery<BillInfo>("getBill @BillCode", billCode).FirstOrDefault();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<SupplierMasterBills> getSupplierBills(string SupplierCode, Boolean BillStatus = false, string DateFrom = "", string DateTo = "")
        {
            try
            {
                var supplierCode = new SqlParameter("@SupplierCode", SupplierCode);
                var billstatus = new SqlParameter("@BillStatus", BillStatus);
                var dateFrom = new SqlParameter("@DateFrom", DateFrom);
                var dateTo = new SqlParameter("@DateTo", DateTo);

                using (InventoryEntities db = new InventoryEntities())
                {
                    //db.Configuration.LazyLoadingEnabled = false;
                    return db.Database.SqlQuery<SupplierMasterBills>("getSupplierMasterBills @SupplierCode, @BillStatus, @DateFrom, @DateTo", supplierCode, billstatus, dateFrom, dateTo).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<MasterBill> getSettledBills(string SupplierCode, string DateFrom, string DateTo)
        {
            try
            {
                var supplierCode = new SqlParameter("@SupplierCode", SupplierCode);
                var dateFrom = new SqlParameter("@DateFrom", DateFrom);
                var dateTo = new SqlParameter("@DateTo", DateTo);

                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.Database.SqlQuery<MasterBill>("getMasterSettledBills @SupplierCode, @DateFrom, @DateTo", supplierCode, dateFrom, dateTo).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<BillDetails> getBillDetails(string BillId)
        {
            try
            {
                var billid = new SqlParameter("@BillID", BillId);

                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.Database.SqlQuery<BillDetails>("getBillDetails @BillID", billid).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<Bill_PaymentType> getBillPaymentTypeList()
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.Bill_PaymentType.Where(p => p.IsActive == true).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean receieveAccountBill(ReceiveBill rbill)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var bill = db.BillMasters.Where(b => b.BillID == rbill.BillId).FirstOrDefault();

                    bill.AccountsReceived = true;
                    bill.AccountsReceiveDate = DateTime.Now;
                    bill.AccountsReceiveBy = rbill.AccountsReceiveBy;
                    bill.AccountsRemarks = rbill.AccountsRemarks;

                    db.SaveChanges();
                }

                return true;
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public Boolean savePaymentDetails(BillPaymentDetails payment)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    Bill_Payment_Details pay = new Bill_Payment_Details();

                    pay.BillID = payment.BillID;
                    pay.PaymentDate = payment.PaymentDate;
                    pay.PaymentTypeId = payment.PaymentTypeId;
                    pay.PaymentStatusId = payment.PaymentStatusId;
                    pay.CheckNo = payment.CheckNo;
                    pay.BankID = payment.BankID;
                    pay.BankBranchName = payment.BankBranchName;
                    pay.PaymentBy = payment.PaymentBy;
                    pay.PaymentAmount = payment.PaymentAmount;
                    pay.Remarks = payment.Remarks;
                    pay.CreatedOn = DateTime.Now;

                    db.Bill_Payment_Details.Add(pay);

                    db.SaveChanges();
                }

                return true;
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public List<BankInfo> getBankList()
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.BankInfoes.Where(b => b.IsActive == true).OrderBy(b => b.BankName).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean setBillSettle(SettleBill bill)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    BillMaster bm = db.BillMasters.Where(b => b.BillID == bill.BillId).FirstOrDefault();
                    if (bm != null)
                    {
                        bm.BillSettleRemarks = bill.Remarks;
                        bm.BillSettledOn = DateTime.Now;
                        bm.BillSettledBy = bill.EmployeeID;
                        bm.IsBillSettled = true;

                        db.SaveChanges();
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

        public List<MasterBillPaymentDetailsReport> getBillPaymentDetailsList(string BillId)
        {
            try
            {
                var billid = new SqlParameter("@BillID", BillId);

                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.Database.SqlQuery<MasterBillPaymentDetailsReport>("getMasterBillPaymentDetails @BillID", billid).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ServiceBillDetails> getServiceBillDetails(string BillId)
        {
            try
            {
                var billid = new SqlParameter("@BillID", BillId);

                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.Database.SqlQuery<ServiceBillDetails>("getServiceBillDetails @BillID", billid).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<Bill_GroupType> getBillGroupList()
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.Bill_GroupType.ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<PurchageOrderPending> getPurchageOrderPendingList(string BillGroupType)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var billGroupType = new SqlParameter("@BillGroupType", BillGroupType);
                    return db.Database.SqlQuery<PurchageOrderPending>("getPurchageOrderForAdvanceRequisition @BillGroupType", billGroupType).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean saveBillPaymentAdvance(BillPaymentAdvance billpaymentadvance)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    Bill_Payment_Advance Advance = new Bill_Payment_Advance();

                    //Advance.AdvancePaymentCode = billpaymentadvance.AdvancePaymentCode;
                    Advance.POID = billpaymentadvance.POID;
                    Advance.BillGroupTypeID = billpaymentadvance.BillGroupTypeID;
                    Advance.SupplierID = billpaymentadvance.SupplierID;
                    Advance.POAmount = billpaymentadvance.POAmount;
                    Advance.AdvancePercent = billpaymentadvance.AdvancePercent;
                    Advance.AdvancePaymentAmount = billpaymentadvance.AdvancePaymentAmount;
                    Advance.IsReceivedFromAccounts = false;
                    Advance.IsUrgent = billpaymentadvance.IsUrgent;
                    Advance.Remarks = billpaymentadvance.Remarks;
                    Advance.CreatedOn = DateTime.Now;
                    Advance.CreatedByID = billpaymentadvance.EmployeeID;

                    db.Bill_Payment_Advance.Add(Advance);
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

        public List<AdvanceRequisition> getAdvanceRequisition(string BillGroupName, int IsReceivedFromAccounts)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var billGroupName = new SqlParameter("@BillGroupType", BillGroupName);
                    var isReceivedFromAccounts = new SqlParameter("@IsReceivedFromAccounts", IsReceivedFromAccounts);

                    return db.Database.SqlQuery<AdvanceRequisition>("getAdvanceRequisition @BillGroupType, @IsReceivedFromAccounts", billGroupName, isReceivedFromAccounts).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<SupplierAdvanceRequisitionHistory> getSupplierAdvancePaymentHistory(string BillGroupName, string SupplierID)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var billGroupName = new SqlParameter("@BillGroupType", BillGroupName);
                    var supplierID = new SqlParameter("@SupplierID", SupplierID);
                    return db.Database.SqlQuery<SupplierAdvanceRequisitionHistory>("getSupplierAdvanceRequisitionHistory @BillGroupType, @SupplierID", billGroupName, supplierID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<AdvanceRequisition> getAdvanceRequisitionApproval(string BillGroupName, int IsReceivedFromAccounts)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var billGroupName = new SqlParameter("@BillGroupType", BillGroupName);
                    var isReceivedFromAccounts = new SqlParameter("@IsReceivedFromAccounts", IsReceivedFromAccounts);

                    return db.Database.SqlQuery<AdvanceRequisition>("getAdvanceRequisitionForApproval @BillGroupType, @IsReceivedFromAccounts", billGroupName, isReceivedFromAccounts).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean saveBillPaymentAdvanceApproval(AdvanceRequisitionApproval Approval)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    Bill_Payment_Advance adv = db.Bill_Payment_Advance.Where(b => b.POID == Approval.POID).FirstOrDefault();

                    if (adv != null)
                    {
                        adv.IsReceivedFromAccounts = true;
                        adv.ApprovalRemarks = Approval.ApprovalRemarks;
                        adv.ApprovedBy = Approval.ApprovedBy;
                        adv.ApprovedOn = DateTime.Now;
                        db.SaveChanges();
                        return true;
                    }
                    return false;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public List<RequisitionPOGRNSummary> getRequisitionPOGRNSummaryList()
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.Database.SqlQuery<RequisitionPOGRNSummary>("getRequisitionPOGRNSummary").ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<SupplierPendingMasterBillReport> getSupplierPendingMasterBillTotal(string DateFrom, string DateTo)
        {
            try
            {
                List<SupplierPendingMasterBillReport> report = new List<SupplierPendingMasterBillReport>();

                using (InventoryEntities db = new InventoryEntities())
                {
                    var dateFrom = new SqlParameter("@DateFrom", DateFrom);
                    var dateTo = new SqlParameter("@DateTo", DateTo);

                    var bills = db.Database.SqlQuery<SupplierPendingMasterBillTotal>("getSupplierPendingMasterBillTotal @DateFrom, @DateTo", dateFrom, dateTo).ToList();

                    foreach (SupplierPendingMasterBillTotal bill in bills)
                    {
                        SupplierPendingMasterBillReport rpt = new SupplierPendingMasterBillReport();

                        rpt.SupplierID = bill.SupplierID;
                        rpt.SupplierName = bill.SupplierName;
                        rpt.TotalBillAmount = bill.TotalBillAmount;
                        rpt.TotalPaid = bill.TotalPaid;
                        rpt.TotalDue = bill.TotalDue;

                        rpt.BillDetails = new List<SupplierMasterBills>();

                        var billDetails = getSupplierBills(bill.SupplierID, false, DateFrom, DateTo);
                        rpt.BillDetails.AddRange(billDetails);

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

        public Boolean saveBillReview(BillReviewNew NewBill)
        {
            try
            {
                using (FMEntities db = new FMEntities())
                {
                    Bill_Review bill = db.Bill_Review.Where(b => b.BillCode == NewBill.BillCode).FirstOrDefault();

                    if (bill == null)
                    {
                        Bill_Review newbill = new Bill_Review();

                        newbill.BillCode = NewBill.BillCode;
                        newbill.AdvancePaid = NewBill.AdvancePaid;
                        newbill.BillAmount = NewBill.BillAmount;

                        newbill.TDS = NewBill.TDS;
                        newbill.AdvanceVAT = NewBill.AdvanceVAT;
                        newbill.OthersDeduction = NewBill.OthersDeduction;
                        newbill.OthersAddition = NewBill.OthersAddition;
                        newbill.TotalPayable = NewBill.TotalPayable;

                        newbill.ChallanBillNo = NewBill.ChallanBillNo;
                        newbill.ChallanBillDate = NewBill.ChallanBillDate;

                        newbill.Remarks = NewBill.Remarks;
                        newbill.CreatedOn = DateTime.Now;
                        newbill.CreatedBy = NewBill.EmployeeID;

                        db.Bill_Review.Add(newbill);
                        db.SaveChanges();
                        return true;
                    }
                    else
                    {
                        bill.AdvancePaid = NewBill.AdvancePaid;
                        bill.BillAmount = NewBill.BillAmount;

                        bill.TDS = NewBill.TDS;
                        bill.AdvanceVAT = NewBill.AdvanceVAT;
                        bill.OthersDeduction = NewBill.OthersDeduction;
                        bill.OthersAddition = NewBill.OthersAddition;
                        bill.TotalPayable = NewBill.TotalPayable;

                        bill.ChallanBillNo = NewBill.ChallanBillNo;
                        bill.ChallanBillDate = NewBill.ChallanBillDate;

                        bill.Remarks = NewBill.Remarks;
                        bill.UpdatedOn = DateTime.Now;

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

        public List<BillReviews> getBillReview(int IsAccountsApproved)
        {
            try
            {
                using (FMEntities db = new FMEntities())
                {
                    var isManagementApproved = new SqlParameter("@IsAccountsApproved", IsAccountsApproved);
                    return db.Database.SqlQuery<BillReviews>("getBillReview @IsAccountsApproved", isManagementApproved).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Voucher_Master saveBillVerify(BillVerify billVerify)
        {
            try
            {
                using (FMEntities db = new FMEntities())
                {
                    var bill = db.Bill_Review.FirstOrDefault(b => b.BillCode == billVerify.BillID);

                    if (bill != null)
                    {
                        bill.AccountsVerifiedBy = billVerify.EmployeeCode;
                        bill.AccountsVerifiedOn = DateTime.Now;
                        bill.IsAccountVerified = true;

                        db.SaveChanges();
                    }
                }

                // Creating Journal Voucher
                JournalVoucherRepositories jv = new JournalVoucherRepositories();
                CommonDataEntryClass jvData = new CommonDataEntryClass();

                jvData.EmployeeCode = billVerify.EmployeeCode;
                jvData.Code = billVerify.BillID;

                return jv.createJournalVoucher(jvData);
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean saveBillApproval(BillVerify billVerify)
        {
            try
            {
                using (FMEntities db = new FMEntities())
                {
                    string[] bills = billVerify.BillIDs.Split(';');

                    foreach (string billid in bills)
                    {
                        var bill = db.Bill_Review.Where(b => b.BillCode == billid).FirstOrDefault();

                        if (bill != null)
                        {
                            bill.ManagementApprovedOn = DateTime.Now;
                            bill.IsManagementApproved = true;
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

        public Boolean rollBackBillVerify(CommonDataEntryClass billVerify)
        {
            try
            {
                using (FMEntities db = new FMEntities())
                {
                    var bill = db.Bill_Review.Where(b => b.BillCode == billVerify.Code).FirstOrDefault();

                    if (bill != null)
                    {
                        bill.IsAccountVerified = false;
                        bill.UpdatedOn = DateTime.Now;
                        db.SaveChanges();
                    }

                    deleteJournalVoucher(billVerify.Code);

                    return true;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public Boolean deleteJournalVoucher(string BillID)
        {
            try
            {
                using (FMEntities db = new FMEntities())
                {
                    var billid = new SqlParameter("@BillID", BillID);
                    db.Database.ExecuteSqlCommand("deleteJournalVoucher @BillID", billid);
                    return true;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public List<BillReviewSummary> getBillReviewSummary(string BillID)
        {
            try
            {
                using (FMEntities db = new FMEntities())
                {
                    var billid = new SqlParameter("@BillID", BillID);
                    return db.Database.SqlQuery<BillReviewSummary>("getBillReviewSummary @BillID", billid).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean getBillReviewRollback(string BillID)
        {
            try
            {
                using (FMEntities db = new FMEntities())
                {
                    var bill = db.Bill_Review.Where(b => b.BillCode == BillID).FirstOrDefault();

                    if (bill != null)
                    {
                        if (bill.IsAccountVerified == null || bill.IsAccountVerified == false)
                        {
                            db.Bill_Review.Remove(bill);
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

        public List<BillAmountDetails> getBillAmountDetails(string BillCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var billCode = new SqlParameter("@BillCode", BillCode);
                    return db.Database.SqlQuery<BillAmountDetails>("getBillAmountDetails @BillCode", billCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public string saveBillNew(BillNew newBill, List<BillNewDetails> billDetails)
        {
            try
            {
                string BillCode = getBillCode();

                if (string.IsNullOrEmpty(BillCode)) return "";

                // Save Bill Master
                using (InventoryEntities db = new InventoryEntities())
                {
                    BillMaster bill = new BillMaster();

                    bill.BillID = BillCode;
                    bill.BillDate = newBill.BillDate.GetValueOrDefault();

                    bill.BillGroup = newBill.BillGroup;
                    bill.BillDescription = newBill.BillDescription;
                    bill.SubmittedBy = newBill.SubmittedBy;
                    bill.SupplierID = newBill.SupplierID;
                    bill.SupplierBillNo = newBill.SupplierBillNo;
                    bill.SBillDate = newBill.SupplierBillDate;
                    bill.Remarks = newBill.Remarks;

                    bill.AccountsReceived = false;

                    bill.CarryingCharge = newBill.CarryingCharge.GetValueOrDefault();
                    bill.LoadingCharge = newBill.LoadingCharge.GetValueOrDefault();
                    bill.OtherCharge = newBill.OtherCharge.GetValueOrDefault();
                    bill.AdvancePaid = newBill.AdvancePaid.GetValueOrDefault();

                    bill.DateAdded = DateTime.Now;
                    bill.AddedBy = newBill.SubmittedBy;

                    bill.Transferred = false;
                    bill.HOTransferred = false;
                    bill.Location = "MIS Bill Submit";
                    bill.MachineNameIP = "MIS";

                    db.BillMasters.Add(bill);

                    db.SaveChanges();

                    // Saving BIll Details

                    string vatChallanNo = "", challanNo = "";

                    foreach (BillNewDetails bd in billDetails)
                    {
                        BillDetail details = new BillDetail();

                        details.BillID = BillCode;
                        details.SLNo = bd.SLNo.GetValueOrDefault();
                        details.ChallanID = bd.ChallanID;

                        details.BillQty = bd.Quantity.GetValueOrDefault();
                        details.BillAmount = bd.BillAmount.GetValueOrDefault();
                        details.Rate = bd.Rate.GetValueOrDefault();
                        details.POID = bd.POID;
                        details.ItemID = bd.MaterialCode;
                        details.GRNID = bd.GRNID;

                        // Unique challan vat entry
                        if (!string.IsNullOrEmpty(bd.ChallanID))
                        {
                            challanNo = bd.ChallanID;
                            if (vatChallanNo.IndexOf("<" + challanNo + ">") == -1)
                            {
                                vatChallanNo += "<" + challanNo + ">";
                                details.VatAmt = bd.VatAmt.GetValueOrDefault();
                            }
                        }

                        //details.VatAmt = bd.VatAmt.GetValueOrDefault();
                        details.AITAmt = 0;

                        details.DateAdded = DateTime.Now;
                        details.AddedBy = newBill.SubmittedBy;

                        db.BillDetails.Add(details);
                        db.SaveChanges();
                    }
                }

                return BillCode;
            }
            catch (Exception ex)
            {
                error = ex;
                return "";
            }
        }

        private string getBillCode()
        {
            try
            {
                string BillCode = "BM" + DateTime.Now.Month.ToString("D2") + DateTime.Now.Year.ToString().Substring(2);
                DateTime monthFirstDate = DateTime.Now.AddDays(-(DateTime.Now.Day - 1));

                using (InventoryEntities db = new InventoryEntities())
                {
                    string billCode = db.BillMasters.Where(b => b.DateAdded >= monthFirstDate).OrderByDescending(b => b.BillID).FirstOrDefault().BillID;
                    return BillCode += (Scripting.valueInt(billCode.Substring(billCode.Length - 4)) + 1).ToString("D4");
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return "";
            }
        }

        public List<BillSuppliers> getBillSuppliers(int IsPendingBill)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var isPendingBill = new SqlParameter("@IsPendingBill", IsPendingBill);
                    return db.Database.SqlQuery<BillSuppliers>("getBillSuppliers @IsPendingBill", isPendingBill).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<Currency> getCurrencies()
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.Currencies.Where(c => c.IsActive == true).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean sendForCorrection(CommonDataEntryClass BillDetails)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var bill = db.BillMasters.FirstOrDefault(b => b.BillID == BillDetails.Code);
                    if (bill != null)
                    {
                        bill.IsBillSettled = false;
                        bill.AccountsReceiveBy = null;
                        bill.AccountsReceiveDate = null;
                        bill.AccountsReceived = false;
                        bill.BillCorrectionRemarks = BillDetails.Remarks;

                        db.SaveChanges();

                        deleteBillReview(BillDetails);

                        UserRepositories uRepo = new UserRepositories();
                        uRepo.sendEmail("", "zakir@labaidpharma.com;mahbub.sharawar@labaidpharma.com", "softadmin@labaidpharma.com;", "Bill Correction Request for " + BillDetails.Code, "<b>Remarks From Accounts ::</b> " + BillDetails.Remarks + " <br> Bill ID: " + BillDetails.Code);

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

        public Boolean deleteBillReview(CommonDataEntryClass BillDetails)
        {
            try
            {
                using (FMEntities db = new FMEntities())
                {
                    var bR = db.Bill_Review.FirstOrDefault(b => b.BillCode == BillDetails.Code);
                    if (bR != null)
                    {
                        bR.IsCanceled = true;
                        bR.CanceledBy = BillDetails.EmployeeCode;
                        bR.CanceledOn = DateTime.Now;
                        bR.ReasonToCancel = BillDetails.Remarks;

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

        public List<BillsByUser> getBillsByUser(string EmployeeID, string SupplierID)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var employeeID = new SqlParameter("@EmployeeID", EmployeeID);
                    var supplierID = new SqlParameter("@SupplierID", SupplierID);
                    return db.Database.SqlQuery<BillsByUser>("getBillsByUser @EmployeeID, @SupplierID", employeeID, supplierID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<Bill_PaymentType> getBillPaymentTypes()
        {
            using (InventoryEntities db = new InventoryEntities())
            {
                return db.Bill_PaymentType.Where(q => q.IsActive == true).ToList();
            }
        }
    }
}