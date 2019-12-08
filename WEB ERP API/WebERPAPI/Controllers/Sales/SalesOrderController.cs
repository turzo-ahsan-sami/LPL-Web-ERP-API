using System;
using System.Net;
using System.Net.Http;
using System.Web.Http;
using WebERPAPI.Data.Repository;

namespace WebERPAPI.Controllers
{
    [Authorize]
    public class SalesOrderController : ApiController
    {
        [HttpGet]
        [Route("~/api/sales/order/{orderdate}")]
        public HttpResponseMessage GetSummary(string orderdate)
        {
            try
            {
                SalesOrderRepositories salesOrder = new SalesOrderRepositories();
                return Request.CreateResponse(HttpStatusCode.OK, salesOrder.getRegionWiseSalesOrder(orderdate));
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/sales/summary")]
        public HttpResponseMessage GetTodaysSummary()
        {
            try
            {
                SalesOrderRepositories salesOrder = new SalesOrderRepositories();
                return Request.CreateResponse(HttpStatusCode.OK, salesOrder.getTodaysSummary());
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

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