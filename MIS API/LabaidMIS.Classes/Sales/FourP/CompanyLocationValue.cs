using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LabaidMIS.Classes.Sales.FourP
{
    public class CompanyLocationReport
    {
        public string LocationID { get; set; }
        public string LocationName { get; set; }

        public CompanyLocationValue Company1 { get; set; }
        public CompanyLocationValue Company2 { get; set; }
        public CompanyLocationValue Company3 { get; set; }
        public CompanyLocationValue Company4 { get; set; }
        public CompanyLocationValue Company5 { get; set; }
        public CompanyLocationValue Company6 { get; set; }
        public CompanyLocationValue Company7 { get; set; }
        public CompanyLocationValue Company8 { get; set; }
        public CompanyLocationValue Company9 { get; set; }
        public CompanyLocationValue Company10 { get; set; }
        public CompanyLocationValue Company11 { get; set; }
    }

    public class CompanyLocationValue
    {
        public Nullable<int> CompanyID { get; set; }
        public string CompanyName { get; set; }

        public Nullable<decimal> UnitShare { get; set; }

    }


}
