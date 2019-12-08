using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.DTO.Inventory.ProformaInvoice;
using WebERPAPI.Data.Models.PROCESSERVER;

namespace WebERPAPI.Data.Repository.Inventory
{
    public class ProformaInvoiceRepositories
    {
        public Exception error = new Exception();

        public Boolean checkInvitationAlreadyExists(ProformaInvoiceInvite Proforma)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var pi = db.ProformaInvoice_Invitation_Details.Where(p => p.MaterialCode == Proforma.MaterialCode && p.RequisitionCode == Proforma.RequisitionCode).FirstOrDefault();

                    if (pi != null) return true;
                    else return false;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public int saveProformaInvoiceInvitation(string EmployeeID)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    ProformaInvoice_Invitation pinvoice = new ProformaInvoice_Invitation();

                    pinvoice.PICode = getProformaInvoiceInvitationCode();
                    pinvoice.CreatedOn = DateTime.Now;
                    pinvoice.CreatedByID = EmployeeID;

                    db.ProformaInvoice_Invitation.Add(pinvoice);
                    db.SaveChanges();
                    return pinvoice.ID;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return 0;
            }
        }

        public Boolean saveProformaInvoiceInvitationDetails(int PIID, ProformaInvoiceInvite Proforma)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    ProformaInvoice_Invitation_Details pinvoice = new ProformaInvoice_Invitation_Details();

                    pinvoice.PIID = PIID;
                    pinvoice.CSID = Proforma.CSID;
                    pinvoice.RequisitionCode = Proforma.RequisitionCode;
                    pinvoice.MaterialCode = Proforma.MaterialCode;
                    pinvoice.CreatedOn = DateTime.Now;

                    db.ProformaInvoice_Invitation_Details.Add(pinvoice);
                    db.SaveChanges();
                    return true;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public string getProformaInvoiceInvitationCode()
        {
            try
            {
                int total = 0;
                string newPICode = "";
                using (InventoryEntities db = new InventoryEntities())
                {
                    DateTime firstDate = DateTime.Now.AddDays(-(DateTime.Now.Day - 1));
                    total = db.ProformaInvoice_Invitation.Where(c => c.CreatedOn >= firstDate).Count();

                    newPICode = "PI-" + DateTime.Now.ToString("yyMM") + (total + 1).ToString("D3");
                    for (int x = 2; x < 50; x++)
                    {
                        var ns = db.ProformaInvoice_Invitation.Where(c => c.PICode == newPICode).FirstOrDefault();
                        if (ns == null) return newPICode;
                        else newPICode = "PI-" + DateTime.Now.ToString("yyMM") + (total + x).ToString("D3");
                    }
                }
                return newPICode;
            }
            catch { return "DEFAULT"; }
        }

        public List<ProformaInvitations> getProformaInvitations(string PICode, int ReceiveStatus)
        {
            try
            {
                MaterialRepositories mRepo = new MaterialRepositories();

                using (InventoryEntities db = new InventoryEntities())
                {
                    var pICode = new SqlParameter("@PICode", PICode);
                    var receiveStatus = new SqlParameter("@ReceiveStatus", ReceiveStatus);
                    List<ProformaInvitations> data = db.Database.SqlQuery<ProformaInvitations>("getProformaInvitations @PICode, @ReceiveStatus", pICode, receiveStatus).ToList();

                    foreach (ProformaInvitations pi in data)
                    {
                        pi.FinishGoodBrands = mRepo.getFinishGoodBrands(pi.MaterialCode);
                        string BlockStatus = getBlockStatus(pi.MaterialCode, pi.SupplierCode, pi.Rate.GetValueOrDefault(), pi.ModeOfShipment);
                        string[] BS = BlockStatus.Split('_');
                        pi.BlockStatus = BS[0];
                        pi.ReasonToAmendment = BS[1];
                    }

                    return data;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public int saveProformaInvoice(ProformaInvoiceEntry Proforma)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var proforma = db.ProformaInvoices.Where(p => p.PICode == Proforma.PICode).FirstOrDefault();

                    if (proforma == null)
                    {
                        // NEW
                        ProformaInvoice pi = new ProformaInvoice();

                        pi.PICode = Proforma.PICode;
                        pi.PINumber = Proforma.PINumber;
                        pi.RevisedDate = Proforma.RevisedDate;

                        pi.OriginOfGoods = Proforma.OriginOfGoods;
                        pi.PackingInfo = Proforma.PackingInfo;
                        pi.TransShipment = Proforma.TransShipment;
                        pi.PartShipment = Proforma.PartShipment;
                        pi.ShelfLife = Proforma.ShelfLife;
                        pi.DocumentsForExporter = Proforma.DocumentsForExporter;
                        pi.Payment = Proforma.Payment;
                        pi.Delivery = Proforma.Delivery;
                        pi.DeliveryTerm = Proforma.DeliveryTerm;

                        pi.CreatedByID = Proforma.EmployeeID;
                        pi.CreatedOn = DateTime.Now;

                        db.ProformaInvoices.Add(pi);

                        db.SaveChanges();
                        return pi.ID;
                    }
                    else
                    {
                        // UPDATE

                        proforma.PINumber = Proforma.PINumber;
                        proforma.RevisedDate = Proforma.RevisedDate;

                        proforma.OriginOfGoods = Proforma.OriginOfGoods;
                        proforma.PackingInfo = Proforma.PackingInfo;
                        proforma.TransShipment = Proforma.TransShipment;
                        proforma.PartShipment = Proforma.PartShipment;
                        proforma.ShelfLife = Proforma.ShelfLife;
                        proforma.DocumentsForExporter = Proforma.DocumentsForExporter;
                        proforma.Payment = Proforma.Payment;
                        proforma.Delivery = Proforma.Delivery;

                        proforma.UpdatedByID = Proforma.EmployeeID;
                        proforma.UpdatedOn = DateTime.Now;

                        db.SaveChanges();
                        return proforma.ID;
                    }
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return 0;
            }
        }

        public Boolean saveProformaInvoiceDetails(ProformaInvoiceDetails Proforma, int PIID)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var proforma = db.ProformaInvoice_Details.Where(p => p.PIID == PIID && p.MaterialCode == Proforma.MaterialCode && p.RequisitionCode == Proforma.RequisitionCode).FirstOrDefault();

                    if (proforma == null)
                    {
                        // NEW
                        ProformaInvoice_Details pi = new ProformaInvoice_Details();

                        pi.PIID = PIID;
                        pi.HSCode = Proforma.HSCode;
                        pi.CSID = Proforma.CSID;
                        pi.MaterialCode = Proforma.MaterialCode;
                        pi.RequisitionCode = Proforma.RequisitionCode;

                        pi.CurrencyID = Proforma.CurrencyID;
                        pi.Quantity = Proforma.Quantity;
                        pi.Rate = Proforma.Rate;

                        pi.CreatedOn = DateTime.Now;

                        db.ProformaInvoice_Details.Add(pi);
                    }
                    else
                    {
                        // UPDATE
                        proforma.HSCode = Proforma.HSCode;
                        proforma.PIID = PIID;
                        proforma.CSID = Proforma.CSID;
                        proforma.MaterialCode = Proforma.MaterialCode;
                        proforma.RequisitionCode = Proforma.RequisitionCode;

                        proforma.CurrencyID = proforma.CurrencyID;
                        proforma.Quantity = proforma.Quantity;
                        proforma.Rate = proforma.Rate;

                        proforma.UpdatedOn = DateTime.Now;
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

        public object getProformaInvitation(string PICode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    ProformaInvitations PI = getProformaInvitations(PICode, 0).FirstOrDefault();
                    var PIDetails = db.ProformaInvoice_Invitation_Details.Where(p => p.PIID == PI.PIID).ToList();

                    return new { PI, PIDetails };
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public int saveProformaBlockList(ProformaBlockListEntry Proforma)
        {
            try
            {
                string newBlockListCode = getNewBlockListCode();

                if (string.IsNullOrEmpty(newBlockListCode)) return 0;

                using (InventoryEntities db = new InventoryEntities())
                {
                    Proforma_BlockList blockList = new Proforma_BlockList();

                    blockList.BlockListCode = newBlockListCode;
                    blockList.ReferenceCode = Proforma.ReferenceCode;
                    blockList.SubmissionDate = Proforma.SubmissionDate;
                    blockList.ProductExecutiveID = Proforma.ProductExecutiveID;

                    blockList.FinancialYearStart = Proforma.FinancialYearStart;
                    blockList.FinancialYearEnd = Proforma.FinancialYearEnd;

                    blockList.CreatedByID = Proforma.EmployeeID;
                    blockList.IsActive = true;
                    blockList.CreatedOn = DateTime.Now;

                    db.Proforma_BlockList.Add(blockList);
                    db.SaveChanges();
                    return blockList.ID;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return 0;
            }
        }

        public Boolean updateProformaBlockList(ProformaBlockListUpdate Proforma)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    Proforma_BlockList blockList = db.Proforma_BlockList.Where(b => b.BlockListCode == Proforma.BlockListCode).FirstOrDefault();

                    blockList.ApprovedReferenceNumber = Proforma.ApprovedReferenceNumber;
                    blockList.ApprovedOn = Proforma.ApprovedOn;

                    blockList.UpdatedByID = Proforma.EmployeeID;
                    blockList.IsApproved = true;
                    blockList.UpdatedOn = DateTime.Now;

                    db.SaveChanges();
                    return true;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public string getNewBlockListCode()
        {
            try
            {
                int total = 0;
                string newBlockListCode = "";
                using (InventoryEntities db = new InventoryEntities())
                {
                    DateTime firstDate = DateTime.Now.AddDays(-(DateTime.Now.Day - 1));
                    total = db.Proforma_BlockList.Where(c => c.CreatedOn >= firstDate).Count();

                    newBlockListCode = "PBL-" + DateTime.Now.ToString("yyMM") + (total + 1).ToString("D3");
                    for (int x = 2; x < 50; x++)
                    {
                        var ns = db.Proforma_BlockList.Where(c => c.BlockListCode == newBlockListCode).FirstOrDefault();
                        if (ns == null) return newBlockListCode;
                        else newBlockListCode = "PBL-" + DateTime.Now.ToString("yyMM") + (total + x).ToString("D3");
                    }
                }
                return newBlockListCode;
            }
            catch (Exception ex)
            {
                error = ex;
                return "";
            }
        }

        public List<ProformaBlockList> getProformaBlockList(string BlockListCode, int ApprovalStatus)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var blockListCode = new SqlParameter("@BlockListCode", BlockListCode);
                    var approvalStatus = new SqlParameter("@ApprovalStatus", ApprovalStatus);

                    return db.Database.SqlQuery<ProformaBlockList>("getProformaBlockList @BlockListCode, @ApprovalStatus", blockListCode, approvalStatus).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public ProformaBlockList getProformaBlockListLastOne()
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.Database.SqlQuery<ProformaBlockList>("getProformaBlockListLastOne").FirstOrDefault();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean saveProformaBlockListDetails(ProformaEntryDetails BlockDetails, string CreatedByID)
        {
            try
            {
                int BlockListID = 0;

                using (InventoryEntities db = new InventoryEntities())
                {
                    if (BlockDetails.BlockListID == null || BlockDetails.BlockListID.GetValueOrDefault() == 0)
                    {
                        ProformaBlockList blockList = getProformaBlockListLastOne();
                        if (blockList != null) BlockListID = blockList.ID.GetValueOrDefault();
                    }
                    else BlockListID = BlockDetails.BlockListID.GetValueOrDefault();

                    Proforma_BlockList_Details blockDetails = db.Proforma_BlockList_Details.Where
                        (p => p.BlockListID == BlockListID &&
                        p.MaterialCode == BlockDetails.MaterialCode &&
                        p.SupplierCode == BlockDetails.SupplierCode).FirstOrDefault();

                    if (blockDetails == null)
                    {
                        Proforma_BlockList_Details bd = new Proforma_BlockList_Details();

                        bd.BlockListID = BlockListID;
                        bd.RequisitionCode = BlockDetails.RequisitionCode;
                        bd.MaterialCode = BlockDetails.MaterialCode;

                        bd.SupplierCode = BlockDetails.SupplierCode;
                        bd.ManufacturerCode = BlockDetails.ManufacturerCode;

                        bd.UOM = BlockDetails.UOM;
                        bd.Quantity = BlockDetails.Quantity;
                        bd.UnitPrice = BlockDetails.UnitPrice;
                        bd.ModeOfShipment = BlockDetails.ModeOfShipment;
                        bd.CurrencyID = BlockDetails.CurrencyID;
                        bd.CurrencyConversionRate = BlockDetails.CurrencyConversionRate;
                        bd.CountryName = BlockDetails.CountryName;

                        bd.LastYearFinishGoodQuantity = BlockDetails.LastYearFinishGoodQuantity;
                        bd.FinishGoodProductName = BlockDetails.FinishGoodProductName;
                        bd.LastYearImportQuantity = BlockDetails.LastYearImportQuantity;
                        bd.CurrentYearImportQuantity = BlockDetails.CurrentYearImportQuantity;
                        bd.DMLInclude = BlockDetails.DMLInclude;
                        bd.CurrentYearApprovedQuantity = BlockDetails.CurrentYearApprovedQuantity;

                        bd.CreatedOn = DateTime.Now;

                        db.Proforma_BlockList_Details.Add(bd);
                    }
                    else
                    {
                        blockDetails.BlockListID = BlockDetails.BlockListID;
                        blockDetails.MaterialCode = BlockDetails.MaterialCode;

                        blockDetails.MaterialCode = BlockDetails.MaterialCode;
                        blockDetails.SupplierCode = BlockDetails.SupplierCode;
                        blockDetails.ManufacturerCode = BlockDetails.ManufacturerCode;

                        blockDetails.UOM = BlockDetails.UOM;
                        blockDetails.Quantity = BlockDetails.Quantity;
                        blockDetails.UnitPrice = BlockDetails.UnitPrice;
                        blockDetails.ModeOfShipment = BlockDetails.ModeOfShipment;
                        blockDetails.CurrencyID = BlockDetails.CurrencyID;
                        blockDetails.CurrencyConversionRate = BlockDetails.CurrencyConversionRate;
                        blockDetails.CountryName = BlockDetails.CountryName;

                        blockDetails.FinishGoodProductName = BlockDetails.FinishGoodProductName;
                        blockDetails.LastYearFinishGoodQuantity = BlockDetails.LastYearFinishGoodQuantity;
                        blockDetails.LastYearImportQuantity = BlockDetails.LastYearImportQuantity;
                        blockDetails.CurrentYearImportQuantity = BlockDetails.CurrentYearImportQuantity;
                        blockDetails.DMLInclude = BlockDetails.DMLInclude;
                        blockDetails.CurrentYearApprovedQuantity = BlockDetails.CurrentYearApprovedQuantity;

                        blockDetails.Remarks = BlockDetails.Remarks;
                    }

                    db.SaveChanges();
                    return true;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public List<ProformaBlockListDetails> getProformaBlockListDetails(string BlockListCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var blockListCode = new SqlParameter("@BlockListCode", BlockListCode);
                    return db.Database.SqlQuery<ProformaBlockListDetails>("getProformaBlockListDetails @BlockListCode", blockListCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public object getProformaBlockListReport(string BlockListCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    List<ProformaBlockList> BlockList = getProformaBlockList(BlockListCode, 1);
                    List<ProformaBlockListDetails> BlockListDetails = getProformaBlockListDetails(BlockListCode);

                    foreach (ProformaBlockListDetails pbd in BlockListDetails)
                    {
                        if (pbd.CurrentYearApprovedQuantity.GetValueOrDefault() == 0) pbd.CurrentYearApprovedQuantity = pbd.Quantity;
                    }

                    return new { BlockList, BlockListDetails };
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean deleteProformaBlockList(string BlockListCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var blockList = db.Proforma_BlockList.Where(b => b.BlockListCode == BlockListCode).FirstOrDefault();
                    db.Proforma_BlockList.Remove(blockList);
                    db.SaveChanges();
                    return true;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public List<ProformaInvoiceReceivedMaterials> getProformaInvoiceReceivedMaterials(string PICode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var picode = new SqlParameter("@PICode", PICode);
                    var data = db.Database.SqlQuery<ProformaInvoiceReceivedMaterials>("getProformaInvoiceReceivedMaterials @PICode", picode).ToList();

                    List<ProformaBlockListApprovedMaterials> approvedMaterials = getProformaBlockListApprovedMaterials("0");

                    foreach (ProformaInvoiceReceivedMaterials pm in data)
                    {
                        var aMat = approvedMaterials.Where(m => m.MaterialCode == pm.MaterialCode).FirstOrDefault();
                        if (aMat != null)
                        {
                            pm.LCQuantity = aMat.LCQuantity;
                            pm.BlockListQuantity = aMat.AvailableQuantity;
                        }
                    }

                    return data;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public string getBlockStatus(string MaterialCode, string SupplierCode, decimal Rate, string ModeOfShipment)
        {
            try
            {
                string BlockStatus = "New Apply", Reason = "Material not found in approved block list";
                List<ProformaBlockListApprovedMaterials> approvedMaterials = getProformaBlockListApprovedMaterials("0");

                List<ProformaBlockListApprovedMaterials> materials = approvedMaterials.Where(m => m.MaterialCode == MaterialCode).ToList();

                if (materials == null) return "New Apply_Material not found in approved block list";
                foreach (ProformaBlockListApprovedMaterials mat in materials)
                {
                    if (mat.SupplierCode != SupplierCode)
                    {
                        Reason = "Supplier doesn't match. Existing: " + mat.SupplierCode + ", New: " + SupplierCode;
                        BlockStatus = "Amendment";
                    }
                    else if (mat.UnitPrice != Rate)
                    {
                        Reason = "Rate doesn't match. Existing: " + mat.UnitPrice + ", New: " + Rate;
                        BlockStatus = "Amendment";
                    }
                    else if (mat.ModeOfShipment != ModeOfShipment)
                    {
                        Reason = "Mode Of Shipment doesn't match. Existing: " + mat.ModeOfShipment + ", New: " + ModeOfShipment;
                        BlockStatus = "Amendment";
                    }
                    else return "Available_MCode: " + mat.MaterialCode + ", Supplier: " + mat.SupplierCode + ", Rate: " + mat.UnitPrice + ", MOS: " + mat.ModeOfShipment;
                }

                return BlockStatus + "_" + Reason;
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ProformaBlockListApprovedMaterials> getProformaBlockListApprovedMaterials(string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var materialCode = new SqlParameter("@MaterialCode", MaterialCode);
                    return db.Database.SqlQuery<ProformaBlockListApprovedMaterials>("getProformaBlockListApprovedMaterials @MaterialCode", materialCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public object getProformaInvoiceCreditTermList()
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    var OriginOfGoods = (from p in db.ProformaInvoices
                                         group p by p.OriginOfGoods into g
                                         select new
                                         {
                                             OriginOfGoods = g.FirstOrDefault().OriginOfGoods
                                         }).ToList();

                    var PackingInfo = (from p in db.ProformaInvoices
                                       group p by p.PackingInfo into g
                                       select new
                                       {
                                           PackingInfo = g.FirstOrDefault().PackingInfo
                                       }).ToList();

                    var TransShipment = (from p in db.ProformaInvoices
                                         group p by p.TransShipment into g
                                         select new
                                         {
                                             TransShipment = g.FirstOrDefault().TransShipment
                                         }).ToList();

                    var PartShipment = (from p in db.ProformaInvoices
                                        group p by p.PartShipment into g
                                        select new
                                        {
                                            PartShipment = g.FirstOrDefault().PartShipment
                                        }).ToList();

                    var ShelfLife = (from p in db.ProformaInvoices
                                     group p by p.ShelfLife into g
                                     select new
                                     {
                                         ShelfLife = g.FirstOrDefault().ShelfLife
                                     }).ToList();

                    var DocumentsForExporter = (from p in db.ProformaInvoices
                                                group p by p.DocumentsForExporter into g
                                                select new
                                                {
                                                    DocumentsForExporter = g.FirstOrDefault().DocumentsForExporter
                                                }).ToList();

                    var Payment = (from p in db.ProformaInvoices
                                   group p by p.Payment into g
                                   select new
                                   {
                                       Payment = g.FirstOrDefault().Payment
                                   }).ToList();

                    var Delivery = (from p in db.ProformaInvoices
                                    group p by p.Delivery into g
                                    select new
                                    {
                                        Delivery = g.FirstOrDefault().Delivery
                                    }).ToList();

                    return new { OriginOfGoods, PackingInfo, TransShipment, PartShipment, ShelfLife, DocumentsForExporter, Payment, Delivery };
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<BankOfSupplier> getBankOfSupplier()
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.BankOfSuppliers.Where(b => b.IsActive == true).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean saveBankOfSupplier(BankOfSupplierEntry newBS)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    // Finding existing  BankOfSupplier

                    BankOfSupplier bs = db.BankOfSuppliers.Where(o => o.ID == newBS.ID).FirstOrDefault();

                    if (bs == null)
                    {
                        //SAVE NEW BankOfSupplier

                        BankOfSupplier newbs = new BankOfSupplier();

                        newbs.ShortName = newBS.ShortName;
                        newbs.BankName = newBS.BankName;
                        newbs.Address = newBS.Address;
                        newbs.Country = newBS.Country;
                        newbs.Email = newBS.Email;

                        newbs.WebSite = newBS.WebSite;
                        newbs.Remarks = newBS.Remarks;
                        newbs.IsActive = true;
                        newbs.CreatedOn = DateTime.Now;
                        newbs.CreatedByID = newBS.CreatedByID;

                        db.BankOfSuppliers.Add(newbs);
                    }
                    else
                    {
                        // UPDATE BankOfSupplier

                        bs.ShortName = newBS.ShortName;
                        bs.BankName = newBS.BankName;
                        bs.Address = newBS.Address;
                        bs.Country = newBS.Country;
                        bs.Email = newBS.Email;

                        bs.WebSite = newBS.WebSite;
                        bs.Remarks = newBS.Remarks;
                        bs.IsActive = true;
                        bs.UpdatedOn = DateTime.Now;
                        bs.UpdatedByID = newBS.UpdatedByID;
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
    }
}