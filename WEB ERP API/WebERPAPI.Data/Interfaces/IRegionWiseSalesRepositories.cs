using System.Collections.Generic;
using WebERPAPI.DTO.SalesAnalysis;
using WebERPAPI.Data.Models.MIS;

namespace WebERPAPI.Data.Repository.SalesReportRepos
{
    public interface IRegionWiseSalesRepositories
    {
        List<SalesTarget> getRegionAverage(string BrandId, string ZoneId);

        List<RegionWiseSalesDetails> getRegionDetails(string BrandId, string ZoneId);

        List<ZonalProductQuantity> getZonalProductQuantity(string BrandId, string ZoneId);

        List<ZonalProductQuantityUpto> getZonalProductQuantityUpto(string BrandId, string ZoneId);
    }
}