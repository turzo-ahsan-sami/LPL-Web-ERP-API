using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LabaidMIS.Classes.Sales.FourP
{
    public class CompanyAllData
    {
        public Nullable<int> CompanyID { get; set; }

        public string CompanyName { get; set; }
        public string CompanyPrefix { get; set; }
        public Nullable<Boolean> IsLabaid { get; set; }
        public Nullable<decimal> ValueSharePercentage { get; set; }
        public Nullable<int> ValueRank { get; set; }

        public Nullable<decimal> UnitSharePercentage { get; set; }
        public Nullable<int> UnitRank { get; set; }
    }
}
