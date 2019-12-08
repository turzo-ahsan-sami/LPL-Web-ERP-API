using LabaidMIS.Data.Models.MIS;
using System;
using System.Collections.Generic;
using System.Linq;

namespace LabaidMIS.Data.Repository
{
    public class RegionRepositories : IRegionRepositories
    {
        public Exception error = new Exception();

        public List<RegionMaster> getAllRegionList()
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    return db.RegionMasters.Where(r => r.IsInActive == false).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<RegionMaster> getRegionList(string ZoneId)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    return db.RegionMasters.Where(r => r.ZoneCode == ZoneId && r.IsInActive == false).ToList();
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