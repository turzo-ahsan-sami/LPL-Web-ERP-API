using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Accounts;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.DTO.Inventory.Material;
using WebERPAPI.DTO.Inventory.Purchase_Orders;
using WebERPAPI.Data.Models.PROCESSERVER;

namespace WebERPAPI.Data.Repository.Inventory.ComparativeStudy
{
    public class PurchaseOrderRepositories
    {
        public Exception error = new Exception();
        public ActivityData data = new ActivityData();

        public List<InternalApprovalMaterialsForPurchaseOrderReport> getInternalApprovalMaterialsForPurchaseOrder()
        {
            try
            {
                List<InternalApprovalMaterialsForPurchaseOrderReport> report = new List<InternalApprovalMaterialsForPurchaseOrderReport>();

                using (InventoryEntities db = new InventoryEntities())
                {
                    List<InternalApprovalMaterialsForPurchaseOrder> data = db.Database.SqlQuery<InternalApprovalMaterialsForPurchaseOrder>("getInternalApprovalMaterialsForPurchaseOrder").ToList();

                    var suppliers = data.Select(s => s.SupplierCode).Distinct();

                    foreach (var supplier in suppliers)
                    {
                        var supl = data.Where(d => d.SupplierCode == supplier).FirstOrDefault();
                        if (supl != null)
                        {
                            InternalApprovalMaterialsForPurchaseOrderReport rpt = new InternalApprovalMaterialsForPurchaseOrderReport();

                            rpt.SupplierCode = supl.SupplierCode;
                            rpt.SupplierName = supl.SupplierName;

                            rpt.SupplierMaterials = new List<PurchaseOrderSupplierMaterials>();

                            var mats = data.Where(m => m.SupplierCode == supplier);

                            foreach (InternalApprovalMaterialsForPurchaseOrder mat in mats)
                            {
                                PurchaseOrderSupplierMaterials supMat = new PurchaseOrderSupplierMaterials();

                                supMat.InternalApprovalCode = mat.InternalApprovalCode;
                                supMat.InternalApprovalID = mat.InternalApprovalID;
                                supMat.InternalApprovalDate = mat.InternalApprovalDate;

                                supMat.CSCode = mat.CSCode;
                                supMat.MaterialCode = mat.MaterialCode;
                                supMat.MaterialName = mat.MaterialName;
                                supMat.VersionNo = mat.VersionNo;
                                supMat.UOM = mat.UOM;
                                supMat.RemainingQuantity = mat.RemainingQuantity;
                                supMat.CSQuantity = mat.CSQuantity;

                                supMat.Price = mat.Price;
                                supMat.DeliveryDate = mat.DeliveryDate;
                                supMat.RequisitionCode = mat.RequisitionCode;

                                supMat.RequisitionQuantity = mat.RequisitionQuantity;
                                supMat.POQuantity = mat.POQuantity;

                                rpt.SupplierMaterials.Add(supMat);
                            }

                            report.Add(rpt);
                        }
                    }
                }

                return report;
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public string getTermsAndConditions()
        {
            try
            {
                using (HRMSEntities db = new HRMSEntities())
                {
                    return db.TermsAndConditions.FirstOrDefault().TermsAndConditions.ToString();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public POMaster savePurchaseOrder(string Subject, string SupplierCode, DateTime DeliveryDate, string ModeOfPayment, string TermsConditions, string CreatedBy)
        {
            try
            {
                string POID = getNewPurchaseOrderCode();

                if (string.IsNullOrEmpty(POID))
                {
                    error = new Exception("Unable to create purchase order code");
                    return null;
                }

                data.ModuleCode = POID;
                data.EmployeeCode = CreatedBy;

                using (InventoryEntities db = new InventoryEntities())
                {
                    POMaster POMaster = new POMaster();

                    POMaster.POID = POID;
                    POMaster.PODate = DateTime.Now;
                    POMaster.SupplierID = SupplierCode;
                    POMaster.ManufacturerID = SupplierCode;
                    POMaster.Subject = Subject;
                    POMaster.RequiredFor = "Production";
                    POMaster.RequiredDate = DeliveryDate;
                    POMaster.DeliveryDate = DeliveryDate;
                    POMaster.ModeofPayment = ModeOfPayment;
                    POMaster.TermsConditions = TermsConditions;
                    POMaster.Currency = "CUR-1";
                    POMaster.IsApproved = false;

                    //POMaster.ApprovedBy = pomaster.ApprovedBy;
                    //POMaster.ApprovedDate = pomaster.ApprovedDate;
                    //POMaster.ApproveComment = pomaster.ApproveComment;

                    POMaster.Location = "";
                    POMaster.MachinenameIP = "";
                    POMaster.Transfered = false;
                    POMaster.HOTransfered = false;
                    POMaster.Addedby = CreatedBy;
                    POMaster.DateAdded = DateTime.Now;

                    //POMaster.Updatedby = pomaster.Updatedby;
                    //POMaster.DateUpdated = pomaster.DateUpdated;

                    db.POMasters.Add(POMaster);
                    db.SaveChanges();

                    return POMaster;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public bool deletePurchaseOrder(string poid)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var purchaseOrder = db.POMasters.Where(q => q.POID == poid && q.IsApproved == false).FirstOrDefault();
                    if (purchaseOrder == null)
                    {
                        error = new Exception("Unable to delete Purchase Order. Purchase order not found or is already approved");
                        return false;
                    }

                    db.POMasters.Remove(purchaseOrder);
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

        public Boolean savePurchaseOrderDetail(string NewPOID, string SupplierCode, int SLNo, string InternalApprovalCode, string RequisitionCode, string MaterialCode, string VersionNo, string UOM, string CountryofOrigin, decimal Quantity, decimal Price, decimal VATPercent, decimal DiscountPercent)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    PODetail PODetail = new PODetail();

                    PODetail.POID = NewPOID;
                    PODetail.SLNo = SLNo;
                    PODetail.RequisitionID = RequisitionCode;
                    PODetail.CSID = InternalApprovalCode;
                    PODetail.MaterialCode = MaterialCode;
                    PODetail.VersionNo = VersionNo;

                    PODetail.CountryofOrigin = CountryofOrigin;

                    PODetail.UOM = UOM;
                    PODetail.Qty = Quantity;
                    PODetail.Rate = Price;

                    var totalAmount = Quantity * Price;
                    decimal VATAmount = (VATPercent / 100) * totalAmount;
                    decimal DiscountAmount = (DiscountPercent / 100) * totalAmount;

                    PODetail.Vat = VATAmount;
                    PODetail.Discount = DiscountAmount;
                    PODetail.TotalValue = VATAmount + totalAmount - DiscountAmount;

                    db.PODetails.Add(PODetail);
                    db.SaveChanges();

                    try
                    {
                        var manuFacturer = new SupplierRepositories().getMaterialSourceApproval(SupplierCode, MaterialCode);
                        if (manuFacturer != null)
                        {
                            var PM = db.POMasters.FirstOrDefault(p => p.POID == NewPOID);
                            if (PM != null)
                            {
                                PM.ManufacturerID = manuFacturer.ManufacturerID;
                                db.SaveChanges();
                            }
                        }
                    }
                    catch { }

                    return true;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public string getNewPurchaseOrderCode()
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var data = db.Database.SqlQuery<SingleValueString>("getPurchaseOrderCode");
                    return data.FirstOrDefault().ReturnValue.ToString();
                }
            }
            catch { return ""; }
        }

        public List<PurchaseOrderReport> getPurchaseOrders(string DateFrom, string DateTo)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var dateFrom = new SqlParameter("@DateFrom", DateFrom);
                    var dateTo = new SqlParameter("@DateTo", DateTo);

                    var data = db.Database.SqlQuery<PurchaseOrders>("getPurchaseOrders @DateFrom, @DateTo", dateFrom, dateTo).ToList();

                    var suppliers = data.Select(p => p.SupplierCode).Distinct();

                    foreach (PurchaseOrders item in data)
                    {
                        item.Materials = new List<PurchaseOrderDetails>();

                        var pod = getPurchaseOrderDetails(item.POID);
                        if (pod != null) item.Materials.AddRange(pod);
                    }

                    List<PurchaseOrderReport> report = new List<PurchaseOrderReport>();

                    foreach (string supplierCode in suppliers)
                    {
                        PurchaseOrderReport rpt = new PurchaseOrderReport();

                        var supplier = data.Where(s => s.SupplierCode == supplierCode).FirstOrDefault();

                        rpt.SupplierCode = supplier.SupplierCode;
                        rpt.SupplierName = supplier.SupplierName;
                        rpt.TotalPOAmount = data.Where(s => s.SupplierCode == supplierCode).Sum(s => s.POAmount).Value;
                        rpt.TotalPO = data.Where(s => s.SupplierCode == supplierCode).Count();

                        rpt.SupplierPurchaseOrders = new List<PurchaseOrders>();
                        var supplierPOs = data.Where(s => s.SupplierCode == supplierCode).ToList();

                        rpt.SupplierPurchaseOrders.AddRange(supplierPOs);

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

        public List<PurchaseOrderDetails> getPurchaseOrderDetails(string POID)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var poID = new SqlParameter("@POID", POID);
                    return db.Database.SqlQuery<PurchaseOrderDetails>("getPurchaseOrderDetails @POID", poID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public object getPurchaseOrderReport(string POID)
        {
            try
            {
                SupplierRepositories sRepo = new SupplierRepositories();

                using (InventoryEntities db = new InventoryEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    List<PurchaseOrderDetails> PODetails = getPurchaseOrderDetails(POID);
                    PurchaseOrder PO = getPurchaseOrder(POID);

                    Supplier supplier = sRepo.getSupplierDetails(PO.SupplierID);

                    return new { PO, PODetails, supplier };
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<MaterialForDesignSubmit> getMaterialForDesignSubmit(int SubmitStatus)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var submitStatus = new SqlParameter("@SubmitStatus", SubmitStatus);
                    return db.Database.SqlQuery<MaterialForDesignSubmit>("getMaterialForDesignSubmit @SubmitStatus", submitStatus).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<PurchaseOrdersReport> getPurchaseOrdersForClose(string SupplierCode, int IsPoClosed)
        {
            try
            {
                List<PurchaseOrdersReport> report = new List<PurchaseOrdersReport>();
                decimal TotalQCPassQuantity = 0;
                decimal Percent = 0;

                using (InventoryEntities db = new InventoryEntities())
                {
                    var supplierCode = new SqlParameter("@SupplierCode", SupplierCode);
                    var isPoClosed = new SqlParameter("@IsPoClosed", IsPoClosed);

                    var purchaseOrders = db.Database.SqlQuery<PurchaseOrdersForClose>("getPurchaseOrdersForClose @SupplierCode, @IsPoClosed", supplierCode, isPoClosed).ToList();

                    foreach (PurchaseOrdersForClose po in purchaseOrders)
                    {
                        PurchaseOrdersReport rpt = new PurchaseOrdersReport();
                        TotalQCPassQuantity = 0;

                        rpt.POID = po.POID;
                        rpt.PODate = po.PODate;
                        rpt.POAmount = po.POAmount;
                        rpt.MaterialCode = po.MaterialCode;
                        rpt.MaterialName = po.MaterialName;
                        rpt.POQuantity = po.POQuantity;
                        rpt.RequisitionID = po.RequisitionID;
                        rpt.VersionNo = po.VersionNo;

                        var grns = getPurchaseOrderGRNDetails(po.POID);

                        rpt.GRNDetails = new List<PurchaseOrderGRNDetails>();
                        rpt.GRNDetails = grns;

                        if (grns != null)
                        {
                            TotalQCPassQuantity = grns.Sum(g => g.QCPassedQty).Value;
                            Percent = ((rpt.POQuantity.GetValueOrDefault() - TotalQCPassQuantity) / rpt.POQuantity.GetValueOrDefault()) * 100;

                            if (Percent < 10 && Percent > -10) rpt.IsReadyToClose = true;
                        }

                        report.Add(rpt);
                    }
                }

                return report.OrderByDescending(r => r.IsReadyToClose).ToList();
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<PurchaseOrdersForBillSubmit> getPurchaseOrdersForBillSubmit(string SupplierCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var supplierCode = new SqlParameter("@SupplierCode", SupplierCode);
                    return db.Database.SqlQuery<PurchaseOrdersForBillSubmit>("getPurchaseOrdersForBillSubmit @SupplierCode", supplierCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<PurchaseOrderGRNDetailsReport> getPurchaseOrdersGRNDetails(string POID)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var poID = new SqlParameter("@POID", POID);
                    var GRNDetails = db.Database.SqlQuery<PurchaseOrdersGRNDetails>("getPurchaseOrdersGRNDetails @POID", poID).ToList();

                    List<PurchaseOrderGRNDetailsReport> report = new List<PurchaseOrderGRNDetailsReport>();

                    List<GRNMaster> GRNs = db.GRNMasters.Where(g => g.POID == POID).ToList();
                    foreach (GRNMaster gm in GRNs)
                    {
                        PurchaseOrderGRNDetailsReport rpt = new PurchaseOrderGRNDetailsReport();

                        rpt.GRNID = gm.GRNID;
                        rpt.GRNDate = gm.GRNDate;
                        rpt.ReceiveType = gm.ReceiveType;
                        rpt.SupplierID = gm.SupplierID;
                        rpt.POID = gm.POID;
                        rpt.LCID = gm.LCID;
                        rpt.ProjectCD = gm.ProjectCD;
                        rpt.IssueID = gm.IssueID;
                        rpt.QCPriority = gm.QCPriority;
                        rpt.IsApproved = gm.IsApproved;
                        rpt.ApprovedBy = gm.ApprovedBy;
                        rpt.ApprovedDate = gm.ApprovedDate;
                        rpt.ApproveComment = gm.ApproveComment;
                        rpt.Source = gm.Source;
                        rpt.StorageCondition = gm.StorageCondition;
                        rpt.Indication = gm.Indication;
                        rpt.NoofConRec = gm.NoofConRec;
                        rpt.Status = gm.Status;
                        rpt.ChallanNo = gm.ChallanNo;
                        rpt.ChallanDate = gm.ChallanDate;

                        var grd = GRNDetails.Where(g => g.GRNID == gm.GRNID);

                        rpt.GRNDetails = new List<PurchaseOrdersGRNDetails>();
                        rpt.GRNDetails.AddRange(grd);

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

        public Boolean closePurchaseOrder(POMaster po)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var pom = db.POMasters.Where(p => p.POID == po.POID).FirstOrDefault();

                    if (pom != null)
                    {
                        pom.POID = po.POID;
                        pom.IsPOClosed = true;
                        pom.POClosedBy = po.POClosedBy;
                        pom.POClosedOn = DateTime.Now;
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

        public List<PurchaseOrderSuppliersForClose> getPurchaseOrderSuppliersForClose(int IsPOClose)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var isPOClose = new SqlParameter("@IsPOClose", IsPOClose);
                    return db.Database.SqlQuery<PurchaseOrderSuppliersForClose>("getPurchaseOrderSuppliersForClose @IsPOClose", isPOClose).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<PurchaseOrderGRNDetails> getPurchaseOrderGRNDetails(string POID)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var pOID = new SqlParameter("@POID", POID);
                    return db.Database.SqlQuery<PurchaseOrderGRNDetails>("getPurchaseOrderGRNDetails @POID", pOID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public object getPurchaseOrderByRequisitionCode(string RequisitionCode, string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    return (from p in db.POMasters
                            join pd in db.PODetails on p.POID equals pd.POID
                            join s in db.Suppliers on p.SupplierID equals s.SupplierID
                            where pd.MaterialCode == MaterialCode && pd.RequisitionID == RequisitionCode
                            select new { POID = p.POID, PODate = p.DeliveryDate, SupplierCode = s.SupplierID, SupplierName = s.SupplierName }).FirstOrDefault();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<PurchaseOrderMaterials> getPurchaseOrderMaterials(string POID)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var pOID = new SqlParameter("@POID", POID);
                    return db.Database.SqlQuery<PurchaseOrderMaterials>("getPurchaseOrderMaterials @POID", pOID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<PurchaseOrderQCPassReport> getPurchaseOrderQCPassReport()
        {
            try
            {
                List<PurchaseOrderQCPassReport> report = new List<PurchaseOrderQCPassReport>();

                int TotalPO = 0, TotalPOClosable = 0;
                decimal Percent = 0;

                using (InventoryEntities db = new InventoryEntities())
                {
                    var data = db.Database.SqlQuery<PurchaseOrderQCPassData>("getPurchaseOrderQCPassReport").ToList();

                    var suppliers = data.GroupBy(s => s.SupplierCode).Select(s => s.FirstOrDefault().SupplierCode).ToList();

                    foreach (string SupplierCode in suppliers)
                    {
                        TotalPO = TotalPOClosable = 0;

                        var pos = data.Where(p => p.SupplierCode == SupplierCode).ToList();

                        foreach (PurchaseOrderQCPassData po in pos)
                        {
                            if (po.QCPassedQuantity.GetValueOrDefault() > 0)
                            {
                                Percent = ((po.POQuantity.GetValueOrDefault() - po.QCPassedQuantity.GetValueOrDefault()) / po.POQuantity.GetValueOrDefault()) * 100;
                                if (Percent > -10 && Percent < 10) TotalPOClosable++;
                            }
                        }

                        PurchaseOrderQCPassReport rpt = new PurchaseOrderQCPassReport();

                        rpt.SupplierCode = SupplierCode;
                        rpt.SupplierName = data.Where(p => p.SupplierCode == SupplierCode).FirstOrDefault().SupplierName;
                        rpt.TotalPO = pos.Count();
                        rpt.TotalPOClosable = TotalPOClosable;

                        rpt.POList = pos;

                        report.Add(rpt);
                    }
                }

                return report;
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<PurchaseOrderDetailsByRequisition> getPurchaseOrderDetailsByRequisition(string RequisitionCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var requisitionCode = new SqlParameter("@RequisitionCode", RequisitionCode);
                    return db.Database.SqlQuery<PurchaseOrderDetailsByRequisition>("getPurchaseOrderDetailsByRequisition @RequisitionCode", requisitionCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<LatestPOAndGRN> getLatestPOAndGRN(string SourceType)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var sourceType = new SqlParameter("@SourceType", SourceType);
                    return db.Database.SqlQuery<LatestPOAndGRN>("getLatestPOAndGRN @SourceType", sourceType).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public PurchaseOrder getPurchaseOrder(string POID)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var poid = new SqlParameter("@POID", POID);
                    return db.Database.SqlQuery<PurchaseOrder>("getPurchaseOrder @POID", poid).FirstOrDefault();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean cancelPurchaseOrder(CommonDataEntryClass Data)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    POMaster po = db.POMasters.FirstOrDefault(c => c.POID == Data.Code);

                    po.IsPOCanceled = true;
                    po.POCanceledOn = DateTime.Now;
                    po.CanceledBy = Data.EmployeeCode;
                    po.POCanceledReason = Data.Remarks;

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

        public Boolean unlockPurchaseOrder(CommonDataEntryClass Data)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    POMaster po = db.POMasters.FirstOrDefault(c => c.POID == Data.Code);

                    po.IsApproved = false;
                    po.DateUpdated = DateTime.Now;
                    po.Updatedby = Data.EmployeeCode;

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

        public Boolean forceClosePurchaseOrder(CommonDataEntryClass Data)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    POMaster po = db.POMasters.FirstOrDefault(c => c.POID == Data.Code);

                    if (po != null)
                    {
                        po.IsPOClosed = true;
                        po.POClosedRemarks = Data.Remarks;
                        po.POClosedOn = DateTime.Now;
                        po.POClosedBy = Data.EmployeeCode;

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

        public List<PurchaseOrdersClosed> getPurchaseOrdersClosed(string SupplierCode, string DateFrom, string DateTo)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var supplierCode = new SqlParameter("@SupplierCode", SupplierCode);
                    var dateFrom = new SqlParameter("@DateFrom", DateFrom);
                    var dateTo = new SqlParameter("@DateTo", DateTo);

                    return db.Database.SqlQuery<PurchaseOrdersClosed>("getPurchaseOrdersClosed @SupplierCode, @DateFrom, @DateTo", supplierCode, dateFrom, dateTo).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean verifyPurchaseOrder(CommonDataEntryClass Data)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    POMaster po = db.POMasters.FirstOrDefault(c => c.POID == Data.Code);

                    if (po != null)
                    {
                        po.IsVerified = true;
                        po.VerifiedRemarks = Data.Remarks;
                        po.VerifiedOn = DateTime.Now;
                        po.VerifiedBy = Data.EmployeeCode;

                        po.IsApproved = true;
                        po.ApprovedBy = Data.EmployeeCode;
                        po.ApprovedDate = DateTime.Now;
                        po.ApproveComment = Data.Remarks;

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

        public List<PurchaseOrdersForVerification> getPurchaseOrderForVerification()
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.Database.SqlQuery<PurchaseOrdersForVerification>("getPurchaseOrdersForVerification").ToList();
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