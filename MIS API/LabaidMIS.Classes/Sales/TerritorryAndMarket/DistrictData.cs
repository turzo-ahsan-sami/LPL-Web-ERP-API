using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LabaidMIS.Classes.Sales.TerritorryAndMarket
{
    public class DistrictData
    {
        public int ID { get; set; }
        public Nullable<int> DivisionID { get; set; }
        public string DistictCode { get; set; }
        public string DistrictName { get; set; }
        public string NameInBangla { get; set; }
        public Nullable<decimal> Latitude { get; set; }
        public Nullable<decimal> Longitude { get; set; }
        public string Websites { get; set; }
        public Nullable<bool> IsActive { get; set; }
        public Nullable<System.DateTime> CreatedOn { get; set; }
        public string CreatedByID { get; set; }

        public string EmployeeID { get; set; }
    }
}
