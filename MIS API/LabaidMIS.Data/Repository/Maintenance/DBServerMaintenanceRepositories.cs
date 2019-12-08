using LabaidMIS.Classes.IT;
using LabaidMIS.Data.Models.PROCESSERVER;
using System;
using System.Collections.Generic;
using System.Linq;

namespace LabaidMIS.Data.Repository.Maintenance
{
    public class DBServerMaintenanceRepositories
    {
        public Exception error = new Exception();

        public List<DatabaseBackup_Config> getDatabaseBackupConfig()
        {
            try
            {
                using (DBServerMaintenanceEntities db = new DBServerMaintenanceEntities())
                {
                    return db.DatabaseBackup_Config.OrderBy(c => c.OrderNo).ToList<DatabaseBackup_Config>();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<DatabaseBackupLog> getDatabaseBackupLog(string IPAddress)
        {
            try
            {
                using (DBServerMaintenanceEntities db = new DBServerMaintenanceEntities())
                {
                    IPAddress = IPAddress.Replace("\"", "");
                    IPAddress = IPAddress.Replace("\"", "");

                    return db.DatabaseBackupLogs.Where(d => d.IPAddress == IPAddress).OrderByDescending(d => d.CreatedOn).Take(100).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<DBBackupValidation> getDBBackupValidation()
        {
            try
            {
                using (DBServerMaintenanceEntities db = new DBServerMaintenanceEntities())
                {
                    return db.Database.SqlQuery<DBBackupValidation>("getDBBackupValidation").ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean saveDatabaseBackupConfig(DatabaseBackup_Config newDBC)
        {
            try
            {
                using (DBServerMaintenanceEntities db = new DBServerMaintenanceEntities())
                {
                    // Finding existing  DatabaseBackupConfig

                    DatabaseBackup_Config dc = db.DatabaseBackup_Config.Where(o => o.ID == newDBC.ID).FirstOrDefault();

                    if (dc == null)
                    {
                        //SAVE NEW DatabaseBackupConfig

                        DatabaseBackup_Config newdc = new DatabaseBackup_Config();

                        newdc.IPAddress = newDBC.IPAddress;
                        newdc.ServerName = newDBC.ServerName;
                        newdc.LocalBackupDir = newDBC.LocalBackupDir;
                        newdc.CentralBackupDir = newDBC.CentralBackupDir;
                        newdc.AppUpdateDir = newDBC.AppUpdateDir;

                        newdc.FirstBackupTime = newDBC.FirstBackupTime;
                        newdc.SecondBackupTime = newDBC.SecondBackupTime;
                        newdc.IsBackupActive = newDBC.IsBackupActive;

                        newdc.LastBackupTime = newDBC.LastBackupTime;
                        newdc.Remarks = newDBC.Remarks;
                        newdc.CreatedOn = DateTime.Now;

                        db.DatabaseBackup_Config.Add(newdc);
                    }
                    else
                    {
                        // UPDATE DatabaseBackupConfig

                        dc.LocalBackupDir = newDBC.LocalBackupDir;
                        dc.CentralBackupDir = newDBC.CentralBackupDir;
                        dc.AppUpdateDir = newDBC.AppUpdateDir;

                        dc.FirstBackupTime = newDBC.FirstBackupTime;
                        dc.SecondBackupTime = newDBC.SecondBackupTime;
                        dc.DatabaseList = newDBC.DatabaseList;
                        dc.OrderNo = newDBC.OrderNo;

                        dc.IsBackupActive = newDBC.IsBackupActive;
                        dc.Remarks = newDBC.Remarks;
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
    }
}