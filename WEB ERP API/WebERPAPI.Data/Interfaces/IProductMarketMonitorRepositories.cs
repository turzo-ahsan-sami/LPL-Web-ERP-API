using System.Collections.Generic;
using WebERPAPI.DTO.SalesAnalysis;

namespace WebERPAPI.Data.Repository.SalesReportRepos
{
    public interface IProductMarketMonitorRepositories
    {
        List<LocationSalesTargetQuantity> getLocationSalesTargetQuantity(string LocationType, string LocationID, string ProductId);

        List<ProductSalesQuantity> getProductMarketMonitorReportLocationWise(string ProductID, string LocationType, string LocationID);

        List<ProductSalesQuantity> getZoneProductQuantity(string ProductId);
    }
}