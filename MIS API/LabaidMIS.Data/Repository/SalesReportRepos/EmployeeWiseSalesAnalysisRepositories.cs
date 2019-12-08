using LabaidMIS.Classes.SalesAnalysis;
using LabaidMIS.Data.Models.MIS;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;

namespace LabaidMIS.Data.Repository.SalesReportRepos
{
    public class EmployeeWiseSalesAnalysisRepositories : IEmployeeWiseSalesAnalysisRepositories
    {
        public Exception error = new Exception();

        public List<EmployeeSalesAnalysis> getSalesAnalysisOperationalArea(string DateFrom, string DateTo)
        {
            try
            {
                var dateFrom = new SqlParameter("@FromDate", DateFrom);
                var dateTo = new SqlParameter("@ToDate", DateTo);

                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<EmployeeSalesAnalysis>("getSalesAnalysisOperationalArea @FromDate, @ToDate", dateFrom, dateTo).ToList<EmployeeSalesAnalysis>();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<EmployeeSalesAnalysis> getSalesAnalysisZone(string oaid, string employeeid, string DateFrom, string DateTo)
        {
            try
            {
                var OAID = new SqlParameter("@OAID", oaid);
                var EmployeeID = new SqlParameter("@EmployeeID", employeeid);
                var dateFrom = new SqlParameter("@FromDate", DateFrom);
                var dateTo = new SqlParameter("@ToDate", DateTo);

                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<EmployeeSalesAnalysis>("getSalesAnalysisZone @OAID, @EmployeeID, @FromDate, @ToDate", OAID, EmployeeID, dateFrom, dateTo).ToList<EmployeeSalesAnalysis>();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<EmployeeSalesAnalysis> getSalesAnalysisRegion(string ZoneId, string employeeid, string DateFrom, string DateTo)
        {
            try
            {
                var zoneid = new SqlParameter("@ZoneId", ZoneId);
                var EmployeeID = new SqlParameter("@EmployeeID", employeeid);
                var dateFrom = new SqlParameter("@FromDate", DateFrom);
                var dateTo = new SqlParameter("@ToDate", DateTo);

                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<EmployeeSalesAnalysis>("getSalesAnalysisRegion @ZoneId, @EmployeeID, @FromDate, @ToDate", zoneid, EmployeeID, dateFrom, dateTo).ToList<EmployeeSalesAnalysis>();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<EmployeeSalesAnalysis> getSalesAnalysisArea(string RegionID, string employeeid, string DateFrom, string DateTo)
        {
            try
            {
                var regionID = new SqlParameter("@RegionID", RegionID);
                var EmployeeID = new SqlParameter("@EmployeeID", employeeid);
                var dateFrom = new SqlParameter("@FromDate", DateFrom);
                var dateTo = new SqlParameter("@ToDate", DateTo);

                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<EmployeeSalesAnalysis>("getSalesAnalysisArea @RegionID, @EmployeeID, @FromDate, @ToDate", regionID, EmployeeID, dateFrom, dateTo).ToList<EmployeeSalesAnalysis>();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<EmployeeSalesAnalysis> getSalesAnalysisTerritory(string AreaID, string DateFrom, string DateTo)
        {
            try
            {
                var regionID = new SqlParameter("@AreaID", AreaID);
                var dateFrom = new SqlParameter("@FromDate", DateFrom);
                var dateTo = new SqlParameter("@ToDate", DateTo);

                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<EmployeeSalesAnalysis>("getSalesAnalysisTerritory @AreaID, @FromDate, @ToDate", regionID, dateFrom, dateTo).ToList<EmployeeSalesAnalysis>();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public EmployeeAssignedLocation getEmployeeAssignedLocation(string UserID)
        {
            try
            {
                var userid = new SqlParameter("@UserID", UserID);

                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<EmployeeAssignedLocation>("getUserLocation @UserID", userid).FirstOrDefault();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<EmployeeSalesAnalysisAchievement> getEmployeeMPOAchievementList(int YearNo, int MonthNo)
        {
            try
            {
                var yearno = new SqlParameter("@YearNo", YearNo);
                var monthno = new SqlParameter("@MonthNo", MonthNo);

                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<EmployeeSalesAnalysisAchievement>("getSalesAnalysisAchievement @YearNo, @MonthNo", yearno, monthno).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<EmployeeSalesAnalysisAchievementDetails> getEmployeeAchievementDetails(int oaid, int zoneid, int AchievementValue, string DateFrom, string DateTo)
        {
            try
            {
                var achievementValue = new SqlParameter("@AchievementValue", AchievementValue);
                var OAID = new SqlParameter("@OAID", oaid);
                var ZoneID = new SqlParameter("@ZoneID", zoneid);
                var dateFrom = new SqlParameter("@FromDate", DateFrom);
                var dateTo = new SqlParameter("@ToDate", DateTo);

                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<EmployeeSalesAnalysisAchievementDetails>("getSalesAnalysisAchievementTerritory @OAID,@ZoneID, @AchievementValue, @FromDate, @ToDate", OAID, ZoneID, achievementValue, dateFrom, dateTo).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<EmployeeSalesAnalysisZoneAchievement> getEmployeeZoneAchievementDetails(int oaid, int AchievementValue, string DateFrom, string DateTo)
        {
            try
            {
                var achievementValue = new SqlParameter("@AchievementValue", AchievementValue);
                var OAID = new SqlParameter("@OAID", oaid);
                var dateFrom = new SqlParameter("@FromDate", DateFrom);
                var dateTo = new SqlParameter("@ToDate", DateTo);

                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<EmployeeSalesAnalysisZoneAchievement>("getSalesAnalysisAchievementZone @OAID, @AchievementValue, @FromDate, @ToDate", OAID, achievementValue, dateFrom, dateTo).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<EmployeeProductSalesSummary> getEmployeeProductSalesSummary(int TerritoryID, string DateFrom, string DateTo)
        {
            try
            {
                var tid = new SqlParameter("@TerritoryID", TerritoryID);
                var dateFrom = new SqlParameter("@FromDate", DateFrom);
                var dateTo = new SqlParameter("@ToDate", DateTo);

                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<EmployeeProductSalesSummary>("getEmployeeProductSalesAnalysis @TerritoryID, @FromDate, @ToDate", tid, dateFrom, dateTo).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<TerritoryProductTargetQuantity> getTerritoryProductTargetQuantity(int TerritoryID, string DateFrom)
        {
            try
            {
                var tid = new SqlParameter("@TerritoryID", TerritoryID);
                var dateFrom = new SqlParameter("@FromDate", DateFrom);

                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<TerritoryProductTargetQuantity>("getTerritoryProductTarget @TerritoryID, @FromDate", tid, dateFrom).ToList();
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