using System;

namespace LabaidMIS.Classes.Inventory.Material.BlockList
{
    public class BlockListMaterialStatusDetails
    {
        public string RefNo { get; set; }

        public Nullable<DateTime> RefDate { get; set; }
        public Nullable<decimal> ApprovedQuantity { get; set; }
        public string UOM { get; set; }
        public Nullable<decimal> CFRate { get; set; }
        public string BlockListOrigin { get; set; }

        public string LCID { get; set; }
        public string LCNo { get; set; }
        public Nullable<DateTime> LCDate { get; set; }
        public Nullable<decimal> Qty { get; set; }
        public string BlockListRefNo { get; set; }

        public string Currency { get; set; }
        public Nullable<decimal> LCRate { get; set; }
        public string RequisitionID { get; set; }
        public string CountryOfOrigin { get; set; }
        public Nullable<DateTime> LastShipDate { get; set; }

        public string IndentorName { get; set; }
        public string SupplierName { get; set; }
        public string ManufacturerName { get; set; }
        public string BankName { get; set; }
        public string GRNID { get; set; }

        public Nullable<DateTime> GRNDate { get; set; }
        public Nullable<decimal> ReceiveQty { get; set; }
        public string PackingInfo { get; set; }
    }
}