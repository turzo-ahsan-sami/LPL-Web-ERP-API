using System;
using System.Collections.Generic;
using System.Linq;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.DTO.Inventory.Procurement;
using WebERPAPI.DTO.Inventory.Requisitions;
using WebERPAPI.Data.Models.PROCESSERVER;
using WebERPAPI.Data.Repository.Inventory;
using WebERPAPI.Library;

namespace WebERPAPI.BusinessLogic.Inventory
{
    public class InventorySettings : IInventorySettings
    {
        public Exception Error = new Exception();
        private InventorySettingsRepositories repo = new InventorySettingsRepositories();

        public List<InventoryTypes> getInventoryTypes()
        {
            try
            {
                return repo.getInventoryTypes();
            }
            catch (Exception ex)
            {
                Error = ex;
                return null;
            }
        }

        public List<InventoryStores> getInventoryStores(int InventoryTypeId)
        {
            try
            {
                return repo.getInventoryStores(InventoryTypeId);
            }
            catch (Exception ex)
            {
                Error = ex;
                return null;
            }
        }

        public Inventory_Types saveInventoryTypes(CommonDataEntryClass data)
        {
            try
            {
                return repo.saveInventoryTypes(data);
            }
            catch (Exception ex)
            {
                Error = ex;
                return null;
            }
        }

        public Inventory_Types deleteInventoryType(int Typeid, string EmployeeID)
        {
            try
            {
                return repo.deleteInventoryType(Typeid, EmployeeID);
            }
            catch (Exception ex)
            {
                Error = ex;
                return null;
            }
        }

        //STORE

        public Inventory_Stores saveInventoryStore(CommonDataEntryClass Data)
        {
            try
            {
                return repo.saveInventoryStore(Data);
            }
            catch (Exception ex)
            {
                Error = ex;
                return null;
            }
        }

        public object getInventoryTypesAndStores()
        {
            try
            {
                return repo.getInventoryTypesAndStores();
            }
            catch (Exception ex)
            {
                Error = ex;
                return null;
            }
        }

        public Boolean saveInventoryTypeAndStore(CommonDataEntryClass Data)
        {
            try
            {
                return repo.saveInventoryTypeAndStore(Data);
            }
            catch (Exception ex)
            {
                Error = ex;
                return false;
            }
        }

        public Inventory_Item_MainGroup saveItemMainGroup(ItemGroupNew Data)
        {
            try
            {
                return repo.saveItemMainGroup(Data);
            }
            catch (Exception ex)
            {
                Error = ex;
                return null;
            }
        }

        public Inventory_Item_MainGroup deleteItemMainGroup(int groupid, string employeeid)
        {
            try
            {
                return repo.deleteItemMainGroup(groupid, employeeid);
            }
            catch (Exception ex)
            {
                Error = ex;
                return null;
            }
        }

        public Inventory_Item_SubGroup saveItemSubGroup(ItemGroupNew Data)
        {
            try
            {
                return repo.saveItemSubGroup(Data);
            }
            catch (Exception ex)
            {
                Error = ex;
                return null;
            }
        }

        public Inventory_Item_SubGroup deleteItemSubGroup(int groupid, string employeeid)
        {
            try
            {
                return repo.deleteItemSubGroup(groupid, employeeid);
            }
            catch (Exception ex)
            {
                Error = ex;
                return null;
            }
        }

        public List<Inventory_Item_MainGroup> getItemGroupList(int inventorytypeid)
        {
            try
            {
                return repo.getItemGroupList(inventorytypeid);
            }
            catch (Exception ex)
            {
                Error = ex;
                return null;
            }
        }

        public List<Inventory_Item_SubGroup> getItemSubGroupList(int maingroupid)
        {
            try
            {
                return repo.getItemSubGroupList(maingroupid);
            }
            catch (Exception ex)
            {
                Error = ex;
                return null;
            }
        }

        public List<SupplierNonProduction> getMainGroupSuppliers(int MainGroupID)
        {
            try
            {
                return repo.getMainGroupSuppliers(MainGroupID);
            }
            catch (Exception ex)
            {
                Error = ex;
                return null;
            }
        }

