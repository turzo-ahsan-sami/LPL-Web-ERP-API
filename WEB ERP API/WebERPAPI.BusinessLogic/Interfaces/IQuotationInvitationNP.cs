using System.Collections.Generic;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Inventory.Procurement;
using WebERPAPI.DTO.Inventory.Procurement.Quotation;
using WebERPAPI.Data.Models.PROCESSERVER;

namespace WebERPAPI.BusinessLogic.Interfaces
{
    public interface IQuotationNP
    {
        List<InventoryTypes> getUserInventoryTypeList(string EmployeeID);

        List<UserMainGroup> getUserMainGroupList(string EmployeeID, int InventoryTypeID);

        List<RequisitionNPPending> getRequisitionNPPending(int MainGroupID);

        List<RequisitionSuppliersNP> getRequisitionSuppliersNP(int RequisitionID);

        object getQuotationNew(int RequisitionID);

        Inventory_Quotation_Invitations inviteQuotation(CommonDataEntryClass Quotation);

        Inventory_Quotation_Invitations cancelQuotation(CommonDataEntryClass Quotation);

        Inventory_Quotation_Invitations getActiveExistingQuotation(int RequisitionID);

        List<QuotationsNonProduction> getQuotationsNonProduction(int MainGroupID, int ActionGroupID);

        object getQuotationsDetailsNP(int QuotationID, string QuotationCode);

        List<Bill_PaymentType> getBillPaymentTypes();

        Inventory_Quotation_Received receiveQuotation(CommonDataEntryClass Quotation);
    }
}