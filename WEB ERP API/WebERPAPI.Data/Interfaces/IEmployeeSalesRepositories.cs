using System.Collections.Generic;
using WebERPAPI.DTO.SalesAnalysis;

namespace WebERPAPI.Data.Repository.Sales
{
    public interface IEmployeeSalesRepositories
    {
        List<EmployeeWiseSalesReport> getEmployeeWiseSalesReport(string EmployeeCode, string LocationLevel, string LocationCode, string DateFrom, string DateTo);
    }
}