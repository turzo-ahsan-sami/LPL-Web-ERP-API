using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LabaidMIS.Classes.Sales.FourP
{
    public class CompanyCycleReport
    {
        public string ProcessMonth { get; set; }
        public string ProcessCycle { get; set; }
        public Nullable<int> CycleBase { get; set; }

        public Nullable<int> YearNo { get; set; }
        public Nullable<int> MonthNo { get; set; }
        public Nullable<int> CycleID { get; set; }

        public CompanyCycleValue Company1 { get; set; }
        public CompanyCycleValue Company2 { get; set; }
        public CompanyCycleValue Company3 { get; set; }
        public CompanyCycleValue Company4 { get; set; }
        public CompanyCycleValue Company5 { get; set; }
        public CompanyCycleValue Company6 { get; set; }
        public CompanyCycleValue Company7 { get; set; }
        public CompanyCycleValue Company8 { get; set; }
        public CompanyCycleValue Company9 { get; set; }
        public CompanyCycleValue Company10 { get; set; }
        public CompanyCycleValue Company11 { get; set; }
        public CompanyCycleValue Company12 { get; set; }
        public CompanyCycleValue Company13 { get; set; }
        public CompanyCycleValue Company14 { get; set; }
        public CompanyCycleValue Company15 { get; set; }
        public CompanyCycleValue Company16 { get; set; }
        public CompanyCycleValue Company17 { get; set; }
        public CompanyCycleValue Company18 { get; set; }
        public CompanyCycleValue Company19 { get; set; }
        public CompanyCycleValue Company20 { get; set; }
        public CompanyCycleValue Company21 { get; set; }
        public CompanyCycleValue Company22 { get; set; }
    }

    public class CompanyCycleValue
    {
        public Nullable<int> CompanyID { get; set; }
        public string CompanyName { get; set; }

        public Nullable<int> CompanyBase { get; set; }
        public Nullable<int> UnitRank { get; set; }
        public Nullable<decimal> UnitShare { get; set; }
        public Nullable<decimal> Value { get; set; }
        public Nullable<decimal> ValueShare { get; set; }
    }
}
