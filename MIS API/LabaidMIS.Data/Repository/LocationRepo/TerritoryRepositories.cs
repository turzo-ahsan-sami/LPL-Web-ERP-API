using LabaidMIS.Classes;
using LabaidMIS.Data.Models.PROCESSERVER;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;

namespace LabaidMIS.Data.Repository
{
    public class TerritoryRepositories
    {
        public List<TerritoryProduct> getTerritoryProdcutSummary(string FromDate, string ToDate, string AreaID, string RegionId, string EmpId)
        {
            try
            {
                var fromDate = new SqlParameter("@FromDate", FromDate);
                var toDate = new SqlParameter("@ToDate", ToDate);
                var areaID = new SqlParameter("@AreaID", AreaID);
                var regionID = new SqlParameter("@RegionID", RegionId);
                var empID = new SqlParameter("@EmployeeID", EmpId);

                List<TerritoryProduct> apps;
                using (SDEntities db = new SDEntities())
                {
                    apps = db.Database.SqlQuery<TerritoryProduct>("rptTerritoryWiseProductSummaryWeb @FromDate, @ToDate, @AreaID, @RegionID, @EmployeeID ", fromDate, toDate, areaID, regionID, empID).ToList();
                }

                return apps;
            }
            catch (Exception ex)
            {
                return null;
            }
        }
    }
}