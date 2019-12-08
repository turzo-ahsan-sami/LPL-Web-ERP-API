using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LabaidMIS.Classes.Sales.FourP
{
    public class DoctorProductCount
    {
        public Nullable<int> NoOfGeneric { get; set; }
        public Nullable<int> NoOfProduct { get; set; }
        public Nullable<int> NoOfUnit { get; set; }
        public Nullable<int> NoOfLPLUnit { get; set; }
        public Nullable<int> Total { get; set; }
        public Nullable<decimal> LPLValue { get; set; }
    }
}
