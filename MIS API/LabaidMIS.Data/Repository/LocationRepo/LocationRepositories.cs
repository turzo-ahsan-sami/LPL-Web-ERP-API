using LabaidMIS.Classes;
using LabaidMIS.Classes.Inventory;
using LabaidMIS.Data.Models.MIS;
using LabaidMIS.Data.Models.PROCESSERVER;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;

namespace LabaidMIS.Data.Repository.LocationRepo
{
    public class LocationRepositories : ILocationRepositories
    {
        public Exception error = new Exception();

        public List<Locations> getLocations(string LocationType)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var locationType = new SqlParameter("@LocationType", LocationType);
                    return db.Database.SqlQuery<Locations>("getLocations @LocationType", locationType).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<SalesLocations> getSalesLocations(string LocationType)
        {
            try
            {
                // REGION, ZONE, AREA
                using (MISEntities db = new MISEntities())
                {
                    var locationType = new SqlParameter("@LocationType", LocationType);
                    return db.Database.SqlQuery<SalesLocations>("getSalesLocations @LocationType", locationType).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<Locations> getDepotLocations(string LocationType = "Depot")
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var locationType = new SqlParameter("@LocationType", LocationType);
                    return db.Database.SqlQuery<Locations>("getDepotLocations @LocationType", locationType).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<LabaidChemistLocation> getLabaidChemistLocations()
        {
            try
            {
                using (SDEntities db = new SDEntities())
                {
                    return db.LabaidChemistLocations.ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<DepotAndSalesLocationMappingList> getDepotAndSalesLocationMapping()
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    return db.Database.SqlQuery<DepotAndSalesLocationMappingList>("getDepotAndSalesLocationMapping").ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean saveNewDepotMapping(DepotAndSalesLocationMapping mapping, int CreatedbyId)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var fMap = db.DepotAndSalesLocationMappings.Where(m => m.DepotLocationID == mapping.DepotLocationID && m.RegionID == mapping.RegionID).FirstOrDefault();

                    if (fMap == null)
                    {
                        DepotAndSalesLocationMapping map = new DepotAndSalesLocationMapping();

                        map.DepotLocationID = mapping.DepotLocationID;
                        map.RegionID = mapping.RegionID;
                        map.IsActive = true;
                        map.UpdatedOn = DateTime.Now;

                        db.DepotAndSalesLocationMappings.Add(map);
                        db.SaveChanges();
                    }
                }
                return true;
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public Boolean deleteMapping(int DepotLocationId, int RegionId)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var mapping = db.DepotAndSalesLocationMappings.Where(m => m.DepotLocationID == DepotLocationId && m.RegionID == RegionId).FirstOrDefault();
                    db.DepotAndSalesLocationMappings.Remove(mapping);
                    db.SaveChanges();
                }
                return true;
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public List<ChemistList> getChemistList(string LocationCode)
        {
            try
            {
                using (SDEntities db = new SDEntities())
                {
                    var locationCode = new SqlParameter("@LocationCode", LocationCode);
                    return db.Database.SqlQuery<ChemistList>("getChemistList @LocationCode", locationCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<SalesLocations> getLocationList(string LocationLevel, string ParentLocationCode)
        {
            try
            {
                LocationLevel = LocationLevel.ToUpper();

                using (MISEntities db = new MISEntities())
                {
                    var locationLevel = new SqlParameter("@LocationLevel", LocationLevel);
                    var parentLocationCode = new SqlParameter("@ParentLocationCode", ParentLocationCode);

                    return db.Database.SqlQuery<SalesLocations>("getSalesLocation @LocationLevel, @ParentLocationCode", locationLevel, parentLocationCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public EmployeeDetails getDICEmployeeDetails(string LocationCode)
        {
            try
            {
                using (HRMSEntities db = new HRMSEntities())
                {
                    var locationCode = new SqlParameter("@LocationCode", LocationCode);
                    return db.Database.SqlQuery<EmployeeDetails>("getDICDetails @LocationCode", locationCode).FirstOrDefault();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<VacantLocation> getSalesVacantLocation()
        {
            try
            {
                using (DMEntities db = new DMEntities())
                {
                    return db.Database.SqlQuery<VacantLocation>("getVacantLocation").ToList();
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