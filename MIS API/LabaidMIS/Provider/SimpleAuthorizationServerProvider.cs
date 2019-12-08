using LabaidMIS.Classes.Employee;
using LabaidMIS.Data.Models.PROCESSERVER;
using LabaidMIS.Data.Repository;
using Microsoft.Owin.Security;
using Microsoft.Owin.Security.OAuth;
using System;
using System.Collections.Generic;
using System.Security.Claims;
using System.Threading.Tasks;
using System.Web.Http.Cors;

namespace LabaidMIS.Provider
{
    [EnableCors(origins: "*", headers: "*", methods: "*")]
    public class SimpleAuthorizationServerProvider : OAuthAuthorizationServerProvider
    {
        private readonly string _publicClientId;
        private readonly int MAX_TIMEOUT_SECONDS = 32400;

        public override async Task ValidateClientAuthentication(OAuthValidateClientAuthenticationContext context)
        {
            context.Validated(); //
        }

        public override async Task GrantResourceOwnerCredentials(OAuthGrantResourceOwnerCredentialsContext context)
        {
            var identity = new ClaimsIdentity(context.Options.AuthenticationType);
            //context.OwinContext.Response.Headers.Add("Access-Control-Allow-Origin", new[] { "*" });

            RegisterRepo repo = new RegisterRepo();

            tblUser user = new tblUser();
            user.UserCode = Scripting.validateLoginString(context.UserName);
            user.Password = context.Password;

            LoggedUserDetails userDetails = repo.ValidateUserLogin(user);
            if (userDetails == null) return;

            ClaimsIdentity oAuthIdentity =
            new ClaimsIdentity(context.Options.AuthenticationType);
            ClaimsIdentity cookiesIdentity =
            new ClaimsIdentity(context.Options.AuthenticationType);

            AuthenticationProperties properties = CreateProperties(userDetails, "", context.UserName);
            AuthenticationTicket ticket =
            new AuthenticationTicket(oAuthIdentity, properties);
            context.Validated(ticket);
            context.Request.Context.Authentication.SignIn(cookiesIdentity);
        }

        public override Task TokenEndpoint(OAuthTokenEndpointContext context)
        {
            foreach (KeyValuePair<string,
            string> property in context.Properties.Dictionary)
            {
                context.AdditionalResponseParameters.Add(property.Key, property.Value);
            }

            if (context.TokenIssued)
            {
                context.Properties.ExpiresUtc = DateTimeOffset.Now.AddSeconds(MAX_TIMEOUT_SECONDS);
            }

            return Task.FromResult<object>(null);
        }

        //public override Task ValidateClientAuthentication
        //(OAuthValidateClientAuthenticationContext context)
        //{
        //    // Resource owner password credentials does not provide a client ID.
        //    if (context.ClientId == null)
        //    {
        //        context.Validated();
        //    }

        //    return Task.FromResult<object>(null);
        //}

        public override Task ValidateClientRedirectUri
        (OAuthValidateClientRedirectUriContext context)
        {
            if (context.ClientId == _publicClientId)
            {
                Uri expectedRootUri = new Uri(context.Request.Uri, "/");

                if (expectedRootUri.AbsoluteUri == context.RedirectUri)
                {
                    context.Validated();
                }
            }

            return Task.FromResult<object>(null);
        }

        public static AuthenticationProperties CreateProperties(LoggedUserDetails user, string ClientIP, string userName)
        {
            UserRepositories userRepo = new UserRepositories();
            userRepo.saveUserLogDetails(user.UserID.GetValueOrDefault(), ClientIP);

            string UserID = "", UserCode = "", EmployeeID = "", EmployeeName = "", Firstname = "",
                Department = "", LocationCode = "", Email = "", Designation = "", ProfileImagename = "",
                SignatureFilename = "", DepotCode = "", LocationLevel = "", Mobile = "", dob = "";

            if (user.UserID != null) UserID = user.UserID.ToString();
            if (user.UserCode != null) UserCode = user.UserCode;
            if (user.Firstname != null) Firstname = user.Firstname;
            if (user.EmployeeName != null) EmployeeName = user.EmployeeName;
            if (user.EmployeeID != null) EmployeeID = user.EmployeeID;
            if (user.Email != null) Email = user.Email;
            if (user.Mobile != null) Mobile = user.Mobile;
            if (user.Department != null) Department = user.Department;
            if (user.Designation != null) Designation = user.Designation;

            if (user.DepotCode != null) DepotCode = user.DepotCode;
            if (user.LocationCode != null) LocationCode = user.LocationCode;
            if (user.LocationLevel != null) LocationLevel = user.LocationLevel;

            if (user.ProfileImagename != null) ProfileImagename = user.ProfileImagename;
            if (user.SignatureFilename != null) SignatureFilename = user.SignatureFilename;
            if (user.DOB != null) dob = user.DOB.GetValueOrDefault().ToString();

            IDictionary<string, string>
            data = new Dictionary<string, string>
            {
                { "userid", UserID },
                { "usercode", UserCode },
                { "firstname", Firstname },
                { "employeename", EmployeeName},
                { "employeeid", EmployeeID},

                { "depotcode", DepotCode },
                { "locationcode", LocationCode },
                { "locationlevel", LocationLevel },

                { "locationname", ""},
                { "department", Department},
                { "designation", Designation},
                { "email", Email},
                { "mobile", Mobile},
                { "profileimagename", ProfileImagename},
                { "signaturefilename", SignatureFilename},
                { "dob", dob}
            };
            return new AuthenticationProperties(data);
        }
    }
}