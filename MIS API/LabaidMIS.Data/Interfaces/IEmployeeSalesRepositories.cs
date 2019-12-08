using LabaidMIS.Classes.SalesAnalysis;
using System.Collections.Generic;

namespace LabaidMIS.Data.Repository.Sales
{
    public interface IEmployeeSalesRepositories
    {
        List<EmployeeWiseSalesReport> getEmployeeWiseSalesReport(string EmployeeCode, string LocationLevel, string LocationCode, string DateFrom, string DateTo);
    }
}