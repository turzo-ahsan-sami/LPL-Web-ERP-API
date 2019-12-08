using Microsoft.VisualStudio.TestTools.UnitTesting;
using System;
using System.Collections.Generic;
using WebERPAPI.BusinessLogic.InventoryNonProduction;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Inventory.Procurement;
using WebERPAPI.Data.Models.PROCESSERVER;

namespace WebERPAPI.BusinessLogic.Test
{
    /// <summary>
    /// Summary description for RequisitionNonProductionTest
    /// </summary>
    [TestClass]
    public class RequisitionNPTest
    {
        private RequisitionNP service = new RequisitionNP();

        private string EmployeeId = "LPL02693";
        private string ItemCode = "";
        private int ItemID = 13;
        private int RequisitionId = 0;

        public RequisitionNPTest()
        {
            //
            // TODO: Add constructor logic here
            //
        }

        private TestContext testContextInstance;

        /// <summary>
        ///Gets or sets the test context which provides
        ///information about and functionality for the current test run.
        ///</summary>
        public TestContext TestContext
        {
            get
            {
                return testContextInstance;
            }
            set
            {
                testContextInstance = value;
            }
        }

        [TestMethod()]
        public void createInventoryRequisition()
        {
            List<InventoryRequisitionItems> items = new List<InventoryRequisitionItems>();
            InventoryRequisitionItems item = new InventoryRequisitionItems();

            item.ItemID = 27; //Mouse (USB)
            item.Quantity = 1;
            item.DeliveryDate = DateTime.Now.AddDays(7);
            item.OrderNo = 1;
            item.Purpose = "Testing requisition";
            item.VersionID = 27;

            items.Add(item);

            string jsonstr = Library.JSONSerialize.ObjectToJSONText(items);
            string itemInBase64 = Library.JSONSerialize.EncodeBase64(jsonstr);

            InventoryRequisitionNew Data = new InventoryRequisitionNew();

            Data.InventoryTypeID = 3;  /// General Inventory
            Data.EmployeeID = "LPL02693";
            Data.MainGroupID = 22; // Computer & Accessories
            Data.Remarks = "CREATED BY UNIT TEST";
            Data.StoreID = 1;
            Data.RequisitionTypeID = 1;
            Data.Data = itemInBase64;

            // CREATE REQUISITION
            Inventory_Requisitions requisition = service.createInventoryRequisition(Data);
            Assert.IsNotNull(requisition, service.Error.Message);

            // DELETE REQUISITION
            Inventory_Requisition_Items deletedRequisition = service.deleteRequisitionItem(requisition.ID, item.ItemID.GetValueOrDefault(), EmployeeId);
            Assert.IsNotNull(deletedRequisition, service.Error.Message);

            // REQUISITION DETAILS
            var requisitionDetails = service.getRequisitionDetails(requisition.ID);
            Assert.IsNotNull(requisitionDetails, service.Error.Message);

            // VERIFY REQUISITION

            CommonDataEntryClass cdata = new CommonDataEntryClass();
            cdata.ActionGroupID = ActionGroup.VERIFIED;
            cdata.ID = requisition.ID;
            cdata.EmployeeCode = EmployeeId;
            cdata.Remarks = "VERIFIED BY UNIT TEST";

            Inventory_Requisitions verifiedReq = service.verifyInventoryRequisition(ActionGroup.VERIFIED, cdata);
            Assert.IsNotNull(verifiedReq, service.Error.Message);

            // APPROVED REQUISITION
            cdata.ActionGroupID = ActionGroup.APPROVED;
            cdata.Remarks = "APPROVED BY UNIT TEST";
            Inventory_Requisitions approvedReq = service.verifyInventoryRequisition(ActionGroup.APPROVED, cdata);
            Assert.IsNotNull(approvedReq, service.Error.Message);

            // UPDATE REQUISITION
            Data.ID = requisition.ID;
            Inventory_Requisitions updatedRequisition = service.updateInventoryRequisition(Data);
            Assert.IsNotNull(updatedRequisition, service.Error.Message);
        }

        [TestMethod()]
        public void getItemReport()
        {
            int success = 0;

            var item = service.getItemReport(13, "0");
            if (item != null) success++;

            var item2 = service.getItemReport(15, "0");
            if (item2 != null) success++;

            var item3 = service.getItemReport(17, "0");
            if (item3 != null) success++;

            Assert.IsTrue(success > 0);
        }

        [TestMethod()]
        public void getRequisitionDetails()
        {
            int success = 0;

            RequisitionId = 3;
            var item = service.getRequisitionDetails(RequisitionId);
            if (item != null) success++;

            RequisitionId = 5;
            var item2 = service.getRequisitionDetails(RequisitionId);
            if (item2 != null) success++;

            RequisitionId = 6;
            var item3 = service.getRequisitionDetails(RequisitionId);
            if (item3 != null) success++;

            Assert.IsTrue(success > 0);
        }

        [TestMethod()]
        public void getItemUOM()
        {
            Assert.IsNotNull(service.getItemUOM());
        }

        [TestMethod()]
        public void getInventoryRequisitionForBrands()
        {
            int success = 0;

            RequisitionId = 8;
            string brands = service.getInventoryRequisitionForBrands(RequisitionId);
            if (!string.IsNullOrEmpty(brands)) success++;

            Assert.IsTrue(success > 0);
        }

        [TestMethod()]
        public void getInventoryRequisitionForMonths()
        {
            int success = 0;

            RequisitionId = 8;
            string brands = service.getInventoryRequisitionForMonths(RequisitionId);
            if (!string.IsNullOrEmpty(brands)) success++;

            Assert.IsTrue(success > 0);
        }

        [TestMethod()]
        public void getRequisitionReport()
        {
            int success = 0;

            RequisitionId = 3;
            var item = service.getRequisitionReport("0", RequisitionId);
            if (item != null) success++;

            RequisitionId = 5;
            var item2 = service.getRequisitionReport("0", RequisitionId);
            if (item2 != null) success++;

            RequisitionId = 6;
            var item3 = service.getRequisitionReport("0", RequisitionId);
            if (item3 != null) success++;

            Assert.IsTrue(success > 0);
        }

        #region Additional test attributes

        //
        // You can use the following additional attributes as you write your tests:
        //
        // Use ClassInitialize to run code before running the first test in the class
        // [ClassInitialize()]
        // public static void MyClassInitialize(TestContext testContext) { }
        //
        // Use ClassCleanup to run code after all tests in a class have run
        // [ClassCleanup()]
        // public static void MyClassCleanup() { }
        //
        // Use TestInitialize to run code before running each test
        // [TestInitialize()]
        // public void MyTestInitialize() { }
        //
        // Use TestCleanup to run code after each test has run
        // [TestCleanup()]
        // public void MyTestCleanup() { }
        //

        #endregion Additional test attributes
    }
}