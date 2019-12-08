using LabaidMIS.Classes.Sales;
using LabaidMIS.Data.Models.PROCESSERVER;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;

namespace LabaidMIS.Data.Repository.Sales
{
    public class RemittanceRepositories : IRemittanceRepositories
    {
        public Exception error = new Exception();

        public List<RemittanceConfirmationReport> getRemittancePendingList()
        {
            try
            {
                using (SDEntities db = new SDEntities())
                {
                    return db.Database.SqlQuery<RemittanceConfirmationReport>("getRemittancePendingList").ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<RemittanceConfirmationReport> getRemittanceApprovedList(string DateFrom, string DateTo)
        {
            try
            {
                var dateFrom = new SqlParameter("@DateFrom", DateFrom);
                var dateTo = new SqlParameter("@DateTo", DateTo);

                using (SDEntities db = new SDEntities())
                {
                    return db.Database.SqlQuery<RemittanceConfirmationReport>("getRemittanceApprovedList @DateFrom, @DateTo", dateFrom, dateTo).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean updateConfirmation(RemittanceConfirmation remittance)
        {
            try
            {
                if (string.IsNullOrEmpty(remittance.ConfirmationRemarks)) remittance.ConfirmationRemarks = "";

                var depositID = new SqlParameter("@DepositID", remittance.DepositID);
                var serialNumber = new SqlParameter("@SerialNumber", remittance.SerialNumber);
                var depositSlipNumber = new SqlParameter("@DepositSlipNumber", remittance.DepositSlipNumber);
                var employeeID = new SqlParameter("@EmployeeID", remittance.EmployeeID);
                var confirmationRemarks = new SqlParameter("@ConfirmationRemarks", remittance.ConfirmationRemarks);
                var voucherDate = new SqlParameter("@VoucherDate", Convert.ToDateTime(remittance.VoucherDate));

                using (SDEntities db = new SDEntities())
                {
                    db.Database.ExecuteSqlCommand("updateRemittanceConfirmation  @DepositID, @SerialNumber, @DepositSlipNumber, @EmployeeID, @ConfirmationRemarks, @VoucherDate", depositID, serialNumber, depositSlipNumber, employeeID, confirmationRemarks, voucherDate);
                }

                return true;
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public List<DepositRemittanceCollection> getDepositRemittanceCollection()
        {
            try
            {
                using (SDEntities db = new SDEntities())
                {
                    return db.Database.SqlQuery<DepositRemittanceCollection>("getDepositRemittanceCollection").ToList();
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