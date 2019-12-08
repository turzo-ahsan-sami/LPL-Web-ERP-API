using LabaidMIS.Classes;
using LabaidMIS.Classes.Sales;
using LabaidMIS.Classes.Sales.TerritorryAndMarket;
using LabaidMIS.Data.Repository.Sales;
using System.Net.Http;
using System.Web.Http;

namespace LabaidMIS.Controllers.Sales
{
    public class TerritoryMarketMapController : ApiController
    {
        private TerritoryMarketMapRepositories repo = new TerritoryMarketMapRepositories();

        [HttpGet]
        [Route("~/api/employee/wise/market/total/{employeecode}/{locationlevel}/{locationcode}")]
        public HttpResponseMessage getEmployeeWiseMarketReport(string employeecode, string locationlevel, string locationcode)
        {
            return MISResponse.Return(repo.getEmployeeWiseMarketReport(employeecode, locationlevel, locationcode), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/employee/wise/market/list/{employeecode}/{locationlevel}/{locationcode}")]
        public HttpResponseMessage getMarketList(string employeecode, string locationlevel, string locationcode)
        {
            return MISResponse.Return(repo.getMarketList(employeecode, locationlevel, locationcode), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/market/territory/list/{territoryid}")]
        public HttpResponseMessage getTerritoryAndMarket(string TerritoryID)
        {
            return MISResponse.Return(repo.getTerritoryAndMarket(TerritoryID), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/market/district/list")]
        public HttpResponseMessage getDistrict()
        {
            return MISResponse.Return(repo.getDistrict(), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/market/upazila/list/{districtid}")]
        public HttpResponseMessage getUpazila(int districtid)
        {
            return MISResponse.Return(repo.getUpazila(districtid), repo.error, Request);
        }

        //[HttpPost]
        //[Route("~/api/sales/market/territory/save")]
        //public HttpResponseMessage saveTerritoryAndMarket([FromBody] TerritoryAndMarketEntry entry)
        //{
        //    return MISResponse.Return(repo.saveTerritoryAndMarket(entry), repo.error, Request);
        //}

        [HttpPost]
        [Route("~/api/sales/market/approve")]
        public HttpResponseMessage approveSalesMarket([FromBody] CommonDataEntryClass entry)
        {
            return MISResponse.Return(repo.approveSalesMarket(entry), repo.error, Request);
        }

        [HttpDelete]
        [Route("~/api/sales/market/territory/remove/{ID}/{employeeid}")]
        public HttpResponseMessage removeTerritoryAndMarket(string ID, string employeeid)
        {
            return MISResponse.Return(repo.removeTerritoryAndMarket(ID, employeeid), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/market/thana/list/{districtid}")]
        public HttpResponseMessage getThana(int districtid)
        {
            return MISResponse.Return(repo.getThanas(districtid), repo.error, Request);
        }

        [HttpPost]
        [Route("~/api/sales/market/save")]
        public HttpResponseMessage saveMarket([FromBody] MarketEntry data)
        {
            return MISResponse.Return(repo.saveMarket(data), repo.error, Request);
        }
    }
}