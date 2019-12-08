using System;
using System.Linq;
using WebERPAPI.DTO;
using WebERPAPI.Data.Models.MIS;

namespace WebERPAPI.Data.Repository
{
    public class UserActivitiesLogger
    {
        public Exception error = new Exception();

        public Boolean saveUserActivities(string ModuleName, ActivityData data)
        {
            try
            {
                using (MaintenanceEntities db = new MaintenanceEntities())
                {
                    User_Activities Activities = new User_Activities();

                    Activities.EmployeeID = data.EmployeeCode;
                    //Activities.ActivityDescription = ActivityDescription;

                    Activities.ModuleID = getUserActivityModuleID(ModuleName);
                    Activities.ModuleCode = data.ModuleCode;

                    Activities.MaterialCode = data.MaterialCode;
                    Activities.ProductCode = data.ProductCode;
                    Activities.SupplierCode = data.SupplierCode;

                    Activities.URL = data.URL;

                    Activities.CreatedOn = DateTime.Now;

                    db.User_Activities.Add(Activities);
                    db.SaveChanges();

                    return true;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        private int getUserActivityModuleID(string ModuleName)
        {
            try
            {
                using (MaintenanceEntities db = new MaintenanceEntities())
                {
                    return db.User_Activities_Modules.FirstOrDefault(m => m.ModuleName == ModuleName).ID;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return 1;
            }
        }
    }
}