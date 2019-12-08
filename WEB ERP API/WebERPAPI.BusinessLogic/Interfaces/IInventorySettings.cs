/// Author:	<Md. Mehedi Hasan>
/// ------------------
///
using System.Collections.Generic;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.DTO.Inventory.Procurement;
using WebERPAPI.DTO.Inventory.Requisitions;
using WebERPAPI.Data.Models.PROCESSERVER;

namespace WebERPAPI.BusinessLogic.Inventory
{
    public interface IInventorySettings
    {
        // DELETE

        #region DELETE

        Inventory_Types deleteInventoryType(int Typeid, string EmployeeID);

        Inventory_Item_MainGroup deleteItemMainGroup(int groupid, string employeeid);

        Inventory_Item_Specification deleteItemSpecification(int ID, string EmployeeID);

        Inventory_Item_SubGroup deleteItemSubGroup(int groupid, string employeeid);

        bool deleteMainGroupSupplier(int maingroupid, string suppliercode, string EmployeeID);

        #endregion DELETE

        // READ

        #region READ

        List<SupplierNonProduction> getMainGroupSuppliers(int MainGroupID);

        List<InventoryItems> getInventoryItems(int SubGroupID);

        List<InventoryStores> getInventoryStores(int InventoryTypeId);

        List<InventoryTypes> getInventoryTypes();

        object getInventoryTypesAndStores();

        List<Inventory_Item_MainGroup> getItemGroupList(int inventorytypeid);

        List<Inventory_Item_Specification> getItemSpecificationList();

        List<Inventory_Item_SubGroup> getItemSubGroupList(int maingroupid);

        List<SubGroupSpecification> getItemSubGroupSpecification(int subgroupid);

        List<Inventory_Item_Version_State> getVersionStates();

        List<ItemSpecification> getItemSpecifications(int SubGroupID, int itemid);

        string getItemNameWithSpec(string ItemName, List<ItemSpecification> Specs);

        #endregion READ

        //SAVE

        #region SAVE

        Inventory_Items saveInventoryItem(InventoryItemNew Data);

        bool saveInventoryItemVersion(InventoryItemVersionNew Data);

        Inventory_Stores saveInventoryStore(CommonDataEntryClass Data);

        bool saveInventoryTypeAndStore(CommonDataEntryClass Data);

        Inventory_Types saveInventoryTypes(CommonDataEntryClass data);

        Inventory_Item_MainGroup saveItemMainGroup(ItemGroupNew Data);

        Inventory_Item_Specification saveItemSpecification(CommonDataEntryClass Data);

        Inventory_Item_SubGroup saveItemSubGroup(ItemGroupNew Data);

        bool saveItemSubGroupSpecification(CommonDataEntryClass Data);

        bool saveMainGroupSupplier(CommonDataEntryClass Data);

        #endregion SAVE
    }
}