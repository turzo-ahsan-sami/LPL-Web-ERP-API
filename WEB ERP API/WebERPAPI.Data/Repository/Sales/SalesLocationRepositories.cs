using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using WebERPAPI.DTO.Employee;
using WebERPAPI.Data.Models.MIS;

namespace WebERPAPI.Data.Repository.Sales
{
    public class SalesLocationRepositories : ISalesLocationRepositories
    {
        public Exception error = new Exception();

        public List<SalesLocationEmployees> getSalesLocationEmployees(string LocationLevel, int LocationID, string LocationCode)
        {
            try
            {
                var locationLevel = new SqlParameter("@LocationLevel", LocationLevel);
                var locationId = new SqlParameter("@LocationID", LocationID);
                var locationCode = new SqlParameter("@LocationCode", LocationCode);

                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<SalesLocationEmployees>("getSalesLocationEmployees @LocationLevel, @LocationID, @LocationCode", locationLevel, locationId, locationCode).ToList();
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