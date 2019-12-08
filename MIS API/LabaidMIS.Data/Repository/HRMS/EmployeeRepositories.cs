using LabaidMIS.Classes.Employee;
using LabaidMIS.Data.Models.PROCESSERVER;
using LabaidMIS.Data.Validation;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;

namespace LabaidMIS.Data.Repository.HRMS
{
    public class EmployeeRepositories : IEmployeeRepositories
    {
        public Exception error = new Exception();
        private EmployeeValidation employeeValidation = new EmployeeValidation();

        public Boolean saveManualAttendanceEmployee(string EmployeeCode, string CreatedByID, Boolean SelectionStatus)
        {
            try
            {
                using (HRMSEntities db = new HRMSEntities())
                {
                    var emp = db.Manual_Attendance_Employee.Where(e => e.EmployeeCode == EmployeeCode).FirstOrDefault();

                    if (emp == null && SelectionStatus == true)
                    {
                        Manual_Attendance_Employee newEmp = new Manual_Attendance_Employee();
                        newEmp.EmployeeCode = EmployeeCode;
                        newEmp.UpdatedBy = CreatedByID;
                        newEmp.CreatedOn = DateTime.Now;

                        db.Manual_Attendance_Employee.Add(newEmp);
                    }
                    else
                    {
                        if (SelectionStatus == false)
                        {
                            db.Manual_Attendance_Employee.Remove(emp);
                        }
                    }

                    db.SaveChanges();
                }

                return true;
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public Boolean saveEmployeeExam(EmployeeExam employeeExam)
        {
            try
            {
                if (!employeeValidation.ValidateEmplyeeExam(employeeExam, error)) return false;

                using (HRMSEntities db = new HRMSEntities())
                {
                    Employee_Exams exam = new Employee_Exams();

                    exam.ExamName = employeeExam.ExamName;
                    exam.ExamType = employeeExam.ExamType;
                    exam.ExamDate = employeeExam.ExamDate;
                    exam.ExamVenueID = employeeExam.ExamVenueID;
                    exam.TotalMarks = employeeExam.TotalMarks;
                    exam.PassMark = employeeExam.PassMark;
                    exam.AddedBy = employeeExam.EmployeeID;
                    exam.DateAdded = DateTime.Now;

                    exam.IsActive = true;

                    db.Employee_Exams.Add(exam);
                    db.SaveChanges();

                    return true;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public Boolean saveEmployeeExamMarks(EmployeeExamMarks EmployeeExamMark, int ExamID, string EmployeeID)
        {
            try
            {
                //if (!employeeValidation.ValidateEmplyeeExamMark(EmployeeExamMark, error)) return false;

                using (HRMSEntities db = new HRMSEntities())
                {
                    Employee_ExamMarks exam = db.Employee_ExamMarks.Where(e => e.ExamID == ExamID && e.EmployeeID == EmployeeExamMark.EmployeeID).FirstOrDefault();

                    if (exam == null)
                    {
                        Employee_ExamMarks examMark = new Employee_ExamMarks();

                        examMark.ExamID = ExamID;
                        examMark.EmployeeID = EmployeeExamMark.EmployeeID;

                        examMark.PKETMarks = EmployeeExamMark.PKETMarks;
                        examMark.DetailingScore = EmployeeExamMark.DetailingScore;

                        examMark.CreatedByID = EmployeeID;
                        examMark.AddedBy = EmployeeID;
                        examMark.DateAdded = DateTime.Now;

                        db.Employee_ExamMarks.Add(examMark);
                    }
                    else
                    {
                        exam.EmployeeID = EmployeeExamMark.EmployeeID;

                        exam.PKETMarks = EmployeeExamMark.PKETMarks;
                        exam.DetailingScore = EmployeeExamMark.DetailingScore;

                        exam.DateUpdated = DateTime.Now;
                        exam.UpdatedByID = EmployeeID;
                    }

                    db.SaveChanges();

                    return true;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public List<Employee_Exams> getExamList()
        {
            try
            {
                using (HRMSEntities db = new HRMSEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;
                    return db.Employee_Exams.Where(e => e.IsActive == true).OrderByDescending(e => e.ExamDate).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public object getExamEmployeeMarks(int ExamID, string EmployeeID)
        {
            try
            {
                using (HRMSEntities db = new HRMSEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;
                    var Exam = db.Employee_Exams.Where(e => e.ExamID == ExamID && e.IsActive == true).FirstOrDefault();

                    var examID = new SqlParameter("@ExamID", ExamID);
                    var employeeID = new SqlParameter("@EmployeeID", EmployeeID);

                    var ExamDetails = db.Database.SqlQuery<EmployeesExamMarks>("getEmployeesExamMarks @EmployeeID, @ExamID", examID, employeeID).ToList();

                    return new { Exam, ExamDetails };
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean deleteExam(int ExamID, string EmployeeID)
        {
            try
            {
                using (HRMSEntities db = new HRMSEntities())
                {
                    Employee_Exams exam = db.Employee_Exams.Where(e => e.ExamID == ExamID).FirstOrDefault();

                    if (exam != null)
                    {
                        exam.IsActive = false;
                        exam.UpdatedBy = EmployeeID;
                        exam.DateUpdated = DateTime.Now;
                        db.SaveChanges();
                    }
                    return true;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public Boolean deleteEmployeeFromExam(int ExamID, string EmployeeID)
        {
            try
            {
                using (HRMSEntities db = new HRMSEntities())
                {
                    Employee_ExamMarks exam = db.Employee_ExamMarks.Where(e => e.ExamID == ExamID && e.EmployeeID == EmployeeID).FirstOrDefault();

                    if (exam != null)
                    {
                        db.Employee_ExamMarks.Remove(exam);
                        db.SaveChanges();
                    }

                    return true;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }
    }
}