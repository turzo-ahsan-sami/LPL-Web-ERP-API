using System.Collections.Generic;
using WebERPAPI.Data.Models.PROCESSERVER;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Inventory.ComparativeStudyNP;
using WebERPAPI.DTO.Inventory.PurchaseOrdersNP;

namespace WebERPAPI.BusinessLogic.Interfaces
{
    public interface IPurchaseOrderNP
    {
        List<ComparativeStudySuppliersNP> getComparativeStudySuppliersNP(string EmployeeCode);

        List<ComparativeStudyForPurchaseNP> getComparativeStudyForPurchaseNP(int MainGroupID, string SupplierCode);

        Inventory_Purchase_Orders savePurchaseOrder(PurchaseOrderNPNew PurchaseOrder);

        Inventory_Purchase_Orders updatePurchaseOrder(PurchaseOrderNPNew PurchaseOrder);

        Inventory_Purchase_Orders updatePurchaseOrderStatus(CommonDataEntryClass POData);

        List<ComparativeStudyItemsForPurchaseOrderNP> getComparativeStudyItemsForPurchaseOrder(int CSID, string SupplierCode);

        List<PurchaseOrdersNPToVerifyDTO> getPurchaseOrderToVerify();

        object getPurchaseOrderReport(string POCode, int POID);

        List<PurchaseOrderNPDTO> getPurchaseOrderStatusReport(int MainGroupID, string DateFrom, string DateTo, string SearchText);
    }
}