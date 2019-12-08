using System.Web.Http;

namespace WebERPAPI.Controllers
{
    [Authorize]
    public class PrescriptionController : ApiController
    {
        //[HttpGet]
        //[Route("~/api/prescription/summary/{usercode}/{reportdate}/{employeeid}")]
        //public HttpResponseMessage GetSummary(string usercode, string reportdate, string employeeid)
        //{
        //    try
        //    {
        //        PrescriptionRepositories prescription = new PrescriptionRepositories();
        //        return Request.CreateResponse(HttpStatusCode.OK, prescription.getPrescriptionSummary(usercode, employeeid, reportdate));
        //    }
        //    catch (Exception ex)
        //    {
        //        return MISResponse.Error(ex, Request);
        //    }
        //}

        // GET api/<controller>/5
        public string Get(int id)
        {
            return "value";
        }

        // POST api/<controller>
        public void Post([FromBody]string value)
        {
        }

        // PUT api/<controller>/5
        public void Put(int id, [FromBody]string value)
        {
        }

        // DELETE api/<controller>/5
        public void Delete(int id)
        {
        }
    }
}