using LabaidMIS.Classes.Sales;
using LabaidMIS.Data.Repository.Sales;
using System.Net.Http;
using System.Web.Http;

namespace LabaidMIS.Controllers.Sales
{
    public class DoctorTerritoryMapController : ApiController
    {
        private DoctorTerritoryMapRepositories repo = new DoctorTerritoryMapRepositories();

        [HttpGet]
        [Route("~/api/sales/territory/doctor/list/{employeeid}")]
        public HttpResponseMessage getAllDoctorInfo(string employeeid)
        {
            return MISResponse.Return(repo.getAllDoctorInfo(employeeid), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/unassigned/doctor/list/{territoryid}")]
        public HttpResponseMessage getDoctorInfo(string territoryid)
        {
            return MISResponse.Return(repo.getDoctorInfo(territoryid), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/doctor/search/{searchtext}")]
        public HttpResponseMessage getDoctorBySearch(string searchtext)
        {
            return MISResponse.Return(repo.getDoctorBySearch(searchtext), repo.error, Request);
        }

        [HttpPut]
        [Route("~/api/sales/map/doctor/territory")]
        public HttpResponseMessage mapDoctorTerritory([FromBody] DoctorTerritoryMapEntry entry)
        {
            return MISResponse.Return(repo.mapDoctorTerritory(entry), repo.error, Request);
        }

        [HttpDelete]
        [Route("~/api/sales/delete/doctor/territory/{territoryid}/{doctorid}/{employeeid}")]
        public HttpResponseMessage deleteDoctorTerritory(string territoryid, string doctorid, string employeeid)
        {
            return MISResponse.Return(repo.deleteDoctorTerritory(territoryid, doctorid, employeeid), repo.error, Request);
        }
    }
}