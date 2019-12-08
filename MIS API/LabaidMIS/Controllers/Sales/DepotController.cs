using LabaidMIS.Data.Repository.Sales;
using System;
using System.Net;
using System.Net.Http;
using System.Web.Http;

namespace LabaidMIS.Controllers.Sales
{
    [Authorize]
    public class DepotController : ApiController
    {
        [HttpGet]
        [Route("~/api/sales/depot/transit/status/pending")]
        public HttpResponseMessage getDepotTransitStatusPending()
        {
            try
            {
                DepotRepositories repo = new DepotRepositories();

                var result = repo.getDepotTransitStatusPending();

                if (result != null) return Request.CreateResponse(HttpStatusCode.OK, result);
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/sales/depot/transit/territory/status/{depotid}/{deliveryassistantid}")]
        public HttpResponseMessage getDepotTransitTerritoryStatus(string depotid, string deliveryassistantid)
        {
            try
            {
                DepotRepositories repo = new DepotRepositories();

                var result = repo.getDepotTransitTerritoryStatus(depotid, deliveryassistantid);

                if (result != null) return Request.CreateResponse(HttpStatusCode.OK, result);
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/sales/depot/transit/allocation/details/{allocationid}")]
        public HttpResponseMessage getDepotTransitTerritoryStatus(string allocationid)
        {
            try
            {
                DepotRepositories repo = new DepotRepositories();
                var result = repo.getDepotTransitAllocationDetails(allocationid);

                if (result != null) return Request.CreateResponse(HttpStatusCode.OK, result);
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }
    }
}