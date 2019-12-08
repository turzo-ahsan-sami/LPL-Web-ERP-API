using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LabaidMIS.Classes.Sales.FourP
{
    public class GenericWiseData
    {
        public Nullable<int> CycleDataID { get; set; }

        public string CycleName { get; set; }
        public Nullable<int> YearNo { get; set; }
        public Nullable<int> MonthNo { get; set; }
        public string MonthName { get; set; }
        public Nullable<int> GenericID { get; set; }

        public string GenericName { get; set; }
        public Boolean IsLabaid { get; set; }
        public Nullable<int> UnitRank { get; set; }
        public Nullable<int> PresUnit { get; set; }
        public Nullable<decimal> PresUnitShare { get; set; }
        public Nullable<decimal> LPLUnitShare { get; set; }
        public Nullable<decimal> PValue { get; set; }

        public Nullable<decimal> PresValueShare { get; set; }
        public Nullable<decimal> LPLValueShare { get; set; }
        public Nullable<int> ValueRank { get; set; }
    }
}
