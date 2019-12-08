using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using WebERPAPI.DTO;
using WebERPAPI.Data.Models.PROCESSERVER;

namespace WebERPAPI.Data.Repository
{
    public class SalesOrderRepositories
    {
        public List<SalesOrderReport> getRegionWiseSalesOrder(string OrderDate)
        {
            try
            {
                var orderDate = new SqlParameter("@OrderDate", OrderDate);

                List<SalesOrderReport> apps;
                using (SDEntities db = new SDEntities())
                {
                    apps = db.Database.SqlQuery<SalesOrderReport>("getRegionWiseSalesOrder @OrderDate", orderDate).ToList();
                }

                return apps;
            }
            catch (Exception ex)
            {
                return null;
            }
        }

        public List<TodaysSummary> getTodaysSummary()
        {
            try
            {
                List<TodaysSummary> apps;
                using (SDEntities db = new SDEntities())
                {
                    apps = db.Database.SqlQuery<TodaysSummary>("getTodaysOrderSummary").ToList();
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