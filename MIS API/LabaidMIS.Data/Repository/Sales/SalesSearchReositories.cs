using LabaidMIS.Classes.Sales;
using LabaidMIS.Classes.Sales.Search;
using LabaidMIS.Data.Models.MIS;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;

namespace LabaidMIS.Data.Repository.Sales
{
    public class SalesSearchReositories : ISalesSearchReositories
    {
        public Exception error = new Exception();

        public List<SalesReportMonthlyData> getSalesReportMonthly(int BrandID, int ProductID, string LocationLevel, string ParentLocationCode, string DateFrom, string DateTo)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var brandID = new SqlParameter("@BrandID", BrandID);
                    var productID = new SqlParameter("@ProductID", ProductID);
                    var locationLevel = new SqlParameter("@LocationLevel", LocationLevel);
                    var parentlocationcode = new SqlParameter("@ParentLocationCode", ParentLocationCode);
                    var dateFrom = new SqlParameter("@DateFrom", DateFrom);
                    var dateTo = new SqlParameter("@DateTo", DateTo);

                    return db.Database.SqlQuery<SalesReportMonthlyData>("getSalesReportMonthly @BrandID, @ProductID, @LocationLevel, @ParentLocationCode, @DateFrom, @DateTo", brandID, productID, locationLevel, parentlocationcode, dateFrom, dateTo).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<SalesReportWeekly> getSalesReportWeekly(int BrandID, int ProductID, string LocationLevel, string ParentLocationCode, string DateFrom, string DateTo)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var brandID = new SqlParameter("@BrandID", BrandID);
                    var productID = new SqlParameter("@ProductID", ProductID);
                    var locationLevel = new SqlParameter("@LocationLevel", LocationLevel);
                    var parentlocationcode = new SqlParameter("@ParentLocationCode", ParentLocationCode);
                    var dateFrom = new SqlParameter("@DateFrom", DateFrom);
                    var dateTo = new SqlParameter("@DateTo", DateTo);

                    return db.Database.SqlQuery<SalesReportWeekly>("getSalesReportWeekly @BrandID, @ProductID, @LocationLevel, @ParentLocationCode, @DateFrom, @DateTo", brandID, productID, locationLevel, parentlocationcode, dateFrom, dateTo).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<SalesReportDepotMonthly> getSalesReportDepotMonthly(int BrandID, int ProductID, string DateFrom, string DateTo)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var brandID = new SqlParameter("@BrandID", BrandID);
                    var productID = new SqlParameter("@ProductID", ProductID);
                    var dateFrom = new SqlParameter("@DateFrom", DateFrom);
                    var dateTo = new SqlParameter("@DateTo", DateTo);

                    return db.Database.SqlQuery<SalesReportDepotMonthly>("getSalesReportDepotMonthly @BrandID, @ProductID, @DateFrom, @DateTo", brandID, productID, dateFrom, dateTo).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<LocationWiseSalesTargetReport> getSalesTargetReport(string EmployeeID, string LocationID, string LocationLevel)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var employeeid = new SqlParameter("@EmployeeID", EmployeeID);
                    var locationID = new SqlParameter("@LocationID", LocationID);
                    var locationLevel = new SqlParameter("@LocationLevel", LocationLevel);

                    List<LocationWiseSalesTargetReport> data = db.Database.SqlQuery<LocationWiseSalesTargetReport>("getSalesTargetReport @EmployeeID, @LocationID, @LocationLevel", employeeid, locationID, locationLevel).ToList();

                    return data;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<SalesReportMonthlyData> getBrandSalesReportMonthly(int BrandID, string LocationLevel, string ParentLocationCode, int Year, int Month)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var brandID = new SqlParameter("@BrandID", BrandID);
                    var locationLevel = new SqlParameter("@LocationLevel", LocationLevel);
                    var parentlocationcode = new SqlParameter("@ParentLocationCode", ParentLocationCode);
                    var year = new SqlParameter("@Year", Year);
                    var month = new SqlParameter("@Month", Month);

                    return db.Database.SqlQuery<SalesReportMonthlyData>("getBrandSalesReportMonthly @BrandID, @LocationLevel, @ParentLocationCode, @Year, @Month", brandID, locationLevel, parentlocationcode, year, month).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<AllBrandSalesReportMonthlyData> getAllBrandSalesReportMonthly(string LocationLevel, string ParentLocationCode, int Year, int Month)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var locationLevel = new SqlParameter("@LocationLevel", LocationLevel);
                    var parentlocationcode = new SqlParameter("@ParentLocationCode", ParentLocationCode);
                    var year = new SqlParameter("@Year", Year);
                    var month = new SqlParameter("@Month", Month);

