using LabaidMIS.Classes.Employee;
using System.Collections.Generic;

namespace LabaidMIS.Data.Repository.Sales
{
    public interface ISalesLocationRepositories
    {
        List<SalesLocationEmployees> getSalesLocationEmployees(string LocationLevel, int LocationID, string LocationCode);
    }
}