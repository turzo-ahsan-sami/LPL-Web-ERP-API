using LabaidMIS.Classes.SalesAnalysis;
using LabaidMIS.Data.Models.MIS;
using System.Collections.Generic;

namespace LabaidMIS.Data.Repository.SalesReportRepos
{
    public interface IRegionWiseSalesRepositories
    {
        List<SalesTarget> getRegionAverage(string BrandId, string ZoneId);

        List<RegionWiseSalesDetails> getRegionDetails(string BrandId, string ZoneId);

        List<ZonalProductQuantity> getZonalProductQuantity(string BrandId, string ZoneId);

        List<ZonalProductQuantityUpto> getZonalProductQuantityUpto(string BrandId, string ZoneId);
    }
}