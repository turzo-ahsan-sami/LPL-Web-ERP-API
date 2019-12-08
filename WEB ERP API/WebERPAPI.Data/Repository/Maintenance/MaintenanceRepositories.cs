using System;
using System.Collections.Generic;
using System.Data.Entity;
using System.Data.SqlClient;
using System.Linq;
using WebERPAPI.DTO.IT;
using WebERPAPI.DTO.Maintenance;
using WebERPAPI.Data.Models.MIS;
using WebERPAPI.Data.Models.PROCESSERVER;

namespace WebERPAPI.Data.Repository.Maintenance
{
    public class MaintenanceRepositories
    {
        public Exception error = new Exception();

        public List<DataValidation> getDataValidation()
        {
            try
            {
                using (MaintenanceEntities db = new MaintenanceEntities())
                {
                    return db.Database.SqlQuery<DataValidation>("getDataValidation").ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<UserMenuBrowsingHistory> getUserMenuBrowsingHistory()
        {
            try
            {
                using (MaintenanceEntities db = new MaintenanceEntities())
                {
                    return db.Database.SqlQuery<UserMenuBrowsingHistory>("getUserMenuBrowsingHistory").ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean syncBaseTables()
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    db.Database.ExecuteSqlCommand("syncBaseTables");
                    return true;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public Boolean syncInvoiceProduct()
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    db.Database.ExecuteSqlCommand("syncInvoiceProduct");
                    return true;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public List<ServerRunningQueries> getServerRunningQueries()
        {
            try
            {
                using (MaintenanceEntities db = new MaintenanceEntities())
                {
                    return db.Database.SqlQuery<ServerRunningQueries>("getServerRunningQueries").ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean executeProcedure(string ProcedureName)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    db.Database.CommandTimeout = 600000;

                    if (ProcedureName.CompareTo("syncInvoiceProduct") == 0)
                    {
                        var ForceSync = new SqlParameter("@ForceSync", "1");
                        db.Database.ExecuteSqlCommand("syncInvoiceProduct @ForceSync", ForceSync);
                    }
                    else if (ProcedureName.CompareTo("syncInvoiceValue") == 0)
                    {
                        var ForceSync = new SqlParameter("@ForceSync", "1");
                        db.Database.ExecuteSqlCommand("syncInvoiceValue @ForceSync", ForceSync);
                    }
                    else if (ProcedureName.CompareTo("syncBaseTables") == 0) db.Database.ExecuteSqlCommand("syncBaseTables");
                    else if (ProcedureName.CompareTo("syncBaseTableEmployee") == 0) db.Database.ExecuteSqlCommand("syncBaseTableEmployee");
                    else if (ProcedureName.CompareTo("syncDepoSales") == 0)
                    {
                        var ForceSync = new SqlParameter("@ForceSync", "1");
                        db.Database.ExecuteSqlCommand("syncDepoSales @ForceSync", ForceSync);
                    }
                    else if (ProcedureName.CompareTo("syncSalesTarget") == 0)
                    {
                        db.Database.ExecuteSqlCommand("syncSalesTarget");
                    }
                    else if (ProcedureName.CompareTo("clear_mis_log") == 0)
                    {
                        db.Database.ExecuteSqlCommand(TransactionalBehavior.DoNotEnsureTransaction, "shrinkMISDatabaseLogFile");
                    }
                }

                if (ProcedureName.CompareTo("clear_DM_log") == 0)
                {
                    using (DMEntities db = new DMEntities())
                    {
                        db.Database.CommandTimeout = 600000;
                        db.Database.ExecuteSqlCommand(TransactionalBehavior.DoNotEnsureTransaction, "shrinkDBDMLogFile");
                    }
                }

                if (ProcedureName.CompareTo("clear_FM_log") == 0)
                {
                    using (FMEntities db = new FMEntities())
                    {
                        db.Database.CommandTimeout = 600000;
                        db.Database.ExecuteSqlCommand(TransactionalBehavior.DoNotEnsureTransaction, "shrinkDBFMLogFile");
                    }
                }

                if (ProcedureName.CompareTo("clear_HRMS_log") == 0)
                {
                    using (HRMSEntities db = new HRMSEntities())
                    {
                        db.Database.CommandTimeout = 600000;
                        db.Database.ExecuteSqlCommand(TransactionalBehavior.DoNotEnsureTransaction, "shrinkDBHRMSLogFile");
                    }
                }

                if (ProcedureName.CompareTo("clear_INV_log") == 0)
                {
                    using (InventoryEntities db = new InventoryEntities())
                    {
                        db.Database.CommandTimeout = 600000;
                        db.Database.ExecuteSqlCommand(TransactionalBehavior.DoNotEnsureTransaction, "shrinkDBInventoryLogFile");
                    }
                }

                if (ProcedureName.CompareTo("clear_SD_log") == 0)
                {
                    using (SDEntities db = new SDEntities())
                    {
                        db.Database.CommandTimeout = 600000;
                        db.Database.ExecuteSqlCommand(TransactionalBehavior.DoNotEnsureTransaction, "shrinkDBSDLogFile");
                    }
                }

                if (ProcedureName.CompareTo("clear_SYSMAN_log") == 0)
                {
                    using (SystemManagerEntities db = new SystemManagerEntities())
                    {
                        db.Database.CommandTimeout = 600000;
                        db.Database.ExecuteSqlCommand(TransactionalBehavior.DoNotEnsureTransaction, "shrinkDBSystemManagerLogFile");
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

        public List<MISDatabaseInfo> getMISDatabaseInfo()
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<MISDatabaseInfo>("getMISDatabaseInfo").ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<MISDatabaseInfo> getDBServerDatabaseInfo()
        {
            try
            {
                using (DBServerMaintenanceEntities db = new DBServerMaintenanceEntities())
                {
                    return db.Database.SqlQuery<MISDatabaseInfo>("getDBServerDatabaseInfo").ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean saveErrorLogs(ErrorLog log)
        {
            try
            {
                string ExceptionTitle = "";
                string ExceptionDetails = "";

                using (MaintenanceEntities db = new MaintenanceEntities())
                {
                    if (!string.IsNullOrEmpty(log.ExceptionTitle)) ExceptionTitle = log.ExceptionTitle;
                    if (!string.IsNullOrEmpty(log.ExceptionDetails)) ExceptionDetails = log.ExceptionDetails;

                    if (ExceptionTitle.Length > 500) ExceptionTitle = ExceptionTitle.Substring(0, 500);
                    if (ExceptionDetails.Length > 5000) ExceptionDetails = ExceptionDetails.Substring(0, 5000);

                    ErrorLog newLog = new ErrorLog();

                    newLog.Route = log.Route;
                    newLog.ReportedByID = log.ReportedByID;
                    newLog.ExceptionTitle = ExceptionTitle;
                    newLog.ExceptionDetails = ExceptionDetails;
                    newLog.IsAutoGenerated = log.IsAutoGenerated;
                    newLog.CreatedOn = DateTime.Now;
                    newLog.IsSolved = false;

                    db.ErrorLogs.Add(newLog);
                    db.SaveChanges();

                    UserRepositories repo = new UserRepositories();
                    repo.saveNewNotification(log.ReportedByID, "LPL03393", "User reported about software bugs", log.ExceptionTitle);
                    repo.saveNewNotification(log.ReportedByID, "LPL02693", "User reported about software bugs", log.ExceptionTitle);

                    return true;
                }
            }
            catch (Exception ex)
            {
                return false;
            }
        }

        public Boolean killServerSession(int SessionID)
        {
            try
            {
                using (MaintenanceEntities db = new MaintenanceEntities())
                {
                    var sessionID = new SqlParameter("@SessionID", SessionID);
                    db.Database.ExecuteSqlCommand("killServerSession @SessionID", sessionID);
                    return true;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public List<ErrorLogs> getErrorLogs()
        {
            try
            {
                using (MaintenanceEntities db = new MaintenanceEntities())
                {
                    return db.Database.SqlQuery<ErrorLogs>("getErrorLogs").ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public bool deleteEmailSchedule(int ScheduleID)
        {
            try
            {
                using (MaintenanceEntities db = new MaintenanceEntities())
                {
                    var schedule = db.EmailSchedules.Where(s => s.ID == ScheduleID).FirstOrDefault();
                    db.EmailSchedules.Remove(schedule);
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

        public List<EmailSchedulerReport> getEmailScheduleList()
        {
            try
            {
                using (MaintenanceEntities db = new MaintenanceEntities())
                {
                    return db.Database.SqlQuery<EmailSchedulerReport>("getEmailScheduleList").ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<UserDeviceHistory> getUserDeviceHistory(int UserID)
        {
            try
            {
                using (MaintenanceEntities db = new MaintenanceEntities())
                {
                    var userid = new SqlParameter("@UserID", UserID);
                    return db.Database.SqlQuery<UserDeviceHistory>("getUserDeviceHistory @UserID", userid).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<LatestAPIRequest> getLatestAPIRequest()
        {
            try
            {
                using (MaintenanceEntities db = new MaintenanceEntities())
                {
                    return db.Database.SqlQuery<LatestAPIRequest>("getLatestAPIRequest ").ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public object testAnException()
        {
            try
            {
                int divideByZero = 0;
                return 10 / divideByZero;
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<UserActivitiesDetails> getUserActivities(string EmployeeID)
        {
            try
            {
                using (MaintenanceEntities db = new MaintenanceEntities())
                {
                    var employeeID = new SqlParameter("@EmployeeID", EmployeeID);
                    return db.Database.SqlQuery<UserActivitiesDetails>("getUserActivities @EmployeeID", employeeID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }
    }
}