using LabaidMIS.Classes;
using LabaidMIS.Data.Models.PROCESSERVER;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;

namespace LabaidMIS.Data.Repository.Depo
{
    public class DepotSalesClosingRepositories : IDepotSalesClosingRepositories
    {
        public Exception error = new Exception();

        public List<DepotSalesClosingProduct> getDepotSalesClosingProducts(string DepotID, string ProductID = "0")
        {
            try
            {
                var depoid = new SqlParameter("@DepotID", DepotID);
                var productID = new SqlParameter("@ProductID", ProductID);

                using (SDEntities db = new SDEntities())
                {
                    return db.Database.SqlQuery<DepotSalesClosingProduct>("getDailyDepotSalesClosing @DepotID, @ProductID", depoid, productID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<DepotTransitQuantity> getDepotTransitQuantity(string DepotID)
        {
            try
            {
                var depoid = new SqlParameter("@DepotID", DepotID);
                using (SDEntities db = new SDEntities())
                {
                    return db.Database.SqlQuery<DepotTransitQuantity>("getDailyDepotTransitQuantity @DepotID", depoid).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<DepotSalesClosingCWHProduct> getDepotSalesClosingCWHProducts()
        {
            try
            {
                var dateFrom = new SqlParameter("@FromDate", DateTime.Now.AddDays(-(DateTime.Now.Day - 1)));
                var dateTo = new SqlParameter("@ToDate", DateTime.Now);

                using (SDEntities db = new SDEntities())
                {
                    return db.Database.SqlQuery<DepotSalesClosingCWHProduct>("getCWHSalesClosing @FromDate, @ToDate", dateFrom, dateTo).ToList();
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