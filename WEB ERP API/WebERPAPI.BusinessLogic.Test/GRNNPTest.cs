using Microsoft.VisualStudio.TestTools.UnitTesting;
using System;
using System.Collections.Generic;
using WebERPAPI.BusinessLogic.InventoryNonProduction;
using WebERPAPI.Data.Models.PROCESSERVER;
using WebERPAPI.DTO.InventoryNonProduction;

namespace WebERPAPI.BusinessLogic.Test
{
    [TestClass]
    public class GRNNPTest
    {
        private string EmployeeID = "LPL02693";
        private int QuotationID = 0;
        private int RequisitionID = 0;
        private int MainGroupID = 0;
        private int CSID = 4;

        private GRNAndStockNP service = new GRNAndStockNP();

        [TestMethod]
        public void saveGRNTest()
        {
            List<Inventory_GRN_Items> items = new List<Inventory_GRN_Items>();
            Inventory_GRN_Items item = new Inventory_GRN_Items();

            item.ItemID = 20; //Mouse (USB)
            item.Quantity = 10;
            item.Rate = 220;
            item.OrderNumber = 1;

            items.Add(item);

            string jsonstr = Library.JSONSerialize.ObjectToJSONText(items);
            string itemInBase64 = Library.JSONSerialize.EncodeBase64(jsonstr);

            GRNNewDTO Data = new GRNNewDTO();

            Data.MainGroupID = 22;
            Data.POID = 6;
            Data.SupplierCode = "S-0693";
            Data.ChallanNumber = "00011";
            Data.ChallanDate = DateTime.Now;
            Data.GRNCode = "TEST_CODE";
            Data.StoreID = 1;

            Data.CreatedByID = "LPL02693";
            Data.Remarks = "CREATED BY UNIT TEST";
            Data.Data = itemInBase64;

            // CREATE GRN
            Inventory_GRN newGRN = service.saveGRN(Data);
            Assert.IsNotNull(newGRN, service.Error.Message);
        }

        [TestMethod]
        public void saveQRNTest()
        {
            List<Inventory_QRN_Items> items = new List<Inventory_QRN_Items>();
            Inventory_QRN_Items item = new Inventory_QRN_Items();

            item.ItemID = 20; //Mouse (USB)
            item.PassedQuantity = 10;
            item.OrderNumber = 1;

            items.Add(item);

            string jsonstr = Library.JSONSerialize.ObjectToJSONText(items);
            string itemInBase64 = Library.JSONSerialize.EncodeBase64(jsonstr);

            QRNNewDTO Data = new QRNNewDTO();

            Data.GRNID = 4;
            Data.CreatedByID = "LPL02693";
            Data.Remarks = "CREATED BY UNIT TEST";
            Data.Data = itemInBase64;

            // CREATE QRN
            Inventory_QRN newQRN = service.saveQRN(Data);
            Assert.IsNotNull(newQRN, service.Error.Message);
        }
    }
}