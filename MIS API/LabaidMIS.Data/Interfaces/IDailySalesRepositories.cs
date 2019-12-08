using LabaidMIS.Classes.Sales;
using System.Collections.Generic;

namespace LabaidMIS.Data.Repository.Sales
{
    public interface IDailySalesRepositories
    {
        List<DailySalesAnalysisReport> getDailySalesAnalysis(string SalesDate, string LocationLevel, int LocationID);

        List<DailySalesForAllLocations> getDailySalesForAllLocations(string SalesDate, string EmployeeCode);
    }
}