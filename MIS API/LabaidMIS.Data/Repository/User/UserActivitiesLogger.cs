using LabaidMIS.Classes;
using LabaidMIS.Data.Models.MIS;
using System;

namespace LabaidMIS.Data.Repository
{
    public class UserActivitiesLogger
    {
        public Exception error = new Exception();

        public Boolean saveUserActivities(string ActivityDescription, ActivityData data)
        {
            try
            {
                using (MaintenanceEntities db = new MaintenanceEntities())
                {
                    User_Activities Activities = new User_Activities();

                    Activities.EmployeeID = data.EmployeeCode;
                    Activities.ActivityDescription = ActivityDescription;
                    Activities.ModuleID = 1;
                    Activities.ModuleCode = data.ModuleCode;

                    Activities.MaterialCode = data.MaterialCode;
                    Activities.ProductCode = data.ProductCode;
                    Activities.SupplierCode = data.SupplierCode;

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
    }
}