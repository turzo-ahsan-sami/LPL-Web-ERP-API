using System;

namespace WebERPAPI.DTO.Inventory.Procurement.CS
{
    public class ComparativeStudySignaturesNP
    {
        public Nullable<DateTime> CreatedOn { get; set; }

        public string CreatedByID { get; set; }
        public string CreatedBy { get; set; }
        public string Remarks { get; set; }

        public Nullable<DateTime> UpdatedOn { get; set; }
        public string UpdatedByID { get; set; }
        public string UpdatedBy { get; set; }

        public Nullable<Boolean> IsReviewed { get; set; }
        public string ReviewedByID { get; set; }
        public string ReviewRemarks { get; set; }
        public Nullable<DateTime> ReviewedOn { get; set; }
        public string ReviewedBy { get; set; }

        public Nullable<Boolean> IsAccountsApproved { get; set; }
        public string AccountsApprovedByID { get; set; }
        public string AccountsApprovalRemarks { get; set; }
        public Nullable<DateTime> AccountsApprovedOn { get; set; }
        public string AccountsApprovedBy { get; set; }

        public Nullable<Boolean> IsManagementApproved { get; set; }
        public string ManagementApprovalRemarks { get; set; }
        public Nullable<DateTime> ManagementApprovedOn { get; set; }
        public string ManagementApprovedBy { get; set; }

        public Nullable<Boolean> IsCanceled { get; set; }
        public string CanceledByID { get; set; }
        public Nullable<DateTime> CanceledOn { get; set; }
        public string ReasonToCancel { get; set; }
        public string CanceledBy { get; set; }
    }
}