        // VERSION & SPECIFICATION

        public List<ItemSpecification> getItemSpecifications(int SubGroupID, int itemid)
        {
            try
            {
                List<ItemSpecification> Report = new List<ItemSpecification>();
                List<Inventory_Item_Specification> Specs = repo.getItemSpecifications();
                List<InventoryItemSpecifications> ItemSpecs = repo.getInventoryItemSpecifications(itemid, 0, false);
                List<Inventory_Item_SubGroup_Specifications> SubGroupSpecs = new List<Inventory_Item_SubGroup_Specifications>();

                if (ItemSpecs == null || ItemSpecs.Count == 0 || SubGroupID > 0) SubGroupSpecs = repo.getItemSubGroupSpecificationOnly(SubGroupID);

                foreach (Inventory_Item_Specification spec in Specs)
                {
                    ItemSpecification rpt = new ItemSpecification();

                    rpt.SpecificationID = spec.ID;
                    rpt.SpecificationName = spec.SpecificationName;

                    if (ItemSpecs != null)
                    {
                        InventoryItemSpecifications itemSpec = ItemSpecs.FirstOrDefault(s => s.SpecificationID == spec.ID);
                        if (itemSpec != null)
                        {
                            rpt.SpecificationValue = itemSpec.SpecificationValue;
                            rpt.UOM = itemSpec.UOM;
                            rpt.OrderNo = itemSpec.OrderNo;
                            rpt.ShowInName = itemSpec.ShowInName;
                            rpt.IsSelected = true;
                        }
                        else
                        {
                            if (SubGroupSpecs != null)
                            {
                                if (SubGroupSpecs.FirstOrDefault(s => s.SpecificationID == spec.ID) != null) rpt.IsSelected = true;
                            }
                        }
                    }

                    Report.Add(rpt);
                }

                return Report.OrderByDescending(s => s.IsSelected).ToList();
            }
            catch (Exception ex)
            {
                Error = ex;
                return null;
            }
        }

        public List<Inventory_Item_Specification> getItemSpecificationList()
        {
            try
            {
                return repo.getItemSpecifications();
            }
            catch (Exception ex)
            {
                Error = ex;
                return null;
            }
        }

        public Inventory_Item_Specification saveItemSpecification(CommonDataEntryClass Data)
        {
            try
            {
                return repo.saveItemSpecification(Data);
            }
            catch (Exception ex)
            {
                Error = ex;
                return null;
            }
        }

        public Inventory_Item_Specification deleteItemSpecification(int ID, string EmployeeID)
        {
            try
            {
                return repo.deleteItemSpecification(ID, EmployeeID);
            }
            catch (Exception ex)
            {
                Error = ex;
                return null;
            }
        }

        public List<SubGroupSpecification> getItemSubGroupSpecification(int subgroupid)
        {
            try
            {
                return repo.getItemSubGroupSpecification(subgroupid);
            }
            catch (Exception ex)
            {
                Error = ex;
                return null;
            }
        }

        public List<Inventory_Item_UsageTypes> getItemUsageType()
        {
            try
            {
                return repo.getItemUsageType();
            }
            catch (Exception ex)
            {
                Error = ex;
                return null;
            }
        }

        public Boolean saveItemSubGroupSpecification(CommonDataEntryClass Data)
        {
            try
            {
                if (string.IsNullOrEmpty(Data.Data))
                {
                    Error = new Exception("Data field is not found");
                    return false;
                }

                string[] specs = Data.Data.Split(';');

                deleteExistingSubGroupSpecification(Data.ID);

                foreach (string specID in specs)
                {
                    if (string.IsNullOrEmpty(specID)) continue;
                    repo.saveItemSubGroupSpecification(Data.ID, int.Parse(specID), Data.EmployeeCode);
                }

                return true;
            }
            catch (Exception ex)
            {
                Error = ex;
                return false;
            }
        }

