using LabaidMIS.Classes.Sales;
using System.Collections.Generic;

namespace LabaidMIS.Data.Repository.Sales
{
    public interface IDepotRepositories
    {
        List<DepotTransitAllocationDetails> getDepotTransitAllocationDetails(string AllocationID);

        List<DepotTransitStatus> getDepotTransitStatusPending();

        List<DepotTransitTerritoryStatus> getDepotTransitTerritoryStatus(string DepotID, string DeliveryAssistantID);
    }
}