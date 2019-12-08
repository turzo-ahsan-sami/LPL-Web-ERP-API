using LabaidMIS.Classes.Sales.Rank;
using LabaidMIS.Data.Models.MIS;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;

namespace LabaidMIS.Data.Repository.Sales
{
    public class SalesRankRepositories
    {
        public Exception error = new Exception();

        public List<EmployeeBrandRank> getEmployeeBrandRank(string EmployeeID, string DateFrom, string DateTo)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var employeeID = new SqlParameter("@EmployeeID", EmployeeID);
                    var dateFrom = new SqlParameter("@DateFrom", DateFrom);
                    var dateTo = new SqlParameter("@DateTo", DateTo);

                    return db.Database.SqlQuery<EmployeeBrandRank>("getEmployeeBrandRank @EmployeeID, @DateFrom, @DateTo", employeeID, dateFrom, dateTo).ToList();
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