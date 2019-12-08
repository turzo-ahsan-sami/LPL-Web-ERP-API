using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace WebERPAPI.DTO.InventoryNonProduction
{
    public class UserStoreNewDTO
    {
        public string EmployeeCode { get; set; }
        public int StoreID { get; set; }
        public Boolean IsActive { get; set; }
        public string CreatedByID { get; set; }
    }
}