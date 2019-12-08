using Microsoft.VisualStudio.TestTools.UnitTesting;
using WebERPAPI.BusinessLogic.Inventory;
using WebERPAPI.DTO;
using WebERPAPI.Data.Models.PROCESSERVER;

namespace WebERPAPI.BusinessLogic.Test
{
    [TestClass()]
    public class InventorySettingsTest
    {
        private InventorySettings Inv = new InventorySettings();

        [TestMethod()]
        public void saveInventoryTypes()
        {
            CommonDataEntryClass data = new CommonDataEntryClass();

            data.ID = 0;
            data.EmployeeCode = "LPL02693";
            data.Remarks = "CREATED BY UNIT TEST";
            data.ItemName = "UNIT TEST DATA";

            Inventory_Types newType = Inv.saveInventoryTypes(data);
            Assert.IsNotNull(newType);

            //Assert.IsTrue(result.Count == 0);
        }
    }
}