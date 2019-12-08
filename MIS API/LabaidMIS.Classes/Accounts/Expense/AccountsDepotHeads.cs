using LabaidMIS.Classes.Accounts.Expense;
using System.Collections.Generic;

namespace LabaidMIS.Classes.Accounts
{
    public class AccountsDepotHeads
    {
        public AccountsExpenseHeadEntry AccountsHead { get; set; }
        public List<DepotExpenseHeadEntry> DepoteHeads { get; set; }
    }
}