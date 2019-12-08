using System;

namespace LabaidMIS.Classes.Inventory.Material.Search
{
    public class LatestDataReportLC
    {
        public string LCID { get; set; }

        public string RequisitionCode { get; set; }
        public string MaterialCode { get; set; }
        public string MaterialName { get; set; }
        public Nullable<decimal> Quantity { get; set; }
        public Nullable<decimal> Rate { get; set; }
        public string UOM { get; set; }

        public string LCNo { get; set; }
        public string CSCode { get; set; }
        public Nullable<DateTime> CreatedOn { get; set; }
    }

    public class LatestDataReportPO
    {
        public string POID { get; set; }

        public string RequisitionCode { get; set; }
        public string MaterialCode { get; set; }
        public string MaterialName { get; set; }
        public Nullable<decimal> Quantity { get; set; }
        public Nullable<decimal> Rate { get; set; }
        public string UOM { get; set; }

        public string CSCode { get; set; }
        public Nullable<DateTime> CreatedOn { get; set; }
    }

    public class LatestDataReportCS
    {
        public string CSCode { get; set; }

        public string RequisitionCode { get; set; }
        public string MaterialCode { get; set; }
        public string MaterialName { get; set; }
        public Nullable<decimal> Quantity { get; set; }
        public Nullable<decimal> Rate { get; set; }
        public string UOM { get; set; }

        public Nullable<DateTime> CreatedOn { get; set; }
        public string PurchaseType { get; set; }
    }

    public class LatestDataReportQUOTATION
    {
        public string QuotationCode { get; set; }

        public string RequisitionCode { get; set; }
        public string MaterialCode { get; set; }
        public string MaterialName { get; set; }
        public Nullable<DateTime> CreatedOn { get; set; }
        public string PurchaseType { get; set; }
    }
}