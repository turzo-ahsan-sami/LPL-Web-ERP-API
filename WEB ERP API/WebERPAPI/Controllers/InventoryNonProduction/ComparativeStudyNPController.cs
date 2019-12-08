using System.Net.Http;
using System.Web.Http;
using WebERPAPI.BusinessLogic.InventoryNonProduction;
using WebERPAPI.DTO;

namespace WebERPAPI.Controllers.InventoryNonProduction
{
    [Authorize]
    public class ComparativeStudyNPController : ApiController
    {
        private ComparativeStudyNP service = new ComparativeStudyNP();

        [HttpPost]
        [Route("~/api/inventory/np/comparative/study/save")]
        public HttpResponseMessage saveComparativeStudy([FromBody] CommonDataEntryClass Quotation)
        {
            return MISResponse.Return(service.saveComparativeStudy(Quotation), service.Error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/np/comparative/study/update")]
        public HttpResponseMessage updateComparativeStudy([FromBody] CommonDataEntryClass CSData)
        {
            return MISResponse.Return(service.updateComparativeStudy(CSData), service.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/np/comparative/study/list/{actiongroupid}")]
        public HttpResponseMessage getComparativeStudy(int actiongroupid)
        {
            return MISResponse.Return(service.getComparativeStudy("0", actiongroupid), service.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/np/comparative/study/report/{cscode}/{csid}")]
        public HttpResponseMessage getComparativeStudyReport(string cscode, int csid)
        {
            return MISResponse.Return(service.getComparativeStudyReport(cscode, csid), service.Error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/np/comparative/study/cancel")]
        public HttpResponseMessage cancelComparativeStudy([FromBody] CommonDataEntryClass Data)
        {
            return MISResponse.Return(service.cancelComparativeStudy(Data), service.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/np/comparative/study/status/report/{maingroupid}")]
        public HttpResponseMessage getComparativeStudyStatusReport(int maingroupid)
        {
            return MISResponse.Return(service.getComparativeStudyStatusReport(maingroupid), service.Error, Request);
        }
    }
}