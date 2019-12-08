using System;

namespace LabaidMIS.Classes.Sales.Depo
{
    public class DepoSalesReport
    {
        public Nullable<int> ID { get; set; }
        public string LocationCode { get; set; }
        public string LocationName { get; set; }
        public Nullable<decimal> CurrentMonthUpto { get; set; }
        public Nullable<decimal> LastMonthUpto { get; set; }
        public Nullable<decimal> MonthlyGrowthPercentUpto { get; set; }
        public Nullable<decimal> MonthlyGrowthValueUpto { get; set; }
        public Nullable<decimal> LastYearCurrentMonthUpto { get; set; }
        public Nullable<decimal> LastMonthTotal { get; set; }
        public Nullable<decimal> LastLastMonthTotal { get; set; }
        public Nullable<decimal> YearlyGrowthPercentUpto { get; set; }
        public Nullable<decimal> YearlyGrowthValueUpto { get; set; }
        public Nullable<decimal> YearlyGrowthPercent { get; set; }
        public Nullable<decimal> YearlyGrowthValue { get; set; }
        public Nullable<decimal> MonthlyGrowthPercent { get; set; }
        public Nullable<decimal> MonthlyGrowthValue { get; set; }
        public Nullable<decimal> LastYearLastMonthTotal { get; set; }
        public Nullable<decimal> LastYearCurrentMonthTotal { get; set; }
    }
}