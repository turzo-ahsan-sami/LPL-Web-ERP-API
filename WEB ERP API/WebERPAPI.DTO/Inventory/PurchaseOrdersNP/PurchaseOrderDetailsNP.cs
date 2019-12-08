using System;

namespace WebERPAPI.DTO.Inventory.PurchaseOrdersNP
{
    public class PurchaseOrderDetailsNP
    {
        public string CSCode { get; set; }

        public Nullable<int> ItemID { get; set; }
        public string ItemCode { get; set; }
        public string ItemName { get; set; }
        public string UOM { get; set; }
        public Nullable<decimal> MOQ { get; set; }

        public Nullable<decimal> Quantity { get; set; }
        public Nullable<decimal> CSQuantity { get; set; }
        public Nullable<decimal> PODoneQuantity { get; set; }
        public Nullable<decimal> GRNQuantity { get; set; }

        public Nullable<decimal> Rate { get; set; }
        public Nullable<decimal> VATPercent { get; set; }
    }
}