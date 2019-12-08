using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using WebERPAPI.DTO.Sales.Depo;
using WebERPAPI.Data.Models.PROCESSERVER;

namespace WebERPAPI.Data.Repository.SalesReportRepos
{
    public class DepotCollectionRepositories
    {
        public Exception error = new Exception();

        public List<DepotCollection> getDepotCollection(string fromdate, string todate)
        {
            try
            {
                var FromDate = new SqlParameter("@FromDate", fromdate);
                var ToDate = new SqlParameter("@ToDate", todate);

                using (SDEntities db = new SDEntities())
                {
                    return db.Database.SqlQuery<DepotCollection>("exec getDepotCollection @FromDate, @ToDate", FromDate, ToDate).ToList<DepotCollection>();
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