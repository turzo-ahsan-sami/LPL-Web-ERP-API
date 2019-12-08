using LabaidMIS.Classes.Employee;
using System;

namespace LabaidMIS.Data.Repository.HRMS
{
    public interface IEmployeeRepositories
    {
        bool saveManualAttendanceEmployee(string EmployeeCode, string CreatedByID, bool SelectionStatus);

        Boolean saveEmployeeExam(EmployeeExam employeeExam);

        Boolean saveEmployeeExamMarks(EmployeeExamMarks EmployeeExamMark, int ExamID, string EmployeeID);
    }
}