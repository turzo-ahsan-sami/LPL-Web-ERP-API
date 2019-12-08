using System;

namespace WebERPAPI.DTO.Inventory.PurchaseOrdersNP
{
    public class PurchaseOrderNPDTO
    {
        public Nullable<int> ID { get; set; }

        public string MainGroupName { get; set; }
        public string InventoryType { get; set; }
        public string RequisitionCode { get; set; }
        public Nullable<int> InventoryTypeID { get; set; }
        public Nullable<int> StoreID { get; set; }
        public string StoreName { get; set; }
        public Nullable<int> RequisitionID { get; set; }
        public string RequisitionType { get; set; }

        public string PaymentTypeName { get; set; }
        public string POCode { get; set; }
        public Nullable<int> TotalMaterial { get; set; }
        public Nullable<decimal> TotalPrice { get; set; }
        public Nullable<decimal> VATAmount { get; set; }

        public Nullable<decimal> Discount { get; set; }
        public Nullable<decimal> TotalAmount { get; set; }
        public Nullable<int> BillPaymentTypeID { get; set; }
        public Nullable<DateTime> DeliveryDate { get; set; }
        public Nullable<int> MainGroupID { get; set; }

        public Nullable<DateTime> RequiredDate { get; set; }
        public string TermsAndConditions { get; set; }
        public string SupplierCode { get; set; }
        public string SupplierName { get; set; }
        public string ManufacturerCode { get; set; }

        public string ManufacturerName { get; set; }
        public string Remarks { get; set; }
        public string CreatedBy { get; set; }
        public Nullable<DateTime> CreatedOn { get; set; }
    }
}