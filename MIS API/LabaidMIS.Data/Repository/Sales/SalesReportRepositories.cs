using LabaidMIS.Classes;
using LabaidMIS.Data.Models.PROCESSERVER;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;

namespace LabaidMIS.Data.Repository
{
    public class SalesReportRepositories
    {
        public Exception error = new Exception();

        public List<RegionWiseSales> getRegionWiseSalesOrder(string StartDate, string EndDate)
        {
            try
            {
                var fromDate = new SqlParameter("@FromDate", StartDate);
                var toDate = new SqlParameter("@ToDate", EndDate);

                List<RegionWiseSales> apps;
                using (SDEntities db = new SDEntities())
                {
                    apps = db.Database.SqlQuery<RegionWiseSales>("RPTRegionWiseSalesUpToDate @FromDate, @ToDate", fromDate, toDate).ToList();
                }

                return apps;
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public object getSalesDifferenceDetails()
        {
            try
            {
                DateTime dateFrom = DateTime.Now.AddDays(-DateTime.Now.Day);
                DateTime dateTo = DateTime.Now;
                using (SDEntities db = new SDEntities())
                {
                    return db.Sales_Return_detail.Where(s => s.InvoiceDate >= dateFrom && s.InvoiceDate <= dateTo && s.TerritoryID == null && s.STotalTP > 0).ToList();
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