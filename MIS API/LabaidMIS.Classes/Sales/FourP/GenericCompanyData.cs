using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LabaidMIS.Classes.Sales.FourP
{

    public class GenericCompanyReport
    {
        public Nullable<int> GenericID { get; set; }
        public string GenericName { get; set; }
        public Nullable<int> GenericUnitBase { get; set; }
        public Nullable<decimal> GenericUnitShare { get; set; }
        public Nullable<decimal> GenericValueShare { get; set; }

        public Nullable<Boolean> IsLabaid { get; set; }

        public GenericCompanyValue Company0 { get; set; }
        public GenericCompanyValue Company1 { get; set; }
        public GenericCompanyValue Company2 { get; set; }
        public GenericCompanyValue Company3 { get; set; }
        public GenericCompanyValue Company4 { get; set; }
        public GenericCompanyValue Company5 { get; set; }
        public GenericCompanyValue Company6 { get; set; }
        public GenericCompanyValue Company7 { get; set; }
        public GenericCompanyValue Company8 { get; set; }
        public GenericCompanyValue Company9 { get; set; }
        public GenericCompanyValue Company10 { get; set; }
        public GenericCompanyValue Company11 { get; set; }
        public GenericCompanyValue Company12 { get; set; }
    }

    public class GenericCompanyValue
    {
        public Nullable<int> CompanyID { get; set; }
        public string CompanyName { get; set; }

        public Nullable<int> Rank { get; set; }
        public Nullable<decimal> SharePercentage { get; set; }
    }


    public class GenericCompanyData
    {
        public Nullable<int> GenericID { get; set; }

        public string GenericName { get; set; }
        public Nullable<int> GenericUnitBase { get; set; }
        public Nullable<decimal> GenericUnitShare { get; set; }
        public Nullable<decimal> GenericValueShare { get; set; }
        public Nullable<Boolean> IsLabaid { get; set; }

        public Nullable<int> CompanyID { get; set; }
        public string CompanyName { get; set; }
        public string CompanyPrefix { get; set; }
        public Nullable<int> PresUnit { get; set; }
        public Nullable<decimal> PresUnitShare { get; set; }

        public Nullable<int> UnitRank { get; set; }

    }
}
