using System;
using System.Net.Http;
using System.Web.Http;
using WebERPAPI.DTO.Challan;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.Data.Repository.Inventory;

namespace WebERPAPI.Controllers.Inventory
{
    [Authorize]
    public class ChallanController : ApiController
    {
        private ChallanRepositories repo = new ChallanRepositories();

        [HttpGet]
        [Route("~/api/inventory/challan/pending/{locationcode}")]
        public HttpResponseMessage getChallanPending(string locationcode)
        {
            try
            {
                var result = repo.getChallanPending(locationcode);

                for (int x = 0; x < result.Count; x++)
                {
                    if (DateTime.Now.Subtract(result[x].DateAdded.Value).TotalMinutes < 5) result[x].isNew = 1;
                }

                return MISResponse.Return(result, repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/inventory/challan/pending/all/{locationcode}")]
        public HttpResponseMessage getChallanPendingAll(string locationcode)
        {
            try
            {
                var result = repo.getChallanPendingAll(locationcode);

                for (int x = 0; x < result.Count; x++)
                {
                    if (DateTime.Now.Subtract(result[x].DateAdded.Value).TotalMinutes < 5) result[x].isNew = 1;
                }

                return MISResponse.Return(result, repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/inventory/challan/approved/{locationcode}")]
        public HttpResponseMessage getChallanApproved(string locationcode)
        {
            return MISResponse.Return(repo.getChallanApproved(locationcode), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/challan/details/{issueid}")]
        public HttpResponseMessage getChallanDetails(string issueid)
        {
            return MISResponse.Return(repo.getChallanDetails(issueid), repo.error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/challan/approve")]
        public HttpResponseMessage saveChallanApprove([FromBody] ChallanApprove ca)
        {
            return MISResponse.Return(repo.approveChallan(ca.issueid, ca.remarks, ca.userid, ca.LocationID), repo.error, Request);
        }

        // Approval Request

        [HttpGet]
        [Route("~/api/inventory/challan/approval/request/list/{locationcode}")]
        public HttpResponseMessage getChallanApprovalRequestList(string locationcode)
        {
            return MISResponse.Return(repo.getChallanApprovalRequestList(locationcode), repo.error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/challan/approval/request")]
        public HttpResponseMessage saveChallanApprovalRequest([FromBody] ChallanApprovalRequest ca)
        {
            return MISResponse.Return(repo.saveChallanApprovalRequest(ca.ChallanID, ca.Reason, ca.EmployeeID), repo.error, Request);
        }
    }
}