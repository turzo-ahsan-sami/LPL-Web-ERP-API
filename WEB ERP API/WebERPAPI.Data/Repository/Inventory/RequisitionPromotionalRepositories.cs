using LabaidERP.Classes.Inventory.PMD;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using WebERPAPI.Classes;
using WebERPAPI.Classes.Inventory.PMD;
using WebERPAPI.Data.Models.PROCESSERVER;

namespace WebERPAPI.Data.Repository.Inventory
{
    public class RequisitionPromotionalRepositories
    {
        public Exception error = new Exception();

        public List<Promo_Item_MainGroup> getPromotionalMainGroupItem()
        {
            try
            {
                using (DMEntities db = new DMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;
                    return db.Promo_Item_MainGroup.Where(p => p.IsActive == true).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<Promo_Item_SubGroup> getPromotionalSubGroupItem(int MainGroupID)
        {
            try
            {
                using (DMEntities db = new DMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;
                    return db.Promo_Item_SubGroup.Where(p => p.MainGroupID == MainGroupID && p.IsActive == true).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Promo_Item_MainGroup saveMainGroup(CommonDataEntryClass data)
        {
            try
            {
                using (DMEntities db = new DMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    Promo_Item_MainGroup mainGroup = db.Promo_Item_MainGroup.FirstOrDefault(p => p.ID == data.ID);

                    if (mainGroup == null)
                    {
                        Promo_Item_MainGroup newItem = new Promo_Item_MainGroup();

                        newItem.GroupName = data.Data;
                        newItem.CreatedByID = data.EmployeeCode;
                        newItem.IsActive = true;
                        newItem.CreatedOn = DateTime.Now;

                        db.Promo_Item_MainGroup.Add(newItem);
                        db.SaveChanges();

                        return newItem;
                    }
                    else
                    {
                        mainGroup.GroupName = data.Data;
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

        public Promo_Item_SubGroup saveSubGroup(CommonDataEntryClass data)
        {
            try
            {
                using (DMEntities db = new DMEntities())
                {
                    Promo_Item_SubGroup subGroup = db.Promo_Item_SubGroup.FirstOrDefault(p => p.ID == data.ID);
                    db.Configuration.LazyLoadingEnabled = false;

                    if (subGroup == null)
                    {
                        Promo_Item_SubGroup newItem = new Promo_Item_SubGroup();

                        newItem.MainGroupID = data.TypeID;
                        newItem.GroupName = data.Data;
                        newItem.CreatedByID = data.EmployeeCode;
                        newItem.IsActive = true;
                        newItem.CreatedOn = DateTime.Now;

                        db.Promo_Item_SubGroup.Add(newItem);
                        db.SaveChanges();

                        return newItem;
                    }
                    else
                    {
                        subGroup.GroupName = data.Data;
                        subGroup.UpdatedByID = data.EmployeeCode;
                        subGroup.UpdatedOn = DateTime.Now;

                        db.SaveChanges();
                    }

                    return subGroup;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Promo_Item_MainGroup removeMainGroup(int ID, string EmployeeID)
        {
            try
            {
                using (DMEntities db = new DMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;
                    Promo_Item_MainGroup mainGroup = db.Promo_Item_MainGroup.FirstOrDefault(p => p.ID == ID);

                    if (mainGroup != null)
                    {
                        mainGroup.IsActive = false;
                        mainGroup.UpdatedByID = EmployeeID;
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

        public Promo_Item_SubGroup removeSubGroup(int ID, string EmployeeID)
        {
            try
            {
                using (DMEntities db = new DMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    Promo_Item_SubGroup subGroup = db.Promo_Item_SubGroup.FirstOrDefault(p => p.ID == ID);

                    if (subGroup != null)
                    {
                        subGroup.IsActive = false;
                        subGroup.UpdatedByID = EmployeeID;
                        subGroup.UpdatedOn = DateTime.Now;

                        db.SaveChanges();
                    }

                    return subGroup;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<PromotionalItems> getPromotionalItemBySearch(int SubGroupID, string SearchText)
        {
            try
            {
                using (DMEntities db = new DMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    string[] st = SearchText.Split(' ');
                    string Search = "", Search2 = "";

                    if (st.Length > 1)
                    {
                        Search = st[0].Trim();
                        Search2 = st[1].Trim();
                    }
                    else Search = st[0].Trim();

                    var subGroupID = new SqlParameter("@SubGroupID", SubGroupID);
                    var searchText = new SqlParameter("@SearchText", Search);
                    var searchText2 = new SqlParameter("@SearchText2", Search2);

                    return db.Database.SqlQuery<PromotionalItems>("getPromotionalItemBySearch @SubGroupID, @SearchText, @SearchText2", subGroupID, searchText, searchText2).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        // PROMO ITEM

        public PromoItem savePromotionalItem(PromotionalItemNew data)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    PromoItem pm = db.PromoItems.FirstOrDefault(p => p.ID == data.ID);
                    db.Configuration.LazyLoadingEnabled = false;

                    if (pm == null)
                    {
                        string PromoCode = getPromoCode(data.SubGroupID);

                        // Checking promo code
                        if (string.IsNullOrEmpty(PromoCode))
                        {
                            error = new Exception("Promo code is null. Please try again");
                            return null;
                        }

                        PromoItem newItem = new PromoItem();

                        newItem.ItemName = data.ItemName;
                        newItem.SubGroupID = data.SubGroupID;
                        newItem.PackSize = data.PackSize;
                        newItem.PromoCode = PromoCode;
                        newItem.UOM = data.UOM;
                        newItem.Specification = data.Specification;
                        //newItem.LeadTime = data.LeadTime;
                        newItem.IsActive = true;
                        newItem.Remarks = data.Remarks;

                        newItem.CreatedByID = data.EmployeeID;
                        newItem.CreatedOn = DateTime.Now;

                        db.PromoItems.Add(newItem);
                        db.SaveChanges();

                        return newItem;
                    }
                    else
                    {
                        pm.ItemName = data.ItemName;
                        pm.SubGroupID = data.SubGroupID;
                        pm.PackSize = data.PackSize;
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

        private string getPromoCode(int SubGroupID)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var subGroupID = new SqlParameter("@SubGroupID", SubGroupID);
                    return db.Database.SqlQuery<SingleValueString>("getPromotionalItemCode @SubGroupID", subGroupID).FirstOrDefault().ReturnValue;
                }
            }
            catch { return ""; }
        }
    }
}