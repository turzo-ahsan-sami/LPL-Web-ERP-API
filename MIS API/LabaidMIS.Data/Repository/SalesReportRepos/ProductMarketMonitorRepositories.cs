using LabaidMIS.Classes.SalesAnalysis;
using LabaidMIS.Data.Models.MIS;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;

namespace LabaidMIS.Data.Repository.SalesReportRepos
{
    public class ProductMarketMonitorRepositories : IProductMarketMonitorRepositories
    {
        public Exception error = new Exception();

        public List<ProductSalesQuantity> getZoneProductQuantity(string ProductId)
        {
            try
            {
                var productId = new SqlParameter("@ProductId", ProductId);

                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<ProductSalesQuantity>("getZoneWiseSalesQuantity @ProductId", productId).ToList<ProductSalesQuantity>();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<LocationSalesTargetQuantity> getLocationSalesTargetQuantity(string LocationType, string LocationID, string ProductId)
        {
            try
            {
                var locationID = new SqlParameter("@LocationID", LocationID);
                var productId = new SqlParameter("@ProductId", ProductId);
                var locationType = new SqlParameter("@LocationType", LocationType);

                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<LocationSalesTargetQuantity>("getLocationSalesTarget @LocationID, @ProductId, @LocationType", locationID, productId, locationType).ToList<LocationSalesTargetQuantity>();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ProductSalesQuantity> getProductMarketMonitorReportLocationWise(string ProductID, string LocationType, string LocationID)
        {
            try
            {
                var productId = new SqlParameter("@ProductId", ProductID);
                var locationType = new SqlParameter("@LocationType", LocationType);
                var locationID = new SqlParameter("@LocationID", LocationID);

                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<ProductSalesQuantity>("getProductMarketMonitorReportLocationWise @ProductId, @LocationType, @LocationID", productId, locationType, locationID).ToList();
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