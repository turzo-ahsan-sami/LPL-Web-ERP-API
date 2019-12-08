using WebERPAPI.Data;
using WebERPAPI.Data.Repository.Inventory;

namespace WebERPAPI.BusinessLogic.Inventory.Material
{
    public class MaterialGRN : LogRepositories
    {
        private GRNRepositories repo = new GRNRepositories();

        //public List<PurchaseOrderSupplier> getPurchaseOrderSupplier(string SupplierType)
        //{
        //    return repo.getPurchaseOrderSupplier(SupplierType);
        //}
    }
}