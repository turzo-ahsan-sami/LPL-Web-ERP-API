using LabaidMIS.Data.Classes.IT;
using LabaidMIS.Data.Models.PROCESSERVER;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LabaidMIS.Data.Repository.Maintenance
{
    public class DBMaintenanceRepositories
    {
        public Exception error = new Exception();

        public List<CustomSalesAndCollection> getCustomSalesAndCollectionData(string FromDate, string ToDate)
        {
            try
            {
                using (DBMaintenanceEntities db = new DBMaintenanceEntities())
                {
                    var fromDate = new SqlParameter("@FromDate", FromDate);
                    var toDate = new SqlParameter("@Todate", ToDate);

                    return db.Database.SqlQuery<CustomSalesAndCollection>("getCustomSalesAndCollection @FromDate,@Todate", fromDate, toDate).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }
    }
}
