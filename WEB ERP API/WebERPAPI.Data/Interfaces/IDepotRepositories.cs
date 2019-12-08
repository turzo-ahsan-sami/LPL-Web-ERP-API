using System.Collections.Generic;
using WebERPAPI.DTO.Sales;

namespace WebERPAPI.Data.Repository.Sales
{
    public interface IDepotRepositories
    {
        List<DepotTransitAllocationDetails> getDepotTransitAllocationDetails(string AllocationID);

        List<DepotTransitStatus> getDepotTransitStatusPending();

        List<DepotTransitTerritoryStatus> getDepotTransitTerritoryStatus(string DepotID, string DeliveryAssistantID);
    }
}