using System.Net.Http;
using System.Web.Http;
using WebERPAPI.BusinessLogic.Inventory.SCM;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Inventory;

namespace WebERPAPI.Controllers.Inventory
{
    [Authorize]
    public class ComparativeStudyImport_Controller : ApiController
    {
        private ComparativeStudyImport CSI = new ComparativeStudyImport();

        [HttpPost]
        [Route("~/api/comparative/study/import/save")]
        public HttpResponseMessage saveComparativeStudy([FromBody] ComparativeStudyImportData NewCS)
        {
            return MISResponse.Return(CSI.saveComparativeStudy(NewCS), CSI.Error, Request);
        }

        [HttpPost]
        [Route("~/api/comparative/study/import/review/save")]
        public HttpResponseMessage updateComparativeStudyImportReview([FromBody] ComparativeStudyData CSDetails)
        {
            return MISResponse.Return(CSI.updateComparativeStudyImportReview(CSDetails), CSI.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/comparative/study/import/report/{cscode}")]
        public HttpResponseMessage getComparativeStudyImportReport(string cscode)
        {
            return MISResponse.Return(CSI.getComparativeStudyReport(cscode), CSI.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/comparative/study/import/{departmentcode}")]
        public HttpResponseMessage getComparativeStudyImport(string departmentcode)
        {
            // Review = SCM, Accounts review = ACC, Marketing Verify = MAR, Management Approval = ADM
            return MISResponse.Return(CSI.getComparativeStudyImport(departmentcode, "0"), CSI.Error, Request);
        }

        // ACCOUNTS APPROVAL
        [HttpPost]
        [Route("~/api/inventory/comparative/study/import/account/approve")]
        public HttpResponseMessage comparativeStudyImportAccountsApprove([FromBody] ComparativeStudyImportApprovalData CSDetails)
        {
            return MISResponse.Return(CSI.comparativeStudyImportAccountsApprove(CSDetails), CSI.Error, Request);
        }

        // MARKETING VERIFY
        [HttpPost]
        [Route("~/api/inventory/comparative/study/import/marketing/verify")]
        public HttpResponseMessage comparativeStudyImportMarketingVerify([FromBody] ComparativeStudyImportApprovalData CSDetails)
        {
            return MISResponse.Return(CSI.comparativeStudyImportMarketingVerify(CSDetails), CSI.Error, Request);
        }

        // MANAGEMENT APPROVAL
        [HttpPost]
        [Route("~/api/inventory/comparative/study/import/management/approve")]
        public HttpResponseMessage comparativeStudyImportManagementApprove([FromBody] ComparativeStudyImportApprovalData CSDetails)
        {
            return MISResponse.Return(CSI.comparativeStudyImportManagementApprove(CSDetails), CSI.Error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/comparative/study/import/cancel")]
        public HttpResponseMessage cancelComparativeStudy([FromBody] CommonDataEntryClass Data)
        {
            return MISResponse.Return(CSI.cancelComparativeStudy(Data), CSI.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/internal/approval/import/indentor")]
        public HttpResponseMessage getInternalApprovalIndentor()
        {
            return MISResponse.Return(CSI.getInternalApprovalIndentor(), CSI.Error, Request);
        }

        [HttpPost]
        [Route("~/api/comparative/study/import/rollback")]
        public HttpResponseMessage rollbackComparativeStudy([FromBody] CommonDataEntryClass Data)
        {
            return MISResponse.Return(CSI.rollbackComparativeStudy(Data), CSI.Error, Request);
        }
    }
}