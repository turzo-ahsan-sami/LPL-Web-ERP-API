using LabaidMIS.Classes.Inventory;
using LabaidMIS.Data.Models.PROCESSERVER;
using System.Collections.Generic;

namespace LabaidMIS.Data.Repository.Inventory
{
    public interface ISupplierRepositories
    {
        Supplier getSupplierDetails(string SupplierID);

        List<SupplierPurchaseHistory> getSupplierPurchaseHistory(string SupplierID, string MaterialCode);
    }
}