using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LabaidMIS.Classes.Sales.FourP
{
    public class CompanyCycleData
    {
        public Nullable<int> ID { get; set; }

        public Nullable<int> CycleID { get; set; }
        public Nullable<int> YearNo { get; set; }
        public Nullable<int> MonthNo { get; set; }
        public Nullable<int> CompanyID { get; set; }
        public string CompanyName { get; set; }

        public string CompanyPrefix { get; set; }
        public Nullable<int> CycleBase { get; set; }
        public Nullable<int> Unit { get; set; }
        public Nullable<decimal> UnitShare { get; set; }
        public Nullable<decimal> Value { get; set; }

        public Nullable<decimal> ValueShare { get; set; }
        public Nullable<int> UnitRank { get; set; }
    }
}
