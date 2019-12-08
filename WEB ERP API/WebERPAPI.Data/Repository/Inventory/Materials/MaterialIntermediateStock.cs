using System;

namespace WebERPAPI.Data.Repository.Inventory.Materials
{
    public class MaterialIntermediateStock
    {
        public string MaterialCode { get; set; }
        public string MaterialName { get; set; }
        public string UOM { get; set; }
        public string GRNID { get; set; }
        public Nullable<DateTime> GRNDate { get; set; }
        public string LabRefID { get; set; }
        public Nullable<decimal> AvailableQty { get; set; }
        public Nullable<DateTime> ExpiryDate { get; set; }
        public Nullable<DateTime> MaxRetestDate { get; set; }
        public string VersionNo { get; set; }
    }
}