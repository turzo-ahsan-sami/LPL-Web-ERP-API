using System.Net.Http;
using System.Web.Http;
using WebERPAPI.Data.Repository;

namespace WebERPAPI.Controllers
{
    public class SearchController : ApiController
    {
        private SearchRepositories repo = new SearchRepositories();

        [HttpGet]
        [Route("~/api/search/result/{employeecode}/{searchtext}")]
        public HttpResponseMessage getSearchResult(string employeecode, string searchtext)
        {
            return MISResponse.Return(repo.getSearchResult(employeecode, searchtext), repo.error, Request);
        }
    }
}