using System;
using System.Collections.Generic;
using System.IO;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.Data;
using WebERPAPI.Data.Repository;
using WebERPAPI.Data.Repository.Inventory.ComparativeStudy;

namespace WebERPAPI.BusinessLogic.Notification
{
    public class ComparativeStudyNotification : LogRepositories
    {
        private UserRepositories uRepo = new UserRepositories();
        private string EmailSubject = "Email Notification";
        private string fullPath = "";

        public ComparativeStudyNotification()
        {
            try
            {
                fullPath = System.Web.Hosting.HostingEnvironment.MapPath("~/StaticContent/emailformat");
            }
            catch { }
        }

        public Boolean sendCSEmailImport(List<ComparativeStudyImportApprovalDetails> logs, string EmployeeID, string EmailSubject, string ReceipientEmails)
        {
            try
            {
                if (string.IsNullOrEmpty(fullPath)) return false;

                ComparativeStudyImportRepositories iRepo = new ComparativeStudyImportRepositories();
                var filePath = Path.Combine(fullPath, "ComparativeStudyInternalEmail.html");

                var emailContent = iRepo.sendComparativeStudyImportEmail(logs, EmployeeID, filePath, EmailSubject);

                // SEND EMAIL
                return uRepo.sendEmail("", ReceipientEmails, "", EmailSubject, emailContent);
                //var sentSuccess = uRepo.sendEmail(CSDetails.EmployeeID, ReceipientEmails, "", EmailSubject, emailContent);
            }
            catch (Exception ex)
            {
                setError(ex);
                return false;
            }
        }
    }
}