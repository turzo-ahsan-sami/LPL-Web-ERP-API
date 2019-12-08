using System;
using System.Collections.Generic;
using System.Net.Http;
using System.Web.Http;
using System.Web.Script.Serialization;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Inventory.LC;
using WebERPAPI.Data.Repository.Inventory;

namespace WebERPAPI.Controllers.Inventory
{
    [Authorize]
    public class LetterOfCreditController : ApiController
    {
        private LCRepositories repo = new LCRepositories();

        [HttpGet]
        [Route("~/api/inventory/lc/report/{lccode}")]
        public HttpResponseMessage getLCReport(string lccode)
        {
            return MISResponse.Return(repo.getLCReport(lccode), repo.error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/letter/of/credit/save")]
        public HttpResponseMessage saveProformaBlockListDetails([FromBody] LetterOfCreditEntry LC)
        {
            try
            {
                string jsonString = Library.JSONSerialize.DecodeBase64(LC.Data);
                JavaScriptSerializer ser = new JavaScriptSerializer();
                List<LetterOfCreditDetails> logs = ser.Deserialize<List<LetterOfCreditDetails>>(jsonString);

                // Saving new
                int LCID = repo.saveLetterOfCredit(LC);

                // Saving details
                if (LCID > 0)
                {
                    foreach (LetterOfCreditDetails item in logs) repo.saveLetterOfCreditDetails(LCID, item);
                }

                if (LCID > 0) return MISResponse.Return(true, repo.error, Request, "Successfully saved");
                else return MISResponse.Return(false, repo.error, Request);

                //if (repo.error==null) return MISResponse.Return(true, repo.error, Request, "Successfully saved");
                //else return MISResponse.Error(repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpPost]
        [Route("~/api/inventory/post/letter/of/credit/save")]
        public HttpResponseMessage savePostLetterofCredit([FromBody] LetterOfCreditEntry LC)
        {
            try
            {
                string jsonString = Library.JSONSerialize.DecodeBase64(LC.Data);
                JavaScriptSerializer ser = new JavaScriptSerializer();
                List<LetterOfCreditDetails> logs = ser.Deserialize<List<LetterOfCreditDetails>>(jsonString);

                // Updating LC
                if (repo.saveLetterOfCredit(LC) > 0) return MISResponse.Return(true, repo.error, Request, "Successfully saved");
                else return MISResponse.Return(false, repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/inventory/letter/of/credit/list/{lccode}/{bankapprovalstatus}")]
        public HttpResponseMessage LetterOfCreditList(string lccode, int bankapprovalstatus)
        {
            return MISResponse.Return(repo.getLetterOfCreditList(lccode, bankapprovalstatus), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/letter/of/credit/{lccode}")]
        public HttpResponseMessage getLetterOfCredit(string lccode)
        {
            return MISResponse.Return(repo.getLetterOfCredit(lccode), repo.error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/letter/of/credit/unlock")]
        public HttpResponseMessage unlockLetterOfCredit([FromBody] CommonDataEntryClass Data)
        {
            return MISResponse.Return(repo.unlockLetterOfCredit(Data), repo.error, Request);
        }
    }
}