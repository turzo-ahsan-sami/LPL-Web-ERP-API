using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Accounts;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.DTO.Inventory.Procurement;
using WebERPAPI.Data.Models.PROCESSERVER;

namespace WebERPAPI.Data.Repository.Inventory
{
    public class SupplierRepositories : ISupplierRepositories
    {
        public Exception error = new Exception();

        public List<SupplierNonProduction> getSupplierList()
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.Database.SqlQuery<SupplierNonProduction>("getSupplierListNP").ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Supplier getSupplierDetails(string SupplierID)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;
                    return db.Suppliers.Where(s => s.SupplierID == SupplierID).FirstOrDefault();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<SupplierPurchaseHistory> getSupplierPurchaseHistory(string SupplierID, string MaterialCode = "0")
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var supplierID = new SqlParameter("@SupplierID", SupplierID);
                    var materialCode = new SqlParameter("@MaterialCode", MaterialCode);

                    return db.Database.SqlQuery<SupplierPurchaseHistory>("getSupplierPurchaseHistory @SupplierID, @MaterialCode", supplierID, materialCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean saveSupplierTDS(SupplierTDSNew TDS)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var billGroup = db.Bill_GroupType.Where(b => b.BillGroupName == TDS.BillGroupName).FirstOrDefault();

                    var tds = db.Supplier_TDS.Where(b => b.SupplierCode == TDS.SupplierCode && b.BillGroupID == billGroup.ID).FirstOrDefault();

                    if (tds == null)
                    {
                        Supplier_TDS newTDS = new Supplier_TDS();

                        newTDS.SupplierCode = TDS.SupplierCode;
                        newTDS.BillGroupID = billGroup.ID;
                        newTDS.TDSPercent = TDS.TDSPercent;
                        newTDS.CreatedOn = DateTime.Now;

                        db.Supplier_TDS.Add(newTDS);
                    }
                    else
                    {
                        tds.TDSPercent = TDS.TDSPercent;
                        tds.UpdatedOn = DateTime.Now;
                    }

                    db.SaveChanges();
                }

                return true;
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public Boolean saveSupplierDesign(SupplierDesignSubmitNew Item, string FilePath)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var materialDesign = db.Supplier_Design_Submit.Where(b => b.RequisitionCode == Item.RequisitionCode && b.MaterialCode == Item.MaterialCode && b.SupplierCode == Item.SupplierCode).FirstOrDefault();

                    if (materialDesign == null)
                    {
                        Supplier_Design_Submit newTDS = new Supplier_Design_Submit();

                        newTDS.SupplierCode = Item.SupplierCode;
                        newTDS.RequisitionCode = Item.RequisitionCode;
                        newTDS.MaterialCode = Item.MaterialCode;
                        newTDS.Remarks = Item.Remarks;
                        newTDS.CreatedOn = DateTime.Now;
                        newTDS.CreatedByID = Item.CreatedByID;
                        if (Item.SendEmail == 1) newTDS.IsEmailSent = sendEmailForDesignSubmit(Item, FilePath);

                        db.Supplier_Design_Submit.Add(newTDS);
                    }

                    db.SaveChanges();
                }

                return true;
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        private Boolean sendEmailForDesignSubmit(SupplierDesignSubmitNew item, string FilePath)
        {
            try
            {
                UserRepositories uRepo = new UserRepositories();
                SupplierRepositories sRepo = new SupplierRepositories();

                string EmailSubject = "";

                //Making Email format
                var content = getDesignSubmitEmailFormat(item, FilePath, ref EmailSubject);

                Supplier supplier = sRepo.getSupplierDetails(item.SupplierCode);

                // SEND EMAIL
                return uRepo.sendEmail("LPL03397", supplier.Email, "zakir@labaidpharma.com;softadmin@labaidpharma.com;", EmailSubject, content);
                //return uRepo.sendEmail("LPL03397", "mehedi.sun@gmail.com", "zakir@labaidpharma.com;", EmailSubject, content);
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public decimal getSupplierFinancialYearBillTotal(string SupplierCode, int FinancialYearID = 1)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var financialYearID = new SqlParameter("@FinancialYearID", FinancialYearID);
                    var supplierCode = new SqlParameter("@SupplierCode", SupplierCode);

                    var val = db.Database.SqlQuery<SingleValueDecimal>("getSupplierFinancialYearBillTotal @FinancialYearID, @SupplierCode", financialYearID, supplierCode).FirstOrDefault();
                    if (val != null && val.ReturnValue != null) return val.ReturnValue.GetValueOrDefault();
                    return 0;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return 0;
            }
        }

