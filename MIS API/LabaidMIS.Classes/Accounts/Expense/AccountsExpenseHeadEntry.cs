using System;

namespace LabaidMIS.Classes.Accounts.Expense
{
    public class AccountsExpenseHeadEntry
    {
        public int ExpenseHeadID { get; set; }
        public string HeadName { get; set; }
        public Nullable<int> GroupID { get; set; }
        public Nullable<bool> IsActive { get; set; }
        public string AddedBy { get; set; }
        public Nullable<System.DateTime> DateAdded { get; set; }
        public string UpdatedBy { get; set; }
        public Nullable<System.DateTime> DateUpdated { get; set; }
    }
}