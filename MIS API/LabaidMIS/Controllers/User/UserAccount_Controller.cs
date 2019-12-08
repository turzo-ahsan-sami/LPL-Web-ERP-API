using LabaidMIS.BusinessLogic.User;
using LabaidMIS.Classes;
using LabaidMIS.Classes.Employee;
using LabaidMIS.Classes.User;
using LabaidMIS.Data.Repository;
using System.Net;
using System.Net.Http;
using System.Web.Http;
using System.Web.Http.Cors;

namespace LabaidMIS.Controllers
{
    [Authorize]
    [EnableCors("*", "*", "*")]
    public class UserAccount_Controller : ApiController
    {
        private UserRepositories repo = new UserRepositories();
        private UserAccount ua = new UserAccount();

        [HttpPost]
        [Route("~/api/user/create/new")]
        public HttpResponseMessage createUserAccount([FromBody] NewUserDetails NewUser)
        {
            return MISResponse.Return(ua.createUserAccount(NewUser), repo.error, Request);
        }

        [HttpPost]
        [Route("~/api/hrms/employee/save")]
        public HttpResponseMessage updateEmployeeContact([FromBody] EmployeeDetails employee)
        {
            return MISResponse.Return(ua.updateUserContact(employee), ua.Error, Request);
        }

        [Authorize]
        [HttpGet]
        [Route("~/api/employee/list/{locationid}")]
        public HttpResponseMessage getActiveEmployees(string locationid)
        {
            return MISResponse.Return(ua.getOfficeEmployees(locationid), ua.Error, Request);
        }

        [HttpGet]
        [Route("~/api/office/location/list")]
        public HttpResponseMessage getOfficeLocations()
        {
            return MISResponse.Return(ua.getOfficeLocations(), ua.Error, Request);
        }

        [Authorize]
        [HttpGet]
        [Route("~/api/employee/images/list/{locationid}")]
        public HttpResponseMessage getOfficeActiveEmployeesWithImages(string locationid)
        {
            return MISResponse.Return(ua.getOfficeEmployees(locationid), ua.Error, Request);
        }

        [Authorize]
        [HttpGet]
        [Route("~/api/employee/details/{employeeid}")]
        public HttpResponseMessage getEmployeeDetails(string employeeid)
        {
            return MISResponse.Return(ua.getEmployeeDetails(employeeid), ua.Error, Request);
        }

        [HttpGet]
        [Route("~/api/user/privilege/list/{userid}")]
        public HttpResponseMessage getUserPrivileges(int userid)
        {
            return MISResponse.Return(ua.getUserPrivileges(userid), ua.Error, Request);
        }

        [HttpPost]
        [Route("~/api/user/privilege/create")]
        public HttpResponseMessage updateUserPrivilege([FromBody] CommonDataEntryClass Privilege)
        {
            return MISResponse.Return(ua.updateUserPrivilege(Privilege), ua.Error, Request);
        }

        [HttpPost]
        [Route("~/api/user/privilege/create/multiple")]
        public HttpResponseMessage setMultipleUserPrivilege([FromBody] MulitpleUserPrivilege data)
        {
            return MISResponse.Return(ua.setMultipleUserPrivilege(data), ua.Error, Request);
        }

        [HttpGet]
        [Route("~/api/user/info/active/{searchtype}/{searchvalue}")]
        public HttpResponseMessage getActiveUserInfo(string searchtype, string searchvalue)
        {
            return MISResponse.Return(ua.getActiveUserInfo(searchtype, searchvalue), ua.Error, Request);
        }

        [HttpPost]
        [Route("~/api/user/password/change/{userid}/{currentpassword}/{newpassword}")]
        public HttpResponseMessage updateUserPassword(int userid, string currentPassword, string newpassword)
        {
            return MISResponse.Return(repo.updateUserPassword(userid, currentPassword, newpassword), repo.error, Request, "Successfully updated");
        }

        [HttpPost]
        [Route("~/api/user/email/password/change/{userid}")]
        public HttpResponseMessage updateUserEmailPassword([FromBody] UserOfficeEmailDetails user, int userid)
        {
            return MISResponse.Return(repo.updateUserEmailPassword(userid, user.EmailPassword), repo.error, Request, "Successfully updated");
        }

        [HttpGet]
        [Route("~/api/user/favorite/menu/{userid}")]
        public HttpResponseMessage getUserFavoriteMenus(string userid)
        {
            return MISResponse.Return(repo.getUserFavoriteMenus(userid), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/user/privileged/menu/{userid}")]
        public HttpResponseMessage getUserPrivilegedMenu(string userid)
        {
            return MISResponse.Return(repo.getUserFavoriteMenus(userid), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/it/login/{employeecode}")]
        public HttpResponseMessage setITLoging(string employeecode)
        {
            return MISResponse.Return(repo.setITLoging(employeecode), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/user/short/details/{employeecode}")]
        public HttpResponseMessage getUserShortDetails(string employeecode)
        {
            return MISResponse.Return(repo.getUserShortDetails(employeecode), repo.error, Request);
        }

        [HttpPost]
        [Route("~/api/user/sms/send")]
        public HttpResponseMessage sendUserSMS([FromBody] UserSMS sms)
        {
            return MISResponse.Return(repo.sendUserSMS(sms), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/user/menu/browsing/history/details/{userid}")]
        public HttpResponseMessage getUserMenuBrowsingHistory(string userid)
        {
            return MISResponse.Return(repo.getUserMenuBrowsingHistory(userid), repo.error, Request);
        }

        // Don't Use MISResponse for this API
        [HttpGet]
        [Route("~/api/user/last/notification/{userid}/{notificationid}/{route}")]
        public HttpResponseMessage getLastNotification(string userid, string notificationid, string route)
        {
            return Request.CreateResponse(HttpStatusCode.OK, repo.getLastNotification(userid, notificationid, Library.JSONSerialize.DecodeBase64(route)));
            //return MISResponse.Return(, repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/user/menu/browsing/history/{userid}")]
        public HttpResponseMessage getUserBrowsingHistory(string userid)
        {
            return MISResponse.Return(repo.getUserBrowsingHistory(userid), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/employee/has/nouseraccount")]
        public HttpResponseMessage getSalesEmployeeHasNoUserAccount()
        {
            return MISResponse.Return(repo.getSalesEmployeeHasNoUserAccount(), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/user/active/total")]
        public HttpResponseMessage getActiveUserTotal()
        {
            return MISResponse.Return(repo.getActiveUserTotal(), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/user/active/menu/list")]
        public HttpResponseMessage getActiveUserList()
        {
            return MISResponse.Return(repo.getActiveUserList(), repo.error, Request);
        }

        [HttpPost]
        [Route("~/api/update/client/details")]
        public HttpResponseMessage updateLogDetails([FromBody] ClientDetails info)
        {
            return MISResponse.Return(repo.updateLogDetails(info.UserID, info.GUID, info.DeviceInfo, info.LocationInfo), repo.error, Request);
        }
    }
}