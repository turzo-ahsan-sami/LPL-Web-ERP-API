using System.Collections.Generic;
using WebERPAPI.DTO.Sales;

namespace WebERPAPI.Data.Repository.Sales
{
    public interface IDailySalesRepositories
    {
        List<DailySalesAnalysisReport> getDailySalesAnalysis(string SalesDate, string LocationLevel, int LocationID);

        List<DailySalesForAllLocations> getDailySalesForAllLocations(string SalesDate, string EmployeeCode);
    }
}