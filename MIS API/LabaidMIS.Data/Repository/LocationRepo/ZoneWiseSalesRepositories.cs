using LabaidMIS.Classes;
using LabaidMIS.Data.Models.MIS;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;

namespace LabaidMIS.Data.Repository
{
    public class ZoneWiseSalesRepositories
    {
        public Exception error = new Exception();

        public List<ZoneWiseSales> getZoneDetails(string BrandId)
        {
            try
            {
                var brandId = new SqlParameter("@BrandId", BrandId);

                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<ZoneWiseSales>("getZoneWiseSales @BrandId", brandId).ToList<ZoneWiseSales>();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<SalesTarget> getZoneAverage(string BrandId)
        {
            try
            {
                int brandid = int.Parse(BrandId);
                using (MISEntities db = new MISEntities())
                {
                    return db.SalesTargets.Where(s => s.BrandId == brandid && s.RegionId == 0).ToList();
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