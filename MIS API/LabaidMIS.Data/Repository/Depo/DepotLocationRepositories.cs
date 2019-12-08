using LabaidMIS.Data.Models.PROCESSERVER;
using System;
using System.Collections.Generic;
using System.Linq;

namespace LabaidMIS.Data.Repository.Depo
{
    public class DepotLocationRepositories : IDepotLocationRepositories
    {
        public Exception error = new Exception();

        public List<Location> getDepotLocations()
        {
            try
            {
                using (SystemManagerEntities db = new SystemManagerEntities())
                {
                    return db.Locations.Where(l => l.LocationType.CompareTo("Depot") == 0).ToList();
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