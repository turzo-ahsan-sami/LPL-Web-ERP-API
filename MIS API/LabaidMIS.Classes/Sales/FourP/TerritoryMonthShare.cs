using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LabaidMIS.Classes.Sales.FourP
{
    public class TerritoryMonthShare
    {
        public string TerritoryID { get; set; }
        public string TerritoryName { get; set; }
        public string MpoID { get; set; }
        public string MpoName { get; set; }
        public string MPOMobile { get; set; }

        public string AreaID { get; set; }
        public string AreaName { get; set; }
        public string AreaMgerID { get; set; }
        public string AreaMgerName { get; set; }
        public string AreaMgerMobile { get; set; }

        public string RegionID { get; set; }
        public string RegionName { get; set; }
        public string RegionMgrID { get; set; }
        public string RegionMgrName { get; set; }
        public string RegionMgrMobile { get; set; }

        public string Month1 { get; set; }
        public Nullable<int> Month1PresUnit { get; set; }
        public Nullable<decimal> Month1UnitShare { get; set; }
        public Nullable<decimal> Month1PresValue { get; set; }
        public Nullable<decimal> Month1ValueShare { get; set; }

        public string Month2 { get; set; }
        public Nullable<int> Month2PresUnit { get; set; }
        public Nullable<decimal> Month2UnitShare { get; set; }
        public Nullable<decimal> Month2PresValue { get; set; }
        public Nullable<decimal> Month2ValueShare { get; set; }

        public string Month3 { get; set; }
        public Nullable<int> Month3PresUnit { get; set; }
        public Nullable<decimal> Month3UnitShare { get; set; }
        public Nullable<decimal> Month3PresValue { get; set; }
        public Nullable<decimal> Month3ValueShare { get; set; }
    }
}
