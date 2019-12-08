using System;
using System.Collections.Generic;
using System.IO;
using System.Net;
using System.Net.Http;
using System.Web;
using System.Web.Http;
using System.Web.Script.Serialization;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.DTO.User;
using WebERPAPI.Data.Repository;
using WebERPAPI.Data.Repository.Inventory.ComparativeStudy;

namespace WebERPAPI.Controllers.Inventory
{
    [Authorize]
    public class ComparativeStudyLocal_Controller : ApiController
    {
        private ComparativeStudyRepositories repo = new ComparativeStudyRepositories();
        private ComparativeStudyImportRepositories iRepo = new ComparativeStudyImportRepositories();
        private UserRepositories uRepo = new UserRepositories();

        [HttpGet]
        [Route("~/api/inventory/comparative/study/report/{cscode}")]
        public HttpResponseMessage getComparativeStudyReport(string cscode)
        {
            return MISResponse.Return(repo.getComparativeStudyReport(cscode), repo.error, Request);
        }

        //[HttpGet]
        //[Route("~/api/inventory/comparative/study/list/{approvestatus}")]
        //public HttpResponseMessage getComparativeStudyList(int approvestatus)
        //{
        //    return MISResponse.Return(repo.getComparativeStudyList(approvestatus), repo.error, Request);
        //}

