using System;
using System.Collections.Generic;
using WebERPAPI.DTO.Accounts;
using WebERPAPI.Data;
using WebERPAPI.Data.Models.PROCESSERVER;
using WebERPAPI.Data.Repository.Inventory;

namespace WebERPAPI.BusinessLogic.Accounts
{
    public class BillService : LogRepositories
    {
        private BillMasterRepositories repo = new BillMasterRepositories();

        public List<BillsByUser> getBillsByUser(string EmployeeID, string SupplierID)
        {
            return repo.getBillsByUser(EmployeeID, SupplierID);
        }

        public List<Bill_PaymentType> getBillPaymentTypes()
        {
            try
            {
                return repo.getBillPaymentTypes();
            }
            catch (Exception ex)
            {
                Error = ex;
                return null;
            }
        }
    }
}