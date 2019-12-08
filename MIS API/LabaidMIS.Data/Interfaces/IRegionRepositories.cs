using LabaidMIS.Data.Models.MIS;
using System.Collections.Generic;

namespace LabaidMIS.Data.Repository
{
    public interface IRegionRepositories
    {
        List<RegionMaster> getAllRegionList();

        List<RegionMaster> getRegionList(string ZoneId);
    }
}