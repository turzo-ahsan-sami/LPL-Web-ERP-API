using LabaidMIS.Data.Models.PROCESSERVER;
using System.Collections.Generic;

namespace LabaidMIS.Data.Repository.Depo
{
    public interface IDepotLocationRepositories
    {
        List<Location> getDepotLocations();
    }
}