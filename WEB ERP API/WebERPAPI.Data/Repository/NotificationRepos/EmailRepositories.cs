using System.Collections.Generic;
using System.IO;
using WebERPAPI.DTO.Inventory.Requisitions;
using WebERPAPI.DTO.Notification;
using WebERPAPI.Data.Repository.Inventory;
using WebERPAPI.Data.Models.PROCESSERVER;

namespace WebERPAPI.Data.Repository.NotificationRepos
{
    public class EmailRepositories
    {
        private UserRepositories uRepo = new UserRepositories();
        private string EmailSubject = "Email Notification";
        private string fullPath = "";

        public EmailRepositories()
        {
            try
            {
                fullPath = System.Web.Hosting.HostingEnvironment.MapPath("~/StaticContent/emailformat");
            }
            catch { }
        }

        // UPDATE REQUISITION

        public void SendEmailForRequsitionUpdate(string RequisitionCode, List<POReqDetail> OldRequisitionDetails)
        {
            try
            {
                RequisitionRepositories repo = new RequisitionRepositories();

                Requisition requisition = repo.getRequisition(RequisitionCode);
                List<RequisitionDetails> Details = repo.getRequisitionDetails(RequisitionCode);

                var filePath = Path.Combine(fullPath, "RequisitionUpdateEmail.html");

                EmailContentRepositories eRepo = new EmailContentRepositories();
                eRepo.TemplateFilepath = filePath;

                var emailContent = eRepo.getRequsitionUpdateContent(requisition, Details, OldRequisitionDetails);

                EmailSubject = "Requisition [" + RequisitionCode + "] has been updated by PPIC";

                // SEND EMAIL
                var sentSuccess = uRepo.sendEmail("", EmailRecipients.UpdatedRequisition, "", EmailSubject, emailContent);
            }
            catch { }
        }
    }
}