using System.Collections.Generic;
using WebERPAPI.Data.Models.PROCESSERVER;
using WebERPAPI.DTO.InventoryNonProduction;

namespace WebERPAPI.BusinessLogic.Interfaces
{
    public interface IGRNAndStockNP
    {
        Inventory_GRN saveGRN(GRNNewDTO PurchaseOrder);

        Inventory_UserStores saveUserStore(UserStoreNewDTO UserStore);

        List<UserStoresDTO> getUserStores(string EmployeeCode, int ShowAll);

        List<GRNPendingNP> getGRNPending();

        object getGRNReport(string GRNCode, int GRNID);

        List<GRNStatusReportNPDTO> getGRNStatusReportNP(string SupplierCode, string DateFrom, string DateTo);

        List<PurchaseOrderGRNsNPDTO> getPurchaseOrderGRNList(string POCode, int POID);
    }
}