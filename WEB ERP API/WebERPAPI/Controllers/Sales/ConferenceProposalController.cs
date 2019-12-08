using System.Net.Http;
using System.Web.Http;
using WebERPAPI.DTO.Sales.ConferenceProposal;
using WebERPAPI.Data.Models.PROCESSERVER;
using WebERPAPI.Data.Repository.Sales;

namespace WebERPAPI.Controllers.Sales
{
    public class ConferenceProposalController : ApiController
    {
        private ConferenceProposalRepositories repo = new ConferenceProposalRepositories();

        [HttpPost]
        [Route("~/api/sales/conference/proposal/save")]
        public HttpResponseMessage saveConferenceProposal([FromBody] Conference_Proposal Proposal)
        {
            return MISResponse.Return(repo.saveConferenceProposal(Proposal), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/conference/proposal/list/{employeeid}/{approvalstatus}")]
        public HttpResponseMessage getConferenceProposal(string employeeid, int approvalstatus)
        {
            return MISResponse.Return(repo.getConferenceProposal("0", employeeid, approvalstatus), repo.error, Request);
        }

        [HttpDelete]
        [Route("~/api/sales/conference/proposal/delete/{pccode}/{employeeid}")]
        public HttpResponseMessage deleteConferenceProposal(string pccode, string employeeid)
        {
            return MISResponse.Return(repo.deleteConferenceProposal(pccode, employeeid), repo.error, Request);
        }

        [HttpPost]
        [Route("~/api/sales/conference/proposal/approve")]
        public HttpResponseMessage approveConferenceProposal([FromBody] ConferenceProposalApproval Proposal)
        {
            return MISResponse.Return(repo.approveConferenceProposal(Proposal), repo.error, Request);
        }
    }
}