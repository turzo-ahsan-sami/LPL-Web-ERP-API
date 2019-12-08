using System;

namespace WebERPAPI.DTO.Inventory.Procurement
{
    public class InventoryPrivilegeNew
    {
        public int UserID { get; set; }
        public int MainGroupID { get; set; }
        public string EmployeeID { get; set; }
        public Boolean HasPrivilege { get; set; }
    }
}