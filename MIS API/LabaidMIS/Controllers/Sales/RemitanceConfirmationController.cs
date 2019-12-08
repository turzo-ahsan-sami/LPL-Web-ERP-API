using LabaidMIS.Classes.Sales;
using LabaidMIS.Data.Repository.Sales;
using System;
using System.Collections.Generic;
using System.Net;
using System.Net.Http;
using System.Web.Http;
using System.Web.Script.Serialization;

namespace LabaidMIS.Controllers.Sales
{
    [Authorize]
    public class RemittanceConfirmationController : ApiController
    {
        [HttpGet]
        [Route("~/api/sales/remittance/confirmation/pending")]
        public HttpResponseMessage remittanceConfirmationPendingList()
        {
            try
            {
                RemittanceRepositories repo = new RemittanceRepositories();

                var result = repo.getRemittancePendingList();

                if (result != null) return Request.CreateResponse(HttpStatusCode.OK, result);
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/sales/remittance/confirmation/approved/{datefrom}/{dateto}")]
        public HttpResponseMessage remittanceConfirmationApprovedList(string dateFrom, string dateTo)
        {
            try
            {
                RemittanceRepositories repo = new RemittanceRepositories();

                var result = repo.getRemittanceApprovedList(dateFrom, dateTo);

                if (result != null) return Request.CreateResponse(HttpStatusCode.OK, result);
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpPost]
        [Route("~/api/sales/remittance/confirmation/update")]
        public HttpResponseMessage updateRemittanceConfirmation([FromBody] RemittanceConfirmationData remittance)
        {
            try
            {
                string jsonString = Library.JSONSerialize.DecodeBase64(remittance.Data);

                JavaScriptSerializer ser = new JavaScriptSerializer();
                List<RemittanceConfirmation> logs = ser.Deserialize<List<RemittanceConfirmation>>(jsonString);

                RemittanceRepositories repo = new RemittanceRepositories();

                Boolean isSuccess = false;
                repo.error = null;

                foreach (RemittanceConfirmation rem in logs)
                {
                    rem.EmployeeID = remittance.EmployeeID;
                    repo.updateConfirmation(rem);

                    if (repo.error != null)
                    {
                        isSuccess = false;
                        return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
                    }
                    else isSuccess = true;
                }

                if (isSuccess) return Request.CreateResponse(HttpStatusCode.OK, "Successfully updated");
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "No log found: " + repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/sales/deposit/remittance/collection")]
        public HttpResponseMessage getDepositRemittanceCollection()
        {
            try
            {
                RemittanceRepositories repo = new RemittanceRepositories();

                var result = repo.getDepositRemittanceCollection();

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