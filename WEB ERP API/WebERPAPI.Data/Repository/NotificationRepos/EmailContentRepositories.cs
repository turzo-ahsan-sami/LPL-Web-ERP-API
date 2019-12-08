using System;
using System.Collections.Generic;
using System.Linq;
using WebERPAPI.DTO.Inventory.Requisitions;
using WebERPAPI.Data.Models.PROCESSERVER;

namespace WebERPAPI.Data.Repository.NotificationRepos
{
    public class EmailContentRepositories
    {
        public string TemplateFilepath = "";
        private string MIS_Link = "https://www.lplmis.com/erp/#/general/report?code=";

        public string getRequsitionUpdateContent(Requisition requisition, List<RequisitionDetails> Details, List<POReqDetail> OldRequisitionDetails)
        {
            try
            {
                //MaterialRepositories mRepo = new MaterialRepositories();
                UserRepositories repo = new UserRepositories();

                string requisitionMaster = "";
                string requisitionDetails = "";
                int index = 0;
                //decimal totalAmount = 0, amount = 0;

                string emailContent = "";

                Scripting.readFile(ref emailContent, TemplateFilepath);

                requisitionMaster += "<tr>";

                requisitionMaster += "<td><a href='" + MIS_Link + requisition.RequisitionID + "'>" + requisition.RequisitionID + "</a></td>";
                requisitionMaster += "<td style='width: 90px'>" + (requisition.ReqDate == null ? "" : DateTime.Parse(requisition.ReqDate.ToString()).ToString("dd MMM yyyy")) + "</td>";
                requisitionMaster += "<td>" + requisition.EmployeeName.Replace("Mr.", "") + "</td>";
                requisitionMaster += "<td>" + requisition.Remarks + "</td>";
                requisitionMaster += "<td style='width: 90px'>" + (requisition.CreatedOn == null ? "" : DateTime.Parse(requisition.CreatedOn.ToString()).ToString("dd MMM yyyy")) + "</td>";
                requisitionMaster += "<td style='width: 90px'>" + (requisition.ApprovedOn == null ? "" : DateTime.Parse(requisition.ApprovedOn.ToString()).ToString("dd MMM yyyy")) + "</td>"; ;

                requisitionMaster += "</tr>";

                decimal oldQuantity = 0, changeQuantity = 0;

                using (InventoryEntities db = new InventoryEntities())
                {
                    oldQuantity = changeQuantity = 0;

                    foreach (RequisitionDetails item in Details)
                    {
                        Material material = db.Materials.Where(m => m.MaterialCode == item.MaterialCode).FirstOrDefault();

                        if (OldRequisitionDetails != null)
                        {
                            var details = OldRequisitionDetails.FirstOrDefault(m => m.MaterialCode == item.MaterialCode);
                            if (details != null)
                            {
                                oldQuantity = details.Qty;
                                changeQuantity = item.Qty.GetValueOrDefault() - oldQuantity;
                            }
                        }

                        index++;

                        requisitionDetails += "<tr>";

                        requisitionDetails += "<td text-align: center'>" + index + "</td>";

                        requisitionDetails +=
                            "<td style='max-width: 500px; word-wrap: break-word; text-align: left;'>" + "<strong>" + item.MaterialName + "</strong> <br>";

                        requisitionDetails +=
                            material.MaterialCode + "&nbsp;|&nbsp;" +
                            "Ver." + item.VersionNo + "&nbsp;|&nbsp;" +
                            "Gr." + (String.IsNullOrEmpty(material.MaterialGrade) ? "N/A" : material.MaterialGrade) + "&nbsp;|&nbsp;" +
                            "Src. " + material.Source +
                            (String.IsNullOrEmpty(material.ShortSpec) ? "" : "<br/><small>" + material.ShortSpec + "</small>");

                        requisitionDetails += "</td>";

                        requisitionDetails += "<td style='max-width: 100px; text-align: center'>" + oldQuantity + "<small> " + material.UOM + "</small></td>";
                        requisitionDetails += "<td style='max-width: 100px; text-align: center'>" + item.Qty + "<small> " + material.UOM + "</small></td>";
                        requisitionDetails += "<td style='max-width: 100px; text-align: center'>" + changeQuantity + "<small> " + material.UOM + "</small></td>";
                        requisitionDetails += "<td style='max-width: 100px; text-align: center'>" + item.DeliveryDate.ToString("dd MMM yyyy") + "</td>";

                        requisitionDetails += "</tr>";
                    }
                }

                //emailContent = emailContent.Replace("[MESSAGE]", Message);

                emailContent = emailContent.Replace("[REQUISITION_MASTER]", requisitionMaster);
                emailContent = emailContent.Replace("[REQUISITION_DETAILS]", requisitionDetails);

                //emailContent = emailContent.Replace("[SIGNATURE]", repo.getEmailSignature(EmployeeCode));

                return emailContent;
            }
            catch (Exception ex)
            {
                //error = ex;
                return "";
            }
        }
    }
}