using System;
using System.Collections.Generic;
using System.Linq;
using WebERPAPI.Classes;
using WebERPAPI.Data.Models.PROCESSERVER;

namespace WebERPAPI.Data.Repository.Inventory
{
    public class RequisitionQCRepositories
    {
        public Exception error = new Exception();

        public List<StoreMaster> getStores()
        {
            try
            {
                using (DMEntities db = new DMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;
                    return db.StoreMasters.Where(p => p.IsActive == true).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<QC_Item_Groups> getQCItemGroupList()
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;
                    return db.QC_Item_Groups.Where(p => p.IsActive == true).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public QC_Item_Groups saveQCItemGroup(CommonDataEntryClass data)
        {
            try
            {
                using (ProcurementEntities db = new ProcurementEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    QC_Item_Groups mainGroup = db.QC_Item_Groups.FirstOrDefault(p => p.ID == data.ID);

                    if (mainGroup == null)
                    {
                        QC_Item_Groups newItem = new QC_Item_Groups();

                        newItem.GroupName = data.ItemName;
                        newItem.CreatedByID = data.EmployeeCode;
                        newItem.IsActive = true;
                        newItem.CreatedOn = DateTime.Now;

                        db.QC_Item_Groups.Add(newItem);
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
    }
}