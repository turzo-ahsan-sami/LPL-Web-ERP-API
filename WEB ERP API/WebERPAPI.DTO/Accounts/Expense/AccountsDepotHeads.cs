using System.Collections.Generic;
using WebERPAPI.DTO.Accounts.Expense;

namespace WebERPAPI.DTO.Accounts
{
    public class AccountsDepotHeads
    {
        public AccountsExpenseHeadEntry AccountsHead { get; set; }
        public List<DepotExpenseHeadEntry> DepoteHeads { get; set; }
    }
}