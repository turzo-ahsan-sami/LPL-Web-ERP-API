using LabaidMIS.Classes.Employee;
using System;

namespace LabaidMIS.Data.Validation
{
    public class EmployeeValidation
    {
        //public string ValidateEmplyeeExam(EmployeeExam employeeExam)
        //{
        //    if (string.IsNullOrEmpty(employeeExam.ExamName))
        //        return "ExamName missing";
        //    if (string.IsNullOrEmpty(employeeExam.ExamDate.ToString()))
        //        return "ExamDate missing";
        //    if (string.IsNullOrEmpty(employeeExam.PassMark.ToString()))
        //        return "PassMark missing";
        //    if (string.IsNullOrEmpty(employeeExam.TotalMarks.ToString()))
        //        return "TotalMarks missing";
        //    if (string.IsNullOrEmpty(employeeExam.AddedBy))
        //        return "AddedBy missing";

        //    return "";
        //}

        //public string ValidateEmplyeeExamMark(EmployeeExamMarks employeeExamMarks)
        //{
        //    if (string.IsNullOrEmpty(employeeExamMarks.ExamID.ToString()))
        //        return "ExamID missing";
        //    if (string.IsNullOrEmpty(employeeExamMarks.EmployeeID))
        //        return "EmployeeID missing";
        //    if (string.IsNullOrEmpty(employeeExamMarks.Marks.ToString()))
        //        return "Marks missing";
        //    if (string.IsNullOrEmpty(employeeExamMarks.AddedBy))
        //        return "AddedBy missing";

        //    return "";
        //}

        public Boolean ValidateEmplyeeExam(EmployeeExam employeeExam, Exception Error)
        {
            string Message = "";
            if (string.IsNullOrEmpty(employeeExam.ExamName)) Message = "ExamName missing ";
            if (string.IsNullOrEmpty(employeeExam.ExamDate.ToString())) Message += "ExamDate missing ";
            if (string.IsNullOrEmpty(employeeExam.PassMark.ToString())) Message += "PassMark missing ";
            if (string.IsNullOrEmpty(employeeExam.TotalMarks.ToString())) Message += "TotalMarks missing ";
            if (string.IsNullOrEmpty(employeeExam.EmployeeID)) Message += "Employee ID missing ";

            Error = new Exception(Message);
            if (string.IsNullOrEmpty(Message)) return true;
            else return false;
        }

        public Boolean ValidateEmplyeeExamMark(EmployeeExamMarks employeeExamMarks, Exception Error)
        {
            string Message = "";
            if (string.IsNullOrEmpty(employeeExamMarks.ExamID.ToString())) Message = "ExamID missing ";
            if (string.IsNullOrEmpty(employeeExamMarks.EmployeeID)) Message = "EmployeeID missing ";
            //if (string.IsNullOrEmpty(employeeExamMarks.Marks.ToString())) Message = "Marks missing ";

            Error = new Exception(Message);
            if (string.IsNullOrEmpty(Message)) return true;
            else return false;
        }
    }
}