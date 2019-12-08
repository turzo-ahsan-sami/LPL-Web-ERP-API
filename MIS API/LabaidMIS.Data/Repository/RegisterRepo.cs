using LabaidMIS.Classes.Employee;
using LabaidMIS.Data.Models.PROCESSERVER;
using LPLERP.Common;
using System;
using System.Data.SqlClient;
using System.Linq;

namespace LabaidMIS.Data.Repository
{
    public class RegisterRepo
    {
        public Exception error = new Exception();
        public string LocationID = "";
        public string Department = "";
        public string Designation = "";

        private SystemManagerEntities db = new SystemManagerEntities();

        public LoggedUserDetails ValidateUserLogin(tblUser user)
        {
            try
            {
                var encryptedPass = new Encryption().EncryptWord(user.Password);
                tblUser result;
                LoggedUserDetails userDetails = new LoggedUserDetails();

                if (user.UserCode.IndexOf("@") > -1)
                {
                    result = db.tblUsers.Where(u => u.Email == user.UserCode && u.Password == encryptedPass).FirstOrDefault();
                }
                else result = db.tblUsers.Where(u => u.UserCode == user.UserCode && u.Password == encryptedPass).FirstOrDefault();

                if (result != null && result.UserCode != null)
                {
                    using (HRMSEntities db = new HRMSEntities())
                    {
                        var userCode = new SqlParameter("@UserCode", user.UserCode);
                        return db.Database.SqlQuery<LoggedUserDetails>("getLoggedUserDetails @UserCode", userCode).FirstOrDefault();
                    }
                }

                return null;
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }
    }
}