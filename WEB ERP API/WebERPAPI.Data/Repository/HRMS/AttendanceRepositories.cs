using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Employee;
using WebERPAPI.Data.Models.PROCESSERVER;
using WebERPAPI.Library;

namespace WebERPAPI.Data.Repository
{
    public class AttendanceRepositories : IAttendanceRepositories
    {
        public Exception error = new Exception();

        public List<AttendanceEmployee> getAttendanceEmployeeList(string UserCode, string AttendanceDate)
        {
            try
            {
                var empID = new SqlParameter("@UserCode", UserCode);
                var attendancedate = new SqlParameter("@AttendanceDate", AttendanceDate);

                List<AttendanceEmployee> apps;
                using (HRMSEntities db = new HRMSEntities())
                {
                    apps = db.Database.SqlQuery<AttendanceEmployee>("getEmployeeManualAttendance @UserCode, @AttendanceDate", empID, attendancedate).Where(a => a.Department != "Sales").ToList();
                }

                return apps;
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<AttendanceEmployee> getOfficeAttendanceEmployeeList(string LocationID, string AttendanceDate)
        {
            try
            {
                var locationID = new SqlParameter("@LocationID", LocationID);
                var attendancedate = new SqlParameter("@AttendanceDate", AttendanceDate);

                List<AttendanceEmployee> apps;
                using (HRMSEntities db = new HRMSEntities())
                {
                    apps = db.Database.SqlQuery<AttendanceEmployee>("getOfficeEmployeeManualAttendance @LocationID, @AttendanceDate", locationID, attendancedate).ToList();
                }

                return apps;
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean saveManualAttendance(ManualAttendance attendance, string createdby)
        {
            try
            {
                var attendancedate = new SqlParameter("@attendancedate", attendance.AttendanceDate);
                var employeeid = new SqlParameter("@employeeid", attendance.EmployeeID);
                var isabsent = new SqlParameter("@IsAbsent", attendance.IsAbsent);
                var reason = new SqlParameter("@reason", attendance.Reason);
                var logintime = new SqlParameter("@logintime", TimeConvert.toAmPm(attendance.LoginTime));
                var logouttime = new SqlParameter("@logouttime", TimeConvert.toAmPm(attendance.LogoutTime));
                var addedby = new SqlParameter("@addedby", createdby);

                using (HRMSEntities db = new HRMSEntities())
                {
                    db.Database.ExecuteSqlCommand("saveManualAttendance  @AttendanceDate, @EmployeeID, @IsAbsent, @Reason, @LoginTime, @LogoutTime, @AddedBy", attendancedate, employeeid, isabsent, reason, logintime, logouttime, addedby);
                }

                return true;
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public Boolean saveEmployeeManualAttendance(ManualAttendanceEntry attendance)
        {
            try
            {
                DateTime dateFrom = Convert.ToDateTime(attendance.DateFrom);
                DateTime dateTo = Convert.ToDateTime(attendance.DateTo);

                using (HRMSEntities db = new HRMSEntities())
                {
                    while (dateFrom <= dateTo)
                    {
                        var attendancedate = new SqlParameter("@attendancedate", dateFrom);
                        var employeeid = new SqlParameter("@employeeid", attendance.EmployeeID);
                        var isabsent = new SqlParameter("@IsAbsent", attendance.IsAbsent);
                        var reason = new SqlParameter("@reason", attendance.Reason);
                        var logintime = new SqlParameter("@logintime", TimeConvert.toAmPm(attendance.LogIn));
                        var logouttime = new SqlParameter("@logouttime", TimeConvert.toAmPm(attendance.LogOut));
                        var addedby = new SqlParameter("@addedby", attendance.CreatedByID);

                        if (dateFrom.DayOfWeek != DayOfWeek.Friday) db.Database.ExecuteSqlCommand("saveManualAttendance  @AttendanceDate, @EmployeeID, @IsAbsent, @Reason, @LoginTime, @LogoutTime, @AddedBy", attendancedate, employeeid, isabsent, reason, logintime, logouttime, addedby);
                        dateFrom = dateFrom.AddDays(1);
                    }
                }

                return true;
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public List<EmployeeAttendanceReport> getAttendanceEmployeeDetails(string EmployeeID, string FromDate, string ToDate)
        {
            try
            {
                var empID = new SqlParameter("@EmployeeID", EmployeeID);
                var dateFrom = new SqlParameter("@FromDate", FromDate);
                var dateTo = new SqlParameter("@ToDate", ToDate);

                using (HRMSEntities db = new HRMSEntities())
                {
                    return db.Database.SqlQuery<EmployeeAttendanceReport>("rptJobCard  @FromDate, @ToDate, @EmployeeID", empID, dateFrom, dateTo).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<EmployeesDayAttendance> getEmployeesAttendance(string FromDate)
        {
            try
            {
                var dateFrom = new SqlParameter("@DateFrom", FromDate);

                using (HRMSEntities db = new HRMSEntities())
                {
                    return db.Database.SqlQuery<EmployeesDayAttendance>("getEmployeesAttendance  @DateFrom", dateFrom).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<OfficeEmployeeAttendanceData> getOfficeEmployeeMonthlyAttendance(string LocationID, string EmployeeID, string DateFrom, string DateTo)
        {
            try
            {
                using (HRMSEntities db = new HRMSEntities())
                {
                    var locationID = new SqlParameter("@LocationID", LocationID);
                    var employeeid = new SqlParameter("@EmployeeID", EmployeeID);

                    var dateFrom = new SqlParameter("@DateFrom", DateFrom);
                    var dateTo = new SqlParameter("@DateTo", DateTo);

                    return db.Database.SqlQuery<OfficeEmployeeAttendanceData>("getOfficeEmployeeMonthlyAttendance @LocationID, @EmployeeID, @DateFrom, @DateTo", locationID, employeeid, dateFrom, dateTo).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<EmployeeMonthlyAttendance> getEmployeeMonthlyAttendance(string EmployeeID, string DateFrom, string DateTo)
        {
            try
            {
                using (HRMSEntities db = new HRMSEntities())
                {
                    var employeeid = new SqlParameter("@EmployeeID", EmployeeID);
                    var dateFrom = new SqlParameter("@DateFrom", DateFrom);
                    var dateTo = new SqlParameter("@DateTo", DateTo);

                    return db.Database.SqlQuery<EmployeeMonthlyAttendance>("getEmployeeMonthlyAttendance @EmployeeID, @DateFrom, @DateTo", employeeid, dateFrom, dateTo).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<EmployeeManualAttendanceDetails> getEmployeeManualAttendanceDetails(string EmployeeCode)
        {
            try
            {
                using (HRMSEntities db = new HRMSEntities())
                {
                    var employeeID = new SqlParameter("@EmployeeID", EmployeeCode);
                    return db.Database.SqlQuery<EmployeeManualAttendanceDetails>("getEmployeeManualAttendanceDetails @EmployeeID", employeeID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<EmployeesAttendanceDetails> getEmployeesAttendanceDetails(string EmployeeID, string DateFrom, string DateTo)
        {
            try
            {
                using (HRMSEntities db = new HRMSEntities())
                {
                    var employeeID = new SqlParameter("@EmployeeID", EmployeeID);
                    var dateFrom = new SqlParameter("@DateFrom", DateFrom);
                    var dateTo = new SqlParameter("@DateTo", DateTo);

                    return db.Database.SqlQuery<EmployeesAttendanceDetails>("getEmployeesAttendanceDetails @EmployeeID, @DateFrom, @DateTo", employeeID, dateFrom, dateTo).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }
    }
}