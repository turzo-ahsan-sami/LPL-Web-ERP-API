using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LabaidMIS.Classes.Sales.FourP
{
    public class DoctorTerritoryDetails
    {
        public Nullable<int> CycleDataID { get; set; }

        public Nullable<int> YearNo { get; set; }
        public Nullable<int> MonthNo { get; set; }
        public string MonthName { get; set; }
        public Nullable<int> BaseUnit { get; set; }
        public Nullable<int> TerritoryUnit { get; set; }

        public Nullable<decimal> BaseValue { get; set; }
        public Nullable<decimal> TerritoryValue { get; set; }
        public Nullable<decimal> LPLUnitShare { get; set; }
        public Nullable<decimal> LPLValueShare { get; set; }
        public string TerritoryID { get; set; }

        public string TerritoryName { get; set; }
        public string MIOID { get; set; }
        public string MIOName { get; set; }
        public string MIOMobile { get; set; }
        public string AreaID { get; set; }

        public string AreaName { get; set; }
        public string ASMID { get; set; }
        public string ASMName { get; set; }
        public string ASMMobile { get; set; }
        public string RegionID { get; set; }

        public string RegionName { get; set; }
        public string RSMID { get; set; }
        public string RSMName { get; set; }
        public string RSMMobile { get; set; }
    }
}
