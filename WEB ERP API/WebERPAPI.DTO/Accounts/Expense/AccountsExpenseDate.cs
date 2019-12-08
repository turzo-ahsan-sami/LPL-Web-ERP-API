using System;

namespace WebERPAPI.DTO.Accounts.Expense
{
    public class AccountsExpenseDate
    {
        public DateTime LastExpenseDate { get; set; }
        public DateTime ExpenseDate { get; set; }
        public bool IsValid { get; set; }
    }
}