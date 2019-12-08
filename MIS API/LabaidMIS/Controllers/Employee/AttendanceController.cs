using LabaidMIS.Classes;
using LabaidMIS.Classes.Employee;
using LabaidMIS.Data.Repository;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net.Http;
using System.Web.Http;
using System.Web.Script.Serialization;

namespace LabaidMIS.Controllers
{
    public class Attendance
    {
        public string AttendanceDate { get; set; }
        public string data { get; set; }
        public string CreatedBy { get; set; }
    }

    [Authorize]
    public class AttendanceController : ApiController
    {
        private AttendanceRepositories repo = new AttendanceRepositories();

        [HttpGet]
        [Route("~/api/attendance/employee/list/{usercode}/{attendancedate}")]
        public HttpResponseMessage Get(string usercode, string attendancedate)
        {
            return MISResponse.Return(repo.getAttendanceEmployeeList(usercode, attendancedate), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/attendance/office/employee/list/{locationid}/{attendancedate}")]
        public HttpResponseMessage getAttendanceEmployeeList(string locationid, string attendancedate)
        {
            return MISResponse.Return(repo.getOfficeAttendanceEmployeeList(locationid, attendancedate), repo.error, Request);
        }

        [HttpPost]
        [Route("~/api/hrms/attendance/create")]
        public HttpResponseMessage Post([FromBody] Attendance attendance)
        {
            try
            {
                string jsonString = Library.JSONSerialize.DecodeBase64(attendance.data);

                JavaScriptSerializer ser = new JavaScriptSerializer();
                List<ManualAttendance> logs = ser.Deserialize<List<ManualAttendance>>(jsonString);

                foreach (ManualAttendance attd in logs)
                {
                    if (!repo.saveManualAttendance(attd, attendance.CreatedBy))
                    {
                        return MISResponse.Error(repo.error, Request);
                    }
                }
                return MISResponse.Return(true, repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpPost]
        [Route("~/api/employee/attendance/manual/create")]
        public HttpResponseMessage saveEmployeeManualAttendance([FromBody] ManualAttendanceEntry attendance)
        {
            return MISResponse.Return(repo.saveEmployeeManualAttendance(attendance), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/employee/attendance/details/{employeeid}/{datefrom}/{dateto}")]
        public HttpResponseMessage getEmployeeAttendance(string employeeid, string datefrom, string dateto)
        {
            return MISResponse.Return(repo.getAttendanceEmployeeDetails(employeeid, datefrom, dateto), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/employee/attendance/day/report/{datefrom}")]
        public HttpResponseMessage getEmployeeAttendance(string datefrom)
        {
            return MISResponse.Return(repo.getEmployeesAttendance(datefrom), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/office/attendance/report/{locationid}/{datefrom}/{dateto}")]
        public HttpResponseMessage getOfficeAttendanceList(string locationid, string datefrom, string dateto)
        {
            try
            {
                AttendanceRepositories emps = new AttendanceRepositories();
                UserRepositories repo = new UserRepositories();
                var employees = repo.getOfficeEmployees(locationid);

                var attendanceData = emps.getOfficeEmployeeMonthlyAttendance(locationid, "", datefrom, dateto);

                List<OfficeAttendanceReport> report = new List<OfficeAttendanceReport>();

                int totalAbsent = 0, totalPresent = 0;

                foreach (EmployeeDetails employee in employees)
                {
                    OfficeAttendanceReport rpt = new OfficeAttendanceReport();
                    totalAbsent = totalPresent = 0;

                    rpt.EmployeeID = employee.EmployeeID;
                    rpt.EmployeeName = employee.EmployeeName;
                    rpt.Department = employee.Department;
                    rpt.Designation = employee.Designation;
                    rpt.ProfileImagename = employee.ProfileImagename;

                    var attendance = attendanceData.Where(a => a.EmployeeID == employee.EmployeeID).ToList();

                    foreach (OfficeEmployeeAttendanceData log in attendance)
                    {
                        if (log.IsAbsent == true) totalAbsent++;
                        else totalPresent++;
                    }

                    rpt.TotalAbsent = totalAbsent;
                    rpt.TotalPresent = totalPresent;

                    report.Add(rpt);
                }

                return MISResponse.Return(report, repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/employee/attendance/report/{employeeid}/{datefrom}/{dateto}")]
        public HttpResponseMessage getAttendanceEmployeeList(string employeeid, string datefrom, string dateto)
        {
            return MISResponse.Return(repo.getOfficeEmployeeMonthlyAttendance("", employeeid, datefrom, dateto), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/employee/monthly/attendance/report/{employeeid}/{datefrom}/{dateto}")]
        public HttpResponseMessage getEmployeeMonthlyAttendance(string employeeid, string datefrom, string dateto)
        {
            return MISResponse.Return(repo.getEmployeeMonthlyAttendance(employeeid, datefrom, dateto), repo.error, Request);
        }

        [HttpPost]
        [Route("~/api/attendance/office/employee/save")]
        public HttpResponseMessage saveOfficeAttendanceEmployee([FromBody] ManualAttendanceEntry attendance)
        {
            return MISResponse.Return(repo.saveEmployeeManualAttendance(attendance), repo.error, Request);
        }

        //[HttpGet]
        //[Route("~/api/employee/attendance/details/{employeeid}/{datefrom}/{dateto}")]
        //public HttpResponseMessage getEmployeesAttendanceDetails(string employeeid, string datefrom, string dateto)
        //{
        //    return MISResponse.Return(repo.getEmployeesAttendanceDetails(employeeid, datefrom, dateto), repo.error, Request);
        //}
    }
}