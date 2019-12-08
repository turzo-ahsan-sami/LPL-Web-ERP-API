using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LabaidMIS.Classes.Accounts.Expense
{
    public class AccountsExpenseDate
    {
        public DateTime LastExpenseDate { get; set; }
        public DateTime ExpenseDate { get; set; }
        public bool IsValid { get; set; }
    }
}
