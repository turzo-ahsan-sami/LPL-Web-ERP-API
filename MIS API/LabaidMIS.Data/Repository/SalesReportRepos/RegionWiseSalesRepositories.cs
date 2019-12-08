using LabaidMIS.Classes.SalesAnalysis;
using LabaidMIS.Data.Models.MIS;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;

namespace LabaidMIS.Data.Repository.SalesReportRepos
{
    public class RegionWiseSalesRepositories : IRegionWiseSalesRepositories
    {
        public Exception error = new Exception();

        public List<RegionWiseSalesDetails> getRegionDetails(string BrandId, string ZoneId)
        {
            try
            {
                var brandId = new SqlParameter("@BrandId", BrandId);
                var zoneId = new SqlParameter("@ZoneId", ZoneId);

                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<RegionWiseSalesDetails>("getRegionSalesDetails @BrandId, @ZoneId", brandId, zoneId).ToList<RegionWiseSalesDetails>();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ZonalProductQuantity> getZonalProductQuantity(string BrandId, string ZoneId)
        {
            try
            {
                var brandId = new SqlParameter("@BrandId", BrandId);
                var zoneId = new SqlParameter("@ZoneId", ZoneId);

                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<ZonalProductQuantity>("getZonalProductQuantity @BrandId, @ZoneId", brandId, zoneId).ToList<ZonalProductQuantity>();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ZonalProductQuantityUpto> getZonalProductQuantityUpto(string BrandId, string ZoneId)
        {
            try
            {
                var brandId = new SqlParameter("@BrandId", BrandId);
                var zoneId = new SqlParameter("@ZoneId", ZoneId);

                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<ZonalProductQuantityUpto>("getZonalProductQuantityUpto @BrandId, @ZoneId", brandId, zoneId).ToList<ZonalProductQuantityUpto>();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<SalesTarget> getRegionAverage(string BrandId, string ZoneId)
        {
            try
            {
                int brandid = int.Parse(BrandId);
                int zoneid = int.Parse(ZoneId);

                using (MISEntities db = new MISEntities())
                {
                    return db.SalesTargets.Where(s => s.BrandId == brandid && s.ZoneId == zoneid && s.RegionId > 0).ToList();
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