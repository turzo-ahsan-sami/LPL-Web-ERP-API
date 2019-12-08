using System.Collections.Generic;

namespace WebERPAPI.DTO.Accounts.Expense
{
    public class AccountsHeadGroupList
    {
        public AccountsHeadGroup HeadGroup { get; set; }
        public List<AccountsExpenseHeadEntry> AccountsHead { get; set; }
    }
}