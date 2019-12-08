using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.DTO.Inventory.Procurement;
using WebERPAPI.DTO.Inventory.Requisitions;
using WebERPAPI.Data.Models.PROCESSERVER;

namespace WebERPAPI.Data.Repository.Inventory
{
    public class InventorySettingsRepositories
    {
        public List<InventoryTypes> getInventoryTypes()
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;
                return db.Database.SqlQuery<InventoryTypes>("getInventoryTypes").ToList();
            }
        }

        public List<InventoryStores> getInventoryStores(int InventoryTypeId)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                var inventoryTypeId = new SqlParameter("@InventoryTypeId", InventoryTypeId);
                return db.Database.SqlQuery<InventoryStores>("getInventoryStores @InventoryTypeId", inventoryTypeId).ToList();
            }
        }

        public Boolean saveInventoryTypeAndStore(CommonDataEntryClass Data)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                var typeStores = db.Inventory_TypesAndStore.Where(t => t.InventoryStoreID == Data.ID && t.InventoryTypeID == Data.TypeID && t.IsActive == true).FirstOrDefault();

                if (typeStores == null)
                {
                    Inventory_TypesAndStore its = new Inventory_TypesAndStore();

                    its.InventoryStoreID = Data.ID;
                    its.InventoryTypeID = Data.TypeID;
                    its.IsActive = true;
                    its.CreatedByID = Data.EmployeeCode;
                    its.CreatedOn = DateTime.Now;

                    db.Inventory_TypesAndStore.Add(its);
                    db.SaveChanges();

                    return true;
                }
                else
                {
                    typeStores.InventoryStoreID = Data.ID;
                    typeStores.InventoryTypeID = Data.TypeID;
                    typeStores.IsActive = false;
                    typeStores.CreatedByID = Data.EmployeeCode;
                    typeStores.CreatedOn = DateTime.Now;

                    db.SaveChanges();
                }

                return true;
            }
        }

        public object getInventoryTypesAndStores()
        {
            List<InventoryTypesAndStores> Report = new List<InventoryTypesAndStores>();

            using (ProcurementEntities db = new ProcurementEntities())
            {
                List<InventoryTypes> Types = getInventoryTypes();

                var inventoryTypeId = new SqlParameter("@InventoryTypeId", "0");
                List<InventoryStores> typesAndstores = db.Database.SqlQuery<InventoryStores>("getInventoryStores @InventoryTypeId", inventoryTypeId).ToList();

                List<Inventory_Stores> Stores = db.Inventory_Stores.Where(s => s.IsActive == true).ToList();

                foreach (Inventory_Stores store in Stores)
                {
                    InventoryTypesAndStores rpt = new InventoryTypesAndStores();

                    rpt.StoreID = store.ID;
                    rpt.StoreName = store.StoreName;
                    rpt.StoreDescription = store.Description;

                    var typeStore = typesAndstores.Where(ts => ts.StoreID == store.ID).ToList();

                    if (typeStore != null)
                    {
                        rpt.TypesList = new List<InventoryStores>();
                        rpt.TypesList.AddRange(typeStore);
                    }

                    Report.Add(rpt);
                }

                return new { Types, Report };
            }
        }

        public Boolean deleteMainGroupSupplier(int maingroupid, string suppliercode, string EmployeeID)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;

                var Supplier = db.Inventory_MainGroup_Suppliers.FirstOrDefault(s => s.MainGroupID == maingroupid && s.SupplierCode == suppliercode);

                if (Supplier != null)
                {
                    Supplier.IsActive = false;
                    Supplier.UpdatedByID = EmployeeID;
                    Supplier.UpdatedOn = DateTime.Now;
                    //db.Inventory_MainGroup_Suppliers.Remove(Supplier);
                    db.SaveChanges();
                }

                return true;
            }
        }

        public Boolean saveMainGroupSupplier(int MainGroupID, string SupplierCode, string EmployeeCode)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;

                var Supplier = db.Inventory_MainGroup_Suppliers.FirstOrDefault(s => s.MainGroupID == MainGroupID && s.SupplierCode == SupplierCode);

                if (Supplier == null)
                {
                    Inventory_MainGroup_Suppliers ns = new Inventory_MainGroup_Suppliers();

                    ns.MainGroupID = MainGroupID;
                    ns.SupplierCode = SupplierCode;
                    ns.CreatedOn = DateTime.Now;
                    ns.CreatedByID = EmployeeCode;
                    ns.IsActive = true;

                    db.Inventory_MainGroup_Suppliers.Add(ns);
                    db.SaveChanges();
                }

                return true;
            }
        }

        public Boolean deleteExistingSubGroupSpecification(int SubGroupID)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;

                List<Inventory_Item_SubGroup_Specifications> specs = db.Inventory_Item_SubGroup_Specifications.Where(o => o.SubGroupID == SubGroupID).ToList();

                foreach (Inventory_Item_SubGroup_Specifications spec in specs)
                {
                    spec.IsActive = false;
                    db.SaveChanges();
                }

                return true;
            }
        }

        public Inventory_Types deleteInventoryType(int TypeID, string EmployeeID)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;

                // Finding existing  InventoryTypes

                Inventory_Types it = db.Inventory_Types.Where(o => o.ID == TypeID).FirstOrDefault();

                if (it != null)
                {
                    // UPDATE InventoryTypes

                    it.IsActive = false;
                    it.UpdatedByID = EmployeeID;
                    it.UpdatedOn = DateTime.Now;

                    db.SaveChanges();
                    return it;
                }

                return null;
            }
        }

        public Inventory_Types saveInventoryTypes(CommonDataEntryClass Data)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;

                // Finding existing  InventoryTypes

                Inventory_Types it = db.Inventory_Types.Where(o => o.ID == Data.ID).FirstOrDefault();

                if (it == null)
                {
                    //SAVE NEW InventoryTypes

                    Inventory_Types newit = new Inventory_Types();

                    newit.TypeName = Data.ItemName;
                    newit.Description = Data.Remarks;
                    newit.IsActive = true;
                    newit.CreatedOn = DateTime.Now;
                    newit.CreatedByID = Data.EmployeeCode;

                    db.Inventory_Types.Add(newit);

                    db.SaveChanges();
                    return newit;
                }
                else
                {
                    // UPDATE InventoryTypes

                    it.TypeName = Data.ItemName;
                    it.Description = Data.Remarks;
                    it.IsActive = true;
                    it.UpdatedByID = Data.EmployeeCode;
                    it.UpdatedOn = DateTime.Now;

                    db.SaveChanges();
                    return it;
                }
            }
        }

        //STORES

        public Inventory_Stores saveInventoryStore(CommonDataEntryClass Data)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;

                // Finding existing  InventoryTypes

                Inventory_Stores it = db.Inventory_Stores.Where(o => o.ID == Data.ID).FirstOrDefault();

                if (it == null)
                {
                    //SAVE NEW InventoryTypes

                    Inventory_Stores newis = new Inventory_Stores();

                    newis.StoreName = Data.ItemName;
                    newis.Description = Data.Remarks;
                    newis.IsActive = true;
                    newis.CreatedOn = DateTime.Now;
                    newis.CreatedByID = Data.EmployeeCode;

                    db.Inventory_Stores.Add(newis);

                    db.SaveChanges();

                    addStoreToInventoryType(Data.TypeID, newis.ID, Data.EmployeeCode);

                    return newis;
                }
                else
                {
                    // UPDATE InventoryTypes

                    it.StoreName = Data.ItemName;
                    it.Description = Data.Remarks;
                    it.IsActive = true;

                    db.SaveChanges();
                    return it;
                }
            }
        }

        public List<Inventory_Item_UsageTypes> getItemUsageType()
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;
                return db.Inventory_Item_UsageTypes.Where(i => i.IsActive == true).ToList();
            }
        }

        public Boolean addStoreToInventoryType(int InventoryTypeID, int StoreID, string EmployeeCode)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;

                // Finding existing  InventoryTypes

                Inventory_TypesAndStore its = db.Inventory_TypesAndStore.Where(o => o.InventoryTypeID == InventoryTypeID && o.InventoryStoreID == StoreID).FirstOrDefault();

                if (its == null)
                {
                    //SAVE NEW InventoryTypes

                    Inventory_TypesAndStore newis = new Inventory_TypesAndStore();

                    newis.InventoryStoreID = StoreID;
                    newis.InventoryTypeID = InventoryTypeID;
                    newis.IsActive = true;
                    newis.CreatedOn = DateTime.Now;
                    newis.CreatedByID = EmployeeCode;

                    db.Inventory_TypesAndStore.Add(newis);

                    db.SaveChanges();
                    return true;
                }
                else
                {
                    return true;
                }
            }
        }

        //ITEM GROUP

        public Inventory_Item_MainGroup saveItemMainGroup(ItemGroupNew Data)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;

                // Finding existing  InventoryItemMainGroup

                Inventory_Item_MainGroup iim = db.Inventory_Item_MainGroup.Where(o => o.ID == Data.ID).FirstOrDefault();

                if (iim == null)
                {
                    //SAVE NEW InventoryItemMainGroup

                    Inventory_Item_MainGroup newItem = new Inventory_Item_MainGroup();

                    newItem.InventoryTypeID = Data.InventoryTypeID;
                    newItem.GroupName = Data.GroupName;
                    newItem.Description = Data.Description;
                    newItem.ItemCodePrefix = Data.ItemCodePrefix.ToUpper();

                    newItem.IsActive = true;
                    newItem.CreatedOn = DateTime.Now;

                    newItem.CreatedByID = Data.EmployeeCode;

                    db.Inventory_Item_MainGroup.Add(newItem);

                    db.SaveChanges();
                    return newItem;
                }
                else
                {
                    // UPDATE InventoryItemMainGroup

                    iim.InventoryTypeID = Data.InventoryTypeID;
                    iim.GroupName = Data.GroupName;
                    iim.Description = Data.Description;
                    iim.ItemCodePrefix = Data.ItemCodePrefix.ToUpper();

                    iim.IsActive = true;
                    iim.UpdatedByID = Data.EmployeeCode;
                    iim.UpdatedOn = DateTime.Now;

                    db.SaveChanges();
                }

                return iim;
            }
        }

        public Inventory_Item_MainGroup deleteItemMainGroup(int GroupID, string EmployeeID)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;

                // Finding existing  InventoryTypes

                Inventory_Item_MainGroup it = db.Inventory_Item_MainGroup.Where(o => o.ID == GroupID).FirstOrDefault();

                if (it != null)
                {
                    // UPDATE InventoryTypes

                    it.IsActive = false;
                    it.UpdatedByID = EmployeeID;
                    it.UpdatedOn = DateTime.Now;

                    db.SaveChanges();
                    return it;
                }

                return null;
            }
        }

        public Inventory_Item_SubGroup saveItemSubGroup(ItemGroupNew Data)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;

                // Finding existing  InventoryItemMainGroup

                Inventory_Item_SubGroup iim = db.Inventory_Item_SubGroup.Where(o => o.ID == Data.ID).FirstOrDefault();

                if (iim == null)
                {
                    //SAVE NEW InventoryItemMainGroup

                    Inventory_Item_SubGroup newItem = new Inventory_Item_SubGroup();

                    newItem.MainGroupID = Data.MainGroupID;
                    newItem.GroupName = Data.GroupName;
                    newItem.Description = Data.Description;
                    newItem.ItemCodePrefix = Data.ItemCodePrefix.ToUpper();

                    newItem.IsActive = true;
                    newItem.CreatedOn = DateTime.Now;

                    newItem.CreatedByID = Data.EmployeeCode;

                    db.Inventory_Item_SubGroup.Add(newItem);

                    db.SaveChanges();
                    return newItem;
                }
                else
                {
                    // UPDATE InventoryItemMainGroup

                    iim.MainGroupID = Data.MainGroupID;
                    iim.GroupName = Data.GroupName;
                    iim.Description = Data.Description;
                    iim.ItemCodePrefix = Data.ItemCodePrefix.ToUpper();

                    iim.IsActive = true;
                    iim.UpdatedByID = Data.EmployeeCode;
                    iim.UpdatedOn = DateTime.Now;

                    db.SaveChanges();
                }

                return iim;
            }
        }

        public Inventory_Item_SubGroup deleteItemSubGroup(int GroupID, string EmployeeID)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;

                // Finding existing  InventoryTypes

                Inventory_Item_SubGroup it = db.Inventory_Item_SubGroup.Where(o => o.ID == GroupID).FirstOrDefault();

                if (it != null)
                {
                    // UPDATE InventoryTypes

                    it.IsActive = false;
                    it.UpdatedByID = EmployeeID;
                    it.UpdatedOn = DateTime.Now;

                    db.SaveChanges();
                    return it;
                }

                return null;
            }
        }

        public List<Inventory_Item_MainGroup> getItemGroupList(int inventorytypeid)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;
                return db.Inventory_Item_MainGroup.Where(g => g.InventoryTypeID == inventorytypeid && g.IsActive == true).OrderBy(g => g.GroupName).ToList();
            }
        }

        public List<SupplierNonProduction> getMainGroupSuppliers(int MainGroupID)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;

                var mainGroupID = new SqlParameter("@MainGroupID", MainGroupID);
                return db.Database.SqlQuery<SupplierNonProduction>("getInventoryMainGroupSupplier @MainGroupID", mainGroupID).ToList();
            }
        }

        public List<Inventory_Item_SubGroup> getItemSubGroupList(int MainGroupID)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;
                return db.Inventory_Item_SubGroup.Where(g => g.MainGroupID == MainGroupID && g.IsActive == true).OrderBy(g => g.GroupName).ToList();
            }
        }

        public List<SubGroupSpecification> getItemSubGroupSpecification(int subgroupid)
        {
            List<SubGroupSpecification> Report = new List<SubGroupSpecification>();

            using (ProcurementEntities db = new ProcurementEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;

                List<Inventory_Item_Specification> specs = db.Inventory_Item_Specification.Where(s => s.IsActive == true).ToList();
                List<Inventory_Item_SubGroup_Specifications> groupSpecs = db.Inventory_Item_SubGroup_Specifications.Where(s => s.SubGroupID == subgroupid && s.IsActive == true).ToList();

                foreach (Inventory_Item_Specification spec in specs)
                {
                    SubGroupSpecification rpt = new SubGroupSpecification();

                    rpt.SpecificationID = spec.ID;
                    rpt.SpecificationName = spec.SpecificationName;

                    rpt.UOM = spec.UOM;
                    rpt.IsSelected = false;
                    rpt.ShowInName = false;

                    if (groupSpecs != null)
                    {
                        var gSpec = groupSpecs.Where(g => g.SpecificationID == spec.ID).FirstOrDefault();
                        if (gSpec != null) rpt.IsSelected = true;
                    }

                    Report.Add(rpt);
                }

                return Report.OrderByDescending(s => s.IsSelected).ToList();
            }
        }

        public List<Inventory_Item_SubGroup_Specifications> getItemSubGroupSpecificationOnly(int subgroupid)
        {
            List<SubGroupSpecification> Report = new List<SubGroupSpecification>();

            using (ProcurementEntities db = new ProcurementEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;
                return db.Inventory_Item_SubGroup_Specifications.Where(s => s.SubGroupID == subgroupid && s.IsActive == true).ToList();
            }
        }

        public Boolean saveItemSubGroupSpecification(int SubGroupID, int SpecificationID, string EmployeeCode)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;

                Inventory_Item_SubGroup_Specifications spec = db.Inventory_Item_SubGroup_Specifications.FirstOrDefault(
                        s => s.SubGroupID == SubGroupID &&
                        s.SpecificationID == SpecificationID &&
                        s.IsActive == true);

                if (spec == null)
                {
                    Inventory_Item_SubGroup_Specifications newSpec = new Inventory_Item_SubGroup_Specifications();
                    newSpec.SubGroupID = SubGroupID;
                    newSpec.SpecificationID = SpecificationID;
                    newSpec.CreatedByID = EmployeeCode;
                    newSpec.CreatedOn = DateTime.Now;
                    newSpec.IsActive = true;

                    db.Inventory_Item_SubGroup_Specifications.Add(newSpec);
                    db.SaveChanges();

                    return true;
                }
                else
                {
                    spec.CreatedByID = EmployeeCode;
                    spec.CreatedOn = DateTime.Now;
                    spec.IsActive = false;

                    db.SaveChanges();
                    return true;
                }
            }
        }

        // VERSION & SPECIFICATION
        public List<Inventory_Item_Specification> getItemSpecifications()
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;
                return db.Inventory_Item_Specification.Where(s => s.IsActive == true).ToList();
            }
        }

        public Inventory_Item_Specification saveItemSpecification(CommonDataEntryClass Data)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                // Finding existing  InventoryItemSpecification
                db.Configuration.LazyLoadingEnabled = false;

                Inventory_Item_Specification iis = db.Inventory_Item_Specification.Where(o => o.ID == Data.ID).FirstOrDefault();

                if (iis == null)
                {
                    //SAVE NEW InventoryItemSpecification

                    Inventory_Item_Specification newiis = new Inventory_Item_Specification();

                    newiis.SpecificationName = Data.ItemName;
                    newiis.UOM = Data.Remarks;
                    newiis.IsActive = true;
                    newiis.CreatedOn = DateTime.Now;
                    newiis.CreatedByID = Data.EmployeeCode;

                    db.Inventory_Item_Specification.Add(newiis);

                    db.SaveChanges();
                    return newiis;
                }
                else
                {
                    // UPDATE InventoryItemSpecification

                    iis.SpecificationName = Data.ItemName;
                    iis.UOM = Data.Remarks;

                    iis.UpdatedOn = DateTime.Now;
                    iis.UpdatedByID = Data.EmployeeCode;

                    db.SaveChanges();
                    return iis;
                }
            }
        }

        public Inventory_Item_Specification deleteItemSpecification(int ID, string EmployeeID)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;
                var spec = db.Inventory_Item_Specification.FirstOrDefault(s => s.ID == ID);

                if (spec != null)
                {
                    spec.IsActive = false;
                    spec.UpdatedByID = EmployeeID;
                    spec.UpdatedOn = DateTime.Now;

                    db.SaveChanges();

                    return spec;
                }

                return null;
            }
        }

        // REQUISITION ITEM
        public List<Inventory_Item_Version_State> getVersionStates()
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;
                return db.Inventory_Item_Version_State.Where(s => s.IsActive == true).ToList();
            }
        }

        public Inventory_Items saveInventoryItem(InventoryItemNew Data)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                // Finding existing  InventoryItems

                db.Configuration.LazyLoadingEnabled = false;

                Inventory_Items ii = db.Inventory_Items.Where(o => o.ID == Data.ID).FirstOrDefault();

                if (ii == null)
                {
                    string ItemCode = getItemCode(Data.SubGroupId);

                    // Validating Item Code
                    if (string.IsNullOrEmpty(ItemCode))
                    {
                        throw new Exception("Item code not found");
                    }

                    //SAVE NEW InventoryItems

                    Inventory_Items newii = new Inventory_Items();

                    newii.SubGroupId = Data.SubGroupId;
                    newii.ItemCode = ItemCode;
                    newii.ItemName = Data.ItemName;
                    newii.Description = Data.Description;
                    newii.UOM = Data.UOM;
                    newii.ItemUsageTypeID = Data.ItemUsageTypeID;

                    newii.MOQ = Data.MOQ;
                    newii.IsActive = true;
                    newii.CreatedByID = Data.EmployeeID;
                    newii.CreatedOn = DateTime.Now;

                    db.Inventory_Items.Add(newii);

                    db.SaveChanges();
                    return newii;
                }
                else
                {
                    // UPDATE InventoryItems

                    ii.SubGroupId = Data.SubGroupId;
                    ii.ItemName = Data.ItemName;
                    ii.Description = Data.Description;
                    ii.UOM = Data.UOM;
                    ii.ItemUsageTypeID = Data.ItemUsageTypeID;

                    ii.MOQ = Data.MOQ;
                    ii.IsActive = true;
                    ii.UpdatedByID = Data.EmployeeID;
                    ii.UpdatedOn = DateTime.Now;
                    db.SaveChanges();
                    return ii;
                }
            }
        }

        private string getItemCode(int SubGroupId)
        {
            string ItemCode = "";
            using (ProcurementEntities db = new ProcurementEntities())
            {
                var subGroup = db.Inventory_Item_SubGroup.FirstOrDefault(g => g.ID == SubGroupId);

                if (subGroup != null)
                {
                    var mainGroup = db.Inventory_Item_MainGroup.FirstOrDefault(g => g.ID == subGroup.MainGroupID);
                    if (mainGroup != null)
                    {
                        int itemNo = db.Inventory_Items.Where(i => i.SubGroupId == SubGroupId && i.IsActive == true).Count();
                        itemNo = 0;

                        Boolean isFree = false;
                        int x = 0;

                        while (!isFree)
                        {
                            itemNo++;
                            x++;
                            if (x > 1000) return "";

                            if (itemNo < 10) ItemCode = mainGroup.ItemCodePrefix + subGroup.ItemCodePrefix + "000" + itemNo.ToString();
                            else if (itemNo < 100) ItemCode = mainGroup.ItemCodePrefix + subGroup.ItemCodePrefix + "00" + itemNo.ToString();
                            else if (itemNo < 1000) ItemCode = mainGroup.ItemCodePrefix + subGroup.ItemCodePrefix + "0" + itemNo.ToString();
                            else ItemCode = mainGroup.ItemCodePrefix + subGroup.ItemCodePrefix + itemNo.ToString();

                            if (db.Inventory_Items.Where(i => i.ItemCode == ItemCode).FirstOrDefault() == null) return ItemCode;
                        }
                    }
                }
            }

            return ItemCode;
        }

        public Inventory_Item_Versions saveInventoryItemVersion(int ItemID, int VersionStateID, string EmployeeID)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;

                int VersionNo = getInventoryNewVersion(ItemID);

                Inventory_Item_Versions iiv = new Inventory_Item_Versions();

                iiv.ItemID = ItemID;
                iiv.VersionNo = VersionNo;
                iiv.VersionStateID = VersionStateID;
                iiv.IsActive = true;

                iiv.CreatedByID = EmployeeID;
                iiv.CreatedOn = DateTime.Now;

                db.Inventory_Item_Versions.Add(iiv);
                db.SaveChanges();

                return iiv;
            }
        }

        public Inventory_Item_Versions getInventoryItemVersion(int ItemID)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;
                return db.Inventory_Item_Versions.Where(v => v.ItemID == ItemID && v.IsActive == true).OrderByDescending(v => v.VersionNo).FirstOrDefault();
            }
        }

        private int getInventoryNewVersion(int ItemID)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                int totalExistingVersion = db.Inventory_Item_Versions.Where(v => v.ItemID == ItemID && v.IsActive == true).Count();
                if (totalExistingVersion <= 0) totalExistingVersion = 0;
                return ++totalExistingVersion;
            }
        }

        public Boolean saveInventoryItemVersionDetails(int VersionID, InventoryItemVersionSpecificationNew Spec)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                // Finding existing  InventoryItemVersionDetails

                Inventory_Item_Version_Details iiv = db.Inventory_Item_Version_Details.Where(
                        v => v.VersionID == VersionID && v.SpecificationID == Spec.SpecificationID).FirstOrDefault();

                if (iiv == null)
                {
                    //SAVE NEW InventoryItemVersionDetails

                    Inventory_Item_Version_Details newiiv = new Inventory_Item_Version_Details();

                    newiiv.VersionID = VersionID;
                    newiiv.SpecificationID = Spec.SpecificationID;
                    newiiv.SpecificationValue = Spec.SpecificationValue;
                    newiiv.UOM = Spec.UOM;

                    newiiv.OrderNo = Spec.OrderNo;
                    newiiv.ShowInName = Spec.ShowInName;

                    newiiv.IsActive = true;
                    newiiv.CreatedOn = DateTime.Now;

                    db.Inventory_Item_Version_Details.Add(newiiv);
                    db.SaveChanges();

                    return true;
                }
                else
                {
                    // UPDATE InventoryItemVersionDetails

                    iiv.SpecificationValue = Spec.SpecificationValue;
                    iiv.UOM = Spec.UOM;

                    iiv.OrderNo = Spec.OrderNo;
                    iiv.ShowInName = Spec.ShowInName;

                    iiv.IsActive = true;

                    db.SaveChanges();
                    return true;
                }
            }
        }

        public List<InventoryItems> getInventoryItems(int SubGroupID)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                var subGroupID = new SqlParameter("@SubGroupID", SubGroupID);
                List<InventoryItems> Items = db.Database.SqlQuery<InventoryItems>("getInventoryItems @SubGroupID", subGroupID).ToList();

                List<InventoryItemSpecifications> itemSpecs = getInventoryItemSpecifications(0, SubGroupID, true);

                foreach (InventoryItems item in Items)
                {
                    List<InventoryItemSpecifications> specs = itemSpecs.Where(i => i.ID == item.ID).ToList();
                    if (specs != null) item.ItemNameWithSpec = getItemnameWithSpec(item.ItemName, specs);
                }

                return Items;
            }
        }

        public InventoryItems getInventoryItem(int ItemID)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                var itemID = new SqlParameter("@ItemID", ItemID);
                return db.Database.SqlQuery<InventoryItems>("getInventoryItems 0, @ItemID", itemID).FirstOrDefault();
            }
        }

        private string getItemnameWithSpec(string ItemName, List<InventoryItemSpecifications> Specs)
        {
            foreach (InventoryItemSpecifications spec in Specs)
            {
                if (!string.IsNullOrEmpty(spec.SpecificationValue)) ItemName += " " + spec.SpecificationValue + " " + spec.UOM;
            }

            return ItemName;
        }

        public string getItemnameWithSpec(string ItemName, List<ItemSpecification> Specs)
        {
            foreach (ItemSpecification spec in Specs)
            {
                ItemName += " " + spec.SpecificationValue + " " + spec.UOM;
            }

            return ItemName;
        }

        public List<InventoryItemSpecifications> getInventoryItemSpecifications(int ItemID, int SubGroupID, Boolean ShowInNameOnly)
        {
            using (ProcurementEntities db = new ProcurementEntities())
            {
                var itemID = new SqlParameter("@ItemID", ItemID);
                var subGroupID = new SqlParameter("@SubGroupID", SubGroupID);
                var showInNameOnly = new SqlParameter("@ShowInNameOnly", ShowInNameOnly);

                return db.Database.SqlQuery<InventoryItemSpecifications>("getInventoryItemSpecifications @ItemID, @SubGroupID, @ShowInNameOnly", itemID, subGroupID, showInNameOnly).ToList();
            }
        }
    }
}