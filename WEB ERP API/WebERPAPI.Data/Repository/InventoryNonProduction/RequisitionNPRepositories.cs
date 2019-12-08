using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Inventory.Procurement;
using WebERPAPI.Data.Models.PROCESSERVER;
using WebERPAPI.Data.Repository.Inventory;

namespace WebERPAPI.Data.Repository.InventoryNonProduction
{
    public class RequisitionNPRepositories
    {
        /// --------------------
        /// NEW REQUISITION
        /// --------------------

        public Inventory_Requisitions createInventoryRequisition(InventoryRequisitionNew Data)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;

                Inventory_Requisitions ir = db.Inventory_Requisitions.Where(o => o.ID == Data.ID).FirstOrDefault();

                if (ir == null)
                {
                    //SAVE NEW InventoryRequisitions

                    string RequisitionCode = getRequisitionCode(Data.MainGroupID.GetValueOrDefault());

                    if (string.IsNullOrEmpty(RequisitionCode))
                    {
                        throw new Exception("Failed to generate requisition code. Please try again.");
                    }

                    Inventory_Requisitions newir = new Inventory_Requisitions();

                    newir.RequisitionCode = RequisitionCode;
                    newir.MainGroupID = Data.MainGroupID;
                    newir.StoreID = Data.StoreID;
                    newir.RequisitionTypeID = Data.RequisitionTypeID;
                    newir.Remarks = Data.Remarks;

                    newir.CreatedOn = DateTime.Now;
                    newir.CreatedByID = Data.EmployeeID;

                    db.Inventory_Requisitions.Add(newir);
                    db.SaveChanges();

                    return newir;
                }
                else
                {
                    // UPDATE InventoryRequisitions

                    ir.MainGroupID = Data.MainGroupID;
                    ir.StoreID = Data.StoreID;
                    ir.RequisitionTypeID = Data.RequisitionTypeID;
                    ir.Remarks = Data.Remarks;

                    ir.UpdatedOn = DateTime.Now;
                    ir.UpdatedByID = Data.EmployeeID;

                    db.SaveChanges();
                }

