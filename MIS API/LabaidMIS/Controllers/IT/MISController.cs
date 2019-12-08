using LabaidMIS.Classes.IT;
using LabaidMIS.Data.Repository;
using LabaidMIS.Data.Repository.IT;
using LabaidMIS.Data.Repository.Maintenance;
using System;
using System.Collections.Generic;
using System.Net;
using System.Net.Http;
using System.Web.Http;

namespace LabaidMIS.Controllers.IT
{
    [Authorize]
    public class MISController : ApiController
    {
        private MaintenanceRepositories repo = new MaintenanceRepositories();

        [HttpGet]
        [Route("~/api/mis/data/correction/report")]
        public HttpResponseMessage getDataCorrectionReport()
        {
            try
            {
                ITRepositories repo = new ITRepositories();

                var DataReport = repo.getDataCorrectionReport();
                var RequestStats = repo.getErrorLogsTodaysTotal();

                if (DataReport != null) return Request.CreateResponse(HttpStatusCode.OK, new { DataReport, RequestStats });
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/it/mis/server/running/queries")]
        public HttpResponseMessage getServerRunningQueries()
        {
            return MISResponse.Return(repo.getServerRunningQueries(), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/it/erp/server/running/queries")]
        public HttpResponseMessage getERPServerRunningQueries()
        {
            try
            {
                MenuRepositories repo = new MenuRepositories();
                var result = repo.getServerRunningQueries();

                if (result != null) return Request.CreateResponse(HttpStatusCode.OK, result);
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/it/mis/sync/data/{procedurename}")]
        public HttpResponseMessage syncData(string procedurename)
        {
            return MISResponse.Return(repo.executeProcedure(procedurename), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/it/mis/database/file/details")]
        public HttpResponseMessage getMISDatabaseInfo()
        {
            try
            {
                List<MISDatabaseInfo> mis = repo.getMISDatabaseInfo();
                List<MISDatabaseInfo> dbserver = repo.getDBServerDatabaseInfo();
                if (dbserver != null) mis.AddRange(dbserver);

                if (mis != null) return Request.CreateResponse(HttpStatusCode.OK, mis);
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/it/test/an/exception")]
        public HttpResponseMessage testAnException()
        {
            return MISResponse.Return(repo.testAnException(), repo.error, Request);
        }
    }
}