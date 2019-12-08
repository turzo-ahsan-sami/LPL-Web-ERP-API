using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using WebERPAPI.DTO.Accounts;
using WebERPAPI.DTO.Sales;
using WebERPAPI.Data.Models.PROCESSERVER;

namespace WebERPAPI.Data.Repository.Accounts
{
    public class DepotExpenseRepositories
    {
        public Exception error = new Exception();

        public List<DepotExpenseHead> getExpenseHead()
        {
            try
            {
                using (FMEntities db = new FMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;
                    return db.DepotExpenseHeads.Where(d => d.IsActive == true).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public String editDepotExpenseHead(DepotExpenseHeadEntry newDEH)
        {
            try
            {
                using (FMEntities db = new FMEntities())
                {
                    // Finding existing  DepotExpenseHead

                    DepotExpenseHead expenseHead = db.DepotExpenseHeads.Where(o => o.ExpenseHeadID == newDEH.ExpenseHeadID).FirstOrDefault();

                    DepotExpenseDetail expenseDetail = db.DepotExpenseDetails.Where(d => d.ExpenseHeadID == newDEH.ExpenseHeadID).FirstOrDefault();

                    if (expenseHead == null)
                    {
                        //SAVE NEW DepotExpenseHead

                        DepotExpenseHead newdeh = new DepotExpenseHead();

                        newdeh.HeadName = newDEH.HeadName;
                        newdeh.IsActive = true;
                        newdeh.AddedBy = newDEH.AddedBy;
                        newdeh.DateAdded = DateTime.Now;

                        db.DepotExpenseHeads.Add(newdeh);
                    }
                    else
                    {
                        // InActive DepotExpenseHead

                        if (newDEH.IsActive == false)
                        {
                            if (expenseDetail == null)
                            {
                                expenseHead.IsActive = false;
                                expenseHead.UpdatedBy = newDEH.UpdatedBy;
                                expenseHead.DateUpdated = DateTime.Now;
                            }
                            else
                            {
                                return "Cannot delete expense head, this head is used in Expense Details";
                            }
                        }
                        else
                        {
                            // Update Depot Expense Head Name

                            expenseHead.HeadName = newDEH.HeadName;
                            expenseHead.UpdatedBy = newDEH.UpdatedBy;
                            expenseHead.DateUpdated = DateTime.Now;
                        }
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

        public object getNewExpenseEntry(string depoid)
        {
            try
            {
                string currentDate = DateTime.Now.ToString("yyyy-MM-dd");

                List<DepotExpenseDetailEntry> DepotExpenseDetails = getDepotExpenseDetailsForNewEntry(depoid);

                List<DepotCollectionData> DepotCollection = getDepotCollectionData(depoid, currentDate, currentDate);

                return new { DepotExpenseDetails, DepotCollection };
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public String changeExpenseMasterLock(string expenseid, string islocked, string lockchangedby)
        {
            string message = "";

            try
            {
                using (FMEntities db = new FMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    var ExpenseID = Convert.ToInt32(expenseid);

                    var IsLocked = Convert.ToBoolean(islocked);

                    DepotExpenseMaster ded = db.DepotExpenseMasters.Where(d => d.ExpenseID == ExpenseID).FirstOrDefault();

                    if (ded == null)
                        return "Expense " + expenseid + " not found";

                    ded.IsLocked = IsLocked;
                    ded.LockChangedBy = lockchangedby;
                    ded.LockLastChanged = DateTime.Now;
                    db.SaveChanges();

                    message += IsLocked ? "Successfully Locked" : "Successfully Unlocked";

                    return message;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return ex.Message;
            }
        }

        public object getExpenseSummary(string depoid, string fromdate, string todate)
        {
            try
            {
                using (FMEntities db = new FMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    //var ed = DateTime.Parse(expensedate);

                    var depoID = new SqlParameter("@DepoID", depoid);
                    var fromDate = new SqlParameter("@FromDate", fromdate);
                    var toDate = new SqlParameter("@ToDate", todate);

                    List<DepotCollectionData> DepotCollection = new List<DepotCollectionData>();

                    DepotCollection = getDepotCollectionData(depoid, fromdate, todate);

                    if (depoid == "ALL")
                    {
                        return getAllDepotExpenseDummary(DepotCollection, fromdate, todate);
                    }
                    else
                    {
                        List<DepotExpenseSummary> ExpenseSummary = db.Database.SqlQuery<DepotExpenseSummary>("getDepotExpenseSummary @DepoID,@FromDate,@ToDate", depoID, fromDate, toDate).ToList();

                        return new { DepotCollection, ExpenseSummary };
                    }
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        private List<AllDepotExpenseAndCollection> getAllDepotExpenseDummary(List<DepotCollectionData> DepotCollection, string fromdate, string todate)
        {
            try
            {
                List<AllDepotExpenseSummary> allDepotExpenseSummary = new List<AllDepotExpenseSummary>();

                using (FMEntities db = new FMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    var fromDate = new SqlParameter("@FromDate", fromdate);
                    var toDate = new SqlParameter("@ToDate", todate);

                    allDepotExpenseSummary = db.Database.SqlQuery<AllDepotExpenseSummary>("getAllDepotExpenseSummary @FromDate,@ToDate", fromDate, toDate).ToList();
                }

                List<AllDepotExpenseAndCollection> report = new List<AllDepotExpenseAndCollection>();

                foreach (AllDepotExpenseSummary data in allDepotExpenseSummary)
                {
                    AllDepotExpenseAndCollection rpt = new AllDepotExpenseAndCollection();

                    DepotCollectionData collectionData = DepotCollection.Where(d => d.Location == data.DepoID).FirstOrDefault();

                    rpt.DepoID = data.DepoID;
                    rpt.Opening = data.Opening;
                    rpt.OpeningDate = data.OpeningDate;
                    rpt.Closing = data.Closing;
                    rpt.ClosingDate = data.ClosingDate;
                    rpt.ExpenseReturn = data.ExpenseReturn;
                    rpt.CashToHeadOffice = data.CashToHeadOffice;
                    rpt.ExpenseAmount = data.ExpenseAmount;

                    if (collectionData != null)
                    {
                        rpt.CashCollection = collectionData.CashCollection == null ? 0 : collectionData.CashCollection;
                        rpt.InstrumentCollection = collectionData.InstrumentCollection == null ? 0 : collectionData.InstrumentCollection;
                        rpt.CashDeposit = collectionData.CashDeposit == null ? 0 : collectionData.CashDeposit;
                        rpt.InstrumentDeposit = collectionData.InstrumentDeposit == null ? 0 : collectionData.InstrumentDeposit;
                    }
                    else
                    {
                        rpt.CashCollection = 0;
                        rpt.InstrumentCollection = 0;
                        rpt.CashDeposit = 0;
                        rpt.InstrumentDeposit = 0;
                    }

                    rpt.AvailableCash = rpt.Opening + rpt.ExpenseReturn + rpt.CashCollection + rpt.InstrumentCollection;
                    rpt.Disbursement = rpt.CashToHeadOffice + rpt.ExpenseAmount + rpt.CashDeposit + rpt.InstrumentDeposit;

                    report.Add(rpt);
                }

                return report;
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean inActiveDepotExpenseMaster(int ExpenseID)
        {
            try
            {
                using (FMEntities db = new FMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    DepotExpenseMaster dm = db.DepotExpenseMasters.Where(d => d.ExpenseID == ExpenseID).FirstOrDefault();

                    dm.IsActive = false;

                    db.SaveChanges();

                    return true;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public String setExpenseDetailsInactive(string expensedetailid, string addedby)
        {
            string message = "";

            try
            {
                using (FMEntities db = new FMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    var ed = Convert.ToInt32(expensedetailid);

                    DepotExpenseDetail ded = db.DepotExpenseDetails.Where(d => d.ExpenseDetailID == ed).FirstOrDefault();

                    if (ded == null)
                        return "Expense detail " + expensedetailid + " not found";

                    //if (CheckAllExpenseDetailInActive(ded))
                    //    message += "Master data deleted , ";

                    ded.IsActive = false;
                    ded.UpdatedBy = addedby;
                    ded.DateUpdated = DateTime.Now;
                    db.SaveChanges();

                    message += "Detail data deleted";

                    return message;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return ex.Message;
            }
        }

        private Boolean CheckAllExpenseDetailInActive(DepotExpenseDetail ded)
        {
            if (ded == null)
                return false;

            try
            {
                using (FMEntities db = new FMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    int totalExpenseList = db.DepotExpenseDetails.Where(d => d.ExpenseID == ded.ExpenseID).Count();
                    int inActiveExpenseList = db.DepotExpenseDetails.Where(d => d.ExpenseID == ded.ExpenseID && d.IsActive == false).Count();

                    if (inActiveExpenseList == totalExpenseList - 1)
                    {
                        DepotExpenseMaster dem = db.DepotExpenseMasters.Where(d => d.ExpenseID == ded.ExpenseID).FirstOrDefault();
                        dem.IsActive = false;
                        db.SaveChanges();
                        return true;
                    }

                    return false;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public object getExpenseDetails(string depoid, string expensedate)
        {
            try
            {
                // If expensedat emptry or null then get Last Expense Date

                if (String.IsNullOrEmpty(expensedate))
                    expensedate = getDepotActiveLastExpenseDate(depoid).ToString("yyyy-MM-dd");

                List<DepotExpenseDetailEntry> DepotExpenseDetails = getDepoExpenseDetails(depoid, expensedate);

                List<DepotCollectionData> DepotCollection = getDepotCollectionData(depoid, expensedate, expensedate);

                return new { DepotExpenseDetails, DepotCollection };
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        private DateTime getDepotActiveLastExpenseDate(string DepotID)
        {
            DateTime LastExpenseDate = DateTime.Now.Date;

            try
            {
                using (FMEntities db = new FMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    LastExpenseDate = db.DepotExpenseMasters.Where(e => e.IsActive == true && e.DepoID == DepotID).Max(e => e.ExpenseDate).Date;
                }
            }
            catch (Exception ex)
            {
                error = ex;
            }

            return LastExpenseDate;
        }

        private List<DepotCollectionData> getDepotCollectionData(string depoid, string fromdate, string todate)
        {
            try
            {
                using (FMEntities db = new FMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    var DepoID = new SqlParameter("@DepoID", depoid);
                    var FromDate = new SqlParameter("@FromDate", fromdate);
                    var ToDate = new SqlParameter("@ToDate", todate);

                    List<DepotCollectionData> report = new List<DepotCollectionData>();

                    // ---------- CHECKING IF ALL DEPOT COLLECTION THEN RETURN WITH ALL DEPOT ------------

                    if (depoid == "ALL")
                    {
                        return db.Database.SqlQuery<DepotCollectionData>("getAllDepotCollectionInfo @FromDate,@ToDate", FromDate, ToDate).ToList();
                    }

                    // ---------- ELSE FOR SPECIFIC DEPOT WITH ALL DATES RETURN ------------

                    // Getting collection date

                    List<DepotCollection> depotCollection = getDepotCollection(depoid, fromdate, todate, true);

                    // Getting deposit data

                    List<DepotDeposit> depotDeposit = getDepotDeposit(depoid, fromdate, todate, false);

                    //Difference between date and counting it

                    DateTime fromDate = DateTime.Parse(fromdate);
                    DateTime toDate = DateTime.Parse(todate);

                    while (fromDate.Date <= toDate.Date)
                    {
                        DepotCollectionData rpt = new DepotCollectionData();

                        // Fetch and add colleciton data

                        var colData = depotCollection.Where(c => c.ReceivedDate == fromDate).FirstOrDefault();
                        if (colData != null)
                        {
                            rpt.CashCollection = colData.CashCollection == null ? 0 : colData.CashCollection;
                            rpt.InstrumentCollection = colData.InstrumentCollection == null ? 0 : colData.InstrumentCollection;
                        }

                        // Fetch and add deposit data

                        var depData = depotDeposit.Where(c => c.DepositDate == fromDate).FirstOrDefault();
                        if (depData != null)
                        {
                            rpt.CashDeposit = depData.CashDeposit == null ? 0 : depData.CashDeposit;
                            rpt.InstrumentDeposit = depData.InstrumentDeposit == null ? 0 : depData.InstrumentDeposit;
                        }

                        // Lastly add transactiondate
                        rpt.TransactionDate = fromDate.Date;
                        rpt.Location = depoid;

                        fromDate = fromDate.AddDays(1);

                        report.Add(rpt);
                    }

                    return report;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        private List<DepotCollection> getDepotCollection(string depoid, string fromdate, string todate, bool isCollection)
        {
            var DepoID = new SqlParameter("@DepoID", depoid);
            var FromDate = new SqlParameter("@FromDate", fromdate);
            var ToDate = new SqlParameter("@ToDate", todate);
            var IsCollection = new SqlParameter("@IsCollection", isCollection);

            using (FMEntities db = new FMEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;
                return db.Database.SqlQuery<DepotCollection>("getSpeceficDepotCollectionInfo @DepoID,@FromDate,@ToDate,@IsCollection", DepoID, FromDate, ToDate, IsCollection).ToList();
            }
        }

        private List<DepotDeposit> getDepotDeposit(string depoid, string fromdate, string todate, bool isCollection)
        {
            var DepoID = new SqlParameter("@DepoID", depoid);
            var FromDate = new SqlParameter("@FromDate", fromdate);
            var ToDate = new SqlParameter("@ToDate", todate);
            var IsCollection = new SqlParameter("@IsCollection", isCollection);

            using (FMEntities db = new FMEntities())
            {
                db.Configuration.LazyLoadingEnabled = false;
                return db.Database.SqlQuery<DepotDeposit>("getSpeceficDepotCollectionInfo @DepoID,@FromDate,@ToDate,@IsCollection", DepoID, FromDate, ToDate, IsCollection).ToList();
            }
        }

        private List<DepotExpenseDetailEntry> getDepoExpenseDetails(string DepoId, string ExpenseDate)
        {
            try
            {
                using (FMEntities db = new FMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    //var ed = DateTime.Parse(expensedate);

                    var depoID = new SqlParameter("@DepoID", DepoId);
                    var expenseDate = new SqlParameter("@ExpenseDate", ExpenseDate);

                    return db.Database.SqlQuery<DepotExpenseDetailEntry>("getDepotExpenseDetails @DepoID,@ExpenseDate", depoID, expenseDate).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        private List<DepotExpenseDetailEntry> getDepotExpenseDetailsForNewEntry(string DepoId)
        {
            try
            {
                using (FMEntities db = new FMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    //var ed = DateTime.Parse(expensedate);

                    var depoID = new SqlParameter("@DepoID", DepoId);

                    return db.Database.SqlQuery<DepotExpenseDetailEntry>("getExpenseDetailsForNewEntry @DepoID", depoID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public int saveDepotExpenseMaster(DepotExpenseData newDEM)
        {
            try
            {
                using (FMEntities db = new FMEntities())
                {
                    var reportDate = DateTime.Now.Date;

                    // Finding existing DEM
                    DepotExpenseMaster DEM = db.DepotExpenseMasters.Where(o => o.ExpenseDate == reportDate && o.DepoID == newDEM.DepoID && o.IsActive == true).FirstOrDefault();

                    if (DEM == null)
                    {
                        //SAVE NEW

                        DepotExpenseMaster NewDEM = new DepotExpenseMaster();

                        NewDEM.ExpenseDate = reportDate.Date;
                        NewDEM.CashInHand = newDEM.CashInHand.HasValue ? newDEM.CashInHand : 0;
                        NewDEM.ExpenseReturn = newDEM.ExpenseReturn.HasValue ? newDEM.ExpenseReturn : 0;
                        NewDEM.ExpenseReturnCause = newDEM.ExpenseReturnCause;
                        NewDEM.CashToHeadOffice = newDEM.CashToHeadOffice.HasValue ? newDEM.CashToHeadOffice : 0;
                        NewDEM.CashToHeadCause = newDEM.CashToHeadCause;
                        NewDEM.ClosingBalanceCause = newDEM.ClosingBalanceCause;
                        NewDEM.IsLocked = true;
                        NewDEM.IsActive = true;
                        NewDEM.DepoID = newDEM.DepoID;
                        NewDEM.AddedBy = newDEM.AddedBy;
                        NewDEM.DateAdded = DateTime.Now;

                        db.DepotExpenseMasters.Add(NewDEM);
                        db.SaveChanges();
                        return NewDEM.ExpenseID;
                    }
                    else
                    {
                        // UPDATE

                        //DEM.ExpenseDate = newDEM.ExpenseDate;
                        //DEM.CashInHand = newDEM.CashInHand;
                        //DEM.IsActive = newDEM.IsActive;
                        //DEM.DepoID = newDEM.DepoID;
                        DEM.ExpenseReturnCause = newDEM.ExpenseReturnCause;
                        DEM.CashToHeadCause = newDEM.CashToHeadCause;
                        DEM.ClosingBalanceCause = newDEM.ClosingBalanceCause;
                        DEM.IsLocked = true;
                        DEM.ExpenseReturn = newDEM.ExpenseReturn.HasValue ? newDEM.ExpenseReturn : 0;
                        DEM.CashToHeadOffice = newDEM.CashToHeadOffice.HasValue ? newDEM.CashToHeadOffice : 0;
                        DEM.UpdatedBy = newDEM.AddedBy;
                        DEM.DateUpdated = DateTime.Now;

                        db.SaveChanges();
                        return DEM.ExpenseID;
                    }
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return 0;
            }
        }

        public Boolean saveDepotExpenseDetails(DepotExpenseDetailEntry newDED, int NewExpenseID)
        {
            try
            {
                using (FMEntities db = new FMEntities())
                {
                    // Finding existing DED
                    DepotExpenseDetail DED = db.DepotExpenseDetails.Where(o => o.ExpenseDetailID == newDED.ExpenseDetailID).FirstOrDefault();

                    if (newDED == null)
                        return false;

                    if (DED == null)
                    {
                        // Return true because Master Data must be saved, but detail data may ignored of null or 0 or less then 0
                        if (newDED.Amount <= 0)
                            return true;

                        //SAVE NEW only If Amount > 0 other then no need to save
                        DepotExpenseDetail NewDED = new DepotExpenseDetail();

                        NewDED.ExpenseDetailID = newDED.ExpenseDetailID;
                        NewDED.ExpenseID = NewExpenseID;
                        NewDED.ExpenseHeadID = newDED.ExpenseHeadID;
                        NewDED.Purpose = newDED.Purpose;
                        NewDED.Amount = newDED.Amount;
                        NewDED.Remarks = newDED.Remarks;
                        NewDED.IsActive = true;
                        NewDED.AddedBy = newDED.Addedby;
                        NewDED.DateAdded = DateTime.Now;

                        db.DepotExpenseDetails.Add(NewDED);
                        db.SaveChanges();
                    }
                    else
                    {
                        // UPDATE

                        DED.Purpose = newDED.Purpose;
                        DED.Amount = newDED.Amount;
                        DED.Remarks = newDED.Remarks;

                        // If amount 0 then IsActive false else true
                        DED.IsActive = (newDED.Amount <= 0) ? false : true;

                        DED.UpdatedBy = newDED.Addedby;
                        DED.DateUpdated = DateTime.Now;
                        db.SaveChanges();
                    }
                }

                return true;
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }
    }
}