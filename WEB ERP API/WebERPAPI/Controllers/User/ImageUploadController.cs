using System;
using System.Collections.Generic;
using System.Net;
using System.Net.Http;
using System.Threading.Tasks;
using System.Web;
using System.Web.Http;
using WebERPAPI.Data.Repository;

namespace WebERPAPI.Controllers
{
    //[Authorize]
    public class ImageUploadController : ApiController
    {
        [Route("~/api/image/upload/{employeeid}/{uploadtype}")]
        [HttpPost]
        public async Task<HttpResponseMessage> PostUserImage(string employeeid, int uploadtype)
        {
            Dictionary<string, object> dict = new Dictionary<string, object>();
            try
            {
                var httpRequest = HttpContext.Current.Request;
                string imageLocation = "";

                foreach (string file in httpRequest.Files)
                {
                    HttpResponseMessage response = Request.CreateResponse(HttpStatusCode.Created);

                    var postedFile = httpRequest.Files[file];
                    if (postedFile != null && postedFile.ContentLength > 0)
                    {
                        int MaxContentLength = 1024 * 1024 * 1; //Size = 1 MB

                        IList<string> AllowedFileExtensions = new List<string> { ".jpg", ".gif", ".png" };
                        var ext = postedFile.FileName.Substring(postedFile.FileName.LastIndexOf('.'));
                        var extension = ext.ToLower();
                        if (!AllowedFileExtensions.Contains(extension))
                        {
                            var message = string.Format("Please Upload image of type .jpg,.gif,.png.");

                            dict.Add("error", message);
                            return Request.CreateResponse(HttpStatusCode.BadRequest, dict);
                        }
                        else if (postedFile.ContentLength > MaxContentLength)
                        {
                            var message = string.Format("Please Upload a file upto 1 mb.");

                            dict.Add("error", message);
                            return Request.CreateResponse(HttpStatusCode.BadRequest, dict);
                        }
                        else
                        {
                            //YourModelProperty.imageurl = userInfo.email_id + extension;
                            //  where you want to attach your imageurl

                            //if needed write the code to update the table
                            if (uploadtype == 0) imageLocation = "attachment/signature/" + employeeid + extension;
                            else if (uploadtype == 1) imageLocation = "attachment/profileimage/" + employeeid + extension;

                            var fullPath = HttpContext.Current.Server.MapPath("~/" + imageLocation);
                            //Userimage myfolder name where i want to save my image

                            Scripting.moveFile(fullPath);

                            //if (File.Exists(fullPath))
                            //{
                            //    return Request.CreateErrorResponse(HttpStatusCode.NotFound, "Unable to delete existing file." + Scripting.error);
                            //}

                            postedFile.SaveAs(fullPath);

                            UserRepositories user = new UserRepositories();

                            if (uploadtype == 0)
                            {
                                if (user.uploadEmployeeSignature(employeeid, employeeid + extension))
                                {
                                    var message = string.Format("Successfully uploaded signature");
                                    return Request.CreateErrorResponse(HttpStatusCode.Created, message);
                                }
                            }
                            else
                            {
                                if (user.uploadEmployeeProfilePicture(employeeid, employeeid + extension))
                                {
                                    var message = string.Format("Successfully uploaded profile picture");
                                    return Request.CreateErrorResponse(HttpStatusCode.Created, message);
                                }
                            }
                        }
                    }

                    var message1 = string.Format(imageLocation);
                    return Request.CreateErrorResponse(HttpStatusCode.Created, message1);
                }
                var res = string.Format("Please Upload a image.");
                dict.Add("error", res);
                return Request.CreateResponse(HttpStatusCode.NotFound, dict);
            }
            catch (Exception ex)
            {
                var res = string.Format(ex.Message);
                dict.Add("error", res);
                return Request.CreateResponse(HttpStatusCode.NotFound, dict);
            }
        }
    }
}