                    return db.Database.SqlQuery<AllBrandSalesReportMonthlyData>("getBrandSalesReportMonthlyAllBrands @LocationLevel, @ParentLocationCode, @Year, @Month", locationLevel, parentlocationcode, year, month).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<AchievementWiseMPOSales> getAchievementWiseMPOSales(string EmployeeCode, string DateFrom, string DateTo, int AchievementStart, int AchievementEnd)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var employeeCode = new SqlParameter("@EmployeeCode", EmployeeCode);

                    var dateFrom = new SqlParameter("@DateFrom", DateFrom);
                    var dateTo = new SqlParameter("@DateTo", DateTo);

                    var achievementStart = new SqlParameter("@AchievementStart", AchievementStart);
                    var achievementEnd = new SqlParameter("@AchievementEnd", AchievementEnd);

                    return db.Database.SqlQuery<AchievementWiseMPOSales>("getAchievementWiseMPOSales @EmployeeCode, @DateFrom, @DateTo, @AchievementStart, @AchievementEnd", employeeCode, dateFrom, dateTo, achievementStart, achievementEnd).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<AchievementWiseMPOSalesReport> getAchievementWiseMPOSalesReport(string EmployeeCode, string DateFrom, string DateTo, int AchievementStart, int AchievementEnd)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var employeeCode = new SqlParameter("@EmployeeCode", EmployeeCode);

                    var dateFrom = new SqlParameter("@DateFrom", DateFrom);
                    var dateTo = new SqlParameter("@DateTo", DateTo);

                    var achievementStart = new SqlParameter("@AchievementStart", AchievementStart);
                    var achievementEnd = new SqlParameter("@AchievementEnd", AchievementEnd);

                    return db.Database.SqlQuery<AchievementWiseMPOSalesReport>("getAchievementWiseMPOSalesReport @EmployeeCode, @DateFrom, @DateTo, @AchievementStart, @AchievementEnd", employeeCode, dateFrom, dateTo, achievementStart, achievementEnd).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<DailySalesStatus> getDailySalesStatus()
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<DailySalesStatus>("getDailySalesStatus").ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<MPOSalesData> getMPOSalesData(string DateFrom, string DateTo)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var dateFrom = new SqlParameter("@DateFrom", DateFrom);
                    var dateTo = new SqlParameter("@DateTo", DateTo);

                    return db.Database.SqlQuery<MPOSalesData>("getMPOSalesData @DateFrom, @DateTo", dateFrom, dateTo).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<SalesReportNational> getSalesReportNational(int BrandID, int ProductID, string DateFrom, string DateTo)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var brandID = new SqlParameter("@BrandID", BrandID);
                    var productID = new SqlParameter("@ProductID", ProductID);
                    var dateFrom = new SqlParameter("@DateFrom", DateFrom);
                    var dateTo = new SqlParameter("@DateTo", DateTo);

                    var data = db.Database.SqlQuery<SalesReportNationalData>("getSalesReportNational @BrandID, @ProductID, @DateFrom, @DateTo", brandID, productID, dateFrom, dateTo).ToList();

                    List<SalesReportNational> report = new List<SalesReportNational>();

                    DateTime fromDate = Convert.ToDateTime(DateFrom);
                    DateTime toDate = Convert.ToDateTime(DateTo);

                    int MonthNo = 1;

