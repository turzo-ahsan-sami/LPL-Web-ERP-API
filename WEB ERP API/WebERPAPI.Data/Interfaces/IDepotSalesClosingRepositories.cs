using System.Collections.Generic;
using WebERPAPI.DTO;

namespace WebERPAPI.Data.Repository.Depo
{
    public interface IDepotSalesClosingRepositories
    {
        List<DepotSalesClosingCWHProduct> getDepotSalesClosingCWHProducts();

        List<DepotSalesClosingProduct> getDepotSalesClosingProducts(string DepotID, string ProductID = "0");

        List<DepotTransitQuantity> getDepotTransitQuantity(string DepotID);
    }
}