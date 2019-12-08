using System;

namespace WebERPAPI.DTO.Inventory.Procurement
{
    public class InventoryRequisition
    {
        public Nullable<int> InventoryTypeID { get; set; }
        public string InventoryType { get; set; }
        public Nullable<int> MainGroupID { get; set; }

        public string MainGroupName { get; set; }

        public string SubGroupName { get; set; }
        public string StoreName { get; set; }
        public string RequisitionType { get; set; }
        public string RequisitionCode { get; set; }
        public Nullable<int> RequisitionID { get; set; }

        public string RequisitionRemarks { get; set; }
        public Nullable<int> SubGroupID { get; set; }
        public Nullable<int> StoreID { get; set; }
        public Nullable<int> RequisitionTypeID { get; set; }
        public string RequisitionForMonths { get; set; }
        public string RequisitionForBrands { get; set; }
        public string CreatedBy { get; set; }

        public Nullable<DateTime> CreatedOn { get; set; }
        public string ApprovedBy { get; set; }
        public Nullable<DateTime> ApprovedOn { get; set; }
        public Nullable<Boolean> IsApproved { get; set; }
        public string CreatedByID { get; set; }

        public string VerifiedByID { get; set; }
        public string VerifiedBy { get; set; }
        public Nullable<Boolean> IsVerified { get; set; }
        public Nullable<DateTime> VerifiedOn { get; set; }
    }
}