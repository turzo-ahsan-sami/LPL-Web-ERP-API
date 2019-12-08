using System.Collections.Generic;
using WebERPAPI.DTO.Accounts;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.DTO.Inventory.Requisitions;
using WebERPAPI.Data.Models.PROCESSERVER;

namespace WebERPAPI.Data.Repository.Inventory
{
    public interface IBillMasterRepositories
    {
        List<AdvanceRequisition> getAdvanceRequisition(string BillGroupName, int IsReceivedFromAccounts);

        List<AdvanceRequisition> getAdvanceRequisitionApproval(string BillGroupName, int IsReceivedFromAccounts);

        List<BankInfo> getBankList();

        List<BillDetails> getBillDetails(string BillId);

        List<Bill_GroupType> getBillGroupList();

        List<MasterBillPaymentDetailsReport> getBillPaymentDetailsList(string BillId);

        List<Bill_PaymentType> getBillPaymentTypeList();

        List<MasterBill> getBills(string SupplierID, bool BillStatus = false, string DateFrom = "", string DateTo = "", string BillCode = "0");

        List<PurchageOrderPending> getPurchageOrderPendingList(string BillGroupType);

        List<RequisitionPOGRNSummary> getRequisitionPOGRNSummaryList();

        List<ServiceBillDetails> getServiceBillDetails(string BillId);

        List<MasterBill> getSettledBills(string SupplierCode, string DateFrom, string DateTo);

        List<SupplierAdvanceRequisitionHistory> getSupplierAdvancePaymentHistory(string BillGroupName, string SupplierID);

        List<SupplierMasterBills> getSupplierBills(string SupplierCode, bool BillStatus = false, string DateFrom = "", string DateTo = "");

        bool receieveAccountBill(ReceiveBill rbill);

        bool saveBillPaymentAdvance(BillPaymentAdvance billpaymentadvance);

        bool saveBillPaymentAdvanceApproval(AdvanceRequisitionApproval Approval);

        bool savePaymentDetails(BillPaymentDetails payment);

        bool setBillSettle(SettleBill bill);
    }
}