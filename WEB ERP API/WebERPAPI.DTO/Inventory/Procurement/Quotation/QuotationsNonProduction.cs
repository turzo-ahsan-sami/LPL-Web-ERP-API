using System;

namespace WebERPAPI.DTO.Inventory.Procurement.Quotation
{
    public class QuotationsNonProduction
    {
        public Nullable<int> ID { get; set; }
        public string QuotationCode { get; set; }

        public string RequisitionCode { get; set; }
        public Nullable<int> TotalItem { get; set; }
        public Nullable<int> TotalSupplier { get; set; }
        public Nullable<DateTime> LastReceiveDate { get; set; }
        public string CreatedByID { get; set; }

        public string CreatedBy { get; set; }
        public Nullable<DateTime> CreatedOn { get; set; }
        public string Remarks { get; set; }
    }
}