using System.Net.Http;
using System.Web.Http;
using WebERPAPI.DTO;
using WebERPAPI.Data.Repository.Accounts;

namespace WebERPAPI.Controllers.Accounts
{
    [Authorize]
    public class JournalVoucherController : ApiController
    {
        private JournalVoucherRepositories repo = new JournalVoucherRepositories();

        [HttpGet]
        [Route("~/api/accounts/journal/voucher/report/{vouchercode}")]
        public HttpResponseMessage getJournalVoucher(string vouchercode)
        {
            return MISResponse.Return(repo.getJournalVoucherReport(vouchercode), repo.error, Request);
        }

        [HttpPost]
        [Route("~/api/accounts/journal/voucher/create")]
        public HttpResponseMessage createJournalVoucher([FromBody] CommonDataEntryClass Data)
        {
            return MISResponse.Return(repo.createJournalVoucher(Data), repo.error, Request);
        }
    }
}