using LabaidMIS.Classes.Inventory;
using LabaidMIS.Data.Models.MIS;
using LabaidMIS.Data.Repository.LocationRepo;
using LabaidMIS.Data.Repository.Sales;
using System;
using System.Collections.Generic;
using System.Net;
using System.Net.Http;
using System.Web.Http;
using System.Web.Script.Serialization;

namespace LabaidMIS.Controllers.Employee
{
    [Authorize]
    public class LocationController : ApiController
    {
        [HttpGet]
        [Route("~/api/depot/location/list/{locationtype}")]
        public HttpResponseMessage getLocations(string locationtype)
        {
            try
            {
                LocationRepositories repo = new LocationRepositories();
                return MISResponse.Return(repo.getLocations(locationtype), repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/sales/location/list/{locationtype}")]
        public HttpResponseMessage getSalesLocations(string locationtype)
        {
            try
            {
                LocationRepositories repo = new LocationRepositories();

                var locations = repo.getSalesLocations(locationtype);

                if (locations != null) return Request.CreateResponse(HttpStatusCode.OK, locations);
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/depot/location/mapping")]
        public HttpResponseMessage getDepotAndSalesLocationMapping()
        {
            try
            {
                LocationRepositories repo = new LocationRepositories();

                var locations = repo.getDepotAndSalesLocationMapping();

                if (locations != null) return Request.CreateResponse(HttpStatusCode.OK, locations);
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpPost]
        [Route("~/api/location/depot/mapping/create/{depotlocationid}/{userid}")]
        public HttpResponseMessage updateMapping([FromBody] DepotAndSalesLocationMappingData mapping, int depotlocationid, int userid)
        {
            try
            {
                string jsonString = Library.JSONSerialize.DecodeBase64(mapping.Data);

                JavaScriptSerializer ser = new JavaScriptSerializer();
                List<DepotAndSalesLocationMapping> logs = ser.Deserialize<List<DepotAndSalesLocationMapping>>(jsonString);

                LocationRepositories repo = new LocationRepositories();

                foreach (DepotAndSalesLocationMapping map in logs)
                {
                    map.DepotLocationID = depotlocationid;
                    repo.saveNewDepotMapping(map, userid);

                    if (repo.error != null) return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
                }

                return Request.CreateResponse(HttpStatusCode.OK, "Successfully updated");
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpDelete]
        [Route("~/api/location/depot/mapping/delete/{depotlocationid}/{regionid}")]
        public HttpResponseMessage deleteMenu(int depotlocationid, int regionid)
        {
            try
            {
                LocationRepositories repo = new LocationRepositories();
                if (repo.deleteMapping(depotlocationid, regionid))
                {
                    return Request.CreateResponse(HttpStatusCode.OK, "Successfully deleted");
                }
                else return Request.CreateResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/location/chemist/list/{locationcode}")]
        public HttpResponseMessage getChemistList(string locationcode)
        {
            try
            {
                LocationRepositories repo = new LocationRepositories();
                var chemist = repo.getChemistList(locationcode);
                if (chemist != null) return Request.CreateResponse(HttpStatusCode.OK, chemist);
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/location/list/{locationlevel}/{parentlocationcode}")]
        public HttpResponseMessage getLocationList(string locationlevel, string parentlocationcode)
        {
            try
            {
                LocationRepositories repo = new LocationRepositories();
                var locations = repo.getLocationList(locationlevel, parentlocationcode);
                if (locations != null) return Request.CreateResponse(HttpStatusCode.OK, locations);
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/location/employee/{locationlevel}/{parentlocationcode}")]
        public HttpResponseMessage getLocationEmployeeList(string locationlevel, string parentlocationcode)
        {
            try
            {
                SalesLocationRepositories repo = new SalesLocationRepositories();
                var locations = repo.getSalesLocationEmployees(locationlevel, 0, parentlocationcode);

                if (locations != null) return Request.CreateResponse(HttpStatusCode.OK, locations);
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/location/vacant/list")]
        public HttpResponseMessage getSalesVacantLocation()
        {
            try
            {
                LocationRepositories repo = new LocationRepositories();
                var locations = repo.getSalesVacantLocation();
                if (locations != null) return Request.CreateResponse(HttpStatusCode.OK, locations);
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }
    }
}