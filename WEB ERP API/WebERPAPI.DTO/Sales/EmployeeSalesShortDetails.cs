using System;

namespace WebERPAPI.DTO.Sales
{
    public class EmployeeSalesSummary
    {
        public string Title { get; set; }
        public Nullable<decimal> Value { get; set; }
        public Nullable<Boolean> IsPercent { get; set; }
    }
}