        public Boolean deleteMainGroupSupplier(int maingroupid, string suppliercode, string EmployeeID)
        {
            try
            {
                return repo.deleteMainGroupSupplier(maingroupid, suppliercode, EmployeeID);
            }
            catch (Exception ex)
            {
                Error = ex;
                return false;
            }
        }

        public Boolean saveMainGroupSupplier(CommonDataEntryClass Data)
        {
            try
            {
                if (string.IsNullOrEmpty(Data.Data))
                {
                    Error = new Exception("Data field is not found");
                    return false;
                }

                string[] supplierCodes = Data.Data.Split(';');

                foreach (string supplierCode in supplierCodes)
                {
                    if (string.IsNullOrEmpty(supplierCode)) continue;
                    repo.saveMainGroupSupplier(Data.ID, supplierCode, Data.EmployeeCode);
                }

                return true;
            }
            catch (Exception ex)
            {
                Error = ex;
                return false;
            }
        }

        private Boolean deleteExistingSubGroupSpecification(int SubGroupID)
        {
            try
            {
                return repo.deleteExistingSubGroupSpecification(SubGroupID);
            }
            catch (Exception ex)
            {
                Error = ex;
                return false;
            }
        }

        // REQUISITION ITEM
        public List<Inventory_Item_Version_State> getVersionStates()
        {
            try
            {
                return repo.getVersionStates();
            }
            catch (Exception ex)
            {
                Error = ex;
                return null;
            }
        }

        public Inventory_Items saveInventoryItem(InventoryItemNew Data)
        {
            try
            {
                // Item Data Validation
                string itemValidation = checkNewItem(Data);
                if (!string.IsNullOrEmpty(itemValidation))
                {
                    Error = new Exception("Failed to save new item. " + itemValidation);
                    return null;
                }

                return repo.saveInventoryItem(Data);
            }
            catch (Exception ex)
            {
                Error = ex;
                return null;
            }
        }

        private string checkNewItem(InventoryItemNew NewItem)
        {
            try
            {
                if (string.IsNullOrEmpty(NewItem.ItemName)) return "Invalid item name";
                if (NewItem.SubGroupId <= 0) return "Invalid sub group id.";
                if (NewItem.MOQ <= 0) return "Item quantity must be higher or equal to Minimum Order Quantity(MOQ)";
                if (string.IsNullOrEmpty(NewItem.EmployeeID)) return "Invalid EmployeeID.";

                return "";
            }
            catch (Exception ex) { return ex.Message; }
        }

        public Boolean saveInventoryItemVersion(InventoryItemVersionNew Data)
        {
            try
            {
                // VALIDATION
                if (string.IsNullOrEmpty(Data.Data))
                {
                    Error = new Exception("Data field is not found");
                    return false;
                }

                List<InventoryItemVersionSpecificationNew> specs = JSONSerialize.getJSON<InventoryItemVersionSpecificationNew>(Data.Data);

                if (specs == null || specs.Count() == 0)
                {
                    Error = new Exception("Specification list is not found. Please try again.");
                    return false;
                }

                Inventory_Item_Versions version = repo.getInventoryItemVersion(Data.ItemID);

                // Create New Version
                if (version == null) version = repo.saveInventoryItemVersion(Data.ItemID, Data.VersionStateID, Data.EmployeeID);

                // Save Version Specifications
                foreach (InventoryItemVersionSpecificationNew spec in specs)
                {
                    repo.saveInventoryItemVersionDetails(version.ID, spec);
                }

                return true;
            }
            catch (Exception ex)
            {
                Error = ex;
                return false;
            }
        }

        public List<InventoryItems> getInventoryItems(int SubGroupID)
        {
            try
            {
                return repo.getInventoryItems(SubGroupID);
            }
            catch (Exception ex)
            {
                Error = ex;
                return null;
            }
        }

        public string getItemNameWithSpec(string ItemName, List<ItemSpecification> Specs)
        {
            try
            {
                return repo.getItemnameWithSpec(ItemName, Specs);
            }
            catch (Exception ex)
            {
                Error = ex;
                return null;
            }
        }
    }
}