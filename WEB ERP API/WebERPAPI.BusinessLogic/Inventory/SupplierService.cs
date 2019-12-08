using System.Collections.Generic;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.Data;
using WebERPAPI.Data.Repository.Inventory;

namespace WebERPAPI.BusinessLogic.Inventory
{
    public class SupplierService : LogRepositories
    {
        private SupplierRepositories repo = new SupplierRepositories();

        public List<PurchaseOrderSupplier> getPurchaseOrderSupplier(string SupplierType)
        {
            return repo.getPurchaseOrderSupplier(SupplierType);
        }
    }
}