        public List<SupplierTDS> getSupplierTDSList(string SupplierCode, string BillGroupName)
        {
            try
            {
                List<SupplierTDS> report = new List<SupplierTDS>();

                using (InventoryEntities db = new InventoryEntities())
                {
                    var billGroup = db.Bill_GroupType.Where(s => s.BillGroupName == BillGroupName).ToList();
                    var tds = db.Supplier_TDS.Where(s => s.SupplierCode == SupplierCode).ToList();

                    foreach (Bill_GroupType bg in billGroup)
                    {
                        SupplierTDS rpt = new SupplierTDS();

                        var td = tds.Where(t => t.BillGroupID == bg.ID).FirstOrDefault();
                        rpt.BillGroupID = bg.ID;
                        rpt.BillGroupName = bg.BillGroupName;

                        if (td != null) rpt.TDSPercent = td.TDSPercent;

                        report.Add(rpt);
                    }
                }

                return report;
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public string getDesignSubmitEmailFormat(SupplierDesignSubmitNew Item, string TemplateFilepath, ref string EmailSubject)
        {
            try
            {
                UserRepositories repo = new UserRepositories();
                MaterialRepositories mRepo = new MaterialRepositories();
                RequisitionRepositories rRepo = new RequisitionRepositories();

                string emailContent = "";
                Scripting.readFile(ref emailContent, TemplateFilepath);

                string productDescription = "";
                int index = 1;

                string remarks = "", subject = "Please take design for ";

                using (InventoryEntities db = new InventoryEntities())
                {
                    Comparative_Study_Details material = db.Comparative_Study_Details.Where(c => c.MaterialCode == Item.MaterialCode && c.RequisitionCode == Item.RequisitionCode).FirstOrDefault();
                    Material mat = mRepo.getMaterialDetails(material.MaterialCode);
                    POReqDetail pod = db.POReqDetails.Where(m => m.MaterialCode == Item.MaterialCode && m.RequisitionID == Item.RequisitionCode).FirstOrDefault();

                    var MaterialRequisition = rRepo.getMaterialRequisitionDetails(material.RequisitionCode, material.MaterialCode);

                    productDescription += "<tr>";

                    productDescription += "<td style='max-width: 50px; text-align: center'>" + index + "</td>";

                    productDescription += "<td style='max-width: 500px; word-wrap: break-word; text-align: left;'><strong>" + mat.MaterialName + "</strong>";
                    if (!string.IsNullOrEmpty(mat.ShortSpec)) productDescription += "<br/><br/><br/> Specification: " + mat.ShortSpec + "</td>";
                    if (subject.Length < 150) subject += mat.MaterialName;

                    productDescription += "<td style='max-width: 100px; text-align: center'>" + pod.VersionNo + "</td>";
                    productDescription += "<td style='max-width: 100px; text-align: center'>" + material.Quantity + "</td>";
                    productDescription += "<td style='max-width: 50px; text-align: center'>" + mat.UOM + "</td>";

                    productDescription += "</tr>";
                }

                EmailSubject = Scripting.removeLastComma(subject);

                emailContent = emailContent.Replace("[REMARKS]", "Remarks: <br/>" + remarks);
                emailContent = emailContent.Replace("[MESSAGE]", Item.Message);

                emailContent = emailContent.Replace("[PRODUCT_DESCRIPTION]", productDescription);
                emailContent = emailContent.Replace("[SIGNATURE]", repo.getEmailSignature("LPL03397"));

                //Scripting.writeFile(ref emailContent, Path.Combine(TemplatePath, "quotationinvitation.html"));
                return emailContent;
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<SupplierList> getSupplierAndIndentorList()
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.Database.SqlQuery<SupplierList>("getSupplierList").ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean updateSupplier(Supplier supplier)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var sup = db.Suppliers.Where(s => s.SupplierID == supplier.SupplierID).FirstOrDefault();

                    if (sup != null)
                    {
                        sup.ContactPerson = supplier.ContactPerson;
                        sup.Fax = supplier.Fax;
                        sup.Phone = supplier.Phone;
                        sup.Address = supplier.Address;
                        sup.Email = supplier.Email;

                        sup.DateUpdated = DateTime.Now;
                    }
                    db.SaveChanges();
                }

                return true;
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public object getSupplierSupplyChainProfile(SearchTag sTag)
        {
            try
            {
                DateTime dateFrom = DateTime.Now.AddMonths(-6);

                using (InventoryEntities db = new InventoryEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    var Supplier = (from s in db.Suppliers
                                    where s.SupplierID == sTag.Code
                                    select new { SupplierName = s.SupplierName, Address = s.Address }).FirstOrDefault();

                    var CS = (from cs in db.Comparative_Study
                              join cd in db.Comparative_Study_Details on cs.ID equals cd.CSID
                              join m in db.Materials on cd.MaterialCode equals m.MaterialCode
                              where cd.SupplierCode == sTag.Code && cs.CreatedOn >= dateFrom
                              orderby cs.CreatedOn descending
                              select new { cs.CSCode, m.MaterialName, cs.CreatedOn }).Take(10).ToList();

                    var PurchaseOrders = (from po in db.POMasters
                                          join pd in db.PODetails on po.POID equals pd.POID
                                          join m in db.Materials on pd.MaterialCode equals m.MaterialCode
                                          where po.SupplierID == sTag.Code && po.DateAdded >= dateFrom
                                          orderby po.DateAdded descending
                                          select new { po.POID, m.MaterialName, po.DateAdded }).Take(10).ToList();

                    return new { sTag, Supplier, CS, PurchaseOrders };
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<SupplierList> getSupplierBySearch(string SearchText)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    return (from s in db.Suppliers
                            where s.SupplierName.Contains(SearchText)
                            select new SupplierList
                            {
                                SupplierID = s.SupplierID,
                                SupplierName = s.SupplierName,
                                Address = s.Address,
                                ContactPerson = s.ContactPerson,
                                Email = s.Email,
                                Phone = s.Phone,
                                SupplierType = s.SupplierType
                            }).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public object getSupplierShortProfileBySearch(SearchTag sTag, string SearchText)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    var Supplier = (from m in db.Suppliers
                                    where m.SupplierName.Contains(SearchText)
                                    select m).Take(10).ToList();

                    var ProfileData = getSupplierShortProfile(Supplier[0].SupplierID);
                    return new { sTag, Supplier, ProfileData };
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public object getSupplierShortProfile(string SupplierCode)
        {
            try
            {
                DateTime dateFrom = DateTime.Now.AddMonths(-6);

                using (InventoryEntities db = new InventoryEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    var CS = (from cs in db.Comparative_Study
                              join cd in db.Comparative_Study_Details on cs.ID equals cd.CSID
                              join m in db.Materials on cd.MaterialCode equals m.MaterialCode
                              join prd in db.POReqDetails on new { req = cd.RequisitionCode, mat = cd.MaterialCode } equals new { req = prd.RequisitionID, mat = prd.MaterialCode }
                              where cd.SupplierCode == SupplierCode && cs.CreatedOn >= dateFrom
                              orderby cs.CreatedOn descending
                              select new { cs.CSCode, m.MaterialName, cd.Quantity, Rate = cd.Price, Date = cs.CreatedOn, RequisitionCode = prd.RequisitionID }).Take(10).ToList();

                    return new { CS };
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public MaterialSourceApproval getMaterialSourceApproval(string SupplierCode, string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;
                    return db.MaterialSourceApprovals.FirstOrDefault(m => m.MaterialCode == MaterialCode && m.SupplierID == SupplierCode);
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<SupplierMaterialList> getSupplierMaterialList(string SupplierID)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var supplierID = new SqlParameter("@SupplierID", SupplierID);
                    return db.Database.SqlQuery<SupplierMaterialList>("getSupplierMaterialList @SupplierID", supplierID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<PurchaseOrderSupplier> getPurchaseOrderSupplier(string SupplierType)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var supplierType = new SqlParameter("@SupplierType", SupplierType);
                    return db.Database.SqlQuery<PurchaseOrderSupplier>("getPurchaseOrderSupplier @SupplierType", supplierType).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<SupplierNonProduction> getMainGroupSuppliers(int MainGroupID)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    return
                        (from gs in db.Inventory_MainGroup_Suppliers
                         join s in db.Suppliers on gs.SupplierCode equals s.SupplierID
                         where gs.MainGroupID == MainGroupID
                         select new SupplierNonProduction
                         {
                             SupplierCode = gs.SupplierCode,
                             SupplierName = s.SupplierName,
                             ContactPerson = s.ContactPerson,
                             Phone = s.Phone,
                             Email = s.Email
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
    }
}