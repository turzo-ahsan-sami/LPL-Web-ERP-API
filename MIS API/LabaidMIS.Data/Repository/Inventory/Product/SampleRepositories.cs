using LabaidMIS.Classes.Inventory.Sample;
using LabaidMIS.Data.Models.PROCESSERVER;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;

namespace LabaidMIS.Data.Repository.Inventory.Product
{
    public class SampleRepositories
    {
        public Exception error = new Exception();

        public List<SampleDispatchQuantity> getSampleDispatchQuantity(int YearNo, int MonthNo)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var yearNo = new SqlParameter("@YearNo", YearNo);
                    var monthNo = new SqlParameter("@MonthNo", MonthNo);

                    return db.Database.SqlQuery<SampleDispatchQuantity>("getSampleDispatchQuantity @YearNo, @MonthNo", yearNo, monthNo).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<SampleAllocationQuantity> getSampleAllocationQuantity(string DateFrom, string DateTo)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var dateFrom = new SqlParameter("@DateFrom", DateFrom);
                    var dateTo = new SqlParameter("@DateTo", DateTo);

                    return db.Database.SqlQuery<SampleAllocationQuantity>("getSampleAllocationQuantity @DateFrom, @DateTo", dateFrom, dateTo).ToList();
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