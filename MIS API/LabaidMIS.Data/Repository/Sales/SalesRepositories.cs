using LabaidMIS.Classes.Employee;
using LabaidMIS.Classes.Sales;
using LabaidMIS.Data.Models.MIS;
using LabaidMIS.Data.Models.PROCESSERVER;
using LabaidMIS.Data.Repository.Product;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;

namespace LabaidMIS.Data.Repository.Sales
{
    public class SalesRepositories : ISalesRepositories
    {
        public Exception error = new Exception();

        public List<BrandSalesTarget> getBrandWiseTargetSales(string StartDate, string EndDate)
        {
            try
            {
                var startDate = new SqlParameter("@StartDate", StartDate);
                var endDate = new SqlParameter("@EndDate", EndDate);

                using (SDEntities db = new SDEntities())
                {
                    return db.Database.SqlQuery<BrandSalesTarget>("RPTBrandWiseTargetSales @StartDate, @EndDate", startDate, endDate).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ProductWiseSalesTarget> getProductWiseSalesTarget(string StartDate, string EndDate)
        {
            try
            {
                var startDate = new SqlParameter("@StartDate", StartDate);
                var endDate = new SqlParameter("@EndDate", EndDate);

                using (SDEntities db = new SDEntities())
                {
                    return db.Database.SqlQuery<ProductWiseSalesTarget>("RPTProductWiseTargetSales @StartDate, @EndDate", startDate, endDate).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ZoneProductWiseTargetAchievement> getZoneProductWiseTargetAchievement(string ProductID, string StartDate, string EndDate)
        {
            try
            {
                var productId = new SqlParameter("@ProductID", ProductID);
                var startDate = new SqlParameter("@StartDate", StartDate);
                var endDate = new SqlParameter("@EndDate", EndDate);

                using (SDEntities db = new SDEntities())
                {
                    return db.Database.SqlQuery<ZoneProductWiseTargetAchievement>("getZoneProductWiseTargetAchievement @ProductID, @StartDate, @EndDate", productId, startDate, endDate).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<RegionProductWiseTargetAchievement> getRegionProductWiseTargetAchievement(string ProductID, string ZoneID, string EmployeeID, string StartDate, string EndDate)
        {
            try
            {
                var productId = new SqlParameter("@ProductID", ProductID);
                var zoneid = new SqlParameter("@ZoneID", ZoneID);
                var employeeid = new SqlParameter("@EmployeeID", EmployeeID);
                var startDate = new SqlParameter("@StartDate", StartDate);
                var endDate = new SqlParameter("@EndDate", EndDate);

                using (SDEntities db = new SDEntities())
                {
                    return db.Database.SqlQuery<RegionProductWiseTargetAchievement>("getRegionProductWiseTargetAchievement @ProductID, @ZoneID, @EmployeeID, @StartDate, @EndDate", productId, zoneid, employeeid, startDate, endDate).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<AreaProductWiseTargetAchievement> getAreaProductWiseTargetAchievement(string ProductID, string RegionID, string StartDate, string EndDate)
        {
            try
            {
                var productId = new SqlParameter("@ProductID", ProductID);
                var regionId = new SqlParameter("@RegionID", RegionID);
                var startDate = new SqlParameter("@StartDate", StartDate);
                var endDate = new SqlParameter("@EndDate", EndDate);

                using (SDEntities db = new SDEntities())
                {
                    return db.Database.SqlQuery<AreaProductWiseTargetAchievement>("getAreaProductWiseAnalysis @ProductID, @RegionID, @StartDate, @EndDate", productId, regionId, startDate, endDate).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<TerritoryProductWiseTargetAchievement> getTerritoryProductWiseAnalysis(string ProductID, string AreaID, string StartDate, string EndDate)
        {
            try
            {
                var productId = new SqlParameter("@ProductID", ProductID);
                var areaID = new SqlParameter("@AreaID", AreaID);
                var startDate = new SqlParameter("@StartDate", StartDate);
                var endDate = new SqlParameter("@EndDate", EndDate);

                using (SDEntities db = new SDEntities())
                {
                    return db.Database.SqlQuery<TerritoryProductWiseTargetAchievement>("getTerritoryProductWiseAnalysis @ProductID, @AreaID, @StartDate, @EndDate", productId, areaID, startDate, endDate).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<EmployeesLastThreeMonthSales> getEmployeeLastThreeMonthSales(string LocationName, string ParentLocationID)
        {
            try
            {
                var locationName = new SqlParameter("@LocationName", LocationName);
                var parentLocationId = new SqlParameter("@ParentLocationID", ParentLocationID);

                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<EmployeesLastThreeMonthSales>("getEmployeesLastThreeMonthSales @LocationName, @ParentLocationID", locationName, parentLocationId).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<DepotDueList> getDepotDueList(string DepotID, string FromDate, string ToDate)
        {
            try
            {
                using (SDEntities db = new SDEntities())
                {
                    var depotid = new SqlParameter("@DepotID", DepotID);
                    var fromDate = new SqlParameter("@FromDate", FromDate);
                    var toDate = new SqlParameter("@ToDate", ToDate);

                    //db.Database.CommandTimeout = 60000;
                    return db.Database.SqlQuery<DepotDueList>("getDepotDueList @DepotID, @FromDate, @ToDate", depotid, fromDate, toDate).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<DepotDueDetails> getDepotDueDetails(string DepotID, string FromDate, string ToDate)
        {
            try
            {
                using (SDEntities db = new SDEntities())
                {
                    var depotid = new SqlParameter("@DepotID", DepotID);
                    var fromDate = new SqlParameter("@FromDate", FromDate);
                    var toDate = new SqlParameter("@ToDate", ToDate);

                    return db.Database.SqlQuery<DepotDueDetails>("getDepotDueDetails @DepotID, @FromDate, @ToDate", depotid, fromDate, toDate).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<RegionDueList> getRegionDueList(string RegionID, string FromDate, string ToDate)
        {
            try
            {
                using (SDEntities db = new SDEntities())
                {
                    var regionid = new SqlParameter("@RegionID", RegionID);
                    var fromDate = new SqlParameter("@FromDate", FromDate);
                    var toDate = new SqlParameter("@ToDate", ToDate);

                    return db.Database.SqlQuery<RegionDueList>("getRegionWiseDueList @RegionID, @FromDate, @ToDate", regionid, fromDate, toDate).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<DepotDueDetails> getRegionDueDetails(string RegionID, string FromDate, string ToDate)
        {
            try
            {
                using (SDEntities db = new SDEntities())
                {
                    var regionid = new SqlParameter("@RegionID", RegionID);
                    var fromDate = new SqlParameter("@FromDate", FromDate);
                    var toDate = new SqlParameter("@ToDate", ToDate);

                    return db.Database.SqlQuery<DepotDueDetails>("getRegionWiseDueDetails @RegionID, @FromDate, @ToDate", regionid, fromDate, toDate).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<BrandWiseSalesAchievement> getBrandWiseSalesAchievement(string FromDate, string ToDate)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var fromDate = new SqlParameter("@FromDate", FromDate);
                    var toDate = new SqlParameter("@ToDate", ToDate);

                    return db.Database.SqlQuery<BrandWiseSalesAchievement>("getBrandWiseSalesAchievement @FromDate, @ToDate", fromDate, toDate).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ProductEmployeeWiseSalesAchievementReport> getProductEmployeeWiseSalesAchievement(int BrandId, string FromDate, string ToDate)
        {
            try
            {
                List<ProductEmployeeWiseSalesAchievementReport> report = new List<ProductEmployeeWiseSalesAchievementReport>();

                List<ProductEmployeeWiseSalesAchievement> productSales;

                using (Models.MIS.MISEntities db = new Models.MIS.MISEntities())
                {
                    var brandid = new SqlParameter("@BrandId", BrandId);
                    var fromDate = new SqlParameter("@FromDate", FromDate);
                    var toDate = new SqlParameter("@ToDate", ToDate);

                    productSales = db.Database.SqlQuery<ProductEmployeeWiseSalesAchievement>("getProductEmployeeWiseSalesAchievement @BrandId, @FromDate, @ToDate", brandid, fromDate, toDate).ToList();
                }

                ProductRepositories repo = new ProductRepositories();

                var products = repo.getBrandProducts(BrandId.ToString());

                foreach (var product in products)
                {
                    ProductEmployeeWiseSalesAchievementReport rpt = new ProductEmployeeWiseSalesAchievementReport();

                    rpt.ProductID = product.ProductID;
                    rpt.ProductName = product.ProductName;
                    rpt.PackSize = product.PackSize;
                    rpt.TP = product.TP;
                    rpt.Vat = product.Vat;

                    var sales = productSales.Where(p => p.ProductID == product.ProductID).FirstOrDefault();
                    if (sales != null)
                    {
                        rpt.SalesTarget = sales.SalesTarget;
                        rpt.TargetTotalQuantity = sales.TargetTotalQuantity;
                        rpt.TotalQuantity = sales.TotalQuantity;
                        rpt.TotalSales = sales.TotalSales;
                        rpt.CurrentMonthQuantityUpto = sales.CurrentMonthQuantityUpto;
                        rpt.CurrentMonthSalesUpto = sales.CurrentMonthSalesUpto;
                        rpt.LastMonthQuantityUpto = sales.LastMonthQuantityUpto;
                        rpt.LastMonthSalesUpto = sales.LastMonthSalesUpto;
                        rpt.LastMonthTotalQuantity = sales.LastMonthTotalQuantity;
                        rpt.LastMonthTotalSales = sales.LastMonthTotalSales;

                        rpt.YesterdaySalesQuantity = sales.YesterdaySalesQuantity;
                    }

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

        public List<ProductEmployeeLocationSalesAchievement> getProductEmployeeZoneSalesAchievement(string EmployeeCode, string ProductId, string FromDate, string ToDate)
        {
            try
            {
                using (Models.MIS.MISEntities db = new Models.MIS.MISEntities())
                {
                    var employeeCode = new SqlParameter("@EmployeeCode", EmployeeCode);
                    var productId = new SqlParameter("@ProductId", ProductId);
                    var fromDate = new SqlParameter("@FromDate", FromDate);
                    var toDate = new SqlParameter("@ToDate", ToDate);

                    return db.Database.SqlQuery<ProductEmployeeLocationSalesAchievement>("getProductEmployeeZoneSalesAchievement @EmployeeCode, @ProductId, @FromDate, @ToDate", employeeCode, productId, fromDate, toDate).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ProductEmployeeLocationSalesAchievement> getProductEmployeeRegionSalesAchievement(string EmployeeCode, string ProductId, string ZoneId, string FromDate, string ToDate)
        {
            try
            {
                using (Models.MIS.MISEntities db = new Models.MIS.MISEntities())
                {
                    var employeeCode = new SqlParameter("@EmployeeCode", EmployeeCode);

                    var productId = new SqlParameter("@ProductId", ProductId);
                    var zoneid = new SqlParameter("@ZoneId", ZoneId);

                    var fromDate = new SqlParameter("@FromDate", FromDate);
                    var toDate = new SqlParameter("@ToDate", ToDate);

                    return db.Database.SqlQuery<ProductEmployeeLocationSalesAchievement>("getProductEmployeeRegionSalesAchievement @EmployeeCode,@ProductId,@ZoneId, @FromDate, @ToDate", employeeCode, productId, zoneid, fromDate, toDate).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ProductEmployeeLocationSalesAchievement> getProductEmployeeAreaSalesAchievement(string EmployeeCode, string ProductId, string RegionID, string FromDate, string ToDate)
        {
            try
            {
                using (Models.MIS.MISEntities db = new Models.MIS.MISEntities())
                {
                    var employeeCode = new SqlParameter("@EmployeeCode", EmployeeCode);
                    var productId = new SqlParameter("@ProductId", ProductId);
                    var regionId = new SqlParameter("@RegionID", RegionID);

                    var fromDate = new SqlParameter("@FromDate", FromDate);
                    var toDate = new SqlParameter("@ToDate", ToDate);

                    return db.Database.SqlQuery<ProductEmployeeLocationSalesAchievement>("getProductEmployeeAreaSalesAchievement @EmployeeCode, @ProductId,@RegionID, @FromDate, @ToDate", employeeCode, productId, regionId, fromDate, toDate).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ProductEmployeeLocationSalesAchievement> getProductEmployeeTerritorySalesAchievement(string EmployeeCode, string ProductId, string AreaID, string FromDate, string ToDate)
        {
            try
            {
                using (Models.MIS.MISEntities db = new Models.MIS.MISEntities())
                {
                    var employeeCode = new SqlParameter("@EmployeeCode", EmployeeCode);
                    var productId = new SqlParameter("@ProductId", ProductId);
                    var areaId = new SqlParameter("@AreaID", AreaID);

                    var fromDate = new SqlParameter("@FromDate", FromDate);
                    var toDate = new SqlParameter("@ToDate", ToDate);

                    return db.Database.SqlQuery<ProductEmployeeLocationSalesAchievement>("getProductEmployeeTerritorySalesAchievement @EmployeeCode, @ProductId,@AreaID, @FromDate, @ToDate", employeeCode, productId, areaId, fromDate, toDate).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ChemistCreditSummary> getLocationWiseChemistCreditSummary(string LocationType, string LocationID)
        {
            try
            {
                using (SDEntities db = new SDEntities())
                {
                    var locationType = new SqlParameter("@LocationType", LocationType);
                    var locationID = new SqlParameter("@LocationID", LocationID);

                    return db.Database.SqlQuery<ChemistCreditSummary>("getLocationWiseChemistCreditSummary @LocationType, @LocationID", locationType, locationID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ChemistCreditDetails> getLocationWiseChemistCreditDetails(string LocationType, string LocationID)
        {
            try
            {
                using (SDEntities db = new SDEntities())
                {
                    var locationType = new SqlParameter("@LocationType", LocationType);
                    var locationID = new SqlParameter("@LocationID", LocationID);

                    return db.Database.SqlQuery<ChemistCreditDetails>("getLocationWiseChemistCreditSummary @LocationType, @LocationID", locationType, locationID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public SalesGrowth getSalesGrowth(int yearno, int monthno)
        {
            try
            {
                DateTime yearBeginning = DateTime.Now.AddMonths(-DateTime.Now.Month);
                SalesGrowth sg = new SalesGrowth();

                return sg;
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<SalesLastTwoMonths> getProductLastTwoMonthSales()
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<SalesLastTwoMonths>("getProductLastTwoMonthSales").ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public NationalSalesAverage getSalesNationalForecast()
        {
            try
            {
                DateTime reportDate = DateTime.Now.AddDays(-1).Date;
                NationalSalesAverage rpt = new NationalSalesAverage();

                using (MISEntities db = new MISEntities())
                {
                    var sales = db.SalesAverage_Daily.Where(s => s.InvoiceDate == reportDate.Date).FirstOrDefault();

                    if (sales != null)
                    {
                        rpt.CurrentMonthSalesAverage = sales.SalesAverage;
                        rpt.CurrentMonthSalesUpto = sales.TotalSalesUpto;
                        rpt.CurrentMonthSalesExpected = sales.ExpectedMonthEndTotalSales;
                    }

                    reportDate = reportDate.AddMonths(-1).Date;
                    sales = db.SalesAverage_Daily.Where(s => s.InvoiceDate == reportDate.Date).FirstOrDefault();
                    if (sales != null)
                    {
                        rpt.LastMonthSalesAverage = sales.SalesAverage;
                        rpt.LastMonthSalesUpto = sales.TotalSalesUpto;
                        rpt.LastMonthSalesExpected = sales.ExpectedMonthEndTotalSales;
                    }

                    return rpt;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<MonthlySalesComparisonForAllLocations> getMonthlySalesComparisonForAllLocations(string EmployeeID, string DateFrom, string DateTo)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var employeeID = new SqlParameter("@EmployeeID", EmployeeID);
                    var dateFrom = new SqlParameter("@DateFrom", DateFrom);
                    var dateTo = new SqlParameter("@DateTo", DateTo);

                    return db.Database.SqlQuery<MonthlySalesComparisonForAllLocations>("getMonthlySalesComparisonForAllLocations @EmployeeID, @DateFrom, @DateTo", employeeID, dateFrom, dateTo).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<MonthlySalesComparisonReport> getMonthlySalesComparisonReport(string EmployeeID, string DateFrom, string DateTo)
        {
            try
            {
                SalesRepositories repo = new SalesRepositories();
                var salesData = repo.getMonthlySalesComparisonForAllLocations(EmployeeID, DateFrom, DateTo);

                List<MonthlySalesComparisonReport> report = new List<MonthlySalesComparisonReport>();

                processMonthlySalesComparisonReport(ref report, ref salesData, "OA");
                processMonthlySalesComparisonReport(ref report, ref salesData, "ZM");
                processMonthlySalesComparisonReport(ref report, ref salesData, "RM");
                processMonthlySalesComparisonReport(ref report, ref salesData, "AM");
                processMonthlySalesComparisonReport(ref report, ref salesData, "TM");

                return report;
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public void processMonthlySalesComparisonReport(ref List<MonthlySalesComparisonReport> report, ref List<MonthlySalesComparisonForAllLocations> salesData, string LocationLevel)
        {
            try
            {
                int currentYear = DateTime.Now.Year;
                int monthNo = 0;

                var locations = salesData.Where(s => s.LocationLevel == LocationLevel).GroupBy(l => l.LocationCode).ToList();

                foreach (var location in locations)
                {
                    MonthlySalesComparisonReport rpt = new MonthlySalesComparisonReport();

                    rpt.LocationID = location.FirstOrDefault().LocationID;
                    rpt.LocationCode = location.FirstOrDefault().LocationCode;
                    rpt.LocationName = location.FirstOrDefault().LocationName;
                    rpt.LocationLevel = LocationLevel;

                    var sales = salesData.Where(s => s.LocationCode == rpt.LocationCode && s.LocationLevel == LocationLevel && s.YearNo == currentYear).ToList();
                    monthNo = 1;

                    foreach (var sale in sales)
                    {
                        monthNo = sale.MonthNo.GetValueOrDefault();

                        if (monthNo == 1)
                        {
                            rpt.CurrentYearSales1 = sale.TotalSales;
                            rpt.CurrentYearSalesTarget1 = sale.SalesTarget;
                            rpt.LastYearSales1 = sale.LastYearSales;
                        }
                        else if (monthNo == 2)
                        {
                            rpt.CurrentYearSales2 = sale.TotalSales;
                            rpt.CurrentYearSalesTarget2 = sale.SalesTarget;
                            rpt.LastYearSales2 = sale.LastYearSales;
                        }
                        else if (monthNo == 3)
                        {
                            rpt.CurrentYearSales3 = sale.TotalSales;
                            rpt.CurrentYearSalesTarget3 = sale.SalesTarget;
                            rpt.LastYearSales3 = sale.LastYearSales;
                        }
                        else if (monthNo == 4)
                        {
                            rpt.CurrentYearSales4 = sale.TotalSales;
                            rpt.CurrentYearSalesTarget4 = sale.SalesTarget;
                            rpt.LastYearSales4 = sale.LastYearSales;
                        }
                        else if (monthNo == 5)
                        {
                            rpt.CurrentYearSales5 = sale.TotalSales;
                            rpt.CurrentYearSalesTarget5 = sale.SalesTarget;
                            rpt.LastYearSales5 = sale.LastYearSales;
                        }
                        else if (monthNo == 6)
                        {
                            rpt.CurrentYearSales6 = sale.TotalSales;
                            rpt.CurrentYearSalesTarget6 = sale.SalesTarget;
                            rpt.LastYearSales6 = sale.LastYearSales;
                        }
                        else if (monthNo == 7)
                        {
                            rpt.CurrentYearSales7 = sale.TotalSales;
                            rpt.CurrentYearSalesTarget7 = sale.SalesTarget;
                            rpt.LastYearSales7 = sale.LastYearSales;
                        }
                        else if (monthNo == 8)
                        {
                            rpt.CurrentYearSales8 = sale.TotalSales;
                            rpt.CurrentYearSalesTarget8 = sale.SalesTarget;
                            rpt.LastYearSales8 = sale.LastYearSales;
                        }
                        else if (monthNo == 9)
                        {
                            rpt.CurrentYearSales9 = sale.TotalSales;
                            rpt.CurrentYearSalesTarget9 = sale.SalesTarget;
                            rpt.LastYearSales9 = sale.LastYearSales;
                        }
                        else if (monthNo == 10)
                        {
                            rpt.CurrentYearSales10 = sale.TotalSales;
                            rpt.CurrentYearSalesTarget10 = sale.SalesTarget;
                            rpt.LastYearSales10 = sale.LastYearSales;
                        }
                        else if (monthNo == 11)
                        {
                            rpt.CurrentYearSales11 = sale.TotalSales;
                            rpt.CurrentYearSalesTarget11 = sale.SalesTarget;
                            rpt.LastYearSales11 = sale.LastYearSales;
                        }
                        else if (monthNo == 12)
                        {
                            rpt.CurrentYearSales12 = sale.TotalSales;
                            rpt.CurrentYearSalesTarget12 = sale.SalesTarget;
                            rpt.LastYearSales12 = sale.LastYearSales;
                        }
                    }

                    report.Add(rpt);
                }
            }
            catch { }
        }

        public List<TerritorySalesDifference> getTerritorySalesDifference()
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<TerritorySalesDifference>("getTerritorySalesDifference").ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<EmployeeSalesSummary> getEmployeeSalesSummary(string EmployeeCode)
        {
            try
            {
                var employeeCode = new SqlParameter("@EmployeeCode", EmployeeCode);
                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<EmployeeSalesSummary>("getEmployeeSalesSummary @EmployeeCode", employeeCode).ToList();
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