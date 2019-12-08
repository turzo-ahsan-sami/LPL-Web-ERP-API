using System;

namespace LabaidERP.Classes.Inventory.PMD
{
    public class PromotionalItems
    {
        public Nullable<int> ID { get; set; }

        public string PromoCode { get; set; }
        public string ItemName { get; set; }
        public string UOM { get; set; }
        public string PackSize { get; set; }
        public string Specification { get; set; }

        public string LeadTime { get; set; }
        public string Remarks { get; set; }
        public string SubGroupName { get; set; }
        public string MainGroupName { get; set; }
        public Nullable<DateTime> CreatedOn { get; set; }

        public string CreatedBy { get; set; }
    }
}