        [HttpGet]
        [Route("~/api/inventory/comparative/study/local/{departmentcode}")]
        public HttpResponseMessage getComparativeStudyLocal(string departmentcode)
        {
            // Review = SCM, Accounts review = ACC, Marketing Verify = MAR, Management Approval = ADM
            return MISResponse.Return(repo.getComparativeStudyLocalMaterial(departmentcode, "0"), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/comparative/study/internal/approval/materials/{datefrom}/{dateto}")]
        public HttpResponseMessage getComparativeStudyImport(string datefrom, string dateto)
        {
            return MISResponse.Return(repo.getComparativeStudyInternalApprovalMaterials(datefrom, dateto), repo.error, Request);
        }

        //LOCAL

        [HttpPost]
        [Route("~/api/inventory/comparative/study/save")]
        public HttpResponseMessage saveComparativeStudy([FromBody] ComparativeStudyData data)
        {
            try
            {
                string jsonString = Library.JSONSerialize.DecodeBase64(data.Data);

                JavaScriptSerializer ser = new JavaScriptSerializer();
                List<ComparativeStudyDetails> logs = ser.Deserialize<List<ComparativeStudyDetails>>(jsonString);

                int CSID = repo.saveComparativeStudy(data.EmployeeID, data.Remarks);
                if (CSID <= 0) return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);

                foreach (ComparativeStudyDetails item in logs)
                {
                    if (!string.IsNullOrEmpty(item.MaterialCode)) repo.data.MaterialCode = item.MaterialCode;
                    repo.saveComparativeStudyDetails(CSID, item);

                    // Save Remarks
                    repo.saveComparativeStudyRemarks(CSID, "", data.EmployeeID, item.Remarks, false);
                }

                MISResponse.saveUserActivities("CS_NEW_LOCAL", repo.data);

                return MISResponse.Return(true, repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpPut]
        [Route("~/api/inventory/comparative/study/update")]
        public HttpResponseMessage updateComparativeStudy([FromBody] ComparativeStudyData data)
        {
            try
            {
                string jsonString = Library.JSONSerialize.DecodeBase64(data.Data);

                JavaScriptSerializer ser = new JavaScriptSerializer();
                List<ComparativeStudyDetails> logs = ser.Deserialize<List<ComparativeStudyDetails>>(jsonString);

                foreach (ComparativeStudyDetails item in logs) repo.saveComparativeStudyDetails(data.CSID, item);

                MISResponse.saveUserActivities("CS_UPDATE", repo.data);

                return MISResponse.Return(true, repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpDelete]
        [Route("~/api/inventory/comparative/study/delete/{csid}")]
        public HttpResponseMessage deleteComparativeStudy(int csid)
        {
            return MISResponse.Return(repo.deleteComparativeStudy(csid), repo.error, Request, "Successfully Deleted");
        }

        [HttpDelete]
        [Route("~/api/inventory/comparative/study/material/supplier/delete/{csid}/{materialcode}/{suppliercode}")]
        public HttpResponseMessage deleteComparativeStudyMaterialSupplier(int csid, string materialcode, string suppliercode)
        {
            return MISResponse.Return(repo.deleteComparativeStudyMaterialSupplier(csid, materialcode, suppliercode), repo.error, Request, "Successfully Deleted");
        }

        [HttpDelete]
        [Route("~/api/inventory/comparative/study/material/delete/{csid}/{materialcode}")]
        public HttpResponseMessage deleteComparativeStudyMaterial(int csid, string materialcode)
        {
            return MISResponse.Return(repo.deleteComparativeStudyMaterial(csid, materialcode), repo.error, Request, "Successfully Deleted");
        }

        [HttpPost]
        [Route("~/api/inventory/comparative/study/review/save")]
        public HttpResponseMessage updateComparativeStudyReview([FromBody] ComparativeStudyData CSDetails)
        {
            try
            {
                string jsonString = Library.JSONSerialize.DecodeBase64(CSDetails.Data);
                JavaScriptSerializer ser = new JavaScriptSerializer();
                List<ComparativeStudyDetails> logs = ser.Deserialize<List<ComparativeStudyDetails>>(jsonString);
                List<ComparativeStudyApprovalData> emailItems = new List<ComparativeStudyApprovalData>();

                foreach (ComparativeStudyDetails item in logs)
                {
                    repo.approveComparativeStudy(CSDetails, item, CSDetails.CSID, 1);

                    // Save Remarks
                    repo.saveComparativeStudyRemarks(CSDetails.CSID, "", CSDetails.EmployeeID, CSDetails.Remarks, false);

                    ComparativeStudyApprovalData eitem = new ComparativeStudyApprovalData();
                    eitem.CSID = item.CSID.GetValueOrDefault();
                    eitem.MaterialCode = item.MaterialCode;
                    eitem.EmployeeID = CSDetails.EmployeeID;

                    emailItems.Add(eitem);
                }

                SendCSEmail(emailItems, CSDetails, "Commercial: CS reviewed material details", "taher@labaidpharma.com;zakir@labaidpharma.com;softadmin@labaidpharma.com;mahbub.sharawar@labaidpharma.com;");
                uRepo.saveUserNotification(CSDetails.EmployeeID, "CS Reviewed", "Commercial: CS reviewed material details", "0", NotificationModule.Accounts_CS_Notification);

                MISResponse.saveUserActivities("CS_SCM_REVIEW_LOCAL", repo.data);

                return MISResponse.Return(true, repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }

            //return MISResponse.Return(repo.approveComparativeStudy(CSDetails, CSDetails.CSID, 1), repo.error, Request, "Successfully updated");
        }

        [HttpPost]
        [Route("~/api/inventory/comparative/study/account/approve")]
        public HttpResponseMessage comparativeStudyAccountsApprove([FromBody] ComparativeStudyData CSDetails)
        {
            try
            {
                string jsonString = Library.JSONSerialize.DecodeBase64(CSDetails.Data);
                JavaScriptSerializer ser = new JavaScriptSerializer();
                List<ComparativeStudyDetails> logs = ser.Deserialize<List<ComparativeStudyDetails>>(jsonString);
                List<ComparativeStudyApprovalData> emailItems = new List<ComparativeStudyApprovalData>();

                foreach (ComparativeStudyDetails item in logs)
                {
                    ComparativeStudyApprovalData eitem = new ComparativeStudyApprovalData();

                    repo.approveComparativeStudy(CSDetails, item, item.CSID.GetValueOrDefault(), 2);

                    // Save Remarks
                    repo.saveComparativeStudyRemarks(CSDetails.CSID, "", CSDetails.EmployeeID, CSDetails.Remarks, false);

                    eitem.CSID = item.CSID.GetValueOrDefault();
                    eitem.MaterialCode = item.MaterialCode;
                    eitem.EmployeeID = CSDetails.EmployeeID;

                    emailItems.Add(eitem);
                }

                // Sending email
                SendCSEmail(emailItems, CSDetails, "ACCOUNTS : CS reviewed material details", "zakir@labaidpharma.com;softadmin@labaidpharma.com;mahbub.sharawar@labaidpharma.com;");

                uRepo.saveUserNotification(CSDetails.EmployeeID, "CS Reviewed", "ACCOUNTS: CS reviewed material details", "0", NotificationModule.SCM_CS_Notification);

                MISResponse.saveUserActivities("CS_ACCOUNTS_REVIEW_LOCAL", repo.data);

                return MISResponse.Return(true, repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpPost]
        [Route("~/api/inventory/comparative/study/marketing/approve")]
        public HttpResponseMessage comparativeStudyMarketingApprove([FromBody] ComparativeStudyData CSDetails)
        {
            try
            {
                string jsonString = Library.JSONSerialize.DecodeBase64(CSDetails.Data);
                JavaScriptSerializer ser = new JavaScriptSerializer();
                List<ComparativeStudyDetails> logs = ser.Deserialize<List<ComparativeStudyDetails>>(jsonString);

                foreach (ComparativeStudyDetails item in logs) repo.approveComparativeStudy(CSDetails, item, item.CSID.GetValueOrDefault(), 3);

                //SendCSEmail(logs, CSDetails, "Comparative Study verified material details", "zakir@labaidpharma.com;softadmin@labaidpharma.com;taher@labaidpharma.com;mahbub.sharawar@labaidpharma.com;");

                return MISResponse.Return(true, repo.error, Request, "Successfully updated");
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpPost]
        [Route("~/api/inventory/comparative/study/management/approve")]
        public HttpResponseMessage comparativeStudyManagementApprove([FromBody] ComparativeStudyData CSDetails)
        {
            try
            {
                string jsonString = Library.JSONSerialize.DecodeBase64(CSDetails.Data);
                JavaScriptSerializer ser = new JavaScriptSerializer();
                List<ComparativeStudyDetails> logs = ser.Deserialize<List<ComparativeStudyDetails>>(jsonString);

                int InternalApprovalID = 0;
                if (logs.Count > 0)
                {
                    InternalApprovalID = repo.saveInternalApproval(CSDetails.EmployeeID);
                    if (InternalApprovalID > 0)
                    {
                        foreach (ComparativeStudyDetails item in logs)
                        {
                            if (repo.approveComparativeStudy(CSDetails, item, item.CSID.GetValueOrDefault(), 4))
                            {
                                repo.saveInternalApprovalDetails(InternalApprovalID, item.CSID.GetValueOrDefault(), item.MaterialCode);
                            }
                        }
                    }

                    //SendCSEmail(logs, CSDetails, "Comparative Study approved material details", "zakir@labaidpharma.com;softadmin@labaidpharma.com;taher@labaidpharma.com;mahbub.sharawar@labaidpharma.com;");
                }
                uRepo.saveUserNotification(CSDetails.EmployeeID, "CS Reviewed", "Management: CS reviewed material details", "0", NotificationModule.SCM_CS_Notification);

                MISResponse.saveUserActivities("CS_MANAGEMENT_APPROVE_LOCAL", repo.data);

                return MISResponse.Return(true, repo.error, Request, "Successfully updated");
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        public void SendCSEmail(List<ComparativeStudyApprovalData> logs, ComparativeStudyData CSDetails, string EmailSubject, string ReceipientEmails)
        {
            try
            {
                UserRepositories uRepo = new UserRepositories();

                var fullPath = HttpContext.Current.Server.MapPath("~/StaticContent/emailformat");
                var filePath = Path.Combine(fullPath, "ComparativeStudyInternalEmail.html");

                var emailContent = repo.sendComparativeStudyEmail(logs, CSDetails.EmployeeID, filePath, EmailSubject);

                // SEND EMAIL
                var sentSuccess = uRepo.sendEmail("", ReceipientEmails, "", EmailSubject, emailContent);
                //var sentSuccess = uRepo.sendEmail(CSDetails.EmployeeID, ReceipientEmails, "", EmailSubject, emailContent);
            }
            catch { }
        }

        [HttpGet]
        [Route("~/api/inventory/comparative/study/import/internal/approval/materials/{datefrom}/{dateto}")]
        public HttpResponseMessage getInternalApprovalMaterials(string datefrom, string dateto)
        {
            return MISResponse.Return(iRepo.getInternalApprovalMaterials(datefrom, dateto), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/internal/approval/import/indentor/materials/{indentorcode}")]
        public HttpResponseMessage getInternalApprovalIndentorMaterials(string indentorcode)
        {
            return MISResponse.Return(iRepo.getInternalApprovalSupplierAndMaterials(indentorcode), repo.error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/comparative/study/request/for/correction/import")]
        public HttpResponseMessage requestForCorrectionImport([FromBody] CommonDataEntryClass Data)
        {
            return MISResponse.Return(iRepo.requestForCorrection(Data), repo.error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/comparative/study/request/for/correction/local")]
        public HttpResponseMessage requestForCorrectionLocal([FromBody] CommonDataEntryClass Data)
        {
            return MISResponse.Return(repo.requestForCorrection(Data), repo.error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/comparative/study/local/cancel")]
        public HttpResponseMessage cancelComparativeStudyLocal([FromBody] CommonDataEntryClass Data)
        {
            return MISResponse.Return(repo.cancelComparativeStudy(Data), repo.error, Request);
        }

        [HttpPost]
        [Route("~/api/comparative/study/local/rollback")]
        public HttpResponseMessage rollbackComparativeStudy([FromBody] CommonDataEntryClass Data)
        {
            return MISResponse.Return(repo.rollbackComparativeStudy(Data), repo.error, Request);
        }
    }
}