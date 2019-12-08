using System;
using System.Collections.Generic;
using System.Linq;
using WebERPAPI.Classes;
using WebERPAPI.Classes.Inventory.Store;
using WebERPAPI.Data.Models.PROCESSERVER;

namespace WebERPAPI.Data.Inventory
{
    public class RequisitionStoreRepositories
    {
        public Exception error = new Exception();

        public List<Store_Item_Groups> getStoreGroupList()
        {
            try
            {
                using (ProcurementEntities db = new ProcurementEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;
                    return db.Store_Item_Groups.Where(p => p.IsActive == true).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Store_Item_Groups deleteStoreGroupItem(int ID, string EmployeeID)
        {
            try
            {
                using (ProcurementEntities db = new ProcurementEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;
                    var groupItem = db.Store_Item_Groups.FirstOrDefault(p => p.ID == ID && p.IsActive == true);

                    if (groupItem != null)
                    {
                        groupItem.IsActive = false;
                        groupItem.UpdatedByID = EmployeeID;
                        groupItem.UpdatedOn = DateTime.Now;

                        db.SaveChanges();
                        return groupItem;
                    }

                    return null;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Store_Item_Groups saveStoreItemGroup(CommonDataEntryClass data)
        {
            try
            {
                using (ProcurementEntities db = new ProcurementEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    Store_Item_Groups mainGroup = db.Store_Item_Groups.FirstOrDefault(p => p.ID == data.ID);

                    if (mainGroup == null)
                    {
                        Store_Item_Groups newItem = new Store_Item_Groups();

                        newItem.GroupName = data.ItemName;
                        newItem.CreatedByID = data.EmployeeCode;
                        newItem.IsActive = true;
                        newItem.CreatedOn = DateTime.Now;

                        db.Store_Item_Groups.Add(newItem);
                        db.SaveChanges();

                        return newItem;
                    }
                    else
                    {
                        mainGroup.GroupName = data.ItemName;
                        mainGroup.UpdatedByID = data.EmployeeCode;
                        mainGroup.UpdatedOn = DateTime.Now;

                        db.SaveChanges();
                    }

                    return mainGroup;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        // STORE ITEM

        public Store_ItemMaster saveStoreItem(StoreItemNew data)
        {
            try
            {
                using (ProcurementEntities db = new ProcurementEntities())
                {
                    Store_ItemMaster pm = db.Store_ItemMaster.FirstOrDefault(p => p.ID == data.ID);
                    db.Configuration.LazyLoadingEnabled = false;

                    if (pm == null)
                    {
                        string PromoCode = ""; // getPromoCode(data.SubGroupID);

                        // Checking promo code
                        if (string.IsNullOrEmpty(PromoCode))
                        {
                            error = new Exception("Item code is null. Please try again");
                            return null;
                        }

                        Store_ItemMaster newItem = new Store_ItemMaster();

                        newItem.ItemName = data.ItemName;
                        newItem.ItemGroupID = data.GroupID;
                        newItem.ItemCode = PromoCode;
                        newItem.Description = data.Description;
                        newItem.UOM = data.UOM;
                        newItem.Specification = data.Specification;
                        //newItem.LeadTime = data.LeadTime;
                        newItem.IsActive = true;
                        newItem.Remarks = data.Remarks;

                        newItem.CreatedByID = data.EmployeeID;
                        newItem.CreatedOn = DateTime.Now;

                        db.Store_ItemMaster.Add(newItem);
                        db.SaveChanges();

                        return newItem;
                    }
                    else
                    {
                        pm.ItemName = data.ItemName;
                        pm.ItemGroupID = data.GroupID;
                        pm.Description = data.Description;
                        pm.Specification = data.Specification;
                        pm.UOM = data.UOM;
                        pm.Specification = data.Specification;
                        //newItem.LeadTime = data.LeadTime;
                        pm.IsActive = true;
                        pm.Remarks = data.Remarks;

                        pm.UpdatedByID = data.EmployeeID;
                        pm.UpdatedOn = DateTime.Now;

                        db.SaveChanges();
                    }

                    return pm;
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