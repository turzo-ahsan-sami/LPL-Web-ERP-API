using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LabaidMIS.Classes.Sales.FourP
{
    public class DoctorShare
    {
        public Nullable<int> CycleDataID { get; set; }

        public string CycleName { get; set; }
        public Nullable<int> YearNo { get; set; }
        public Nullable<int> MonthNo { get; set; }
        public string MonthName { get; set; }
        public Nullable<int> DoctorID { get; set; }

        public string DoctorName { get; set; }
        public string DegreeName { get; set; }
        public string SpecializationName { get; set; }
        public Nullable<int> PresUnit { get; set; }
        public Nullable<decimal> PresUnitShare { get; set; }

        public Nullable<decimal> UnitSharePercentage { get; set; }
        public Nullable<int> LPLUnitShare { get; set; }
        public Nullable<decimal> LPLUnitPercentage { get; set; }
        public Nullable<decimal> PValue { get; set; }
        public Nullable<decimal> PresValueShare { get; set; }

        public Nullable<decimal> ValueSharePercentage { get; set; }
        public Nullable<decimal> LPLValueShare { get; set; }
        public Nullable<decimal> LPLValuePercentage { get; set; }
        public string LocationID { get; set; }
    }
}
