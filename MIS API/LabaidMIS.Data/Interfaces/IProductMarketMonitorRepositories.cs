using LabaidMIS.Classes.SalesAnalysis;
using System.Collections.Generic;

namespace LabaidMIS.Data.Repository.SalesReportRepos
{
    public interface IProductMarketMonitorRepositories
    {
        List<LocationSalesTargetQuantity> getLocationSalesTargetQuantity(string LocationType, string LocationID, string ProductId);

        List<ProductSalesQuantity> getProductMarketMonitorReportLocationWise(string ProductID, string LocationType, string LocationID);

        List<ProductSalesQuantity> getZoneProductQuantity(string ProductId);
    }
}