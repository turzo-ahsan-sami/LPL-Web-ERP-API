using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LabaidMIS.Classes.Sales.FourP
{
    public class CompanyLocationShare
    {
        public Nullable<int> CycleDataID { get; set; }

        public Nullable<int> YearNo { get; set; }
        public Nullable<int> MonthNo { get; set; }
        public string LocationID { get; set; }
        public string LocationName { get; set; }
        public string EmployeeName { get; set; }
        public string MobileNo { get; set; }
        public Nullable<int> CompanyID { get; set; }

        public string CompanyName { get; set; }
        public string CompanyPrefix { get; set; }
        public Nullable<int> Unit { get; set; }
        public Nullable<decimal> UnitShare { get; set; }
        public Nullable<decimal> Value { get; set; }

        public Nullable<decimal> ValueShare { get; set; }
        public Nullable<int> PrevUnit { get; set; }
        public Nullable<decimal> PrevUnitShare { get; set; }
        public Nullable<decimal> UnitShareDifference { get; set; }
    }
}
