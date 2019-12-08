using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using WebERPAPI.DTO.Accounts;
using WebERPAPI.DTO.Accounts.Expense;
using WebERPAPI.Data.Models.PROCESSERVER;

namespace WebERPAPI.Data.Repository.Accounts
{
    public class AccountsExpenseRepositories
    {
        public Exception error = new Exception();

        public object getExpenseHead()
        {
            try
            {
                return getAccountsDepotHead();
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public object mapDepotHeadWithAccounts(string accountsheadid, string depotheadid)
        {
            try
            {
                using (FMEntities db = new FMEntities())
                {
                    int depotHeadID = Convert.ToInt32(depotheadid);
                    DepotExpenseHead head = db.DepotExpenseHeads.Where(h => h.ExpenseHeadID == depotHeadID).FirstOrDefault();

                    if (accountsheadid == "0" || String.IsNullOrEmpty(accountsheadid))
                    {
                        head.AccountsExpenseHeadID = null;
                    }
                    else
                    {
                        int accountHeadID = Convert.ToInt32(accountsheadid);
                        head.AccountsExpenseHeadID = accountHeadID;
                    }

                    db.SaveChanges();
                }
                return "Successfully Updated";
            }
            catch (Exception ex)
            {
                error = ex;
                return ex.Message;
            }
        }

        public Boolean saveAccountsExpenseHead(AccountsExpenseHeadEntry newAEH)
        {
            try
            {
                using (FMEntities db = new FMEntities())
                {
                    // Finding existing  AccountsExpenseHead

                    AccountsExpenseHead aeh = db.AccountsExpenseHeads.Where(o => o.ExpenseHeadID == newAEH.ExpenseHeadID).FirstOrDefault();

                    if (aeh == null)
                    {
                        //SAVE NEW AccountsExpenseHead

                        AccountsExpenseHead newaeh = new AccountsExpenseHead();

                        newaeh.HeadName = newAEH.HeadName;
                        newaeh.GroupID = newAEH.GroupID;
                        newaeh.IsActive = true;
                        newaeh.AddedBy = newAEH.AddedBy;
                        newaeh.DateAdded = DateTime.Now;

                        db.AccountsExpenseHeads.Add(newaeh);
                    }
                    else
                    {
                        // UPDATE AccountsExpenseHead

                        aeh.HeadName = newAEH.HeadName;
                        aeh.UpdatedBy = newAEH.AddedBy;
                        aeh.DateUpdated = DateTime.Now;
                    }
                    db.SaveChanges();
                }
                return true;
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public Boolean saveAccountsExpenseHeadGroup(AccountsExpenseHeadGroup newAEH)
        {
            try
            {
                using (FMEntities db = new FMEntities())
                {
                    // Finding existing  AccountsExpenseHeadGroup

                    AccountsExpenseHeadGroup aeh = db.AccountsExpenseHeadGroups.Where(o => o.GroupID == newAEH.GroupID).FirstOrDefault();

                    if (aeh == null)
                    {
                        //SAVE NEW AccountsExpenseHeadGroup

                        AccountsExpenseHeadGroup newaeh = new AccountsExpenseHeadGroup();

                        newaeh.GroupName = newAEH.GroupName;
                        newaeh.IsActive = true;
                        newaeh.AddedBy = newAEH.AddedBy;
                        newaeh.DateAdded = DateTime.Now;

                        db.AccountsExpenseHeadGroups.Add(newaeh);
                    }
                    else
                    {
                        // UPDATE AccountsExpenseHeadGroup

                        aeh.GroupName = newAEH.GroupName;
                        aeh.UpdatedBy = newAEH.AddedBy;

                        aeh.DateUpdated = DateTime.Now;
                    }
                    db.SaveChanges();
                }
                return true;
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public object getExpenseGroup()
        {
            try
            {
                return getAccountsHeadGroup();
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public object mapAccountsHeadGroup(string accountsheadid, string groupid)
        {
            try
            {
                int accountHeadID = Convert.ToInt32(accountsheadid);
                int groupID = Convert.ToInt32(groupid);

                using (FMEntities db = new FMEntities())
                {
                    AccountsExpenseHead head = db.AccountsExpenseHeads.Where(h => h.ExpenseHeadID == accountHeadID).FirstOrDefault();
                    head.GroupID = groupID;
                    db.SaveChanges();
                }
                return "Successfully Updated";
            }
            catch (Exception ex)
            {
                error = ex;
                return ex.Message;
            }
        }

        public int saveAccountsExpenseMaster(AccountsExpenseData expense)
        {
            try
            {
                using (FMEntities db = new FMEntities())
                {
                    //VALIDATE Expnense Data
                    AccountsExpenseDate report = checkDataForAccountsEntry(expense);

                    if (report == null)
                        return 0;

                    if (!report.IsValid)
                        return 0;

                    AccountsExpenseMaster aem = db.AccountsExpenseMasters.Where(o => o.ExpenseDate == report.ExpenseDate).FirstOrDefault();

                    if (aem == null)
                    {
                        //SAVE NEW AccountsExpenseMaster

                        AccountsExpenseMaster newaem = new AccountsExpenseMaster();

                        newaem.ExpenseDate = report.ExpenseDate; // DateTime.Now.AddDays(-1);
                        newaem.IsActive = true;
                        newaem.AddedBy = expense.AddedBy;
                        newaem.DateAdded = DateTime.Now;

                        db.AccountsExpenseMasters.Add(newaem);
                        db.SaveChanges();
                        return newaem.ExpenseID;
                    }
                    else
                    {
                        // UPDATE AccountsExpenseMaster

                        aem.UpdatedBy = expense.AddedBy;
                        aem.DateUpdated = DateTime.Now;
                        db.SaveChanges();
                        return aem.ExpenseID;
                    }
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return 0;
            }
        }

        public Boolean saveAccountsExpenseDetails(AccountsExpenseDetailEntry newAED, int NewExpenseID)
        {
            try
            {
                using (FMEntities db = new FMEntities())
                {
                    // Finding existing  AccountsExpenseDetails

                    AccountsExpenseDetail aed = db.AccountsExpenseDetails.Where(o => o.ExpenseDetailID == newAED.ExpenseDetailID).FirstOrDefault();

                    if (aed == null)
                    {
                        //SAVE NEW AccountsExpenseDetails

                        AccountsExpenseDetail newaed = new AccountsExpenseDetail();

                        newaed.ExpenseID = NewExpenseID;
                        newaed.ExpenseHeadID = newAED.ExpenseHeadID;
                        newaed.Amount = newAED.Amount;
                        newaed.Remarks = newAED.Remarks;
                        newaed.IsActive = true;

                        newaed.AddedBy = newAED.AddedBy;
                        newaed.DateAdded = DateTime.Now;

                        db.AccountsExpenseDetails.Add(newaed);
                    }
                    else
                    {
                        // UPDATE AccountsExpenseDetails

                        aed.Amount = newAED.Amount;
                        aed.Remarks = newAED.Remarks;

                        aed.UpdatedBy = newAED.UpdatedBy;
                        aed.DateUpdated = DateTime.Now;
                    }
                    db.SaveChanges();
                }
                return true;
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        private AccountsExpenseDate checkExpenseDateForAcccountsEntry(string expensedate)
        {
            AccountsExpenseDate report = new AccountsExpenseDate();

            try
            {
                report.ExpenseDate = DateTime.Parse(expensedate);
                report.LastExpenseDate = DateTime.Parse(getLastExpenseDate());
                report.IsValid = false;

                // Given Expense Date is only valid if it is between Last Expense Date and Brfore Current Date
                if (report.ExpenseDate > report.LastExpenseDate && report.ExpenseDate < DateTime.Now.Date)
                    report.IsValid = true;

                if (report.ExpenseDate.Date == DateTime.Now.AddDays(-1).Date)
                    report.IsValid = true;

                return report;
            }
            catch
            {
                return null;
            }
        }

        private AccountsExpenseDate checkDataForAccountsEntry(AccountsExpenseData expense)
        {
            AccountsExpenseDate report = new AccountsExpenseDate();

            report.IsValid = false;

            if (expense == null)
                return null;

            if (expense.ExpenseDate == null)
                return null;

            try
            {
                report.ExpenseDate = expense.ExpenseDate;
                report.LastExpenseDate = DateTime.Parse(getLastExpenseDate());

                // Given Expense Date is only valid if it is between Last Expense Date and Brfore Current Date
                if (report.ExpenseDate >= report.LastExpenseDate && report.ExpenseDate < DateTime.Now.Date)
                    report.IsValid = true;

                return report;
            }
            catch
            {
                return null;
            }
        }

        public object getAccountsExpense(string expensedate)
        {
            try
            {
                using (FMEntities db = new FMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    // IF NO DATE THEN GET THE LAST EXPENSE DATE
                    if (String.IsNullOrEmpty(expensedate) || expensedate == "0")
                        expensedate = getLastExpenseDate();

                    //For cheking if this the given EXPENSE DATE is valid for entry and returning it
                    AccountsExpenseDate DateValidation = checkExpenseDateForAcccountsEntry(expensedate);

                    var expenseDate = new SqlParameter("@ExpenseDate", expensedate);

                    // GETTING THE FULL LIST OF Accounts Expense Data with JOINED VALUES with DEPOT EXPENSE
                    List<AccountsExpenseMasterEntry> entryList = db.Database.SqlQuery<AccountsExpenseMasterEntry>("getAccountsExpenseDetails @ExpenseDate", expenseDate).ToList();

                    // GETTING INDIVIDUAL GROUP WITH NAMING
                    List<AccountsExpenseMasterEntry> CollectionAginstSales = entryList.Where(l => l.GroupID == AccountsGroups.CollectionAginstSales).ToList();

                    List<AccountsExpenseMasterEntry> SourceOfFund = entryList.Where(l => l.GroupID == AccountsGroups.SourceofFund).ToList();

                    List<AccountsExpenseMasterEntry> ApplicationOfFund = entryList.Where(l => l.GroupID == AccountsGroups.ApplicationofFund).ToList();

                    List<AccountsExpenseMasterEntry> BreakdownSurplusDeficit = entryList.Where(l => l.GroupID == AccountsGroups.BreakdownofSurplusDeficit).ToList();

                    //Depot Collection Data
                    DepotExpenseAndCollectionData expColl = GetDepotExpenseAndCollectionData(expensedate);

                    // For Head : Collection Through Cash
                    assignAmountValueToHead(CollectionAginstSales, AccountsHeads.CollectionthroughCash, expColl.CashCollection);

                    // For Head : Collection Through Cheque
                    assignAmountValueToHead(CollectionAginstSales, AccountsHeads.CollectionthroughCheque, expColl.InstrumentCollection);

                    // For Head : Expense Return
                    assignAmountValueToHead(CollectionAginstSales, AccountsHeads.ExpenseReturn, expColl.ExpenseReturn);

                    // For Head : Cash In Hand - Depot (OPENING)
                    assignAmountValueToHead(SourceOfFund, AccountsHeads.CashInhandDepotOpening, expColl.Opening);

                    // For Head : Cash In Hand - Depot (CLOSING)
                    assignAmountValueToHead(BreakdownSurplusDeficit, AccountsHeads.CashInhandDepotClosing, expColl.Closing);

                    //LAST DATE closing data as opeing for current data.
                    assignExpenseClosing(SourceOfFund, expensedate);

                    return new { CollectionAginstSales, SourceOfFund, ApplicationOfFund, BreakdownSurplusDeficit, DateValidation };
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        private bool assignAmountValueToHead(List<AccountsExpenseMasterEntry> data, int AccountsHeadID, Nullable<decimal> value)
        {
            try
            {
                AccountsExpenseMasterEntry expnseMaster = new AccountsExpenseMasterEntry();

                expnseMaster = data.Where(c => c.ExpenseHeadID == AccountsHeadID).FirstOrDefault();
                expnseMaster.Amount = ZeroNullEmptry(expnseMaster.Amount.ToString()) ? value : expnseMaster.Amount;
                expnseMaster.DepoAmount = value;

                return true;
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        private void assignExpenseClosing(List<AccountsExpenseMasterEntry> data, string currentExpenseDate)
        {
            try
            {
                List<AccountsExpenseMasterEntry> update = getLastExepnseClosing(currentExpenseDate);

                if (update.Any() && data.Any())
                {
                    //GETTING Index of appropriate data to assign
                    int CashInhandHOOpening_Index = data.FindIndex(d => d.ExpenseHeadID == AccountsHeads.CashInhandHOOpening);
                    int BankBalanceOpeningData_Index = data.FindIndex(d => d.ExpenseHeadID == AccountsHeads.BankBalanceOpening);
                    int CashinhandDepotAccountsData_Index = data.FindIndex(d => d.ExpenseHeadID == AccountsHeads.CashinhandDepotAccounts);

                    //Getting the individual value
                    Nullable<decimal> CashInhandHOClosing = update.Where(d => d.ExpenseHeadID == AccountsHeads.CashInhandHOClosing).FirstOrDefault().Amount;
                    Nullable<decimal> BankBalanceClosing = update.Where(d => d.ExpenseHeadID == AccountsHeads.BankBalanceClosing).FirstOrDefault().Amount;
                    Nullable<decimal> CashInhandDepotAccountsClosing = update.Where(d => d.ExpenseHeadID == AccountsHeads.CashInhandDepotAccountsClosing).FirstOrDefault().Amount;

                    //Assign Closing data to that appropriate Index
                    data[CashInhandHOOpening_Index].Amount = data[CashInhandHOOpening_Index].Amount.HasValue ? data[CashInhandHOOpening_Index].Amount : CashInhandHOClosing;
                    data[BankBalanceOpeningData_Index].Amount = data[BankBalanceOpeningData_Index].Amount.HasValue ? data[BankBalanceOpeningData_Index].Amount : BankBalanceClosing;
                    data[CashinhandDepotAccountsData_Index].Amount = data[CashinhandDepotAccountsData_Index].Amount.HasValue ? data[CashinhandDepotAccountsData_Index].Amount : CashInhandDepotAccountsClosing;
                }
            }
            catch (Exception ex)
            {
                error = ex;
            }
        }

        private List<AccountsExpenseMasterEntry> getLastExepnseClosing(string currentExpenseDate)
        {
            try
            {
                using (FMEntities db = new FMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    DateTime reportDate = DateTime.Parse(currentExpenseDate);

                    //var ed = DateTime.Parse(expensedate);

                    string lastExpenseDate = db.AccountsExpenseMasters.Where(e => e.IsActive == true && e.ExpenseDate < reportDate).Max(e => e.ExpenseDate).Date.ToString("yyyy-MM-dd");

                    var expenseDate = new SqlParameter("@ExpenseDate", lastExpenseDate);

                    // GETTING THE FULL LIST OF Accounts Expense Data with JOINED VALUES with DEPOT EXPENSE
                    List<AccountsExpenseMasterEntry> entryList = db.Database.SqlQuery<AccountsExpenseMasterEntry>("getAccountsExpenseDetails @ExpenseDate", expenseDate).ToList();

                    return entryList.Where(l => l.GroupID == AccountsGroups.BreakdownofSurplusDeficit).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        private string getLastExpenseDate()
        {
            try
            {
                using (FMEntities db = new FMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    //var ed = DateTime.Parse(expensedate);

                    return db.AccountsExpenseMasters.Where(e => e.IsActive == true).Max(e => e.ExpenseDate).Date.ToString("yyyy-MM-dd");
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        private object getAccountsDepotHead()
        {
            try
            {
                using (FMEntities db = new FMEntities())
                {
                    var accountsHeads = db.AccountsExpenseHeads.Where(h => h.IsActive == true).ToList();
                    var depoHeads = db.DepotExpenseHeads.Where(h => h.IsActive == true).ToList();

                    List<AccountsExpenseHeadEntry> accountsHeadEntries = new List<AccountsExpenseHeadEntry>();
                    List<DepotExpenseHeadEntry> depotHeadEntries = new List<DepotExpenseHeadEntry>();

                    foreach (AccountsExpenseHead data in accountsHeads)
                    {
                        AccountsExpenseHeadEntry h = new AccountsExpenseHeadEntry();
                        assignDataFromAccountsHead(h, data);
                        accountsHeadEntries.Add(h);
                    }

                    foreach (DepotExpenseHead data in depoHeads)
                    {
                        DepotExpenseHeadEntry h = new DepotExpenseHeadEntry();
                        assignDataFromDepotHead(h, data);
                        depotHeadEntries.Add(h);
                    }

                    List<AccountsDepotHeads> accountsDepotHeads = new List<AccountsDepotHeads>();

                    foreach (AccountsExpenseHeadEntry data in accountsHeadEntries)
                    {
                        AccountsDepotHeads heads = new AccountsDepotHeads();
                        heads.AccountsHead = data;
                        heads.DepoteHeads = depotHeadEntries.Where(h => h.AccountsExpenseHeadID == data.ExpenseHeadID).ToList();

                        accountsDepotHeads.Add(heads);
                    }

                    return new { accountsDepotHeads, accountsHeadEntries, depotHeadEntries };
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        private object getAccountsHeadGroup()
        {
            try
            {
                using (FMEntities db = new FMEntities())
                {
                    var accountsHeads = db.AccountsExpenseHeads.Where(h => h.IsActive == true).ToList();
                    var headGroup = db.AccountsExpenseHeadGroups.Where(h => h.IsActive == true).ToList();

                    List<AccountsExpenseHeadEntry> accountsHeadEntries = new List<AccountsExpenseHeadEntry>();
                    List<AccountsHeadGroup> accountsHeadGroup = new List<AccountsHeadGroup>();

                    foreach (AccountsExpenseHead data in accountsHeads)
                    {
                        AccountsExpenseHeadEntry h = new AccountsExpenseHeadEntry();
                        //h.assignDataFromAccountsHead(data); //--- NEED TO UPDATE HERE
                        accountsHeadEntries.Add(h);
                    }

                    foreach (AccountsExpenseHeadGroup data in headGroup)
                    {
                        AccountsHeadGroup h = new AccountsHeadGroup();
                        //h.assignDataFromDepotHead(data); //--- NEED TO UPDATE HERE
                        accountsHeadGroup.Add(h);
                    }

                    List<AccountsHeadGroupList> accountsHeadGroupList = new List<AccountsHeadGroupList>();

                    foreach (AccountsHeadGroup data in accountsHeadGroup)
                    {
                        AccountsHeadGroupList group = new AccountsHeadGroupList();
                        group.HeadGroup = data;
                        group.AccountsHead = accountsHeadEntries.Where(h => h.GroupID == data.GroupID).ToList();

                        accountsHeadGroupList.Add(group);
                    }

                    return new { accountsHeadGroup, accountsHeadEntries, accountsHeadGroupList };
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        private DepotExpenseAndCollectionData GetDepotExpenseAndCollectionData(string expensedate)
        {
            try
            {
                using (FMEntities db = new FMEntities())
                {
                    var expenseDate = new SqlParameter("@ExpenseDate", expensedate);

                    return db.Database.SqlQuery<DepotExpenseAndCollectionData>("getDataForAccountsExpense @ExpenseDate", expenseDate).FirstOrDefault();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        private bool assignDataFromAccountsHead(AccountsExpenseHeadEntry data, AccountsExpenseHead update)
        {
            try
            {
                data.ExpenseHeadID = update.ExpenseHeadID;
                data.HeadName = update.HeadName;
                data.GroupID = update.GroupID;
                data.IsActive = update.IsActive;
                data.AddedBy = update.AddedBy;
                data.DateAdded = update.DateAdded;

                return true;
            }
            catch
            {
                return false;
            }
        }

        private bool assignDataFromDepotHead(DepotExpenseHeadEntry data, DepotExpenseHead update)
        {
            try
            {
                data.ExpenseHeadID = update.ExpenseHeadID;
                data.HeadName = update.HeadName;
                data.IsActive = update.IsActive;
                data.AccountsExpenseHeadID = update.AccountsExpenseHeadID;
                data.AddedBy = update.AddedBy;
                data.DateAdded = update.DateAdded;

                return true;
            }
            catch
            {
                return false;
            }
        }

        private bool ZeroNullEmptry(string value)
        {
            try
            {
                if (String.IsNullOrEmpty(value))
                    return true;
                if (value == "0")
                    return true;
            }
            catch
            {
            }

            return false;
        }
    }
}