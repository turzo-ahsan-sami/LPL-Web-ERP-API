using System;

namespace WebERPAPI.DTO.Inventory.Material
{
    public class MaterialQuotations
    {
        public string RequisitionID { get; set; }

        public string QuotationCode { get; set; }
        public Nullable<decimal> RequisitionQuantity { get; set; }
        public Nullable<DateTime> QuotationDate { get; set; }
        public Nullable<DateTime> RequisitionDate { get; set; }
        public string VersionNo { get; set; }

        public string MaterialGrade { get; set; }
        public string QuotationSentBy { get; set; }
        public string CreatedBy { get; set; }
        public string QuotationType { get; set; }
    }
}