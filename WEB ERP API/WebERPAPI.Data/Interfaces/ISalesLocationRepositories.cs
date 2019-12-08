using System.Collections.Generic;
using WebERPAPI.DTO.Employee;

namespace WebERPAPI.Data.Repository.Sales
{
    public interface ISalesLocationRepositories
    {
        List<SalesLocationEmployees> getSalesLocationEmployees(string LocationLevel, int LocationID, string LocationCode);
    }
}