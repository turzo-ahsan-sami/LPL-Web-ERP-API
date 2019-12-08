using System;
using System.Collections.Generic;
using System.Net;
using System.Net.Http;
using System.Web.Http;
using System.Web.Script.Serialization;
using WebERPAPI.BusinessLogic.Accounts;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Accounts;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.Data.Repository.Inventory;

namespace WebERPAPI.Controllers.Inventory
{
    [Authorize]
    public class BillMasterController : ApiController
    {
        private BillMasterRepositories repo = new BillMasterRepositories();
        private BillService service = new BillService();

        [HttpGet]
        [Route("~/api/inventory/account/bill/pending/{suppliercode}")]
        public HttpResponseMessage getAccountBillPending(string suppliercode)
        {
            return MISResponse.Return(repo.getBills(suppliercode, false), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/account/bill/supplier/{ispendingbill}")]
        public HttpResponseMessage getBillSuppliers(int ispendingbill)
        {
            return MISResponse.Return(repo.getBillSuppliers(ispendingbill), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/account/bill/received/{suppliercode}/{datefrom}/{dateto}")]
        public HttpResponseMessage getAccountBillReceived(string suppliercode, string datefrom, string dateto)
        {
            return MISResponse.Return(repo.getBills(suppliercode, true, datefrom, dateto), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/account/bill/not/settled/{suppliercode}/{datefrom}/{dateto}")]
        public HttpResponseMessage getBillsNotSettled(string suppliercode, string datefrom, string dateto)
        {
            return MISResponse.Return(repo.getBillsNotSettled(suppliercode, datefrom, dateto), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/account/bill/settled/{suppliercode}/{datefrom}/{dateto}")]
        public HttpResponseMessage getAccountSettledBill(string suppliercode, string datefrom, string dateto)
        {
            return MISResponse.Return(repo.getSettledBills(suppliercode, datefrom, dateto), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/account/bill/details/{billid}/{billgroup}")]
        public HttpResponseMessage getAccountBillDetails(string billid, int billgroup)
        {
            try
            {
                //Promotional Material
                if (billgroup == 0) return MISResponse.Return(repo.getBillDetails(billid), repo.error, Request);
                // Service
                else return MISResponse.Return(repo.getServiceBillDetails(billid), repo.error, Request);
            }
            catch (Exception ex) { return MISResponse.Error(ex, Request); }
        }

        [HttpPost]
        [Route("~/api/inventory/account/bill/receive")]
        public HttpResponseMessage getAccountBillDetails([FromBody] ReceiveBill bill)
        {
            return MISResponse.Return(repo.receieveAccountBill(bill), repo.error, Request, "Successfully received");
        }

        [HttpPost]
        [Route("~/api/inventory/account/bill/settle")]
        public HttpResponseMessage setBillSettle([FromBody] SettleBill bill)
        {
            return MISResponse.Return(repo.setBillSettle(bill), repo.error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/account/bill/payment/save")]
        public HttpResponseMessage savePaymentDetails([FromBody] BillPaymentDetails payment)
        {
            return MISResponse.Return(repo.savePaymentDetails(payment), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/account/bill/payment/type/list")]
        public HttpResponseMessage getBillPaymentTypeList()
        {
            return MISResponse.Return(repo.getBillPaymentTypeList(), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/bank/list")]
        public HttpResponseMessage getBankInfoList()
        {
            return MISResponse.Return(repo.getBankList(), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/bill/payment/details/{billid}")]
        public HttpResponseMessage getBillPaymentDetailsList(string billid)
        {
            return MISResponse.Return(repo.getBillPaymentDetailsList(billid), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/bill/group/list")]
        public HttpResponseMessage List()
        {
            return MISResponse.Return(repo.getBillGroupList(), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/purchase/order/list/for/advance/requisition/{billgroupname}")]
        public HttpResponseMessage getPurchageOrderPendingList(string billgroupname)
        {
            return MISResponse.Return(repo.getPurchageOrderPendingList(billgroupname), repo.error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/bill/payment/advance/save")]
        public HttpResponseMessage saveBillPaymentAdvance([FromBody] BillPaymentAdvance Advance)
        {
            return MISResponse.Return(repo.saveBillPaymentAdvance(Advance), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/bill/advance/requisition/{billgroupname}/{status}")]
        public HttpResponseMessage getAdvancePaymentPendingList(string billgroupname, int status)
        {
            return MISResponse.Return(repo.getAdvanceRequisition(billgroupname, status), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/supplier/payment/advance/history/{billgroupname}/{supplierid}")]
        public HttpResponseMessage getSupplierAdvancePaymentList(string billgroupname, string supplierid)
        {
            return MISResponse.Return(repo.getSupplierAdvancePaymentHistory(billgroupname, supplierid), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/advance/requisition/approval/{billgroupname}/{status}")]
        public HttpResponseMessage getAdvanceRequisitionApproval(string billgroupname, int status)
        {
            return MISResponse.Return(repo.getAdvanceRequisitionApproval(billgroupname, status), repo.error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/bill/advance/requisition/approve")]
        public HttpResponseMessage saveBillPaymentAdvance([FromBody] AdvanceRequisitionApproval approval)
        {
            return MISResponse.Return(repo.saveBillPaymentAdvanceApproval(approval), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/requisition/po/grn/summary")]
        public HttpResponseMessage getRequisitionPOGRNSummaryList()
        {
            return MISResponse.Return(repo.getRequisitionPOGRNSummaryList(), repo.error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/bill/review/save")]
        public HttpResponseMessage saveBillReview([FromBody] BillReviewNew newBill)
        {
            return MISResponse.Return(repo.saveBillReview(newBill), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/bill/review/{IsAccountsApproved}")]
        public HttpResponseMessage getBillReview(int IsAccountsApproved)
        {
            return MISResponse.Return(repo.getBillReview(IsAccountsApproved), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/account/bill/details/for/review/{billid}/{billgroup}")]
        public HttpResponseMessage getBillDetailsForReview(string billid, int billgroup)
        {
            try
            {
                SupplierRepositories sRepo = new SupplierRepositories();

                var bill = repo.getBill(billid);

                var TDS = sRepo.getSupplierTDSList(bill.SupplierID, bill.BillGroup);
                decimal LastFinancialAmount = sRepo.getSupplierFinancialYearBillTotal(bill.SupplierID, 1);
                decimal CurrentFinancialAmount = sRepo.getSupplierFinancialYearBillTotal(bill.SupplierID, 0);

                //Promotional Material
                if (billgroup == 0)
                {
                    var result = repo.getBillDetails(billid);

                    if (result != null) return Request.CreateResponse(HttpStatusCode.OK, new { result, TDS, LastFinancialAmount, CurrentFinancialAmount });
                    else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
                }
                // Service
                else
                {
                    var result = repo.getServiceBillDetails(billid);
                    if (result != null) return Request.CreateResponse(HttpStatusCode.OK, new { result, TDS, LastFinancialAmount, CurrentFinancialAmount });
                    else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
                }
            }
            catch (Exception ex) { return MISResponse.Error(ex, Request); }
        }

        [HttpPost]
        [Route("~/api/inventory/bill/review/verify")]
        public HttpResponseMessage saveBillVerify([FromBody] BillVerify billVerify)
        {
            return MISResponse.Return(repo.saveBillVerify(billVerify), repo.error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/bill/approval")]
        public HttpResponseMessage saveBillApproval([FromBody] BillVerify billVerify)
        {
            return MISResponse.Return(repo.saveBillApproval(billVerify), repo.error, Request);
        }

        [HttpPut]
        [Route("~/api/accounts/bill/review/verify/rollback")]
        public HttpResponseMessage rollBackBillVerify([FromBody] CommonDataEntryClass billVerify)
        {
            return MISResponse.Return(repo.rollBackBillVerify(billVerify), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/bill/review/print/{billid}")]
        public HttpResponseMessage getBillReviewPrint(string billid)
        {
            return MISResponse.Return(repo.getBillReviewSummary(billid), repo.error, Request);
        }

        [HttpDelete]
        [Route("~/api/inventory/bill/review/rollback/{billid}")]
        public HttpResponseMessage getBillReviewRollback(string billid)
        {
            return MISResponse.Return(repo.getBillReviewRollback(billid), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/bill/amount/details/{billid}")]
        public HttpResponseMessage getBillAmountDetails(string billid)
        {
            return MISResponse.Return(repo.getBillAmountDetails(billid), repo.error, Request);
        }

        [HttpPost]
        [Route("~/api/accounts/bill/save")]
        public HttpResponseMessage saveBill([FromBody] BillNew bill)
        {
            try
            {
                string jsonString = Library.JSONSerialize.DecodeBase64(bill.Data);
                JavaScriptSerializer ser = new JavaScriptSerializer();
                List<BillNewDetails> logs = ser.Deserialize<List<BillNewDetails>>(jsonString);

                return MISResponse.Return(repo.saveBillNew(bill, logs), repo.error, Request, "Successfully saved");
            }
            catch (Exception ex) { return MISResponse.Error(ex, Request); }
        }

        [HttpGet]
        [Route("~/api/inventory/bill/report/{billcode}")]
        public HttpResponseMessage getBillReport(string billcode)
        {
            return MISResponse.Return(repo.getBillReport(billcode), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/account/currency/list")]
        public HttpResponseMessage getCurrencies()
        {
            return MISResponse.Return(repo.getCurrencies(), repo.error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/account/bill/send/for/correction")]
        public HttpResponseMessage sendForCorrection([FromBody] CommonDataEntryClass BillDetails)
        {
            return MISResponse.Return(repo.sendForCorrection(BillDetails), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/accounts/bill/by/user/{employeeid}/{supplierid}")]
        public HttpResponseMessage getBillsByUser(string employeeid, string supplierid)
        {
            return MISResponse.Return(service.getBillsByUser(employeeid, supplierid), repo.error, Request);
        }
    }
}