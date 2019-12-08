using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.IO;
using System.Linq;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Employee;
using WebERPAPI.DTO.User;
using WebERPAPI.Data.Models.PROCESSERVER;
using WebERPAPI.Data.Repository.Sales;

namespace WebERPAPI.Data.Repository
{
    public class UserRepositories //: IUserRepositories
    {
        public Exception error = new Exception();

        public List<Location> getLocationList()
        {
            try
            {
                using (SystemManagerEntities db = new SystemManagerEntities())
                {
                    return db.Locations.ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<EmployeeDetails> getOfficeEmployees(string LocationID)
        {
            try
            {
                var locationID = new SqlParameter("@LocationID", LocationID);
                using (HRMSEntities db = new HRMSEntities())
                {
                    return db.Database.SqlQuery<EmployeeDetails>("getOfficeActiveEmployees @LocationID,''", locationID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<EmployeeDetails> searchEmployee(string SearchText)
        {
            try
            {
                var searchText = new SqlParameter("@SearchText", SearchText);
                using (HRMSEntities db = new HRMSEntities())
                {
                    return db.Database.SqlQuery<EmployeeDetails>("getEmployeesSearch @SearchText", searchText).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<EmployeeDetails> getOfficeEmployeeDetailsWithImages(string LocationID)
        {
            try
            {
                var locationID = new SqlParameter("@LocationID", LocationID);
                using (HRMSEntities db = new HRMSEntities())
                {
                    return db.Database.SqlQuery<EmployeeDetails>("getOfficeEmployeeDetailsWithImages @LocationID,''", locationID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public EmployeeDetails getEmployeeDetails(string EmployeeID)
        {
            try
            {
                var empid = new SqlParameter("@EmployeeID", EmployeeID);
                using (HRMSEntities db = new HRMSEntities())
                {
                    return db.Database.SqlQuery<EmployeeDetails>("getOfficeActiveEmployees '',@EmployeeID", empid).FirstOrDefault();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<UserPrivilege> getUserPrivileges(int UserID)
        {
            try
            {
                var userid = new SqlParameter("@UserID", UserID);

                using (SystemManagerEntities db = new SystemManagerEntities())
                {
                    return db.Database.SqlQuery<UserPrivilege>("getUserPrivilegedMenu @UserId", userid).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean saveUserPrivilege(int UserID, int MenuId, int Indx, Boolean action, int UpdatedById)
        {
            try
            {
                using (SystemManagerEntities db = new SystemManagerEntities())
                {
                    var privilege = db.Web_UserPrivileges.Where(p => p.UserId == UserID && p.MenuId == MenuId).FirstOrDefault();

                    if (privilege == null)
                    {
                        // SAVE NEW
                        Web_UserPrivileges up = new Web_UserPrivileges();
                        up.MenuId = MenuId;
                        up.UserId = UserID;
                        if (Indx == 0) up.HasInsert = action;
                        else if (Indx == 1) up.HasUpdate = action;
                        else if (Indx == 2) up.HasDelete = action;
                        else if (Indx == 3) up.HasPrint = action;
                        else if (Indx == 4) up.HasFullAccess = action;
                        else if (Indx == 5) up.HasView = action;
                        else if (Indx == 6) up.HasReview = action;
                        else if (Indx == 7) up.HasVerify = action;
                        else if (Indx == 8) up.HasApprove = action;

                        up.UpdatedById = UpdatedById;
                        up.UpdatedOn = DateTime.Now;

                        db.Web_UserPrivileges.Add(up);

                        db.SaveChanges();
                    }
                    else
                    {
                        //UPDATE

                        if (Indx == 0) privilege.HasInsert = action;
                        else if (Indx == 1) privilege.HasUpdate = action;
                        else if (Indx == 2) privilege.HasDelete = action;
                        else if (Indx == 3) privilege.HasPrint = action;
                        else if (Indx == 4) privilege.HasFullAccess = action;
                        else if (Indx == 5) privilege.HasView = action;
                        else if (Indx == 6) privilege.HasReview = action;
                        else if (Indx == 7) privilege.HasVerify = action;
                        else if (Indx == 8) privilege.HasApprove = action;

                        privilege.UpdatedById = UpdatedById;
                        privilege.UpdatedOn = DateTime.Now;

                        db.SaveChanges();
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

        public Boolean saveUserLogDetails(int UserID, string userDetails)
        {
            try
            {
                using (SystemManagerEntities sms = new SystemManagerEntities())
                {
                    Web_UserLogDetails log = new Web_UserLogDetails();
                    log.Logtime = DateTime.Now;
                    log.UserID = UserID;
                    log.DeviceDetails = userDetails;

                    sms.Web_UserLogDetails.Add(log);

                    sms.SaveChanges();
                }
                return true;
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public Boolean updateLogDetails(int userID, string GUID, string DeviceInfo, string LocationInfo)
        {
            try
            {
                if (userID == 0) return true;
                if (string.IsNullOrEmpty(DeviceInfo)) return true;
            }
            catch { }
            try
            {
                saveUserDevice(userID, GUID, DeviceInfo, LocationInfo);
            }
            catch { }

            try
            {
                using (SystemManagerEntities sms = new SystemManagerEntities())
                {
                    Web_UserLogDetails log = sms.Web_UserLogDetails.Where(u => u.UserID == userID).OrderByDescending(t => t.Logtime).FirstOrDefault();

                    if (log == null) return true;
                    log.DeviceDetails = DeviceInfo;
                    log.LocationDetails = LocationInfo;
                    log.IPAddress = "";
                    log.GUID = GUID;

                    sms.SaveChanges();
                }
                return true;
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public bool saveUserDevice(int UserID, string GUID, string DeviceInfo, string LocationInfo)
        {
            try
            {
                if (UserID == 0) return true;
                string[] st = LocationInfo.Split(',');

                string IPAddress = "", Latitude = "", Longitude = "";

                if (!string.IsNullOrEmpty(LocationInfo) && st.Length > 0)
                {
                    IPAddress = st[0];
                    Latitude = st[4];
                    Longitude = st[5];
                }

                using (SystemManagerEntities db = new SystemManagerEntities())
                {
                    var userID = new SqlParameter("@UserID", UserID);
                    var gUID = new SqlParameter("@GUID", GUID);
                    var ipAddress = new SqlParameter("@IPAddress", IPAddress);
                    var deviceInfo = new SqlParameter("@DeviceDetails", DeviceInfo);
                    var locationDetails = new SqlParameter("@LocationDetails", LocationInfo);
                    var latitude = new SqlParameter("@Latitude", Scripting.valueDouble(Latitude));
                    var longitude = new SqlParameter("@Longitude", Scripting.valueDouble(Longitude));

                    var result = db.Database.ExecuteSqlCommand("saveUserMachine @UserID, @IPAddress, @GUID, @DeviceDetails, @LocationDetails, @Latitude, @Longitude"
                            , userID, ipAddress, gUID, locationDetails, deviceInfo, latitude, longitude);

                    return true;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public Boolean updateUserContact(EmployeeDetails emp)
        {
            try
            {
                using (SystemManagerEntities sms = new SystemManagerEntities())
                {
                    tblUser user = sms.tblUsers.Where(u => u.EmployeeCode == emp.EmployeeID).FirstOrDefault();
                    if (user != null)
                    {
                        user.Email = emp.Email;
                        sms.SaveChanges();
                    }
                }

                using (HRMSEntities sms = new HRMSEntities())
                {
                    Employee employee = sms.Employees.Where(u => u.EmployeeID == emp.EmployeeID).FirstOrDefault();

                    if (employee != null)
                    {
                        employee.Email = emp.Email;
                        employee.Mobile = emp.Mobile;

                        sms.SaveChanges();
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

        public Boolean updateUserPassword(int UserID, string CurrentPassword, string NewPassword)
        {
            try
            {
                string currentPass = new LPLERP.Common.Encryption().EncryptWord(CurrentPassword);
                string encodedPass = new LPLERP.Common.Encryption().EncryptWord(NewPassword);

                using (SystemManagerEntities sms = new SystemManagerEntities())
                {
                    tblUser user = sms.tblUsers.Where(u => u.UserId == UserID).FirstOrDefault();
                    if (user != null)
                    {
                        if (user.Password.CompareTo(currentPass) == 0)
                        {
                            user.Password = encodedPass;
                            sms.SaveChanges();
                        }
                        else
                        {
                            error = new Exception("Incorrect current password");
                            return false;
                        }
                    }
                    else
                    {
                        error = new Exception("Failed to find user information");
                        return false;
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

        public Boolean updateUserEmailPassword(int UserID, string NewPassword)
        {
            try
            {
                string encodedPass = new LPLERP.Common.Encryption().EncryptWord(NewPassword);

                using (SystemManagerEntities sms = new SystemManagerEntities())
                {
                    tblUser user = sms.tblUsers.Where(u => u.UserId == UserID).FirstOrDefault();
                    if (user != null)
                    {
                        user.EmailPassword = encodedPass;
                        sms.SaveChanges();
                    }
                    else
                    {
                        error = new Exception("Failed to find user information");
                        return false;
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

        public Boolean uploadEmployeeSignature(string employeeID, string ImageLocation)
        {
            try
            {
                using (HRMSEntities db = new HRMSEntities())
                {
                    var emps = db.Employee_Uploads.Where(e => e.EmployeeID == employeeID).FirstOrDefault();

                    if (emps == null)
                    {
                        Employee_Uploads es = new Employee_Uploads();
                        es.EmployeeID = employeeID;
                        es.SignatureFilename = ImageLocation;
                        es.UpdatedOn = DateTime.Now;

                        db.Employee_Uploads.Add(es);
                    }
                    else
                    {
                        emps.SignatureFilename = ImageLocation;
                        emps.UpdatedOn = DateTime.Now;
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

        public Boolean uploadEmployeeProfilePicture(string employeeID, string ImageLocation)
        {
            try
            {
                using (HRMSEntities db = new HRMSEntities())
                {
                    var emps = db.Employee_Uploads.Where(e => e.EmployeeID == employeeID).FirstOrDefault();

                    if (emps == null)
                    {
                        Employee_Uploads es = new Employee_Uploads();
                        es.EmployeeID = employeeID;
                        es.ProfileImagename = ImageLocation;
                        es.UpdatedOn = DateTime.Now;

                        db.Employee_Uploads.Add(es);
                    }
                    else
                    {
                        emps.ProfileImagename = ImageLocation;
                        emps.UpdatedOn = DateTime.Now;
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

        public List<SalesManagerEmployeeReport> getSalesManagerEmployees()
        {
            try
            {
                var locationLevel = new SqlParameter("@LocationLevelName", "ALL");
                var parentLocationID = new SqlParameter("@ParentLocationID", -1);

                using (Models.MIS.MISEntities db = new Models.MIS.MISEntities())
                {
                    var employees = db.Database.SqlQuery<SalesManagerEmployee>("getLocationWiseEmployees @LocationLevelName, @ParentLocationID", locationLevel, parentLocationID).ToList();

                    List<SalesManagerEmployeeReport> list = new List<SalesManagerEmployeeReport>();

                    for (int x = 0; x < 5; x++)
                    {
                        SalesManagerEmployeeReport sm = new SalesManagerEmployeeReport();
                        if (x == 0) sm.LocationName = "Operation Area";
                        else if (x == 1) sm.LocationName = "Zone";
                        else if (x == 2) sm.LocationName = "Region";
                        else if (x == 3) sm.LocationName = "Area";
                        else if (x == 4) sm.LocationName = "Territory";

                        sm.Employees = employees.Where(e => e.OrderNo == x).ToList();

                        list.Add(sm);
                    }

                    return list;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<SalesManagerEmployee> getLocationWiseEmployeeList(string LocationLevel, string ParentLocationID)
        {
            try
            {
                if (LocationLevel.CompareTo("0") == 0) LocationLevel = "OA";
                else if (LocationLevel.CompareTo("1") == 0) LocationLevel = "ZONE";
                else if (LocationLevel.CompareTo("2") == 0) LocationLevel = "REGION";
                else if (LocationLevel.CompareTo("3") == 0) LocationLevel = "AREA";
                else if (LocationLevel.CompareTo("4") == 0) LocationLevel = "TERRITORY";

                var locationLevel = new SqlParameter("@LocationLevelName", LocationLevel);
                var parentLocationID = new SqlParameter("@ParentLocationID", ParentLocationID);

                using (Models.MIS.MISEntities db = new Models.MIS.MISEntities())
                {
                    return db.Database.SqlQuery<SalesManagerEmployee>("getLocationWiseEmployees @LocationLevelName, @ParentLocationID", locationLevel, parentLocationID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<EmployeesByLocationCode> getLocationCodeWiseEmployeeList(string LocationID)
        {
            try
            {
                var locationCode = new SqlParameter("@LocationCode", LocationID);

                using (HRMSEntities db = new HRMSEntities())
                {
                    return db.Database.SqlQuery<EmployeesByLocationCode>("getOfficeEmployeeDetailsByLocationCode @LocationCode,1", locationCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<SalesManagerOrganizationalChart> getSalesManagerOrgChart(string LocationLevel, string ParentLocationID)
        {
            try
            {
                if (LocationLevel.CompareTo("0") == 0) LocationLevel = "OA";
                else if (LocationLevel.CompareTo("1") == 0) LocationLevel = "ZONE";
                else if (LocationLevel.CompareTo("2") == 0) LocationLevel = "REGION";
                else if (LocationLevel.CompareTo("3") == 0) LocationLevel = "AREA";
                else if (LocationLevel.CompareTo("4") == 0) LocationLevel = "TERRITORY";

                SalesRepositories repo = new SalesRepositories();

                var locationLevel = new SqlParameter("@LocationLevelName", LocationLevel);
                var parentLocationID = new SqlParameter("@ParentLocationID", ParentLocationID);

                using (Models.MIS.MISEntities db = new Models.MIS.MISEntities())
                {
                    var emps = db.Database.SqlQuery<SalesManagerEmployee>("getLocationWiseEmployees @LocationLevelName, @ParentLocationID", locationLevel, parentLocationID).ToList();
                    var sales = repo.getEmployeeLastThreeMonthSales(LocationLevel, ParentLocationID);

                    List<SalesManagerOrganizationalChart> report = new List<SalesManagerOrganizationalChart>();

                    foreach (var emp in emps)
                    {
                        SalesManagerOrganizationalChart sale = new SalesManagerOrganizationalChart();

                        sale.LocationID = emp.LocationID;
                        sale.ParentLocationID = emp.ParentLocationID;
                        sale.EmployeeID = emp.EmployeeID;
                        sale.EmployeeName = emp.EmployeeName;
                        sale.Mobile = emp.Mobile;
                        sale.JoinningDate = emp.JoinningDate;
                        sale.Designation = emp.Designation;
                        sale.LocationCode = emp.LocationCode;
                        sale.LocationName = emp.LocationName;
                        sale.OrderNo = emp.OrderNo;
                        sale.ProfileImagename = emp.ProfileImagename;
                        sale.SignatureFilename = emp.SignatureFilename;

                        var sl = sales.Where(s => s.EmployeeID == emp.EmployeeID).ToList();
                        if (sl != null)
                        {
                            sale.Sales = new List<EmployeesLastThreeMonthSales>();
                            sale.Sales.AddRange(sl);
                        }

                        report.Add(sale);
                    }

                    return report;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public LoggedUserDetails getUserShortDetails(string EmployeeID)
        {
            try
            {
                using (HRMSEntities db = new HRMSEntities())
                {
                    var employeeID = new SqlParameter("@EmployeeID", EmployeeID);
                    return db.Database.SqlQuery<LoggedUserDetails>("getUserShortDetails @EmployeeID", employeeID).FirstOrDefault();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public bool sendUserSMS(UserSMS sms)
        {
            try
            {
                using (SDEntities db = new SDEntities())
                {
                    if (string.IsNullOrEmpty(sms.RecipientMobileNo) || sms.RecipientMobileNo.IndexOf("76666") == -1)
                    {
                        error = new Exception("Invalid recipient number");
                        return false;
                    }
                    else if (string.IsNullOrEmpty(sms.SMSContent))
                    {
                        error = new Exception("Please enter SMS content");
                        return false;
                    }

                    var RecipientMobileNo = new SqlParameter("@RecipientMobileNo", sms.RecipientMobileNo);
                    var SMSContent = new SqlParameter("@SMSContent", sms.SMSContent);
                    var RecipientEmployeeID = new SqlParameter("@RecipientEmployeeID", sms.RecipientEmployeeID);
                    var Reason = new SqlParameter("@Reason", sms.Reason);
                    var SenderEmployeeID = new SqlParameter("@AddedByID", sms.SenderEmployeeID);

                    var result = db.Database.ExecuteSqlCommand("sendSMSToUser @RecipientMobileNo, @SMSContent, @RecipientEmployeeID, @Reason, @AddedByID", RecipientMobileNo, SMSContent, RecipientEmployeeID, Reason, SenderEmployeeID);
                    return true;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public Boolean employeeImageGenerate()
        {
            try
            {
                using (HRMSEntities db = new HRMSEntities())
                {
                    var emps = db.Database.SqlQuery<EmployeesImage>("getEmployeesImage").ToList();

                    foreach (var empi in emps)
                    {
                        MemoryStream ms = new MemoryStream(empi.EmployeeImage);
                        //Image img = Image.FromStream(ms);
                        //img.Save(empi.EmployeeID, ImageFormat.Bmp);

                        using (FileStream fs = new FileStream("c:\\empimg\\" + empi.EmployeeID + ".jpg", FileMode.Create, FileAccess.ReadWrite))
                        {
                            //thumbBMP.Save(ms, ImageFormat.Jpeg);
                            byte[] bytes = ms.ToArray();
                            fs.Write(bytes, 0, bytes.Length);
                        }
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

        public int updateExistingImage(string ImageSourceLocation)
        {
            try
            {
                string imageName = "";

                int totalUpdated = 0;
                int x = 0;

                using (HRMSEntities db = new HRMSEntities())
                {
                    var emps = db.Employees.Where(e => e.DOS == null).ToList();

                    foreach (var empi in emps)
                    {
                        x++;
                        imageName = empi.EmployeeID + ".jpg";
                        var fullPath = Path.Combine(ImageSourceLocation, imageName);

                        if (!File.Exists(fullPath))
                        {
                            imageName = empi.EmployeeID + ".png";
                            fullPath = Path.Combine(ImageSourceLocation, imageName);
                            if (!File.Exists(fullPath))
                            {
                                imageName = empi.EmployeeID + ".bmp";
                                fullPath = Path.Combine(ImageSourceLocation, imageName);
                            }
                        }

                        if (File.Exists(fullPath))
                        {
                            var emp = db.Employee_Uploads.Where(e => e.EmployeeID == empi.EmployeeID).FirstOrDefault();

                            if (emp == null)
                            {
                                Employee_Uploads es = new Employee_Uploads();
                                es.EmployeeID = empi.EmployeeID;
                                es.ProfileImagename = imageName;
                                es.UpdatedOn = DateTime.Now;

                                db.Employee_Uploads.Add(es);
                                db.SaveChanges();

                                totalUpdated++;
                            }
                            else
                            {
                                if (string.IsNullOrEmpty(emp.ProfileImagename) || (emp.ProfileImagename != imageName))
                                {
                                    emp.ProfileImagename = imageName;
                                    emp.UpdatedOn = DateTime.Now;
                                    db.SaveChanges();
                                    totalUpdated++;
                                }
                            }
                        }
                    }
                }
                return totalUpdated++;
            }
            catch (Exception ex)
            {
                error = ex;
                return 0;
            }
        }

        public Boolean sendEmail(string EmployeeCode, string EmailTo, string EmailCC, string Subject, string HtmlContent)
        {
            try
            {
                // Ignoring email If it comes from TEST SERVER
                using (SystemManagerEntities db = new SystemManagerEntities())
                {
                    if (db.Database.Connection.DataSource.ToString().IndexOf("42.6") > -1) return true;
                }

                LPLMailer mailer = new LPLMailer();

                UserOfficeEmailDetails emp = getUserOfficeEmailDetails(EmployeeCode);

                if (emp == null)
                {
                    emp = new UserOfficeEmailDetails();
                    emp.Email = "softadmin@labaidpharma.com";
                    emp.EmailPassword = "XaJ7@I1FkG";
                }
                else emp.EmailPassword = new LPLERP.Common.Encryption().DecryptWord(emp.EmailPassword);

                if (string.IsNullOrEmpty(emp.EmailPassword) || string.IsNullOrEmpty(emp.Email)) return false;

                var result = mailer.SendMail(emp.Email, emp.EmailPassword, EmailTo, getEmailCC(EmailCC, emp.Email), Subject, HtmlContent, true);
                if (result) return true;
                else
                {
                    error = mailer.error;
                    return false;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public string getEmailCC(string EmailCC, string SenderEmail)
        {
            try
            {
                if (EmailCC.Substring(EmailCC.Length - 1, 1) == ";") return EmailCC + SenderEmail;
                else return EmailCC + ";" + SenderEmail;
            }
            catch { return EmailCC; }
        }

        public string getEmailSignature(string EmployeeCode)
        {
            try
            {
                string signature = "Regards<br/><br/>";

                using (HRMSEntities sms = new HRMSEntities())
                {
                    Employee employee = sms.Employees.Where(u => u.EmployeeID == EmployeeCode).FirstOrDefault();

                    signature += "<strong>" + employee.EmployeeName + "</strong><br/>";
                    signature += "<strong>" + employee.Designation + "</strong><br/>";
                    signature += "<i>Labaid Pharmaceuticals Ltd.</i>";
                }

                return signature;
            }
            catch { return ""; }
        }

        public List<UserFavoriteMenus> getUserFavoriteMenus(string UserID)
        {
            try
            {
                using (SystemManagerEntities db = new SystemManagerEntities())
                {
                    var userid = new SqlParameter("@UserID", UserID);
                    return db.Database.SqlQuery<UserFavoriteMenus>("getUserFavoriteMenus @UserID", userid).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public UserOfficeEmailDetails getUserOfficeEmailDetails(string EmployeeCode)
        {
            try
            {
                using (SystemManagerEntities db = new SystemManagerEntities())
                {
                    var empCode = new SqlParameter("@EmployeeCode", EmployeeCode);
                    return db.Database.SqlQuery<UserOfficeEmailDetails>("getUserOfficeEmailDetails @EmployeeCode", empCode).FirstOrDefault();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public LoggedUserDetails2 setITLoging(string EmployeeCode)
        {
            try
            {
                tblUser user = new tblUser();
                using (SystemManagerEntities db = new SystemManagerEntities())
                {
                    user = db.tblUsers.Where(e => e.EmployeeCode == EmployeeCode).FirstOrDefault();
                }

                using (HRMSEntities db = new HRMSEntities())
                {
                    var userCode = new SqlParameter("@UserCode", user.UserCode);
                    var ituser = db.Database.SqlQuery<LoggedUserDetails2>("getLoggedUserDetails @UserCode", userCode).FirstOrDefault();
                    ituser.isitlogin = true;
                    return ituser;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean createUserAccount(NewUserDetails NewUser)
        {
            try
            {
                if (NewUser.UserCode.Length > 15) NewUser.UserCode = NewUser.UserCode.Substring(0, 15);

                string encodedPass = new LPLERP.Common.Encryption().EncryptWord(NewUser.Password);
                string username = new LPLERP.Common.Encryption().EncryptWord(NewUser.UserCode);

                Employee emp;
                string employeeName = "";

                using (HRMSEntities db = new HRMSEntities())
                {
                    emp = db.Employees.Where(e => e.EmployeeID == NewUser.EmployeeID).FirstOrDefault();
                    if (emp != null) employeeName = emp.EmployeeName;
                }

                using (SystemManagerEntities sms = new SystemManagerEntities())
                {
                    tblUser user = sms.tblUsers.Where(u => u.UserCode == NewUser.UserCode || u.UserName == username || u.EmployeeCode == NewUser.EmployeeID).FirstOrDefault();

                    if (user == null)
                    {
                        tblUser nuser = new tblUser();

                        nuser.UserCode = NewUser.UserCode;
                        nuser.Password = encodedPass;
                        nuser.EmployeeCode = NewUser.EmployeeID;
                        nuser.UserName = username;
                        nuser.DateAdded = DateTime.Now;
                        nuser.IsInternal = true;
                        nuser.IsActive = true;
                        nuser.IsAdmin = false;
                        nuser.IsLoggedIn = false;
                        nuser.IsWebAppAllowed = true;
                        nuser.AddedBy = NewUser.CreatedByID;
                        nuser.Name = employeeName;

                        sms.tblUsers.Add(nuser);
                        sms.SaveChanges();

                        return true;
                    }
                    else
                    {
                        error = new Exception("User already exists");
                        return false;
                    }
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public List<UserPrivilegeNew> getUserPrivilegeNewList(string UserId)
        {
            try
            {
                using (SystemManagerEntities db = new SystemManagerEntities())
                {
                    var userId = new SqlParameter("@UserId", UserId);
                    return db.Database.SqlQuery<UserPrivilegeNew>("getUserPrivilegeNew @UserId", userId).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<UserMenuBrowsingHistory> getUserMenuBrowsingHistory(string UserID)
        {
            try
            {
                using (SystemManagerEntities db = new SystemManagerEntities())
                {
                    var userID = new SqlParameter("@UserID", UserID);

                    return db.Database.SqlQuery<UserMenuBrowsingHistory>("getUserMenuBrowsingHistory @UserID", userID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<LastNotification> getLastNotification(string UserID, string LastNotificationID, string RoutePath)
        {
            try
            {
                if (string.IsNullOrEmpty(LastNotificationID)) LastNotificationID = "0";

                using (SystemManagerEntities db = new SystemManagerEntities())
                {
                    var userID = new SqlParameter("@UserID", UserID);
                    var lastNotificationID = new SqlParameter("@LastNotificationID", LastNotificationID);
                    var routePath = new SqlParameter("@LastActiveRoute", RoutePath);

                    return db.Database.SqlQuery<LastNotification>("getLastNotification @UserID, @LastNotificationID, @LastActiveRoute", userID, lastNotificationID, routePath).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean saveNewNotification(int UserID, int RecipientID, string Title, string Message)
        {
            try
            {
                using (SystemManagerEntities db = new SystemManagerEntities())
                {
                    Notification notify = new Notification();

                    notify.RecepientUserID = RecipientID;
                    notify.Message = Message;
                    notify.Title = Title;
                    notify.IsActive = true;
                    notify.CreatedByID = UserID;
                    notify.CreatedOn = DateTime.Now;

                    db.Notifications.Add(notify);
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

        public Boolean saveUserNotification(string SenderID, string Title, string Message, string RecepientID, string NotificationModuleName)
        {
            try
            {
                using (SystemManagerEntities db = new SystemManagerEntities())
                {
                    var senderID = new SqlParameter("@SenderID", SenderID);
                    var recepientID = new SqlParameter("@RecepientID", RecepientID);
                    var title = new SqlParameter("@Title", Title);
                    var message = new SqlParameter("@Message", Message);
                    var notificationModuleName = new SqlParameter("@NotificationModuleName", NotificationModuleName);

                    db.Database.ExecuteSqlCommand("saveUserNotification @SenderID, @Title, @Message, @RecepientID, @NotificationModuleName", senderID, title, message, recepientID, notificationModuleName);

                    return true;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public Boolean saveNewNotification(string UserID, string RecipientID, string Title, string Message)
        {
            try
            {
                using (SystemManagerEntities db = new SystemManagerEntities())
                {
                    var senderID = new SqlParameter("@SenderID", UserID);
                    var recepientID = new SqlParameter("@RecepientID", RecipientID);
                    var title = new SqlParameter("@Title", Title);
                    var message = new SqlParameter("@Message", Message);

                    db.Database.ExecuteSqlCommand("saveNewNotification @SenderID, @RecepientID, @Title, @Message", senderID, recepientID, title, message);

                    return true;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public List<SalesEmployeeHasNoUserAccount> getSalesEmployeeHasNoUserAccount()
        {
            try
            {
                using (SystemManagerEntities db = new SystemManagerEntities())
                {
                    return db.Database.SqlQuery<SalesEmployeeHasNoUserAccount>("getSalesEmployeeHasNoUserAccount").ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<UserBrowsingHistory> getUserBrowsingHistory(string UserID)
        {
            try
            {
                using (SystemManagerEntities db = new SystemManagerEntities())
                {
                    var userID = new SqlParameter("@UserID", UserID);
                    return db.Database.SqlQuery<UserBrowsingHistory>("getUserBrowsingHistory @UserID", userID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ActiveUserMenu> getActiveUserList()
        {
            try
            {
                using (SystemManagerEntities db = new SystemManagerEntities())
                {
                    return db.Database.SqlQuery<ActiveUserMenu>("getActiveUserList").ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public SingleValueInt getActiveUserTotal()
        {
            try
            {
                using (SystemManagerEntities db = new SystemManagerEntities())
                {
                    return db.Database.SqlQuery<SingleValueInt>("getActiveUserTotal").FirstOrDefault();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<EmployeeInfo> getActiveUserInfo(string SearchType, string SearchValue)
        {
            try
            {
                List<EmployeeInfo> empList = new List<EmployeeInfo>();

                using (SystemManagerEntities db = new SystemManagerEntities())
                {
                    var sType = new SqlParameter("@SearchType", SearchType);
                    var sValue = new SqlParameter("@SearchValue", SearchValue);
                    List<EmployeeInfo> emps = db.Database.SqlQuery<EmployeeInfo>("getUserList @SearchType, @SearchValue", sType, sValue).ToList();

                    foreach (var emp in emps)
                    {
                        EmployeeInfo empInfo = new EmployeeInfo();

                        empInfo.UserId = emp.UserId;
                        empInfo.EmployeeName = emp.EmployeeName;
                        empInfo.UserCode = emp.UserCode;
                        empInfo.Designation = emp.Designation;
                        empInfo.Department = emp.Department;
                        empInfo.Location = emp.Location;
                        empInfo.UserName = new LPLERP.Common.Encryption().DecryptWord(emp.UserName);
                        empInfo.Password = new LPLERP.Common.Encryption().DecryptWord(emp.Password);
                        empInfo.EmployeeID = emp.EmployeeID;
                        empInfo.ProfileImageName = emp.ProfileImageName;
                        empInfo.Mobile = emp.Mobile;

                        empList.Add(empInfo);
                    }
                }

                return empList;
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }
    }
}