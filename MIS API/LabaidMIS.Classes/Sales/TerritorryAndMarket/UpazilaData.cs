using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LabaidMIS.Classes.Sales.TerritorryAndMarket
{
    public class UpazilaData
    {
        public int ID { get; set; }
        public Nullable<int> DistrictID { get; set; }
        public string UpazilaName { get; set; }
        public string NameInBangla { get; set; }
        public Nullable<bool> IsActive { get; set; }
        public Nullable<System.DateTime> CreatedOn { get; set; }
        public string CreatedByID { get; set; }

        public string EmployeeID { get; set; }
    }
}
