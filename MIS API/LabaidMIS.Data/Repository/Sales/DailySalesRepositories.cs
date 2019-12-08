using LabaidMIS.Classes.Sales;
using LabaidMIS.Data.Models.MIS;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;

namespace LabaidMIS.Data.Repository.Sales
{
    public class DailySalesRepositories : IDailySalesRepositories
    {
        public Exception error = new Exception();

        public List<DailySalesAnalysisReport> getDailySalesAnalysis(string SalesDate, string LocationLevel, int LocationID)
        {
            try
            {
                List<DailySalesAnalysisReport> report = new List<DailySalesAnalysisReport>();

                var salesDate = new SqlParameter("@SalesDate", SalesDate);
                var locationLevel = new SqlParameter("@LocationLevel", LocationLevel);
                var locationID = new SqlParameter("@LocationID", LocationID);

                List<DailySalesAnalysis> sales;

                using (MISEntities db = new MISEntities())
                {
                    sales = db.Database.SqlQuery<DailySalesAnalysis>("getSalesDailyAnalysis @LocationLevel, @SalesDate, @LocationID", locationLevel, salesDate, locationID).ToList();
                }

                SalesLocationRepositories repo = new SalesLocationRepositories();

                var locationEmployees = repo.getSalesLocationEmployees(LocationLevel, LocationID, "");

                foreach (var employee in locationEmployees)
                {
                    DailySalesAnalysisReport rpt = new DailySalesAnalysisReport();

                    rpt.LocationID = employee.LocationID;
                    rpt.LocationCode = employee.LocationCode;
                    rpt.LocationName = employee.LocationName;
                    rpt.EmployeeID = employee.EmployeeID;
                    rpt.EmployeeName = employee.EmployeeName;
                    rpt.STPercent = employee.STPercent;
                    rpt.Designation = employee.Designation;
                    rpt.Department = employee.Department;
                    rpt.Mobile = employee.Mobile;
                    rpt.Email = employee.Email;
                    rpt.ProfileImagename = employee.ProfileImagename;

                    var sale = sales.Where(s => s.LocationID == employee.LocationID).FirstOrDefault();

                    if (sale != null)
                    {
                        rpt.TotalSoldQuantity = sale.TotalSoldQuantity;
                        rpt.TotalSoldValue = sale.TotalSoldValue;
                        rpt.LastMonthSoldQuantity = sale.LastMonthSoldQuantity;
                        rpt.LastMonthSoldValue = sale.LastMonthSoldValue;
                        rpt.LastYearSoldQuantity = sale.LastYearSoldQuantity;
                        rpt.LastYearSoldValue = sale.LastYearSoldValue;

                        rpt.WeeklySoldValue = sale.WeeklySoldValue;
                        rpt.LastMonthWeeklySoldValue = sale.LastMonthWeeklySoldValue;
                        rpt.LastYearWeeklySoldValue = sale.LastYearWeeklySoldValue;

                        rpt.SoldValueUpto = sale.SoldValueUpto;

                        rpt.MonthASoldValue = sale.MonthASoldValue;
                        rpt.MonthBSoldValue = sale.MonthBSoldValue;
                        rpt.MonthCSoldValue = sale.MonthCSoldValue;
                        rpt.MonthDSoldValue = sale.MonthDSoldValue;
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

        public List<DailySalesForAllLocations> getDailySalesForAllLocations(string SalesDate, string EmployeeCode)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var employeeCode = new SqlParameter("@EmployeeCode", EmployeeCode);
                    var salesDate = new SqlParameter("@SalesDate", SalesDate);

                    return db.Database.SqlQuery<DailySalesForAllLocations>("getDailySalesForAllLocations @EmployeeCode, @SalesDate", employeeCode, salesDate).ToList();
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