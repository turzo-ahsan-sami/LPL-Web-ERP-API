using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LabaidMIS.Classes.Sales.FourP
{
    public class CompanyDoctorShare
    {
        public Nullable<int> CycleDataID { get; set; }

        public Nullable<int> YearNo { get; set; }
        public Nullable<int> MonthNo { get; set; }
        public Nullable<int> PhysicianID { get; set; }
        public string PhysicianName { get; set; }
        public Nullable<int> CompanyID { get; set; }

        public Nullable<int> Unit { get; set; }
        public Nullable<decimal> UnitShare { get; set; }
        public Nullable<decimal> Value { get; set; }
        public Nullable<decimal> ValueShare { get; set; }
    }
}
