using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.DTO.Inventory.Material;
using WebERPAPI.Data.Models.PROCESSERVER;

namespace WebERPAPI.Data.Repository.Inventory
{
    public class GRNRepositories
    {
        public Exception error = new Exception();

        public List<GRNByRequisition> getGRNByRequisition(string RequisitionCode, string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var requisitionCode = new SqlParameter("@RequisitionCode", RequisitionCode);
                    var materialCode = new SqlParameter("@MaterialCode", MaterialCode);

                    return db.Database.SqlQuery<GRNByRequisition>("getGRNByRequisition @RequisitionCode, @MaterialCode", requisitionCode, materialCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<GRNDetailsByRequisition> getGRNDetailsByRequisition(string RequisitionCode, string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var requisitionCode = new SqlParameter("@RequisitionCode", RequisitionCode);
                    var materialCode = new SqlParameter("@MaterialCode", MaterialCode);

                    return db.Database.SqlQuery<GRNDetailsByRequisition>("getGRNDetailsByRequisition  @RequisitionCode, @MaterialCode", requisitionCode, materialCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<GRNDetailsByLC> getGRNDetailsByLC(string LCID)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var lcid = new SqlParameter("@LCID", LCID);
                    return db.Database.SqlQuery<GRNDetailsByLC>("getGRNDetailsByLC  @LCID", lcid).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<LatestGRNDetails> getLatestGRNDetails()
        {
            try
            {
                DateTime oneWeekBefore = DateTime.Now.AddDays(-2);
                using (InventoryEntities db = new InventoryEntities())
                {
                    return (
                           from g in db.GRNMasters
                           join gd in db.GRNDetails on g.GRNID equals gd.GRNID
                           join m in db.Materials on gd.MaterialCode equals m.MaterialCode
                           where g.DateAdded > oneWeekBefore
                           orderby g.DateAdded descending
                           select new LatestGRNDetails
                           {
                               GRNID = g.GRNID,
                               MaterialName = m.MaterialName,
                               MaterialCode = gd.MaterialCode,
                               Quantity = gd.ReceiveQty,
                               GRNDate = g.DateAdded,
                               POID = g.POID,
                               LCID = g.LCID
                           }
                       ).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<LatestGRNDetails> getLastGRNDetails()
        {
            try
            {
                DateTime fiveMinutesAgo = DateTime.Now.AddMinutes(-9);

                using (InventoryEntities db = new InventoryEntities())
                {
                    return (
                           from g in db.GRNMasters
                           join gd in db.GRNDetails on g.GRNID equals gd.GRNID
                           join m in db.Materials on gd.MaterialCode equals m.MaterialCode
                           where g.DateAdded > fiveMinutesAgo
                           orderby g.DateAdded descending
                           select new LatestGRNDetails
                           {
                               GRNID = g.GRNID,
                               MaterialName = m.MaterialName,
                               MaterialCode = gd.MaterialCode,
                               Quantity = gd.ReceiveQty,
                               GRNDate = g.DateAdded,
                               POID = g.POID,
                               LCID = g.LCID
                           }
                       ).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public string getGRNEmailFormat(List<LatestGRNDetails> GRNs, string TemplatePath, string TemplateFilepath, out string EmailSubject)
        {
            try
            {
                UserRepositories repo = new UserRepositories();
                MaterialRepositories mRepo = new MaterialRepositories();

                string emailContent = "";

                Scripting.readFile(ref emailContent, TemplateFilepath);

                string productDescription = "";
                int index = 1;

                string subject = "MIS : GRN Notification for ";

                foreach (LatestGRNDetails material in GRNs)
                {
                    productDescription += "<tr>";

                    productDescription += "<td style='max-width: 50px; text-align: center'>" + index + "</td>";
                    productDescription += "<td style='max-width: 100px; text-align: center'>" + material.GRNID + "</td>";

                    productDescription += "<td style='max-width: 500px; word-wrap: break-word; text-align: left;'>" + material.MaterialName + "";
                    productDescription += "</td>";

                    if (subject.Length < 150) subject += material.MaterialName + ", ";

                    productDescription += "<td style='max-width: 100px; text-align: center'>" + material.Quantity + "</td>";
                    productDescription += "<td style='max-width: 120px; text-align: center'>" + material.GRNDate.GetValueOrDefault().ToString("dd MMM yyyy hh:mm") + "</td>";
                    productDescription += "<td style='max-width: 100px; text-align: center'>" + material.POID + "</td>";
                    productDescription += "<td style='max-width: 100px; text-align: center'>" + material.LCID + "</td>";

                    productDescription += "</tr>";

                    index++;
                }

                emailContent = emailContent.Replace("[GRN_DETAILS]", productDescription);

                List<LatestGRNDetails> lastestGRN = new GRNRepositories().getLatestGRNDetails();
                productDescription = "";

                foreach (LatestGRNDetails material in lastestGRN)
                {
                    if (GRNs != null && GRNs.Count() > 0)
                    {
                        var alreadyExists = GRNs.Where(m => m.GRNID == material.GRNID).FirstOrDefault();
                        if (alreadyExists != null) continue;
                    }

                    productDescription += "<tr>";

                    productDescription += "<td style='max-width: 50px; text-align: center'>" + index + "</td>";
                    productDescription += "<td style='max-width: 100px; text-align: center'>" + material.GRNID + "</td>";

                    productDescription += "<td style='max-width: 500px; word-wrap: break-word; text-align: left;'>" + material.MaterialName + "";
                    productDescription += "</td>";

                    productDescription += "<td style='max-width: 100px; text-align: center'>" + material.Quantity + "</td>";
                    productDescription += "<td style='max-width: 120px; text-align: center'>" + material.GRNDate.GetValueOrDefault().ToString("dd MMM yyyy hh:mm") + "</td>";
                    productDescription += "<td style='max-width: 100px; text-align: center'>" + material.POID + "</td>";
                    productDescription += "<td style='max-width: 100px; text-align: center'>" + material.LCID + "</td>";

                    productDescription += "</tr>";

                    index++;
                }

                EmailSubject = Scripting.removeLastComma(subject);

                emailContent = emailContent.Replace("[LATEST_GRN_DETAILS]", productDescription);

                //Scripting.writeFile(ref emailContent, Path.Combine(TemplatePath, "quotationinvitation.html"));
                return emailContent;
            }
            catch (Exception ex)
            {
                EmailSubject = "";
                error = ex;
                return null;
            }
        }
    }
}