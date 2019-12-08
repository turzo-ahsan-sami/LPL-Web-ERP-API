using System;
using System.Collections.Generic;
using System.Net.Http;
using System.Web.Http;
using System.Web.Script.Serialization;
using WebERPAPI.DTO.Accounts;
using WebERPAPI.DTO.Accounts.Expense;
using WebERPAPI.Data.Repository.Accounts;

namespace WebERPAPI.Controllers.Accounts
{
    [Authorize]
    public class AccountsExpenseController : ApiController
    {
        private AccountsExpenseRepositories repo = new AccountsExpenseRepositories();

        [HttpGet]
        [Route("~/api/account/expense/head/list")]
        public HttpResponseMessage getExpenseHead()
        {
            return MISResponse.Return(repo.getExpenseHead(), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/account/expense/head/edit")]
        public HttpResponseMessage saveAccountsExpenseHead([FromBody] AccountsExpenseHeadEntry expenseHeadEntry)
        {
            return MISResponse.Return(repo.saveAccountsExpenseHead(expenseHeadEntry), repo.error, Request);
        }

        [HttpPut]
        [Route("~/api/account/map/depot/head/{accountsheadid}/{depotheadid}")]
        public HttpResponseMessage mapDepotHeadWithAccounts(string accountsheadid, string depotheadid)
        {
            return MISResponse.Return(repo.mapDepotHeadWithAccounts(accountsheadid, depotheadid), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/account/expense/group/list")]
        public HttpResponseMessage getExpenseGroup()
        {
            return MISResponse.Return(repo.getExpenseGroup(), repo.error, Request);
        }

        [HttpPut]
        [Route("~/api/account/map/head/group/{accountsheadid}/{groupid}")]
        public HttpResponseMessage mapAccountsHeadGroup(string accountsheadid, string groupid)
        {
            return MISResponse.Return(repo.mapAccountsHeadGroup(accountsheadid, groupid), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/account/expense/{expensedate}")]
        public HttpResponseMessage getAccountsExpense(string expensedate)
        {
            return MISResponse.Return(repo.getAccountsExpense(expensedate), repo.error, Request);
        }

        [HttpPost]
        [Route("~/api/account/expense/details/save")]
        public HttpResponseMessage saveAccountsExpenseDetails([FromBody] AccountsExpenseData expense)
        {
            try
            {
                string jsonString = Library.JSONSerialize.DecodeBase64(expense.AccountsExpenseDetailData);
                JavaScriptSerializer ser = new JavaScriptSerializer();
                List<AccountsExpenseDetailEntry> logs = ser.Deserialize<List<AccountsExpenseDetailEntry>>(jsonString);

                // Saving new
                int NewExpenseID = repo.saveAccountsExpenseMaster(expense);

                if (NewExpenseID > 0)
                {
                    foreach (AccountsExpenseDetailEntry item in logs)
                    {
                        repo.saveAccountsExpenseDetails(item, NewExpenseID);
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