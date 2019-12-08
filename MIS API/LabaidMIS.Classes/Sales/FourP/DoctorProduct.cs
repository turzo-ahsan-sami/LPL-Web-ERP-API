using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LabaidMIS.Classes.Sales.FourP
{
    public class DoctorProduct
    {
        public Nullable<int> ProductID { get; set; }

        public string ProductName { get; set; }
        public Nullable<int> GenericID { get; set; }
        public string GenericName { get; set; }
        public string CompanyPrefix { get; set; }
        public Nullable<int> PresUnit { get; set; }

        public Nullable<decimal> PValue { get; set; }
        public string LPLBrand { get; set; }
        public string DoctorFourPID { get; set; }
        public string ChamberAddress { get; set; }

    }
}
