using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.DTO.Inventory.Material;
using WebERPAPI.DTO.Inventory.Requisitions;
using WebERPAPI.Data.Models.PROCESSERVER;
using WebERPAPI.Data.Repository.Inventory.ComparativeStudy;
using WebERPAPI.Data.Repository.NotificationRepos;
using WebERPAPI.Library;

namespace WebERPAPI.Data.Repository.Inventory
{
    public class RequisitionRepositories : IRequisitionRepositories
    {
        public List<MaterialSupplierDetails> supplierList;
        public List<MaterialApprovedSources> supplierImport;

        public Exception error = new Exception();

        private class NewRequisition
        {
            public string RequisitionID { get; set; }
        }

        public string saveNewRequisition(string EmployeeCode, string MaterialTypeCode, string Remarks)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var employeeCode = new SqlParameter("@EmployeeCode", EmployeeCode);
                    var materialTypeCode = new SqlParameter("@MaterialTypeCode", MaterialTypeCode);
                    var remarks = new SqlParameter("@Remarks", Remarks);

                    var requisition = db.Database.SqlQuery<NewRequisition>("createPPICNewRequisition @EmployeeCode, @MaterialTypeCode, @Remarks", employeeCode, materialTypeCode, remarks).ToList();
                    return requisition.FirstOrDefault().RequisitionID;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return "";
            }
        }

        public int saveRequisitionDetails(string RequisitionID, int SerialNo, string MaterialCode, decimal Quantity, string Version, DateTime DeliveryDate, string MaterialGrade, string ModeOfShipment)
        {
            try
            {
                if (string.IsNullOrEmpty(Version) || Version.CompareTo("undefined") == 0) Version = "";
                if (string.IsNullOrEmpty(MaterialGrade) || MaterialGrade.CompareTo("undefined") == 0) MaterialGrade = "";

                using (InventoryEntities db = new InventoryEntities())
                {
                    var requisitionID = new SqlParameter("@RequisitionID", RequisitionID);
                    var serialNo = new SqlParameter("@SNNo", SerialNo);
                    var materialCode = new SqlParameter("@MaterialCode", MaterialCode);
                    var deliveryDate = new SqlParameter("@DeliveryDate", DeliveryDate);
                    var version = new SqlParameter("@Version", Version);
                    var quantity = new SqlParameter("@Quantity", Quantity);
                    var materialGrade = new SqlParameter("@MaterialGrade", MaterialGrade);
                    var modeOfShipment = new SqlParameter("@ModeOfShipment", ModeOfShipment);

                    db.Database.ExecuteSqlCommand("savePPIC_POReqDetail @RequisitionID, @SNNo, @MaterialCode, @DeliveryDate, @Version, @Quantity, @MaterialGrade, @ModeOfShipment ", requisitionID, serialNo, materialCode, deliveryDate, version, quantity, materialGrade, modeOfShipment).ToString();
                }
                return 1;
            }
            catch (Exception ex)
            {
                error = ex;
                return 0;
            }
        }

        public Boolean deletePPICRequisition(string RequisitionID, string EmployeeID)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var requisition = db.POReqs.Where(r => r.RequisitionID == RequisitionID).FirstOrDefault();
                    db.POReqs.Remove(requisition);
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

        public POReqDetail getMaterialRequisitionDetails(string RequisitionCode, string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.POReqDetails.Where(r => r.RequisitionID == RequisitionCode && r.MaterialCode == MaterialCode).FirstOrDefault();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public POReq getMaterialRequisition(string RequisitionCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.POReqs.Where(r => r.RequisitionID == RequisitionCode).FirstOrDefault();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean saveRequisitionFollowUp(RequisitionFollowUpNew Dataem, string EmployeeName)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    RequisitionFollowUp rf = new RequisitionFollowUp();

                    rf = db.RequisitionFollowUps.Where(r => r.RequisitionCode == Dataem.RequisitionCode && r.MaterialCode == Dataem.MaterialCode && r.IsClosed == false).FirstOrDefault();

                    if (rf == null)
                    {
                        rf = new RequisitionFollowUp();
                        rf.EntryDate = Dataem.EntryDate;
                        rf.MaterialCode = Dataem.MaterialCode;
                        rf.RequisitionCode = Dataem.RequisitionCode;
                        rf.CreatedBy = EmployeeName;
                        rf.CreatedOn = DateTime.Now;
                        rf.ActualAvailableDate = Dataem.ActualAvailableDate;
                        rf.RemarksFromFactory = Dataem.RemarksFromFactory;
                        rf.RemarksFromSCM = Dataem.RemarksFromSCM;
                        rf.TentativeAvailableDate = Dataem.TentativeAvailableDate;

                        rf.IsUrgent = Dataem.IsUrgent;

                        db.RequisitionFollowUps.Add(rf);
                    }
                    else
                    {
                        rf.EntryDate = Dataem.EntryDate;
                        rf.UpdatedOn = DateTime.Now;
                        rf.Updatedby = EmployeeName;
                        rf.ActualAvailableDate = Dataem.ActualAvailableDate;
                        rf.RemarksFromFactory = Dataem.RemarksFromFactory;
                        rf.RemarksFromSCM = Dataem.RemarksFromSCM;
                        rf.TentativeAvailableDate = Dataem.TentativeAvailableDate;

                        rf.IsUrgent = Dataem.IsUrgent;
                    }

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

        public Boolean updateRequisitionFollowUp(RequisitionFollowUpNew Dataem, string EmployeeName)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    RequisitionFollowUp rf = new RequisitionFollowUp();

                    rf = db.RequisitionFollowUps.Where(r => r.RequisitionCode == Dataem.RequisitionCode && r.MaterialCode == Dataem.MaterialCode).FirstOrDefault();

                    if (rf != null)
                    {
                        rf.EntryDate = Dataem.EntryDate;
                        rf.IsClosed = Dataem.IsClosed;
                        rf.UpdatedOn = DateTime.Now;
                        rf.Updatedby = EmployeeName;
                        rf.ActualAvailableDate = Dataem.ActualAvailableDate;
                        rf.RemarksFromFactory = Dataem.RemarksFromFactory;
                        rf.RemarksFromSCM = Dataem.RemarksFromSCM;
                        rf.TentativeAvailableDate = Dataem.TentativeAvailableDate;
                    }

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

        public List<RequisitionFollowUpList> getRequisitionFollowUp()
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.Database.SqlQuery<RequisitionFollowUpList>("getRequisitionFollowUp").ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public string getRequisitionMaterialStatus(string RequisitionCode, string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var requisitionCode = new SqlParameter("@RequisitionCode", RequisitionCode);
                    var materialCode = new SqlParameter("@MaterialCode", MaterialCode);

                    return db.Database.SqlQuery<SingleValueString>("getRequisitionMaterialStatus @RequisitionCode, @MaterialCode", requisitionCode, materialCode).FirstOrDefault().ReturnValue;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<RequisitionAllMaterialPurchaseStatus> getRequisitionAllMaterialPurchaseStatus()
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.Database.SqlQuery<RequisitionAllMaterialPurchaseStatus>("getRequisitionAllMaterialPurchaseStatus ").ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public object getRequistionReport(string RequisitionCode)
        {
            try
            {
                QuotationLocalRepositories repo = new QuotationLocalRepositories();
                PurchaseOrderRepositories pRepo = new PurchaseOrderRepositories();
                GRNRepositories gRepo = new GRNRepositories();
                LCRepositories lcRepo = new LCRepositories();

                using (InventoryEntities db = new InventoryEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;
                    Requisition Requisition = getRequisition(RequisitionCode);
                    List<RequisitionDetails> Details = getRequisitionDetails(RequisitionCode);

                    string MaterialCode = "";
                    if (Details.Count() > 0) MaterialCode = Details.FirstOrDefault().MaterialCode;

                    var PODetails = pRepo.getPurchaseOrderDetailsByRequisition(RequisitionCode);
                    var LCDetails = lcRepo.getLCDetailsByRequisition(RequisitionCode);
                    var GRN = gRepo.getGRNByRequisition(RequisitionCode, MaterialCode);
                    var GRNDetails = gRepo.getGRNDetailsByRequisition(RequisitionCode, MaterialCode);

                    var MaterialQuotations = getMaterialQuotations(MaterialCode);

                    // MATERIAL LATEST REQUISITIONS
                    var LatestRequisition = new MaterialRepositories().getMaterialRequisitions(MaterialCode);

                    return new { Requisition, Details, PODetails, LCDetails, GRN, GRNDetails, LatestRequisition, MaterialQuotations };
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<RequisitionBySearch> getRequisitionBySearch(string SearchText)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var searchText = new SqlParameter("@SearchText", JSONSerialize.DecodeBase64(SearchText));
                    return db.Database.SqlQuery<RequisitionBySearch>("getRequisitionBySearch @SearchText", searchText).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Requisition getRequisition(string RequisitionCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var requisitionid = new SqlParameter("@RequisitionCode", RequisitionCode);
                    return db.Database.SqlQuery<Requisition>("getRequisition @RequisitionCode", requisitionid).FirstOrDefault();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<RequisitionQuantitySummary> getRequisitionQuantitySummary(string RequisitionCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var requisitionid = new SqlParameter("@RequisitionCode", RequisitionCode);
                    return db.Database.SqlQuery<RequisitionQuantitySummary>("getRequisitionQuantitySummary @RequisitionCode", requisitionid).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<RequisitionSummaryReport> getPPICRequisitionReport()
        {
            try
            {
                List<RequisitionSummaryReport> report = new List<RequisitionSummaryReport>();

                var data = getRequisitionQuantitySummary("0");

                foreach (RequisitionQuantitySummary req in data)
                {
                    RequisitionSummaryReport rpt = new RequisitionSummaryReport();

                    rpt.ApprovedDate = req.ApprovedDate;
                    rpt.CreatedBy = req.CreatedBy;
                    rpt.MaterialCode = req.MaterialCode;
                    rpt.MaterialName = req.MaterialName;
                    rpt.ReqDate = req.ReqDate;
                    rpt.RequisitionID = req.RequisitionID;
                    rpt.IsApproved = req.IsApproved;

                    rpt.RequisitionQuantity = req.RequisitionQuantity;
                    rpt.POQuantity = req.POQuantity;
                    rpt.LCQuantity = req.LCQuantity;
                    rpt.GRNQuantity = req.GRNQuantity;
                    rpt.RemainingQuantity = req.RemainingQuantity;

                    rpt.VersionNo = req.VersionNo;

                    decimal matreq = data.Where(m => m.MaterialCode == req.MaterialCode).Sum(m => m.RemainingQuantity).GetValueOrDefault();

                    rpt.MaterialRemainingQuantity = matreq;

                    report.Add(rpt);
                }

                return report;
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean cancelRequisition(RequisitionCancel data)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    //var requisition = db.POReqs.Where(r => r.RequisitionID == data.RequisitionCode).FirstOrDefault();

                    //if (requisition ==null) {
                    //    return false;
                    //}

                    //requisition.IsCanceled = true;
                    //requisition.CanceledBy = data.EmployeeCode;
                    //requisition.CanceledOn = DateTime.Now;
                    //requisition.ReasonToCancel = data.ReasonToCancel;

                    //db.SaveChanges();

                    var requisitionCode = new SqlParameter("@RequisitionCode", data.RequisitionCode);
                    var reasonToCancel = new SqlParameter("@ReasonToCancel", data.ReasonToCancel);
                    var canceledBy = new SqlParameter("@CanceledBy", data.EmployeeCode);

                    db.Database.ExecuteSqlCommand("cancelRequisition @RequisitionCode, @ReasonToCancel,  @CanceledBy", requisitionCode, reasonToCancel, canceledBy);

                    return true;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public Boolean updateRequisition(List<RequisitionMaterialUpdate> data, string RequisitionCode, string EmployeeCode, string Remarks)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var requisition = db.POReqs.Where(r => r.RequisitionID == RequisitionCode).FirstOrDefault();

                    if (requisition != null)
                    {
                        requisition.Remarks = Remarks;
                        requisition.DateUpdated = DateTime.Now;
                        requisition.Updatedby = EmployeeCode;

                        db.SaveChanges();
                    }

                    List<POReqDetail> oldReqs = new List<POReqDetail>();

                    try
                    {
                        oldReqs = db.POReqDetails.Where(r => r.RequisitionID == RequisitionCode).ToList();
                    }
                    catch { }

                    foreach (RequisitionMaterialUpdate reqDetails in data)
                    {
                        var ReqDel = db.POReqDetails.Where(r => r.RequisitionID == RequisitionCode && r.MaterialCode == reqDetails.MaterialCode).FirstOrDefault();

                        if (ReqDel != null)
                        {
                            ReqDel.Qty = reqDetails.Quantity;
                            ReqDel.DeliveryDate = reqDetails.DeliveryDate;
                            ReqDel.VersionNo = reqDetails.VersionNo;

                            db.SaveChanges();
                        }
                    }

                    // Sending Email Notification
                    new EmailRepositories().SendEmailForRequsitionUpdate(requisition.RequisitionID, oldReqs);

                    return true;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public List<RequisitionCanceled> getRequisitionCanceled(string MaterialCode = "0")
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var materialCode = new SqlParameter("@MaterialCode", MaterialCode);
                    return db.Database.SqlQuery<RequisitionCanceled>("getRequisitionCanceled @MaterialCode", materialCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<RequisitionPending> getRequisitionPPICPending(string SourceType)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var sourceType = new SqlParameter("@SourceType", SourceType);
                    return db.Database.SqlQuery<RequisitionPending>("getRequisitionPPICPending @SourceType", sourceType).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<RequisitionPending> getRequisitionPending(string SourceType, string RequisitionCode, int IsPPICRequisition, int ShowAll)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var sourceType = new SqlParameter("@SourceType", SourceType);
                    var requisitionCode = new SqlParameter("@RequisitionCode", RequisitionCode);
                    var isPPICRequisition = new SqlParameter("@IsPPICRequisition", IsPPICRequisition);
                    var showAll = new SqlParameter("@ShowAll", ShowAll);

                    List<RequisitionPending> data = db.Database.SqlQuery<RequisitionPending>("getRequisitionPending @SourceType, @RequisitionCode, @IsPPICRequisition, @ShowAll", sourceType, requisitionCode, isPPICRequisition, showAll).ToList();

                    foreach (RequisitionPending req in data)
                    {
                        List<RequisitionMaterials> reqMats = getRequisitionMaterials(req.RequisitionID, ShowAll);

                        if (reqMats.Count() > 0 && reqMats[0].Source.ToLower().IndexOf("import") == -1)
                        {
                            req.IsLocalSource = true;
                            req.Source = reqMats[0].Source;
                        }

                        req.Materials = new List<RequisitionMaterials>();
                        req.Materials.AddRange(reqMats);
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

        public List<RequisitionMaterials> getRequisitionMaterials(string RequisitionCode, int ShowAll)
        {
            try
            {
                if (RequisitionCode == "PR-02613")
                {
                }

                using (InventoryEntities db = new InventoryEntities())
                {
                    var requisitionCode = new SqlParameter("@RequisitionCode", RequisitionCode);
                    var showAll = new SqlParameter("@ShowAll", ShowAll);

                    return db.Database.SqlQuery<RequisitionMaterials>("getRequisitionDetails @RequisitionCode, @ShowAll", requisitionCode, showAll).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<RequisitionDetails> getRequisitionDetails(string RequisitionCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var requisitionCode = new SqlParameter("@RequisitionCode", RequisitionCode);
                    var showAll = new SqlParameter("@ShowAll", "1");
                    return db.Database.SqlQuery<RequisitionDetails>("getRequisitionDetails @RequisitionCode, @ShowAll", requisitionCode, showAll).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        // LOCAL
        public List<RequisitionDetails> getRequisitionMaterialList(string RequisitionCodes)
        {
            try
            {
                List<RequisitionDetails> materials = new List<RequisitionDetails>();
                supplierList = new List<MaterialSupplierDetails>();

                MaterialRepositories mRepo = new MaterialRepositories();

                using (InventoryEntities db = new InventoryEntities())
                {
                    if (RequisitionCodes.Substring(RequisitionCodes.Length - 1, 1) == ",") RequisitionCodes = RequisitionCodes.Substring(0, RequisitionCodes.Length - 1);

                    string[] codes = RequisitionCodes.Split(',');
                    int index = 0;

                    foreach (string code in codes)
                    {
                        var requisitionCode = new SqlParameter("@RequisitionCode", code);
                        var showAll = new SqlParameter("@ShowAll", "0");

                        List<RequisitionDetails> mats = db.Database.SqlQuery<RequisitionDetails>("getRequisitionDetails @RequisitionCode, @ShowAll", requisitionCode, showAll).ToList();

                        foreach (RequisitionDetails rd in mats)
                        {
                            materials.Add(rd);

                            var suppliers = mRepo.getMaterialSupplierDetails(rd.MaterialCode);

                            foreach (MaterialSupplierDetails supplier in suppliers)
                            {
                                var sp = supplierList.Where(s => s.SupplierID == supplier.SupplierID).FirstOrDefault();
                                if (sp == null)
                                {
                                    supplier.ColorCode = Scripting.getColorCode(index);
                                    supplierList.Add(supplier);

                                    if (supplier.ColorCodeList == null) supplier.ColorCodeList = new List<ColorCodes>();
                                    supplier.ColorCodeList.Add(new ColorCodes() { ColorCode = Scripting.getColorCode(index) });
                                }
                                else
                                {
                                    if (sp.ColorCodeList == null) sp.ColorCodeList = new List<ColorCodes>();
                                    sp.ColorCodeList.Add(new ColorCodes() { ColorCode = Scripting.getColorCode(index) });
                                }

                                rd.SupplierIDList += supplier.SupplierID + ", ";
                                rd.Suppliers += Library.TextConvert.getFirstWord(supplier.SupplierName) + ", ";
                            }

                            rd.ColorCode = Scripting.getColorCode(index);
                            index++;
                        }
                    }
                }

                materials = materials.OrderBy(m => m.DeliveryDate).ToList();
                supplierList = supplierList.OrderBy(p => p.SupplierName).ToList();

                return materials;
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        /// IMPORT
        ///

        public List<RequisitionDetails> getRequisitionImportMaterialList(string RequisitionCodes)
        {
            try
            {
                List<RequisitionDetails> materials = new List<RequisitionDetails>();
                supplierImport = new List<MaterialApprovedSources>();

                MaterialRepositories mRepo = new MaterialRepositories();

                using (InventoryEntities db = new InventoryEntities())
                {
                    if (RequisitionCodes.Substring(RequisitionCodes.Length - 1, 1) == ",") RequisitionCodes = RequisitionCodes.Substring(0, RequisitionCodes.Length - 1);

                    string[] codes = RequisitionCodes.Split(',');
                    int index = 0;

                    foreach (string code in codes)
                    {
                        var requisitionCode = new SqlParameter("@RequisitionCode", code);
                        var showAll = new SqlParameter("@ShowAll", "0");

                        List<RequisitionDetails> mats = db.Database.SqlQuery<RequisitionDetails>("getRequisitionDetails @RequisitionCode, @ShowAll", requisitionCode, showAll).ToList();

                        foreach (RequisitionDetails rd in mats)
                        {
                            materials.Add(rd);

                            var suppliers = mRepo.getMaterialApprovedSources(rd.MaterialCode);

                            foreach (MaterialApprovedSources supplier in suppliers)
                            {
                                var sp = supplierImport.Where(s => s.IndentorID == supplier.IndentorID).FirstOrDefault();
                                if (sp == null)
                                {
                                    supplier.ColorCode = Scripting.getColorCode(index);
                                    supplierImport.Add(supplier);

                                    if (supplier.ColorCodeList == null) supplier.ColorCodeList = new List<ColorCodes>();
                                    supplier.ColorCodeList.Add(new ColorCodes() { ColorCode = Scripting.getColorCode(index) });
                                }
                                else
                                {
                                    if (sp.ColorCodeList == null) sp.ColorCodeList = new List<ColorCodes>();
                                    sp.ColorCodeList.Add(new ColorCodes() { ColorCode = Scripting.getColorCode(index) });
                                }

                                rd.SupplierIDList += supplier.SupplierID + ", ";
                                rd.Suppliers += Library.TextConvert.getFirstWord(supplier.SupplierName) + ", ";
                            }

                            rd.ColorCode = Scripting.getColorCode(index);
                            index++;
                        }
                    }
                }

                materials = materials.OrderBy(m => m.DeliveryDate).ToList();
                supplierImport = supplierImport.OrderBy(p => p.IndentorName).ToList();

                return materials;
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public string createSplitRequisition(string BaseRequisitionCode, string MaterialCode, decimal Quantity, string ModeOfShipment)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    BaseRequisitionCode = BaseRequisitionCode.Replace("_NEW", "");

                    var baseReq = db.POReqs.Where(r => r.RequisitionID == BaseRequisitionCode).FirstOrDefault();
                    var baseReqDetails = db.POReqDetails.Where(r => r.RequisitionID == BaseRequisitionCode && r.MaterialCode == MaterialCode).FirstOrDefault();

                    if (baseReq != null && !string.IsNullOrEmpty(baseReq.SplittedRequisitionID)) return baseReq.SplittedRequisitionID;
                    else
                    {
                        string NewRequisitionID = saveNewRequisition(baseReq.Addedby, baseReq.MaterialGroup, baseReq.Remarks);

                        if (!string.IsNullOrEmpty(NewRequisitionID))
                        {
                            saveRequisitionDetails(NewRequisitionID, 1, MaterialCode, Quantity, baseReqDetails.VersionNo, baseReqDetails.DeliveryDate, baseReqDetails.MaterialGrade, ModeOfShipment);
                        }

                        decimal BaseQuantity = baseReqDetails.Qty, NewQuantity = baseReqDetails.Qty - Quantity;

                        var baseReqNew = db.POReqs.Where(r => r.RequisitionID == NewRequisitionID).FirstOrDefault();

                        baseReqNew.IsApproved = true;
                        baseReqNew.ApprovedBY = baseReq.ApprovedBY;
                        baseReqNew.ApprovedDate = baseReq.ApprovedDate;

                        baseReq.IsRequisitionSplitted = true;
                        baseReq.SplitRequisitionRemarks = "Requisition splitted. Base Quantity: " + baseReqDetails.Qty + ", New Qty: " + NewQuantity;
                        baseReq.SplittedRequisitionID = NewRequisitionID;
                        baseReqDetails.Qty = NewQuantity;

                        db.SaveChanges();

                        return NewRequisitionID;
                    }
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return "";
            }
        }

        public List<RequisitionStatusReport> getRequisitionStatusReport(string DateFrom, string DateTo, string SourceType)
        {
            try
            {
                if (DateFrom == "0") DateFrom = DateTime.Now.AddYears(-1).ToString("yyyy-MM-dd");
                if (DateTo == "0") DateTo = DateTime.Now.ToString("yyyy-MM-dd");

                using (InventoryEntities db = new InventoryEntities())
                {
                    var dateFrom = new SqlParameter("@DateFrom", DateFrom);
                    var dateTo = new SqlParameter("@DateTo", DateTo);
                    var sourceType = new SqlParameter("@SourceType", SourceType);

                    return db.Database.SqlQuery<RequisitionStatusReport>("getRequisitionStatusReport @DateFrom, @DateTo, @SourceType", dateFrom, dateTo, sourceType).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean rollbackRequisition(CommonDataEntryClass Data)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    // Comparative Study
                    if (Data.TypeID == 0)
                    {
                        // LOCAL

                        // Purchase Order
                        PODetail pd = db.PODetails.FirstOrDefault(p => p.RequisitionID == Data.Code);

                        if (pd != null)
                        {
                            POMaster pm = db.POMasters.FirstOrDefault(p => p.POID == pd.POID);

                            if (pm != null)
                            {
                                pm.IsPOCanceled = true;
                                pm.POCanceledOn = DateTime.Now;
                                pm.CanceledBy = Data.EmployeeCode;
                                pm.POCanceledReason = Data.Remarks;

                                db.SaveChanges();
                            }
                        }

                        var CSD = db.Comparative_Study_Details.FirstOrDefault(c => c.RequisitionCode == Data.Code);

                        if (CSD != null)
                        {
                            Comparative_Study cs = db.Comparative_Study.FirstOrDefault(c => c.ID == CSD.CSID);

                            if (cs != null)
                            {
                                cs.IsCanceled = true;
                                cs.CanceledOn = DateTime.Now;
                                cs.CanceledBy = Data.EmployeeCode;
                                cs.ReasonToCanceled = Data.Remarks;

                                db.SaveChanges();
                            }
                        }

                        // Quotation Receive

                        var qRD = db.Quotation_Received_Details.FirstOrDefault(q => q.RequisitionCode == Data.Code);
                        if (qRD != null)
                        {
                            var qR = db.Quotation_Received.FirstOrDefault(q => q.ID == qRD.QuotationReceiveID);

                            if (qR != null)
                            {
                                qR.IsCanceled = true;
                                qR.CanceledOn = DateTime.Now;
                                qR.CanceledBy = Data.EmployeeCode;
                                qR.ReasonToCanceled = Data.Remarks;

                                db.SaveChanges();
                            }

                            // Quotation Invitation
                            var qi = db.Quotation_Invitations.FirstOrDefault(q => q.ID == qRD.QuotationInvitationID);

                            if (qi != null)
                            {
                                qi.IsCanceled = true;
                                qi.CanceledOn = DateTime.Now;
                                qi.CanceledBy = Data.EmployeeCode;
                                qi.ReasonToCanceled = Data.Remarks;

                                db.SaveChanges();
                            }
                        }
                    }
                    else
                    {
                        // IMPORT

                        QuotationImportRepositories qRepo = new QuotationImportRepositories();
                        ComparativeStudyImportRepositories cRepo = new ComparativeStudyImportRepositories();

                        // Cancel CS
                        if (cRepo.cancelComparativeStudy(Data.Code, Data.EmployeeCode, Data.Remarks))
                        {
                            // Cancel Quotation Receive
                            qRepo.cancelQuotationReceive(Data.Code, Data.EmployeeCode, Data.Remarks);

                            // Cancel Quotation Invitation
                            qRepo.cancelQuotationInvitation(Data.Code, Data.EmployeeCode, Data.Remarks);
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

        public List<MaterialQuotations> getMaterialQuotations(string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var materialCode = new SqlParameter("@MaterialCode", MaterialCode);
                    return db.Database.SqlQuery<MaterialQuotations>("getMaterialQuotations @MaterialCode", materialCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public PartsAndMachineAccessoriesLog savePartsAndMachineLog(PartsAndMachineLogs newPAM)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    PartsAndMachineAccessoriesLog pam = db.PartsAndMachineAccessoriesLogs.FirstOrDefault(l => l.ID == newPAM.ID);

                    if (pam == null)
                    {
                        //SAVE NEW PartsAndMachineAccessoriesLog

                        PartsAndMachineAccessoriesLog newpam = new PartsAndMachineAccessoriesLog();

                        newpam.RequisitionCode = newPAM.RequisitionCode;
                        newpam.ProductName = newPAM.ProductName;
                        newpam.Quantity = newPAM.Quantity;
                        newpam.ProformaInvoiceNumber = newPAM.ProformaInvoiceNumber;
                        newpam.ProformaInvoiceDate = newPAM.ProformaInvoiceDate;

                        newpam.LCNo = newPAM.LCNo;
                        newpam.LCDate = newPAM.LCDate;
                        newpam.LCValue = newPAM.LCValue;
                        newpam.Remarks = newPAM.Remarks;
                        newpam.CreatedByID = newPAM.EmployeeID;
                        newpam.IsActive = true;

                        newpam.CreatedOn = DateTime.Now;

                        db.PartsAndMachineAccessoriesLogs.Add(newpam);
                        db.SaveChanges();

                        return newpam;
                    }
                    else
                    {
                        // UPDATE PartsAndMachineAccessoriesLog

                        pam.RequisitionCode = newPAM.RequisitionCode;
                        pam.ProductName = newPAM.ProductName;
                        pam.Quantity = newPAM.Quantity;
                        pam.ProformaInvoiceNumber = newPAM.ProformaInvoiceNumber;
                        pam.ProformaInvoiceDate = newPAM.ProformaInvoiceDate;

                        pam.LCNo = newPAM.LCNo;
                        pam.LCDate = newPAM.LCDate;
                        pam.LCValue = newPAM.LCValue;
                        pam.Remarks = newPAM.Remarks;
                        pam.UpdatedByID = newPAM.EmployeeID;
                        pam.UpdatedOn = DateTime.Now;

                        db.SaveChanges();

                        return pam;
                    }
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public PartsAndMachineAccessoriesLog deletePartsAndMachineLog(int LogId, string EmployeeID)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    PartsAndMachineAccessoriesLog pam = db.PartsAndMachineAccessoriesLogs.FirstOrDefault(l => l.ID == LogId);
                    if (pam != null)
                    {
                        pam.IsActive = false;
                        pam.UpdatedByID = EmployeeID;
                        pam.UpdatedOn = DateTime.Now;

                        db.SaveChanges();
                    }

                    return pam;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<PartsAndMachineAccessoriesLog> getPartsAndMachineAccessoriesLog()
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.PartsAndMachineAccessoriesLogs.Where(p => p.IsActive == true).ToList();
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