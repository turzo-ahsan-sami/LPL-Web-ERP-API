using LabaidMIS.Classes;
using LabaidMIS.Classes.Maintenance;
using LabaidMIS.Data.Models.MIS;
using LabaidMIS.Data.Models.PROCESSERVER;
using LabaidMIS.Data.Repository;
using LabaidMIS.Data.Repository.Maintenance;
using System;
using System.Collections.Generic;
using System.Net;
using System.Net.Http;
using System.Web.Http;
using System.Web.Script.Serialization;

namespace LabaidMIS.Controllers.Maintenance
{
    [Authorize]
    public class MaintenanceController : ApiController
    {
        private MaintenanceRepositories repo = new MaintenanceRepositories();
        private DBServerMaintenanceRepositories dRepo = new DBServerMaintenanceRepositories();

        [HttpGet]
        [Route("~/api/maintenance/data/validation")]
        public HttpResponseMessage getDataValidation()
        {
            return MISResponse.Return(repo.getDataValidation(), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/maintenance/user/menu/browsing/history")]
        public HttpResponseMessage getUserMenuBrowsingHistory()
        {
            try
            {
                var result = repo.getUserMenuBrowsingHistory();

                if (result != null) return Request.CreateResponse(HttpStatusCode.OK, result);
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/maintenance/sync/base/tables")]
        public HttpResponseMessage syncBaseTables()
        {
            try
            {
                var result = repo.syncBaseTables();

                if (result == true) return Request.CreateResponse(HttpStatusCode.OK, result);
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/maintenance/sync/invoice/product")]
        public HttpResponseMessage syncInvoiceProduct()
        {
            try
            {
                var result = repo.syncInvoiceProduct();

                if (result == true) return Request.CreateResponse(HttpStatusCode.OK, result);
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/maintenance/session/kill/{servername}/{sessionid}")]
        public HttpResponseMessage killServerSession(string servername, int sessionid)
        {
            try
            {
                Boolean isSuccess = false;
                if (servername == "MIS") isSuccess = repo.killServerSession(sessionid);
                else if (servername == "DB")
                {
                    MenuRepositories dbRepo = new MenuRepositories();
                    isSuccess = dbRepo.killServerSession(sessionid);
                }

                if (isSuccess) return Request.CreateResponse(HttpStatusCode.OK, "Successfully terminated the session");
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpPost]
        [Route("~/api/maintenance/save/error/log")]
        public HttpResponseMessage saveErrorLog([FromBody] ErrorLog log)
        {
            try
            {
                if (repo.saveErrorLogs(log)) return Request.CreateResponse(HttpStatusCode.OK, "Successfully saved");
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpPost]
        [Route("~/api/maintenance/email/scheduler/save")]
        public HttpResponseMessage saveEmailScheduler([FromBody] EmailSchedulerNew log)
        {
            try
            {
                EmailSchedulerRepositories repo = new EmailSchedulerRepositories();

                if (repo.saveEmailSchedule(log)) return Request.CreateResponse(HttpStatusCode.OK, "Successfully saved");
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/maintenance/error/log")]
        public HttpResponseMessage getErrorLogs()
        {
            try
            {
                var logs = repo.getErrorLogs();
                if (logs != null) return Request.CreateResponse(HttpStatusCode.OK, logs);
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/maintenance/email/schedule/list")]
        public HttpResponseMessage getEmailScheduler()
        {
            try
            {
                var logs = repo.getEmailScheduleList();
                if (logs != null) return Request.CreateResponse(HttpStatusCode.OK, logs);
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpDelete]
        [Route("~/api/maintenance/email/schedule/delete/{scheduleid}")]
        public HttpResponseMessage deleteEmailSchedule(int scheduleid)
        {
            try
            {
                if (repo.deleteEmailSchedule(scheduleid)) return Request.CreateResponse(HttpStatusCode.OK, "Successfully saved");
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/maintenance/user/device/history/{userid}")]
        public HttpResponseMessage getUserDeviceHistory(int userid)
        {
            try
            {
                var logs = repo.getUserDeviceHistory(userid);
                if (logs != null) return Request.CreateResponse(HttpStatusCode.OK, logs);
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/maintenance/api/latest")]
        public HttpResponseMessage getLatestAPIRequest()
        {
            return MISResponse.Return(repo.getLatestAPIRequest(), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/user/activities/list/{employeeid}")]
        public HttpResponseMessage getUserActivities(string employeeid)
        {
            return MISResponse.Return(repo.getUserActivities(employeeid), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/maintenance/database/backup/config/list")]
        public HttpResponseMessage getDatabaseBackupConfigList()
        {
            return MISResponse.Return(dRepo.getDatabaseBackupConfig(), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/maintenance/database/backup/log/list/{ipaddress}")]
        public HttpResponseMessage getDatabaseBackupLog(string ipaddress)
        {
            return MISResponse.Return(dRepo.getDatabaseBackupLog(Library.JSONSerialize.DecodeBase64(ipaddress)), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/maintenance/database/backup/data/validation")]
        public HttpResponseMessage getDBBackupValidation()
        {
            return MISResponse.Return(dRepo.getDBBackupValidation(), repo.error, Request);
        }

        [HttpPost]
        [Route("~/api/maintenance/database/backup/config/save")]
        public HttpResponseMessage saveDatabaseBackupConfig([FromBody] CommonDataEntryClass CData)
        {
            try
            {
                string jsonString = Library.JSONSerialize.DecodeBase64(CData.Data);
                JavaScriptSerializer ser = new JavaScriptSerializer();
                List<DatabaseBackup_Config> logs = ser.Deserialize<List<DatabaseBackup_Config>>(jsonString);

                foreach (DatabaseBackup_Config item in logs) dRepo.saveDatabaseBackupConfig(item);

                return Request.CreateResponse(HttpStatusCode.OK, "Successfully saved");
            }
            catch (Exception ex)
            {
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, ex.Message);
            }
        }
    }
}