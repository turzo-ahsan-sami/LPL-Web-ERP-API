using LabaidMIS.Classes;
using LabaidMIS.Classes.Sales;
using LabaidMIS.Classes.SalesAnalysis;
using LabaidMIS.Data.Models.MIS;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;

namespace LabaidMIS.Data.Repository.Sales
{
    public class BrandWiseSalesRepositories : IBrandWiseSalesRepositories
    {
        public Exception error = new Exception();

        public List<BrandWiseZonalSales> getBrandWiseZonalSales(string BrandID)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var brandID = new SqlParameter("@BrandID", BrandID);
                    return db.Database.SqlQuery<BrandWiseZonalSales>("getBrandWiseZonalSales @BrandID", brandID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<BrandWiseZonalSales> getBrandWiseRegionSales(string BrandID)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var brandID = new SqlParameter("@BrandID", BrandID);
                    return db.Database.SqlQuery<BrandWiseZonalSales>("getBrandWiseRegionSales @BrandID", brandID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<BrandWiseZonalSales> getBrandWiseAreaSales(string BrandID)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var brandID = new SqlParameter("@BrandID", BrandID);
                    return db.Database.SqlQuery<BrandWiseZonalSales>("getBrandWiseAreaSales @BrandID", brandID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<BrandWiseMPOSales> getBrandWiseMPOSales(string DateFrom, string DateTo)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var dateFrom = new SqlParameter("@DateFrom", DateFrom);
                    var dateTo = new SqlParameter("@DateTo", DateTo);

                    return db.Database.SqlQuery<BrandWiseMPOSales>("getBrandWiseMPOSales @DateFrom, @DateTo", dateFrom, dateTo).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<BrandWiseYearlySales> getBrandWiseYearlySales()
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<BrandWiseYearlySales>("getBrandWiseYearlySales").ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<BrandWiseYearlyProductSales> getBrandWiseYearlyProductSales(string BrandID)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var brandID = new SqlParameter("@BrandID", BrandID);
                    return db.Database.SqlQuery<BrandWiseYearlyProductSales>("getBrandWiseYearlyProductSales @BrandID", brandID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<BrandWiseYearlyProductDailySales> getBrandWiseYearlyProductDailySales(string BrandID)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var brandID = new SqlParameter("@BrandID", BrandID);
                    return db.Database.SqlQuery<BrandWiseYearlyProductDailySales>("getBrandWiseYearlyProductDailySales @BrandID", brandID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<BrandWiseYearlyLocationSales> getBrandWiseYearlyLocationSales(string BrandID, string LocationLevel, string LocationID)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var brandID = new SqlParameter("@BrandID", BrandID);
                    var locationLevel = new SqlParameter("@LocationLevel", LocationLevel);
                    var locationID = new SqlParameter("@LocationID", LocationID);

                    return db.Database.SqlQuery<BrandWiseYearlyLocationSales>("getBrandWiseYearlyLocationSales @BrandID, @LocationLevel, @LocationID", brandID, locationLevel, locationID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<BrandWiseYearlyComparison> getSalesAnalysis()
        {
            try
            {
                List<BrandWiseYearlyComparison> apps;
                using (MISEntities db = new MISEntities())
                {
                    apps = db.BrandWiseYearlyComparisons.Where(b => b.YearNo > 2015).ToList();
                }

                return apps;
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<BrandWiseSalesTotal> getBrandSalesTotal()
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<BrandWiseSalesTotal>("getBrandWiseSalesTotal").ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<LastMonthBrandSales> getBrandWiseMonthlySales(int YearNo, int MonthNo)
        {
            try
            {
                var yearNo = new SqlParameter("@YearNo", YearNo);
                var monthNo = new SqlParameter("@MonthNo", MonthNo);

                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<LastMonthBrandSales>("getBrandWiseMonthlySales @YearNo,@MonthNo ", yearNo, monthNo).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean syncBrandWiseSalesAnalysis(string UserId)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var FromDate = DateTime.Now.AddDays(-(DateTime.Now.Day - 1)).ToString("yyyy-MM-dd");

                    //var fromDate = new SqlParameter("@FromDate", FromDate);
                    //var toDate = new SqlParameter("@ToDate", DateTime.Now.ToString("yyyy-MM-dd"));
                    var totolYear = new SqlParameter("@TotalYear", 3);
                    var userid = new SqlParameter("@UserId", UserId);

                    db.Database.CommandTimeout = 180;
                    var result = db.Database.ExecuteSqlCommand("syncBrandWiseYearlyComparison  @TotalYear, @UserId", totolYear, userid);
                }

                System.Threading.Thread.Sleep(1000);

                using (MISEntities db = new MISEntities())
                {
                    var FromDate = DateTime.Now.AddDays(-(DateTime.Now.Day - 1)).ToString("yyyy-MM-dd");

                    var totolYear = new SqlParameter("@TotalYear", 3);
                    var userid = new SqlParameter("@UserId", UserId);

                    db.Database.CommandTimeout = 180;
                    var result = db.Database.ExecuteSqlCommand("syncProductWiseYearlyComparison @TotalYear, @UserId", totolYear, userid);
                }

                //using (MISEntities db = new MISEntities())
                //{
                //    var userid = new SqlParameter("@UserId", UserId);

                //    db.Database.CommandTimeout = 180;
                //    var result = db.Database.ExecuteSqlCommand("syncTodaysData  @UserId", userid);
                //}

                return true;
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public syncInfo getSyncInfo()
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<syncInfo>("Select top(1) u.Name as SyncedBy, b.CreatedOn as SyncedOn from BrandWiseYearlyComparison b inner join PROCESS_SERVER.SystemManager.dbo.tblUser u on u.UserId =  b.CreatedById").SingleOrDefault();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }
    }

    public class LastMonthBrandSales
    {
        public int BrandId { get; set; }
        public Nullable<decimal> SoldValue { get; set; }
    }
}