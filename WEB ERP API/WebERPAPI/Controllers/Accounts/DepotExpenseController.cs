using System;
using System.Collections.Generic;
using System.Net.Http;
using System.Web.Http;
using System.Web.Script.Serialization;
using WebERPAPI.DTO.Accounts;
using WebERPAPI.Data.Repository.Accounts;

namespace WebERPAPI.Controllers.Accounts
{
    [Authorize]
    public class DepotExpenseController : ApiController
    {
        private DepotExpenseRepositories repo = new DepotExpenseRepositories();

        [HttpGet]
        [Route("~/api/account/depot/expense/head/list")]
        public HttpResponseMessage getExpenseHead()
        {
            return MISResponse.Return(repo.getExpenseHead(), repo.error, Request);
        }

        [HttpPut]
        [Route("~/api/account/depot/expense/head/edit/")]
        public HttpResponseMessage editDepotExpenseHead([FromBody] DepotExpenseHeadEntry head)
        {
            return MISResponse.Return(repo.editDepotExpenseHead(head), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/account/depot/expense/details/{depoid}/{expensedate}")]
        public HttpResponseMessage getExpenseDetails(string depoid, string expensedate)
        {
            return MISResponse.Return(repo.getExpenseDetails(depoid, expensedate), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/account/depot/last/expense/details/{depoid}")]
        public HttpResponseMessage getExpenseDetails(string depoid)
        {
            return MISResponse.Return(repo.getExpenseDetails(depoid, ""), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/account/depot/new/expense/entry/{depoid}")]
        public HttpResponseMessage getNewExpenseEntry(string depoid)
        {
            return MISResponse.Return(repo.getNewExpenseEntry(depoid), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/account/depot/expense/summary/{depoid}/{fromdate}/{todate}")]
        public HttpResponseMessage getExpenseSummary(string depoid, string fromdate, string todate)
        {
            return MISResponse.Return(repo.getExpenseSummary(depoid, fromdate, todate), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/account/all/depot/expense/summary/{fromdate}/{todate}")]
        public HttpResponseMessage getAllDepotExpenseSummary(string fromdate, string todate)
        {
            return MISResponse.Return(repo.getExpenseSummary("ALL", fromdate, todate), repo.error, Request);
        }

        [HttpDelete]
        [Route("~/api/account/depot/expense/details/inactive/{expensedetailid}/{addedby}")]
        public HttpResponseMessage setExpenseDetailsInactive(string expensedetailid, string addedby)
        {
            return MISResponse.Return(repo.setExpenseDetailsInactive(expensedetailid, addedby), repo.error, Request);
        }

        [HttpPut]
        [Route("~/api/account/depot/expense/lock/change/{expenseid}/{islocked}/{lockchangedby}")]
        public HttpResponseMessage changeExpenseMasterLock(string expenseid, string islocked, string lockchangedby)
        {
            return MISResponse.Return(repo.changeExpenseMasterLock(expenseid, islocked, lockchangedby), repo.error, Request);
        }

        [HttpPost]
        [Route("~/api/account/depot/expense/details/save")]
        public HttpResponseMessage saveDepotExpenseDetails([FromBody] DepotExpenseData expense)
        {
            try
            {
                string jsonString = Library.JSONSerialize.DecodeBase64(expense.ExpenseDetailsData);
                JavaScriptSerializer ser = new JavaScriptSerializer();
                List<DepotExpenseDetailEntry> logs = ser.Deserialize<List<DepotExpenseDetailEntry>>(jsonString);

                // Saving new
                int NewExpenseID = repo.saveDepotExpenseMaster(expense);

                if (NewExpenseID > 0)
                {
                    foreach (DepotExpenseDetailEntry item in logs)
                    {
                        if (!repo.saveDepotExpenseDetails(item, NewExpenseID))
                        {
                            repo.inActiveDepotExpenseMaster(NewExpenseID);
                            return MISResponse.Return(false, repo.error, Request, "Expense Detail Save Failure, Deleting Expense Master");
                        }
                    }

                    return MISResponse.Return(true, repo.error, Request, "Successfully saved");
                }
                else
                {
                    return MISResponse.Return(false, repo.error, Request, "Expense Master Saving Failure");
                }
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }
    }
}