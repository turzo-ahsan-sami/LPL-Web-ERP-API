using System;
using System.Collections.Generic;
using System.Net.Http;
using System.Web.Http;
using System.Web.Script.Serialization;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.Data.Repository.Inventory;

namespace WebERPAPI.Controllers.NoAuthorizedController
{
    public class NACController : ApiController
    {
        private QuotationLocalRepositories repo = new QuotationLocalRepositories();

        [HttpGet]
        [Route("~/api/it/apitest/")]
        public HttpResponseMessage getQuotationDetailsByToken()
        {
            return MISResponse.Return(DateTime.Now.ToString(), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/quotation/by/token/{token}")]
        public HttpResponseMessage getQuotationDetailsByToken(string token)
        {
            return MISResponse.Return(repo.getQuotationDetailsByToken(token), repo.error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/vendor/quotation/receive/save")]
        public HttpResponseMessage Post([FromBody] VendorQuotationEntry data)
        {
            try
            {
                string jsonString = Library.JSONSerialize.DecodeBase64(data.Data);

                JavaScriptSerializer ser = new JavaScriptSerializer();
                List<VendorQuotationDetails> quotations = ser.Deserialize<List<VendorQuotationDetails>>(jsonString);

                repo.saveVendorQuotationReceive(quotations, data.Token, data.Remarks);

                return MISResponse.Return(true, repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }
    }
}