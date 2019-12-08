using System.Collections.Generic;
using WebERPAPI.Data.Models.PROCESSERVER;

namespace WebERPAPI.Data.Repository.Depo
{
    public interface IDepotLocationRepositories
    {
        List<Location> getDepotLocations();
    }
}