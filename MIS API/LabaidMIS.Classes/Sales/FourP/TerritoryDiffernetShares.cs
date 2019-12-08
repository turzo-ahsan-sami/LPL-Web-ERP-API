using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LabaidMIS.Classes.Sales.FourP
{
    public class TerritoryWiseCompanyMonthShare
    {
        public Nullable<int> CompanyID { get; set; }
        public string CompanyName { get; set; }

        public Nullable<int> Month1PresUnit { get; set; }
        public Nullable<decimal> Month1UnitShare { get; set; }
        public Nullable<decimal> Month1PresValue { get; set; }
        public Nullable<decimal> Month1ValueShare { get; set; }

        public Nullable<int> Month2PresUnit { get; set; }
        public Nullable<decimal> Month2UnitShare { get; set; }
        public Nullable<decimal> Month2PresValue { get; set; }
        public Nullable<decimal> Month2ValueShare { get; set; }

        public Nullable<int> Month3PresUnit { get; set; }
        public Nullable<decimal> Month3UnitShare { get; set; }
        public Nullable<decimal> Month3PresValue { get; set; }
        public Nullable<decimal> Month3ValueShare { get; set; }
        public Nullable<Boolean> IsLabaid { get; set; }
    }

    public class TerritoryWiseGenericMonthShare
    {
        public Nullable<int> GenericID { get; set; }
        public string GenericName { get; set; }

        public Nullable<int> Month1PresUnit { get; set; }
        public Nullable<decimal> Month1UnitShare { get; set; }
        public Nullable<decimal> Month1PresValue { get; set; }
        public Nullable<decimal> Month1ValueShare { get; set; }

        public Nullable<int> Month2PresUnit { get; set; }
        public Nullable<decimal> Month2UnitShare { get; set; }
        public Nullable<decimal> Month2PresValue { get; set; }
        public Nullable<decimal> Month2ValueShare { get; set; }

        public Nullable<int> Month3PresUnit { get; set; }
        public Nullable<decimal> Month3UnitShare { get; set; }
        public Nullable<decimal> Month3PresValue { get; set; }
        public Nullable<decimal> Month3ValueShare { get; set; }
        public Nullable<Boolean> IsLabaid { get; set; }
    }

    public class TerritoryWiseSKUMonthShare
    {
        public Nullable<int> ProductID { get; set; }
        public string ProductName { get; set; }

        public Nullable<int> Month1PresUnit { get; set; }
        public Nullable<decimal> Month1UnitShare { get; set; }
        public Nullable<decimal> Month1PresValue { get; set; }
        public Nullable<decimal> Month1ValueShare { get; set; }

        public Nullable<int> Month2PresUnit { get; set; }
        public Nullable<decimal> Month2UnitShare { get; set; }
        public Nullable<decimal> Month2PresValue { get; set; }
        public Nullable<decimal> Month2ValueShare { get; set; }

        public Nullable<int> Month3PresUnit { get; set; }
        public Nullable<decimal> Month3UnitShare { get; set; }
        public Nullable<decimal> Month3PresValue { get; set; }
        public Nullable<decimal> Month3ValueShare { get; set; }
        public Nullable<Boolean> IsLabaid { get; set; }
    }
}
