using LabaidMIS.Classes.Sales;
using System.Collections.Generic;

namespace LabaidMIS.Data.Repository.Sales
{
    public interface IRemittanceRepositories
    {
        List<DepositRemittanceCollection> getDepositRemittanceCollection();

        List<RemittanceConfirmationReport> getRemittanceApprovedList(string DateFrom, string DateTo);

        List<RemittanceConfirmationReport> getRemittancePendingList();

        bool updateConfirmation(RemittanceConfirmation remittance);
    }
}