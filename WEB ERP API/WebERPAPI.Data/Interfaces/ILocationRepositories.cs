using System.Collections.Generic;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.Data.Models.MIS;

namespace WebERPAPI.Data.Repository.LocationRepo
{
    public interface ILocationRepositories
    {
        bool deleteMapping(int DepotLocationId, int RegionId);

        List<ChemistList> getChemistList(string LocationCode);

        List<DepotAndSalesLocationMappingList> getDepotAndSalesLocationMapping();

        List<Locations> getDepotLocations(string LocationType = "Depot");

        EmployeeDetails getDICEmployeeDetails(string LocationCode);

        List<SalesLocations> getLocationList(string LocationLevel, string ParentLocationCode);

        List<Locations> getLocations(string LocationType);

        List<SalesLocations> getSalesLocations(string LocationType);

        bool saveNewDepotMapping(DepotAndSalesLocationMapping mapping, int CreatedbyId);
    }
}