                return ir;
            }
        }

        public Inventory_Requisitions updateInventoryRequisition(InventoryRequisitionNew Data)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;

                Inventory_Requisitions ir = db.Inventory_Requisitions.Where(o => o.ID == Data.ID).FirstOrDefault();
                if (ir == null) return null;
                else
                {
                    // UPDATE InventoryRequisitions

                    ir.MainGroupID = Data.MainGroupID;
                    ir.StoreID = Data.StoreID;
                    ir.RequisitionTypeID = Data.RequisitionTypeID;
                    if (!string.IsNullOrEmpty(Data.Remarks)) ir.Remarks = Data.Remarks;

                    ir.UpdatedOn = DateTime.Now;
                    ir.UpdatedByID = Data.EmployeeID;

                    db.SaveChanges();
                }

                return ir;
            }
        }

        public Boolean saveRequisitionMonths(int RequisitionID, InventoryRequisitionNew NewReq)
        {
            try
            {
                if (string.IsNullOrEmpty(NewReq.Months)) return false;

                // Removing existing months if update
                using (ProcurementEntities db = new ProcurementEntities())
                {
                    List<Inventory_Requisition_For_Months> forMonths = db.Inventory_Requisition_For_Months.Where(m => m.RequisitionID == RequisitionID).ToList();
                    if (forMonths != null && forMonths.Count > 0)
                    {
                        db.Inventory_Requisition_For_Months.RemoveRange(forMonths);
                        db.SaveChanges();
                    }
                }
            }
            catch { }

            // Saving new

            using (ProcurementEntities db = new ProcurementEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;

                string[] Months = NewReq.Months.Split(';');
                foreach (string month in Months)
                {
                    if (string.IsNullOrEmpty(month)) continue;

                    string[] st = month.Split(',');
                    int MonthNo = Scripting.getMonthNumberFromMonthYear(month, ',');
                    int YearNo = Scripting.valueInt(st[1]);

                    Inventory_Requisition_For_Months newMonth = new Inventory_Requisition_For_Months();

                    newMonth.RequisitionID = RequisitionID;
                    newMonth.ForDate = new DateTime(YearNo, MonthNo, 1);

                    db.Inventory_Requisition_For_Months.Add(newMonth);
                    db.SaveChanges();
                }

                return true;
            }
        }

        public Boolean saveRequisitionBrands(int RequisitionID, InventoryRequisitionNew NewReq)
        {
            try
            {
                if (string.IsNullOrEmpty(NewReq.BrandIds)) return false;

                // Removing existing brands if update
                using (ProcurementEntities db = new ProcurementEntities())
                {
                    List<Inventory_Requisition_For_Brands> forBrands = db.Inventory_Requisition_For_Brands.Where(m => m.RequisitionID == RequisitionID).ToList();
                    if (forBrands != null && forBrands.Count > 0)
                    {
                        db.Inventory_Requisition_For_Brands.RemoveRange(forBrands);
                        db.SaveChanges();
                    }
                }
            }
            catch { }

            // Saving new

            using (ProcurementEntities db = new ProcurementEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;

                string[] BrandIds = NewReq.BrandIds.Split(';');
                foreach (string brandid in BrandIds)
                {
                    if (string.IsNullOrEmpty(brandid)) continue;

                    Inventory_Requisition_For_Brands newBrand = new Inventory_Requisition_For_Brands();

                    newBrand.RequisitionID = RequisitionID;
                    newBrand.BrandID = Scripting.valueInt(brandid);

                    db.Inventory_Requisition_For_Brands.Add(newBrand);
                    db.SaveChanges();
                }

                return true;
            }
        }

        public Boolean deleteExistingRequisitionDetails(int RequisitionID, string EmployeeID)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;

                List<Inventory_Requisition_Items> Details = db.Inventory_Requisition_Items.Where(r => r.RequisitionID == RequisitionID && r.IsActive == true).ToList();

                foreach (Inventory_Requisition_Items detail in Details)
                {
                    deleteRequisitionItem(RequisitionID, detail.ItemID.GetValueOrDefault(), EmployeeID);
                }

                return true;
            }
        }

        public Inventory_Requisition_Items deleteRequisitionItem(int RequisitionID, int ItemID, string EmployeeID)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;

                Inventory_Requisition_Items details = db.Inventory_Requisition_Items.FirstOrDefault(r => r.RequisitionID == RequisitionID && r.ItemID == ItemID && r.IsActive == true);

                if (details != null)
                {
                    details.IsActive = false;
                    details.UpdatedById = EmployeeID;
                    details.UpdatedOn = DateTime.Now;

                    db.SaveChanges();
                }
                else return details;

                return details;
            }
        }

        private string getRequisitionCode(int MainGroupId)
        {
            string RequisitionCode = "";
            DateTime currentMonthStart = DateTime.Now.AddDays(-(DateTime.Now.Day - 1));

            using (ProcurementEntities db = new ProcurementEntities())
            {
                //var subGroup = db.Inventory_Item_SubGroup.FirstOrDefault(g => g.ID == SubGroupId);
                //if (subGroup == null) return "";

                var mainGroup = db.Inventory_Item_MainGroup.FirstOrDefault(g => g.ID == MainGroupId);
                if (mainGroup == null) return "";

                var inventoryTypes = db.Inventory_Types.FirstOrDefault(g => g.ID == mainGroup.InventoryTypeID);
                if (inventoryTypes == null) return "";

                int requisitionNo = db.Inventory_Requisitions.Where(r => r.CreatedOn >= currentMonthStart).Count();
                //int requisitionNo = db.Inventory_Requisitions.Where(r => r.MainGroupID == MainGroupId && r.CreatedOn >= currentMonthStart).Count();
                requisitionNo = 0;

                Boolean isFree = false;
                int x = 0;

                while (!isFree)
                {
                    requisitionNo++;
                    x++;
                    if (x > 1000) return "";

                    if (requisitionNo < 10) RequisitionCode = inventoryTypes.CodePrefix + "-" + DateTime.Now.ToString("yyMM") + "00" + requisitionNo.ToString();
                    else if (requisitionNo < 100) RequisitionCode = inventoryTypes.CodePrefix + "-" + DateTime.Now.ToString("yyMM") + "0" + requisitionNo.ToString();
                    else RequisitionCode = inventoryTypes.CodePrefix + "-" + DateTime.Now.ToString("yyMM") + requisitionNo.ToString();

                    if (db.Inventory_Requisitions.Where(i => i.RequisitionCode == RequisitionCode).FirstOrDefault() == null) return RequisitionCode;
                }
            }

            return RequisitionCode;
        }

        public Boolean saveInventoryRequisitionDetails(int RequisitionID, InventoryRequisitionItems Item)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                // Finding existing  InventoryRequisitionItems

                Inventory_Requisition_Items iri = db.Inventory_Requisition_Items.Where(i => i.RequisitionID == RequisitionID
                    && i.ID == Item.ItemID).FirstOrDefault();

                if (iri == null)
                {
                    //SAVE NEW InventoryRequisitionItems

                    Inventory_Requisition_Items newiri = new Inventory_Requisition_Items();

                    newiri.RequisitionID = RequisitionID;
                    newiri.ItemID = Item.ItemID;
                    newiri.Purpose = Item.Purpose;
                    newiri.OrderNo = Item.OrderNo;
                    newiri.VersionID = Item.VersionID;

                    newiri.IsActive = true;

                    newiri.Quantity = Item.Quantity;
                    newiri.DeliveryDate = Item.DeliveryDate;
                    newiri.CreatedOn = DateTime.Now;

                    db.Inventory_Requisition_Items.Add(newiri);
                    db.SaveChanges();
                    return true;
                }
                else
                {
                    // UPDATE InventoryRequisitionItems

                    iri.RequisitionID = RequisitionID;
                    iri.ItemID = Item.ItemID;
                    iri.Purpose = Item.Purpose;
                    iri.OrderNo = Item.OrderNo;
                    iri.VersionID = Item.VersionID;

                    iri.IsActive = true;

                    iri.Quantity = Item.Quantity;
                    iri.DeliveryDate = Item.DeliveryDate;

                    db.SaveChanges();
                    return true;
                }
            }
        }

        public List<RequistionSearchItems> getRequisitionsBySearch(int InventoryTypeID, string DateFrom, string DateTo, string SearchText)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                var inventoryTypeID = new SqlParameter("@InventoryTypeID", InventoryTypeID);
                var dateFrom = new SqlParameter("@DateFrom", DateFrom);
                var dateTo = new SqlParameter("@DateTo", DateTo);
                var searchText = new SqlParameter("@SearchText", SearchText);

                return db.Database.SqlQuery<RequistionSearchItems>("getInventoryRequisitions @InventoryTypeID, @DateFrom, @DateTo, @SearchText", inventoryTypeID, dateFrom, dateTo, searchText).ToList();
            }
        }

        public List<RequistionSearchItems> getRequisitionsWithMaterialsForApproval(int ActionID)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                var actionID = new SqlParameter("@ActionID", ActionID);
                return db.Database.SqlQuery<RequistionSearchItems>("getInventoryRequisitionsForApproval @ActionID", actionID).ToList();
            }
        }

        // -- 2 = VERIFIED, 3 = APPROVED
        public List<InventoryRequisitionsForApproval> getRequisitionsForApproval(int ActionID)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                var actionID = new SqlParameter("@ActionID", ActionID);
                return db.Database.SqlQuery<InventoryRequisitionsForApproval>("getInventoryRequisitionsForApproval @ActionID", actionID).ToList();
            }
        }

        // VERIFY & APPROVAL

        public Inventory_Requisitions verifyInventoryRequisition(int ActionID, CommonDataEntryClass Data)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;

                var req = db.Inventory_Requisitions.FirstOrDefault(r => r.ID == Data.ID);
                if (req != null)
                {
                    // Verify
                    if (ActionID == ActionGroup.VERIFIED)
                    {
                        req.IsVerified = true;
                        req.VerifiedOn = DateTime.Now;
                        req.VerifiedByID = Data.EmployeeCode;
                        req.VerifyRemarks = Data.Remarks;
                    }

                    // Approval
                    else if (ActionID == ActionGroup.APPROVED)
                    {
                        req.IsApproved = true;
                        req.ApprovedOn = DateTime.Now;
                        req.ApprovedById = Data.EmployeeCode;
                        req.ApprovalRemarks = Data.Remarks;
                    }
                    else throw new Exception("Unknown Action ID. Action ID = " + ActionID);
                    db.SaveChanges();

                    return req;
                }

                return null;
            }
        }

        public object getRequisitionDetails(int RequisitionID)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;

                var Requisition = db.Inventory_Requisitions.FirstOrDefault(r => r.ID == RequisitionID); //getInventoryRequisition(RequisitionID);
                var RequisitionItems = db.Inventory_Requisition_Items.Where(r => r.ID == RequisitionID).ToList();

                return new { Requisition, RequisitionItems };
            }
        }

        public InventoryRequisition getInventoryRequisition(int RequisitionID)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                var requisitionID = new SqlParameter("@RequisitionID", RequisitionID);
                InventoryRequisition requisition = db.Database.SqlQuery<InventoryRequisition>("getInventoryRequisition @RequisitionID", requisitionID).FirstOrDefault();

                requisition.RequisitionForMonths = getInventoryRequisitionForMonths(RequisitionID);
                requisition.RequisitionForBrands = getInventoryRequisitionForBrands(RequisitionID);
                return requisition;
            }
        }

        public InventoryRequisitionSignatures getInventoryRequisitionSignatures(int RequisitionID)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                var requisitionID = new SqlParameter("@RequisitionID", RequisitionID);
                return db.Database.SqlQuery<InventoryRequisitionSignatures>("getInventoryRequisitionSignatures @RequisitionID", requisitionID).FirstOrDefault();
            }
        }

        public object getRequisitionReport(string RequisitionCode, int RequisitionID)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                if (RequisitionID == 0)
                {
                    var Req = db.Inventory_Requisitions.FirstOrDefault(r => r.RequisitionCode == RequisitionCode); //getInventoryRequisition(RequisitionID);
                    if (Req == null) return null;
                    else RequisitionID = Req.ID;
                }

                var Requisition = getInventoryRequisition(RequisitionID);
                var RequisitionSignatures = getInventoryRequisitionSignatures(RequisitionID);
                var RequisitionDetails = getInventoryRequisitionDetails(RequisitionID);

                return new { Requisition, RequisitionDetails, RequisitionSignatures };
            }
        }

        public List<InventoryRequisitionDetails> getInventoryRequisitionDetails(int RequisitionID)
        {
            InventorySettingsRepositories repo = new InventorySettingsRepositories();

            using (ProcurementEntities db = new ProcurementEntities())
            {
                var requisitionID = new SqlParameter("@RequisitionID", RequisitionID);
                var Items = db.Database.SqlQuery<InventoryRequisitionDetails>("getInventoryRequisitionDetails @RequisitionID", requisitionID).ToList();

                foreach (InventoryRequisitionDetails item in Items)
                {
                    item.Specifications = new List<ItemSpecification>();
                    List<ItemSpecification> specs = getItemSpecifications(item.ItemID.GetValueOrDefault());

                    item.ItemNameWithSpec = repo.getItemnameWithSpec(item.ItemName, specs);
                    if (specs != null) item.Specifications.AddRange(specs);
                }

                return Items;
            }
        }

        public List<InventoryPrivilege> getInventoryPrivilege(int inventorytypeid, int userid)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;

                List<InventoryPrivilege> Report = new List<InventoryPrivilege>();

                List<Inventory_Item_MainGroup> mainGroups = db.Inventory_Item_MainGroup.Where(g => g.InventoryTypeID == inventorytypeid).ToList();

                List<Inventory_MainGroup_Users> userGroups = db.Inventory_MainGroup_Users.Where(g => g.UserID == userid).ToList();

                foreach (Inventory_Item_MainGroup mainGroup in mainGroups)
                {
                    InventoryPrivilege rpt = new InventoryPrivilege();

                    rpt.MainGroupID = mainGroup.ID;
                    rpt.MainGroupName = mainGroup.GroupName;
                    rpt.HasPrivilege = false;

                    if (userGroups != null)
                    {
                        if (userGroups.FirstOrDefault(u => u.MainGroupID == mainGroup.ID) != null) rpt.HasPrivilege = true;
                    }

                    Report.Add(rpt);
                }

                return Report;
            }
        }

        public Boolean saveInventoryPrivilege(InventoryPrivilegeNew Data)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                if (Data.HasPrivilege)
                {
                    Inventory_MainGroup_Users mu = new Inventory_MainGroup_Users();
                    mu.MainGroupID = Data.MainGroupID;
                    mu.UserID = Data.UserID;
                    mu.CreatedByID = Data.EmployeeID;
                    mu.CreatedOn = DateTime.Now;

                    db.Inventory_MainGroup_Users.Add(mu);
                    db.SaveChanges();
                    return true;
                }
                else
                {
                    var mu = db.Inventory_MainGroup_Users.Where(m => m.MainGroupID == Data.MainGroupID && m.UserID == Data.UserID).FirstOrDefault();

                    if (mu != null)
                    {
                        db.Inventory_MainGroup_Users.Remove(mu);
                        db.SaveChanges();

                        return true;
                    }
                    return false;
                }
            }
        }

        public List<Inventory_Item_SubGroup_Specifications> getItemGroupSpecifications(int ItemID)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                Inventory_Items item = db.Inventory_Items.FirstOrDefault(i => i.ID == ItemID);
                if (item == null) return null;
                return db.Inventory_Item_SubGroup_Specifications.Where(s => s.SubGroupID == item.SubGroupId && s.IsActive == true).ToList();
            }
        }

        public string getInventoryRequisitionForMonths(int RequisitionID)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                List<Inventory_Requisition_For_Months> forMonths = db.Inventory_Requisition_For_Months.Where(m => m.RequisitionID == RequisitionID).ToList();

                if (forMonths != null && forMonths.Count > 0)
                {
                    string months = "";
                    foreach (Inventory_Requisition_For_Months month in forMonths)
                    {
                        months += month.ForDate.GetValueOrDefault().ToString("MMM,yyyy") + "; ";
                    }

                    return months;
                }
            }

            return "";
        }

        public string getInventoryRequisitionForBrands(int RequisitionID)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                string brandNames = "";

                var requisitionID = new SqlParameter("@RequisitionID", RequisitionID);
                var Brands = db.Database.SqlQuery<RequisitionBrands>("getInventoryRequisitionBrands @RequisitionID", requisitionID).ToList();

                foreach (RequisitionBrands brand in Brands)
                {
                    brandNames += brand.BrandName + ", ";
                }

                return Scripting.removeLastComma(brandNames);
            }
        }

        public Inventory_Items deleteInventoryItem(int ItemID, string EmployeeID)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;

                // Finding existing  Inventory_Items

                Inventory_Items it = db.Inventory_Items.Where(o => o.ID == ItemID).FirstOrDefault();

                if (it != null)
                {
                    // UPDATE Inventory_Items

                    it.IsActive = false;
                    it.UpdatedByID = EmployeeID;
                    it.UpdatedOn = DateTime.Now;

                    db.SaveChanges();
                    return it;
                }

                return null;
            }
        }

        public object getItemReport(int itemid, string itemcode)
        {
            InventorySettingsRepositories repo = new InventorySettingsRepositories();

            using (ProcurementEntities db = new ProcurementEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;

                // ITEM
                Inventory_Items item = null;
                if (itemid == 0) item = db.Inventory_Items.FirstOrDefault(i => i.ItemCode == itemcode);
                else item = db.Inventory_Items.FirstOrDefault(i => i.ID == itemid);

                if (item == null) return null;

                List<ItemSpecification> Specs = getItemSpecifications(item.ID);

                InventoryItems Item = repo.getInventoryItem(item.ID);
                Item.ItemNameWithSpec = repo.getItemnameWithSpec(item.ItemName, Specs);

                // SUB GROUP
                Inventory_Item_SubGroup SubGroup = db.Inventory_Item_SubGroup.FirstOrDefault(s => s.ID == item.SubGroupId);
                if (SubGroup == null) return null;

                // MAIN GROUP
                Inventory_Item_MainGroup MainGroup = db.Inventory_Item_MainGroup.FirstOrDefault(m => m.ID == SubGroup.MainGroupID);

                // SPEC
                List<InventoryItemSpecifications> Specifications = repo.getInventoryItemSpecifications(item.ID, 0, false);

                return new { MainGroup, SubGroup, Item, Specifications };
            }
        }

        public List<string> getItemUOM()
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;
                return db.UnitOfMeasurements.Where(s => s.IsActive == true).Select(s => s.UOM).Distinct().ToList<string>();
            }
        }

        public List<Inventory_Requisition_Type> getRequisitionTypes()
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;
                return db.Inventory_Requisition_Type.Where(t => t.IsActive == true).ToList();
            }
        }

        public Inventory_Items getInventoryItem(int ItemID)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;
                return db.Inventory_Items.FirstOrDefault(i => i.ID == ItemID);
            }
        }

        public List<ItemSpecification> getItemSpecifications(int ItemID)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                var itemID = new SqlParameter("@ItemID", ItemID);
                var subGroupID = new SqlParameter("@SubGroupID", "0");
                var showInNameOnly = new SqlParameter("@ShowInNameOnly", false);

                return db.Database.SqlQuery<ItemSpecification>("getInventoryItemSpecifications @ItemID, @SubGroupID, @ShowInNameOnly", itemID, subGroupID, showInNameOnly).ToList();
            }
        }
    }
}