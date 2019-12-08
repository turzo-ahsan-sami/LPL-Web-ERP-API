using System;

namespace LabaidMIS.Classes.Accounts
{
    public class DepotExpenseHeadEntry
    {
        public int ExpenseHeadID { get; set; }
        public string HeadName { get; set; }
        public Nullable<bool> IsActive { get; set; }
        public Nullable<int> AccountsExpenseHeadID { get; set; }
        public string AddedBy { get; set; }
        public Nullable<System.DateTime> DateAdded { get; set; }
        public string UpdatedBy { get; set; }
        public Nullable<System.DateTime> DateUpdated { get; set; }
    }
}