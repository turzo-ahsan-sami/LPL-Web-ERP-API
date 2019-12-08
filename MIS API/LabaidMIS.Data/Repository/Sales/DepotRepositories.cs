using LabaidMIS.Classes.Sales;
using LabaidMIS.Data.Models.PROCESSERVER;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;

namespace LabaidMIS.Data.Repository.Sales
{
    public class DepotRepositories : IDepotRepositories
    {
        public Exception error = new Exception();

        public List<DepotTransitStatus> getDepotTransitStatusPending()
        {
            try
            {
                using (SDEntities db = new SDEntities())
                {
                    return db.Database.SqlQuery<DepotTransitStatus>("getDepotTransitStatus").ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<DepotTransitTerritoryStatus> getDepotTransitTerritoryStatus(string DepotID, string DeliveryAssistantID)
        {
            try
            {
                var depotID = new SqlParameter("@DepotID", DepotID);
                var deliveryAssistantID = new SqlParameter("@DeliveryAssistantID", DeliveryAssistantID);

                using (SDEntities db = new SDEntities())
                {
                    return db.Database.SqlQuery<DepotTransitTerritoryStatus>("getDepotTransitTerritoryStatus @DepotID, @DeliveryAssistantID", depotID, deliveryAssistantID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<DepotTransitAllocationDetails> getDepotTransitAllocationDetails(string AllocationID)
        {
            try
            {
                var allocationID = new SqlParameter("@AllocationID", AllocationID);

                using (SDEntities db = new SDEntities())
                {
                    return db.Database.SqlQuery<DepotTransitAllocationDetails>("getDepotTransitAllocationDetails @AllocationID", allocationID).ToList();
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