using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Inventory.LC;
using WebERPAPI.DTO.Inventory.Material;
using WebERPAPI.Data.Models.PROCESSERVER;

namespace WebERPAPI.Data.Repository.Inventory
{
    public class LCRepositories
    {
        public Exception error = new Exception();

        public List<LCDetails> getLCDetailsByRequisition(string RequisitionCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var lcid = new SqlParameter("@RequisitionCode", RequisitionCode);
                    return db.Database.SqlQuery<LCDetails>("getLCDetailsByRequisition @RequisitionCode", lcid).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<LCDetails> getLCDetails(string LCCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var lcid = new SqlParameter("@LCCode", LCCode);
                    return db.Database.SqlQuery<LCDetails>("getLCDetails @LCCode", lcid).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public object getLCReport(string LCCode)
        {
            try
            {
                GRNRepositories repo = new GRNRepositories();

                var LCDetails = getLCDetails(LCCode);
                var LC = getLC(LCCode);
                var GRNDetails = repo.getGRNDetailsByLC(LCCode);

                return new { LC, LCDetails, GRNDetails };
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public LetterOfCreditDetailOld getLC(string LCCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var lccode = new SqlParameter("@LCCode", LCCode);
                    return db.Database.SqlQuery<LetterOfCreditDetailOld>("getLC @LCCode", lccode).FirstOrDefault();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public string getLCCode()
        {
            try
            {
                int total = 0;
                string newLCCode = "";
                using (SCMEntities db = new SCMEntities())
                {
                    DateTime firstDate = DateTime.Now.AddDays(-(DateTime.Now.Day - 1));
                    total = db.LetterOfCredits.Where(c => c.CreatedOn >= firstDate).Count();

                    newLCCode = "LC-" + DateTime.Now.ToString("yyMM") + (total + 1).ToString("D3");
                    for (int x = 2; x < 50; x++)
                    {
                        var ns = db.LetterOfCredits.Where(c => c.LCCode == newLCCode).FirstOrDefault();
                        if (ns == null) return newLCCode;
                        else newLCCode = "LC-" + DateTime.Now.ToString("yyMM") + (total + x).ToString("D3");
                    }
                }
                return newLCCode;
            }
            catch { return "DEFAULT"; }
        }

        public int saveLetterOfCredit(LetterOfCreditEntry newLC)
        {
            try
            {
                using (SCMEntities db = new SCMEntities())
                {
                    // Finding existing LC
                    LetterOfCredit LC = db.LetterOfCredits.Where(o => o.ID == newLC.LCID).FirstOrDefault();

                    if (LC == null)
                    {
                        //SAVE NEW

                        LetterOfCredit newlc = new LetterOfCredit();

                        newlc.LCCode = getLCCode();

                        newlc.LCNumber = newLC.LCNumber;
                        newlc.LCDate = newLC.LCDate;
                        newlc.LastShipmentDate = newLC.LastShipmentDate;
                        newlc.ExpireDate = newLC.ExpireDate;

                        newlc.CurrencyConversionRate = newLC.CurrencyConversionRate;
                        newlc.BankID = newLC.BankID;
                        newlc.AdvisoryBankID = newLC.AdvisoryBankID;
                        newlc.PreLCDate = newLC.PreLCDate;
                        newlc.InsuranceDate = newLC.InsuranceDate;

                        newlc.InsuranceNumber = newLC.InsuranceNumber;
                        newlc.InsuranceValue = newLC.InsuranceValue;
                        newlc.Margin = newLC.Margin;
                        newlc.LCType = newLC.LCType;
                        newlc.CreditFacility = newLC.CreditFacility;

                        newlc.IRCNumber = newLC.IRCNumber;
                        newlc.LCAFormNo = newLC.LCAFormNo;
                        newlc.InsuranceCoverNote = newLC.InsuranceCoverNote;
                        newlc.IsActive = true;

                        newlc.IsBankApproved = false;

                        newlc.IsActive = true;

                        newlc.Remarks = newLC.Remarks;
                        newlc.CreatedByID = newLC.EmployeeID;
                        newlc.CreatedOn = DateTime.Now;

                        db.LetterOfCredits.Add(newlc);
                        db.SaveChanges();

                        return newlc.ID;
                    }
                    else
                    {
                        // UPDATE

                        LC.LCNumber = newLC.LCNumber;
                        LC.LCDate = newLC.LCDate;
                        LC.LastShipmentDate = newLC.LastShipmentDate;
                        LC.ExpireDate = newLC.ExpireDate;

                        LC.CurrencyConversionRate = newLC.CurrencyConversionRate;
                        LC.BankID = newLC.BankID;
                        LC.AdvisoryBankID = newLC.AdvisoryBankID;
                        LC.PreLCDate = newLC.PreLCDate;
                        LC.InsuranceDate = newLC.InsuranceDate;

                        LC.InsuranceNumber = newLC.InsuranceNumber;
                        LC.InsuranceValue = newLC.InsuranceValue;
                        LC.Margin = newLC.Margin;
                        LC.LCType = newLC.LCType;
                        LC.CreditFacility = newLC.CreditFacility;

                        LC.IRCNumber = newLC.IRCNumber;
                        LC.LCAFormNo = newLC.LCAFormNo;
                        LC.InsuranceCoverNote = newLC.InsuranceCoverNote;
                        LC.IsActive = true;
                        LC.IsBankApproved = newLC.IsBankApproved;

                        LC.ApprovedOn = DateTime.Now;
                        LC.Remarks = newLC.Remarks;

                        LC.UpdatedByID = newLC.EmployeeID;
                        LC.UpdatedOn = DateTime.Now;

                        db.SaveChanges();

                        return LC.ID;
                    }
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return 0;
            }
        }

        public Boolean saveLetterOfCreditDetails(int LCID, LetterOfCreditDetails newLCD)
        {
            try
            {
                using (SCMEntities db = new SCMEntities())
                {
                    LetterOfCredits_Details NewD = new LetterOfCredits_Details();

                    NewD.LCID = LCID;
                    NewD.PIID = newLCD.PIID;

                    NewD.RequisitionCode = newLCD.RequisitionCode;
                    NewD.MaterialCode = newLCD.MaterialCode;
                    NewD.IndentorCode = newLCD.IndentorCode;
                    NewD.SupplierCode = newLCD.SupplierCode;
                    NewD.ManufacturerCode = newLCD.ManufacturerCode;
                    NewD.Quantity = newLCD.Quantity;
                    NewD.Rate = newLCD.Rate;
                    NewD.CurrencyID = newLCD.CurrencyID;
                    NewD.ModeOfShipment = newLCD.ModeOfShipment;
                    NewD.CreatedOn = DateTime.Now;
                    //NewD.UpdatedOn = newLCD.UpdatedOn;

                    db.LetterOfCredits_Details.Add(NewD);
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

        public List<LetterOfCreditList> getLetterOfCreditList(string LCCode, int BankApprovalStatus = 0)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var lcCode = new SqlParameter("@LCCode", LCCode);
                    var bankApprovalStatus = new SqlParameter("@BankApprovalStatus", BankApprovalStatus);

                    return db.Database.SqlQuery<LetterOfCreditList>("getLetterOfCredit @LCCode, @BankApprovalStatus", lcCode, bankApprovalStatus).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public object getLetterOfCredit(string LCCode)
        {
            try
            {
                using (SCMEntities db = new SCMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    LetterOfCredit LC = db.LetterOfCredits.Where(l => l.LCCode == LCCode).FirstOrDefault();
                    int LCID = 0;
                    if (LC != null) LCID = LC.ID;

                    if (LCID <= 0)
                    {
                        error = new Exception("No LC found");
                        return null;
                    }

                    List<LetterOfCreditList> LCDetails = getLetterOfCreditList(LCCode, 0);
                    return new { LC, LCDetails };
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean unlockLetterOfCredit(CommonDataEntryClass Data)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    LC lc = db.LCs.FirstOrDefault(c => c.LCID == Data.Code);

                    lc.IsLocked = false;
                    lc.DateUpdated = DateTime.Now;
                    lc.Updatedby = Data.EmployeeCode;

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
    }
}