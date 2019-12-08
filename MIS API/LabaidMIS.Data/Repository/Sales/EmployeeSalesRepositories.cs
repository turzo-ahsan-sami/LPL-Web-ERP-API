using LabaidMIS.Classes.SalesAnalysis;
using LabaidMIS.Data.Models.MIS;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;

namespace LabaidMIS.Data.Repository.Sales
{
    public class EmployeeSalesRepositories : IEmployeeSalesRepositories
    {
        public Exception error = new Exception();

        public List<EmployeeWiseSalesReport> getEmployeeWiseSalesReport(string EmployeeCode, string LocationLevel, string LocationCode, string DateFrom, string DateTo)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var employeeCode = new SqlParameter("@EmployeeCode", EmployeeCode);
                    var locationLevel = new SqlParameter("@LocationLevel", LocationLevel);
                    var locationCode = new SqlParameter("@LocationCode", LocationCode);
                    var dateFrom = new SqlParameter("@DateFrom", DateFrom);
                    var dateTo = new SqlParameter("@DateTo", DateTo);

                    return db.Database.SqlQuery<EmployeeWiseSalesReport>("getEmployeeWiseSalesReport @EmployeeCode, @LocationLevel, @LocationCode, @DateFrom, @DateTo", employeeCode, locationLevel, locationCode, dateFrom, dateTo).ToList();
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