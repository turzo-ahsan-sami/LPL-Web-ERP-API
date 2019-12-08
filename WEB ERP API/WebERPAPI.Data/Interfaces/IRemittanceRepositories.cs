using System.Collections.Generic;
using WebERPAPI.DTO.Sales;

namespace WebERPAPI.Data.Repository.Sales
{
    public interface IRemittanceRepositories
    {
        List<DepositRemittanceCollection> getDepositRemittanceCollection();

        List<RemittanceConfirmationReport> getRemittanceApprovedList(string DateFrom, string DateTo);

        List<RemittanceConfirmationReport> getRemittancePendingList();

        bool updateConfirmation(RemittanceConfirmation remittance);
    }
}