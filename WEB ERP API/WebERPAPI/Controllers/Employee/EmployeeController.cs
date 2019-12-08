using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web;
using System.Web.Http;
using System.Web.Script.Serialization;
using WebERPAPI.DTO.Employee;
using WebERPAPI.Data.Models.MIS;
using WebERPAPI.Data.Repository;
using WebERPAPI.Data.Repository.HRMS;

namespace WebERPAPI.Controllers
{
    [Authorize]
    public class EmployeeController : ApiController
    {
        private UserRepositories repo = new UserRepositories();
        private EmployeeRepositories eRepo = new EmployeeRepositories();

        [HttpGet]
        [Route("~/api/sales/manager/employee/list")]
        public HttpResponseMessage getSalesManagerEmployeeList()
        {
            return MISResponse.Return(repo.getSalesManagerEmployees(), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/manager/organizational/chart/{locationorderno}/{parentlocationid}")]
        public HttpResponseMessage getSalesManagerOrgChart(string locationorderno, string parentlocationid)
        {
            return MISResponse.Return(repo.getSalesManagerOrgChart(locationorderno, parentlocationid), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/location/wise/employee/list/{locationorderno}/{parentlocationid}")]
        public HttpResponseMessage getLocationWiseEmployeeList(string locationorderno, string parentlocationid)
        {
            return MISResponse.Return(repo.getLocationWiseEmployeeList(locationorderno, parentlocationid), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/location/code/wise/employee/list/{locationid}")]
        public HttpResponseMessage getLocationCodeWiseEmployeeList(string locationid)
        {
            return MISResponse.Return(repo.getLocationCodeWiseEmployeeList(locationid), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/employee/image/generate")]
        public HttpResponseMessage employeeImageGenerate()
        {
            return MISResponse.Return(repo.employeeImageGenerate(), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/employee/image/update/existing")]
        public HttpResponseMessage updateExistingEmployeeImage()
        {
            try
            {
                var fullPath = HttpContext.Current.Server.MapPath("~/attachment/profileimage/");

                var employees = repo.updateExistingImage(fullPath);

                if (employees > 0) return Request.CreateResponse(HttpStatusCode.OK, "Successfully saved. Total uploaded = " + employees.ToString());
                else return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/employee/search/{searchtext}")]
        public HttpResponseMessage searchEmployee(string searchtext)
        {
            return MISResponse.Return(repo.searchEmployee(searchtext), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/employee/password/registry/{employeecode}")]
        public HttpResponseMessage getPasswordRegistry(string employeecode)
        {
            try
            {
                var employees = repo.getUserOfficeEmailDetails(employeecode);
                employees.EmailPassword = new LPLERP.Common.Encryption().DecryptWord(employees.EmailPassword);
                return MISResponse.Return(employees, repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/employee/department/list")]
        public HttpResponseMessage getDepartmentList()
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var departments = db.Employee_Department
                        .Where(d => d.ShowingStatus == true)
                        .Select(d => new { DepartmentID = d.DepartmentID, DepartmentName = d.DepartmentName })
                        .OrderBy(d => d.DepartmentName).ToList();

                    return Request.CreateResponse(HttpStatusCode.OK, departments);
                }
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpPost]
        [Route("~/api/hrms/manual/attendance/employee/save")]
        public HttpResponseMessage saveManualAttendanceEmployee([FromBody] ManualAttendanceEmployeeData employees)
        {
            try
            {
                EmployeeRepositories repo = new EmployeeRepositories();

                string jsonString = Library.JSONSerialize.DecodeBase64(employees.Data);
                JavaScriptSerializer ser = new JavaScriptSerializer();
                List<ManualAttendanceEmployee> logs = ser.Deserialize<List<ManualAttendanceEmployee>>(jsonString);

                foreach (ManualAttendanceEmployee emp in logs)
                {
                    repo.saveManualAttendanceEmployee(emp.EmployeeCode, employees.CreatedBy, emp.SelectionStatus);
                }

                return MISResponse.Return(string.IsNullOrEmpty(repo.error.Message), repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/employee/manual/attendance/details/{employeeid}")]
        public HttpResponseMessage getEmployeeManualAttendanceDetails(string employeeid)
        {
            try
            {
                AttendanceRepositories repo = new AttendanceRepositories();
                return MISResponse.Return(repo.getEmployeeManualAttendanceDetails(employeeid), repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpPost]
        [Route("~/api/hrms/employee/exam/save")]
        public HttpResponseMessage saveEmployeeExam([FromBody] EmployeeExam exam)
        {
            return MISResponse.Return(eRepo.saveEmployeeExam(exam), eRepo.error, Request);
        }

        [HttpGet]
        [Route("~/api/hrms/exam/list")]
        public HttpResponseMessage getExamList()
        {
            return MISResponse.Return(eRepo.getExamList(), eRepo.error, Request);
        }

        [HttpGet]
        [Route("~/api/hrms/exam/employee/marks/{examid}/{employeeid}")]
        public HttpResponseMessage getExamEmployeeMarks(int examid, string employeeid)
        {
            return MISResponse.Return(eRepo.getExamEmployeeMarks(examid, employeeid), eRepo.error, Request);
        }

        [HttpDelete]
        [Route("~/api/hrms/exam/delete/{examid}/{employeeid}")]
        public HttpResponseMessage deleteExam(int examid, string employeeid)
        {
            return MISResponse.Return(eRepo.deleteExam(examid, employeeid), eRepo.error, Request);
        }

        [HttpPost]
        [Route("~/api/hrms/exam/employee/marks/save")]
        public HttpResponseMessage getExamEmployeeMarks([FromBody] EmployeeExamData Data)
        {
            try
            {
                EmployeeRepositories repo = new EmployeeRepositories();

                string jsonString = Library.JSONSerialize.DecodeBase64(Data.Data);
                JavaScriptSerializer ser = new JavaScriptSerializer();
                List<EmployeeExamMarks> logs = ser.Deserialize<List<EmployeeExamMarks>>(jsonString);

                foreach (EmployeeExamMarks emp in logs)
                {
                    repo.saveEmployeeExamMarks(emp, Data.ExamID, Data.EmployeeID);
                }

                return MISResponse.Return(true, repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpDelete]
        [Route("~/api/hrms/exam/employee/delete/{examid}/{employeeid}")]
        public HttpResponseMessage deleteEmployeeFromExam(int examid, string employeeid)
        {
            return MISResponse.Return(eRepo.deleteEmployeeFromExam(examid, employeeid), eRepo.error, Request);
        }
    }
}