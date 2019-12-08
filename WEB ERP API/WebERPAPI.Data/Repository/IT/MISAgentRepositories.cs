using System;
using System.Collections.Generic;
using System.Linq;
using WebERPAPI.DTO.Inventory.Material;
using WebERPAPI.Data.Models.PROCESSERVER;
using WebERPAPI.Data.Repository.Inventory;

namespace WebERPAPI.Data.Repository.IT
{
    public class MISAgentRepositories
    {
        public Exception error = new Exception();

        public Boolean sendMaterialLatestGRNMail(string TemplatePath, string TemplateFilepath)
        {
            try
            {
                GRNRepositories repo = new GRNRepositories();
                UserRepositories uRepo = new UserRepositories();

                using (InventoryEntities db = new InventoryEntities())
                {
                    List<LatestGRNDetails> lastGRN = repo.getLastGRNDetails();

                    if (lastGRN.Count() > 0)
                    {
                        string EmailSubject = "";
                        string content = repo.getGRNEmailFormat(lastGRN, TemplatePath, TemplateFilepath, out EmailSubject);

                        // SEND EMAIL
                        var sentSuccess = uRepo.sendEmail("LPL02693", "mahbub.sharawar@labaidpharma.com", "softadmin@labaidpharma.com;ashabur@labaidpharma.com;zakir@labaidpharma.com;apurbo@labaidpharma.com;nizam@labaidpharma.com;mustafa_khalid.shams@labaidpharma.com;sukhi@labaidpharma.com;sudip@labaidpharma.com;shanoor@labaidpharma.com;arpita@labaidpharma.com", EmailSubject, content);
                    }

                    return true;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }
    }
}