                    for (int x = toDate.Year; x >= fromDate.Year; x--)
                    {
                        SalesReportNational rpt = new SalesReportNational();

                        rpt.YearNo = x;

                        MonthNo = 1;
                        var sales = data.Where(s => s.YearNo == x && s.MonthNo == MonthNo).FirstOrDefault();
                        if (sales != null) rpt.Month1 = sales.TotalSales;

                        MonthNo = 2;
                        sales = data.Where(s => s.YearNo == x && s.MonthNo == MonthNo).FirstOrDefault();
                        if (sales != null) rpt.Month2 = sales.TotalSales;

                        MonthNo = 3;
                        sales = data.Where(s => s.YearNo == x && s.MonthNo == MonthNo).FirstOrDefault();
                        if (sales != null) rpt.Month3 = sales.TotalSales;

                        MonthNo = 4;
                        sales = data.Where(s => s.YearNo == x && s.MonthNo == MonthNo).FirstOrDefault();
                        if (sales != null) rpt.Month4 = sales.TotalSales;

                        MonthNo = 5;
                        sales = data.Where(s => s.YearNo == x && s.MonthNo == MonthNo).FirstOrDefault();
                        if (sales != null) rpt.Month5 = sales.TotalSales;

                        MonthNo = 6;
                        sales = data.Where(s => s.YearNo == x && s.MonthNo == MonthNo).FirstOrDefault();
                        if (sales != null) rpt.Month6 = sales.TotalSales;

                        MonthNo = 7;
                        sales = data.Where(s => s.YearNo == x && s.MonthNo == MonthNo).FirstOrDefault();
                        if (sales != null) rpt.Month7 = sales.TotalSales;

                        MonthNo = 8;
                        sales = data.Where(s => s.YearNo == x && s.MonthNo == MonthNo).FirstOrDefault();
                        if (sales != null) rpt.Month8 = sales.TotalSales;

                        MonthNo = 9;
                        sales = data.Where(s => s.YearNo == x && s.MonthNo == MonthNo).FirstOrDefault();
                        if (sales != null) rpt.Month9 = sales.TotalSales;

                        MonthNo = 10;
                        sales = data.Where(s => s.YearNo == x && s.MonthNo == MonthNo).FirstOrDefault();
                        if (sales != null) rpt.Month10 = sales.TotalSales;

                        MonthNo = 11;
                        sales = data.Where(s => s.YearNo == x && s.MonthNo == MonthNo).FirstOrDefault();
                        if (sales != null) rpt.Month11 = sales.TotalSales;

                        MonthNo = 12;
                        sales = data.Where(s => s.YearNo == x && s.MonthNo == MonthNo).FirstOrDefault();
                        if (sales != null) rpt.Month12 = sales.TotalSales;

                        rpt.YearTotal = rpt.Month1.GetValueOrDefault() + rpt.Month2.GetValueOrDefault() + rpt.Month3.GetValueOrDefault() +
                                rpt.Month4.GetValueOrDefault() + rpt.Month5.GetValueOrDefault() + rpt.Month6.GetValueOrDefault() +
                                rpt.Month7.GetValueOrDefault() + rpt.Month8.GetValueOrDefault() + rpt.Month9.GetValueOrDefault() +
                                rpt.Month10.GetValueOrDefault() + rpt.Month11.GetValueOrDefault() + rpt.Month12.GetValueOrDefault();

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

        public object getSalesNationalProductIndividual(int BrandID, int ProductID, string DateFrom, string DateTo, int ReportDataType = 0)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var brandID = new SqlParameter("@BrandID", BrandID);
                    var productID = new SqlParameter("@ProductID", ProductID);
                    var dateFrom = new SqlParameter("@DateFrom", DateFrom);
                    var dateTo = new SqlParameter("@DateTo", DateTo);
                    var reportDataType = new SqlParameter("@ReportDataType", ReportDataType);

                    var data = db.Database.SqlQuery<SalesReportNationalByProductData>("getSalesReportNationalByProduct @BrandID, @ProductID, @DateFrom, @DateTo, @ReportDataType", brandID, productID, dateFrom, dateTo, reportDataType).ToList();

                    List<SalesReportNationalByProduct> report = new List<SalesReportNationalByProduct>();

                    DateTime fromDate = Convert.ToDateTime(DateFrom);
                    DateTime toDate = Convert.ToDateTime(DateTo);

                    int MonthNo = 0;
                    SalesReportNationalByProductMonthTitle MonthTitle = new SalesReportNationalByProductMonthTitle();

                    DateTime FromDate = toDate;

                    while (FromDate >= fromDate)
                    {
                        MonthNo++;
                        if (MonthNo == 1) MonthTitle.MonthTitle1 = FromDate.ToString("MMM, yy");
                        else if (MonthNo == 2) MonthTitle.MonthTitle2 = FromDate.ToString("MMM, yy");
                        else if (MonthNo == 3) MonthTitle.MonthTitle3 = FromDate.ToString("MMM, yy");
                        else if (MonthNo == 4) MonthTitle.MonthTitle4 = FromDate.ToString("MMM, yy");
                        else if (MonthNo == 5) MonthTitle.MonthTitle5 = FromDate.ToString("MMM, yy");
                        else if (MonthNo == 6) MonthTitle.MonthTitle6 = FromDate.ToString("MMM, yy");
                        else if (MonthNo == 7) MonthTitle.MonthTitle7 = FromDate.ToString("MMM, yy");
                        else if (MonthNo == 8) MonthTitle.MonthTitle8 = FromDate.ToString("MMM, yy");
                        else if (MonthNo == 9) MonthTitle.MonthTitle9 = FromDate.ToString("MMM, yy");
                        else if (MonthNo == 10) MonthTitle.MonthTitle10 = FromDate.ToString("MMM, yy");
                        else if (MonthNo == 11) MonthTitle.MonthTitle11 = FromDate.ToString("MMM, yy");
                        else if (MonthNo == 12) MonthTitle.MonthTitle12 = FromDate.ToString("MMM, yy");
                        else if (MonthNo == 13) MonthTitle.MonthTitle13 = FromDate.ToString("MMM, yy");
                        else if (MonthNo == 14) MonthTitle.MonthTitle14 = FromDate.ToString("MMM, yy");
                        else if (MonthNo == 15) MonthTitle.MonthTitle15 = FromDate.ToString("MMM, yy");
                        else if (MonthNo == 16) MonthTitle.MonthTitle16 = FromDate.ToString("MMM, yy");
                        else if (MonthNo == 17) MonthTitle.MonthTitle17 = FromDate.ToString("MMM, yy");
                        else if (MonthNo == 18) MonthTitle.MonthTitle18 = FromDate.ToString("MMM, yy");
                        else if (MonthNo == 19) MonthTitle.MonthTitle19 = FromDate.ToString("MMM, yy");
                        else if (MonthNo == 20) MonthTitle.MonthTitle20 = FromDate.ToString("MMM, yy");
                        else if (MonthNo == 21) MonthTitle.MonthTitle21 = FromDate.ToString("MMM, yy");
                        else if (MonthNo == 22) MonthTitle.MonthTitle22 = FromDate.ToString("MMM, yy");
                        else if (MonthNo == 23) MonthTitle.MonthTitle23 = FromDate.ToString("MMM, yy");
                        else if (MonthNo == 24) MonthTitle.MonthTitle24 = FromDate.ToString("MMM, yy");

                        FromDate = FromDate.AddMonths(-1);
                    }

                    MonthNo = 0;

                    if (BrandID == -1)
                    {
                        var brands = new BrandRepositories().getBrandList();

                        foreach (var brand in brands)
                        {
                            SalesReportNationalByProduct rpt = new SalesReportNationalByProduct();

                            rpt.ProductID = brand.BrandId;
                            rpt.ProductName = brand.BrandName;

                            FromDate = toDate;
                            MonthNo = 0;

                            while (FromDate >= fromDate)
                            {
                                MonthNo++;

                                var sales = data.Where(s => s.ID == brand.BrandId && s.YearNo == FromDate.Year && s.MonthNo == FromDate.Month).FirstOrDefault();
                                if (sales != null)
                                {
                                    if (MonthNo == 1) rpt.Month1 = sales.TotalSales;
                                    else if (MonthNo == 2) rpt.Month2 = sales.TotalSales;
                                    else if (MonthNo == 3) rpt.Month3 = sales.TotalSales;
                                    else if (MonthNo == 4) rpt.Month4 = sales.TotalSales;
                                    else if (MonthNo == 5) rpt.Month5 = sales.TotalSales;
                                    else if (MonthNo == 6) rpt.Month6 = sales.TotalSales;
                                    else if (MonthNo == 7) rpt.Month7 = sales.TotalSales;
                                    else if (MonthNo == 8) rpt.Month8 = sales.TotalSales;
                                    else if (MonthNo == 9) rpt.Month9 = sales.TotalSales;
                                    else if (MonthNo == 10) rpt.Month10 = sales.TotalSales;
                                    else if (MonthNo == 11) rpt.Month11 = sales.TotalSales;
                                    else if (MonthNo == 12) rpt.Month12 = sales.TotalSales;
                                    else if (MonthNo == 13) rpt.Month13 = sales.TotalSales;
                                    else if (MonthNo == 14) rpt.Month14 = sales.TotalSales;
                                    else if (MonthNo == 15) rpt.Month15 = sales.TotalSales;
                                    else if (MonthNo == 16) rpt.Month16 = sales.TotalSales;
                                    else if (MonthNo == 17) rpt.Month17 = sales.TotalSales;
                                    else if (MonthNo == 18) rpt.Month18 = sales.TotalSales;
                                    else if (MonthNo == 19) rpt.Month19 = sales.TotalSales;
                                    else if (MonthNo == 20) rpt.Month20 = sales.TotalSales;
                                    else if (MonthNo == 21) rpt.Month21 = sales.TotalSales;
                                    else if (MonthNo == 22) rpt.Month22 = sales.TotalSales;
                                    else if (MonthNo == 23) rpt.Month23 = sales.TotalSales;
                                    else if (MonthNo == 24) rpt.Month24 = sales.TotalSales;
                                }

                                FromDate = FromDate.AddMonths(-1);

                                rpt.YearTotal = rpt.Month1.GetValueOrDefault() + rpt.Month2.GetValueOrDefault() + rpt.Month3.GetValueOrDefault() +
                                                rpt.Month4.GetValueOrDefault() + rpt.Month5.GetValueOrDefault() + rpt.Month6.GetValueOrDefault() +
                                                rpt.Month7.GetValueOrDefault() + rpt.Month8.GetValueOrDefault() + rpt.Month9.GetValueOrDefault() +
                                                rpt.Month10.GetValueOrDefault() + rpt.Month11.GetValueOrDefault() + rpt.Month12.GetValueOrDefault() +
                                                rpt.Month13.GetValueOrDefault() + rpt.Month14.GetValueOrDefault() + rpt.Month15.GetValueOrDefault() +
                                                rpt.Month16.GetValueOrDefault() + rpt.Month17.GetValueOrDefault() + rpt.Month18.GetValueOrDefault() +
                                                rpt.Month19.GetValueOrDefault() + rpt.Month20.GetValueOrDefault() + rpt.Month21.GetValueOrDefault() +
                                                rpt.Month22.GetValueOrDefault() + rpt.Month23.GetValueOrDefault() + rpt.Month24.GetValueOrDefault();
                            }

                            report.Add(rpt);
                        }
                    }
                    else
                    {
                        var products = new BrandRepositories().getAllBrandProductList();

                        foreach (var product in products)
                        {
                            FromDate = toDate;

                            if (product.ProductID == 98)
                            {
                            }
                            SalesReportNationalByProduct rpt = new SalesReportNationalByProduct();

                            rpt.ProductID = product.ProductID.GetValueOrDefault();
                            rpt.ProductCode = product.ProductCode;
                            rpt.ProductName = product.ProductName;

                            MonthNo = 0;

                            while (FromDate >= fromDate)
                            {
                                MonthNo++;

                                var sales = data.Where(s => s.ID == product.ProductID && s.YearNo == FromDate.Year && s.MonthNo == FromDate.Month).FirstOrDefault();
                                if (sales != null)
                                {
                                    if (ReportDataType == 0)
                                    {
                                        if (MonthNo == 1) rpt.Month1 = sales.TotalSales;
                                        else if (MonthNo == 2) rpt.Month2 = sales.TotalSales;
                                        else if (MonthNo == 3) rpt.Month3 = sales.TotalSales;
                                        else if (MonthNo == 4) rpt.Month4 = sales.TotalSales;
                                        else if (MonthNo == 5) rpt.Month5 = sales.TotalSales;
                                        else if (MonthNo == 6) rpt.Month6 = sales.TotalSales;
                                        else if (MonthNo == 7) rpt.Month7 = sales.TotalSales;
                                        else if (MonthNo == 8) rpt.Month8 = sales.TotalSales;
                                        else if (MonthNo == 9) rpt.Month9 = sales.TotalSales;
                                        else if (MonthNo == 10) rpt.Month10 = sales.TotalSales;
                                        else if (MonthNo == 11) rpt.Month11 = sales.TotalSales;
                                        else if (MonthNo == 12) rpt.Month12 = sales.TotalSales;
                                        else if (MonthNo == 13) rpt.Month13 = sales.TotalSales;
                                        else if (MonthNo == 14) rpt.Month14 = sales.TotalSales;
                                        else if (MonthNo == 15) rpt.Month15 = sales.TotalSales;
                                        else if (MonthNo == 16) rpt.Month16 = sales.TotalSales;
                                        else if (MonthNo == 17) rpt.Month17 = sales.TotalSales;
                                        else if (MonthNo == 18) rpt.Month18 = sales.TotalSales;
                                        else if (MonthNo == 19) rpt.Month19 = sales.TotalSales;
                                        else if (MonthNo == 20) rpt.Month20 = sales.TotalSales;
                                        else if (MonthNo == 21) rpt.Month21 = sales.TotalSales;
                                        else if (MonthNo == 22) rpt.Month22 = sales.TotalSales;
                                        else if (MonthNo == 23) rpt.Month23 = sales.TotalSales;
                                        else if (MonthNo == 24) rpt.Month24 = sales.TotalSales;
                                    }
                                    else
                                    {
                                        if (MonthNo == 1) rpt.Month1 = sales.TotalQuantity;
                                        else if (MonthNo == 2) rpt.Month2 = sales.TotalQuantity;
                                        else if (MonthNo == 3) rpt.Month3 = sales.TotalQuantity;
                                        else if (MonthNo == 4) rpt.Month4 = sales.TotalQuantity;
                                        else if (MonthNo == 5) rpt.Month5 = sales.TotalQuantity;
                                        else if (MonthNo == 6) rpt.Month6 = sales.TotalQuantity;
                                        else if (MonthNo == 7) rpt.Month7 = sales.TotalQuantity;
                                        else if (MonthNo == 8) rpt.Month8 = sales.TotalQuantity;
                                        else if (MonthNo == 9) rpt.Month9 = sales.TotalQuantity;
                                        else if (MonthNo == 10) rpt.Month10 = sales.TotalQuantity;
                                        else if (MonthNo == 11) rpt.Month11 = sales.TotalQuantity;
                                        else if (MonthNo == 12) rpt.Month12 = sales.TotalQuantity;
                                        else if (MonthNo == 13) rpt.Month13 = sales.TotalQuantity;
                                        else if (MonthNo == 14) rpt.Month14 = sales.TotalQuantity;
                                        else if (MonthNo == 15) rpt.Month15 = sales.TotalQuantity;
                                        else if (MonthNo == 16) rpt.Month16 = sales.TotalQuantity;
                                        else if (MonthNo == 17) rpt.Month17 = sales.TotalQuantity;
                                        else if (MonthNo == 18) rpt.Month18 = sales.TotalQuantity;
                                        else if (MonthNo == 19) rpt.Month19 = sales.TotalQuantity;
                                        else if (MonthNo == 20) rpt.Month20 = sales.TotalQuantity;
                                        else if (MonthNo == 21) rpt.Month21 = sales.TotalQuantity;
                                        else if (MonthNo == 22) rpt.Month22 = sales.TotalQuantity;
                                        else if (MonthNo == 23) rpt.Month23 = sales.TotalQuantity;
                                        else if (MonthNo == 24) rpt.Month24 = sales.TotalQuantity;
                                    }
                                }

                                FromDate = FromDate.AddMonths(-1);
                            }

                            rpt.YearTotal = rpt.Month1.GetValueOrDefault() + rpt.Month2.GetValueOrDefault() + rpt.Month3.GetValueOrDefault() +
                                    rpt.Month4.GetValueOrDefault() + rpt.Month5.GetValueOrDefault() + rpt.Month6.GetValueOrDefault() +
                                    rpt.Month7.GetValueOrDefault() + rpt.Month8.GetValueOrDefault() + rpt.Month9.GetValueOrDefault() +
                                    rpt.Month10.GetValueOrDefault() + rpt.Month11.GetValueOrDefault() + rpt.Month12.GetValueOrDefault() +
                                    rpt.Month13.GetValueOrDefault() + rpt.Month14.GetValueOrDefault() + rpt.Month15.GetValueOrDefault() +
                                    rpt.Month16.GetValueOrDefault() + rpt.Month17.GetValueOrDefault() + rpt.Month18.GetValueOrDefault() +
                                    rpt.Month19.GetValueOrDefault() + rpt.Month20.GetValueOrDefault() + rpt.Month21.GetValueOrDefault() +
                                    rpt.Month22.GetValueOrDefault() + rpt.Month23.GetValueOrDefault() + rpt.Month24.GetValueOrDefault();

                            report.Add(rpt);
                        }
                    }

                    return new { MonthTitle, report };
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<SalesDueLocationWise> getSalesDue(string LocationLevel, string ParentLocationCode)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var locationLevel = new SqlParameter("@LocationLevel", LocationLevel);
                    var parentLocationCode = new SqlParameter("@ParentLocationCode", ParentLocationCode);
                    return db.Database.SqlQuery<SalesDueLocationWise>("getSalesDue @LocationLevel, @ParentLocationCode", locationLevel, parentLocationCode).ToList();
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