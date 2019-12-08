using System;
using System.Collections.Generic;
using System.Linq;
using WebERPAPI.Data.Models.MIS;

namespace WebERPAPI.Data.Repository
{
    public class ZoneRepositories
    {
        public Exception error = new Exception();

        public List<ZoneMaster> getZoneList()
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    return db.ZoneMasters.Where(z => z.IsInActive == false).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ZoneMaster> getZoneList(int OAID)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    return db.ZoneMasters.Where(z => z.OAID == OAID && z.IsInActive == false).ToList();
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