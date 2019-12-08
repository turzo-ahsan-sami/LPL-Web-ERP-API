using Microsoft.VisualStudio.TestTools.UnitTesting;
using System.Collections.Generic;
using WebERPAPI.BusinessLogic.Inventory;
using WebERPAPI.DTO.Inventory;

namespace WebERPAPI.BusinessLogic.Test
{
    [TestClass()]
    public class SupplierTest
    {
        private SupplierService service = new SupplierService();

        [TestMethod()]
        public void getPurchaseOrderSupplier()
        {
            List<PurchaseOrderSupplier> result = new List<PurchaseOrderSupplier>();

            //TEST 1
            result = service.getPurchaseOrderSupplier("local");
            Assert.IsNotNull(result);
            Assert.IsTrue(result.Count > 0);

            //TEST 2
            result = service.getPurchaseOrderSupplier("import");
            Assert.IsNotNull(result);
            Assert.IsTrue(result.Count > 0);

            //TEST 3
            result = service.getPurchaseOrderSupplier("0");
            Assert.IsNotNull(result);
            Assert.IsTrue(result.Count > 0);

            //TEST 4
            //result = service.getPurchaseOrderSupplier("latest");
            //Assert.IsNotNull(result);
            //Assert.IsTrue(result.Count > 0);
        }
    }
}