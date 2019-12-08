using LabaidMIS.Classes;
using System.Collections.Generic;

namespace LabaidMIS.Data.Repository.Depo
{
    public interface IDepotSalesClosingRepositories
    {
        List<DepotSalesClosingCWHProduct> getDepotSalesClosingCWHProducts();

        List<DepotSalesClosingProduct> getDepotSalesClosingProducts(string DepotID, string ProductID = "0");

        List<DepotTransitQuantity> getDepotTransitQuantity(string DepotID);
    }
}