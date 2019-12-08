using LabaidMIS.Classes.Sales.ConferenceProposal;
using LabaidMIS.Data.Models.PROCESSERVER;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;

namespace LabaidMIS.Data.Repository.Sales
{
    public class ConferenceProposalRepositories
    {
        public Exception error = new Exception();

        public Boolean saveConferenceProposal(Conference_Proposal NewCP)
        {
            try
            {
                string CPCode = getNewConferenceProposalCode();

                using (SDEntities db = new SDEntities())
                {
                    if (string.IsNullOrEmpty(NewCP.CPCode))
                    {
                        Conference_Proposal Proposal = new Conference_Proposal();

                        Proposal.MPOID = NewCP.MPOID;
                        Proposal.CPCode = CPCode;
                        Proposal.EmployeeID = NewCP.EmployeeID;
                        Proposal.TypeOfCP = NewCP.TypeOfCP;
                        Proposal.EventDate = NewCP.EventDate;
                        Proposal.InstituteName = NewCP.InstituteName;
                        Proposal.VenueName = NewCP.VenueName;

                        Proposal.ConferenceDate = NewCP.ConferenceDate;
                        Proposal.PCOrRPMPerticipants = NewCP.PCOrRPMPerticipants;
                        Proposal.DoctorCumChemistPerticipants = NewCP.DoctorCumChemistPerticipants;
                        Proposal.InHousePerticipants = NewCP.InHousePerticipants;
                        Proposal.TotalParticipantDoctors = NewCP.TotalParticipantDoctors;
                        Proposal.ConferenceTopics = NewCP.ConferenceTopics;
                        Proposal.VenueCharge = NewCP.VenueCharge;
                        Proposal.PerPersonFoodCharge = NewCP.PerPersonFoodCharge;
                        Proposal.OtherChargeName = NewCP.OtherChargeName;
                        Proposal.OtherCharge = NewCP.OtherCharge;

                        Proposal.IsPresentationSlideRequired = NewCP.IsPresentationSlideRequired;
                        Proposal.HasGiftItem = NewCP.HasGiftItem;
                        Proposal.HasPrintedMaterials = NewCP.HasPrintedMaterials;

                        Proposal.ExpectedOutcome = NewCP.ExpectedOutcome;

                        Proposal.IsActive = true;
                        Proposal.CreatedByID = NewCP.CreatedByID;
                        Proposal.CreatedOn = DateTime.Now;

                        db.Conference_Proposal.Add(Proposal);
                    }
                    else
                    {
                        Conference_Proposal Proposal = db.Conference_Proposal.Where(c => c.CPCode == NewCP.CPCode).FirstOrDefault();

                        Proposal.MPOID = NewCP.MPOID;
                        Proposal.EmployeeID = NewCP.EmployeeID;
                        Proposal.TypeOfCP = NewCP.TypeOfCP;
                        Proposal.EventDate = NewCP.EventDate;
                        Proposal.InstituteName = NewCP.InstituteName;
                        Proposal.VenueName = NewCP.VenueName;

                        Proposal.ConferenceDate = NewCP.ConferenceDate;
                        Proposal.PCOrRPMPerticipants = NewCP.PCOrRPMPerticipants;
                        Proposal.DoctorCumChemistPerticipants = NewCP.DoctorCumChemistPerticipants;
                        Proposal.InHousePerticipants = NewCP.InHousePerticipants;
                        Proposal.TotalParticipantDoctors = NewCP.TotalParticipantDoctors;
                        Proposal.ConferenceTopics = NewCP.ConferenceTopics;
                        Proposal.VenueCharge = NewCP.VenueCharge;
                        Proposal.PerPersonFoodCharge = NewCP.PerPersonFoodCharge;
                        Proposal.OtherChargeName = NewCP.OtherChargeName;
                        Proposal.OtherCharge = NewCP.OtherCharge;
                        Proposal.ExpectedOutcome = NewCP.ExpectedOutcome;

                        Proposal.IsPresentationSlideRequired = NewCP.IsPresentationSlideRequired;
                        Proposal.HasGiftItem = NewCP.HasGiftItem;
                        Proposal.HasPrintedMaterials = NewCP.HasPrintedMaterials;

                        Proposal.UpdatedByID = NewCP.CreatedByID;
                        Proposal.UpdatedOn = DateTime.Now;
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

        public string getNewConferenceProposalCode()
        {
            try
            {
                int total = 0;
                string newCPCode = "";
                using (SDEntities db = new SDEntities())
                {
                    DateTime firstDate = DateTime.Now.AddDays(-(DateTime.Now.Day - 1));
                    total = db.Conference_Proposal.Where(c => c.CreatedOn >= firstDate).Count();

                    newCPCode = "CPF-" + DateTime.Now.ToString("yyMM") + (total + 1).ToString("D3");
                    for (int x = 2; x < 50; x++)
                    {
                        var ns = db.Conference_Proposal.Where(c => c.CPCode == newCPCode).FirstOrDefault();
                        if (ns == null) return newCPCode;
                        else newCPCode = "CPF-" + DateTime.Now.ToString("yyMM") + (total + x).ToString("D3");
                    }
                }
                return newCPCode;
            }
            catch { return ""; }
        }

        public List<ConferenceProposal> getConferenceProposal(string CPCode, string EmployeeID, int ApprovalStatus)
        {
            try
            {
                using (SDEntities db = new SDEntities())
                {
                    var cpcode = new SqlParameter("@CPCode", CPCode);
                    var employeeID = new SqlParameter("@EmployeeID", EmployeeID);
                    var approvalStatus = new SqlParameter("@ApprovalStatus", ApprovalStatus);

                    return db.Database.SqlQuery<ConferenceProposal>("getConferenceProposal @CPCode, @EmployeeID, @ApprovalStatus", cpcode, employeeID, approvalStatus).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean deleteConferenceProposal(string CPCode, string EmployeeID)
        {
            try
            {
                using (SDEntities db = new SDEntities())
                {
                    var pc = db.Conference_Proposal.Where(p => p.CPCode == CPCode).FirstOrDefault();
                    pc.UpdatedByID = EmployeeID;
                    pc.UpdatedOn = DateTime.Now;
                    pc.IsActive = false;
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

        public Boolean approveConferenceProposal(ConferenceProposalApproval Proposal)
        {
            try
            {
                using (SDEntities db = new SDEntities())
                {
                    var pc = db.Conference_Proposal.Where(p => p.CPCode == Proposal.CPCode).FirstOrDefault();

                    if (Proposal.SalesLocationLevel == "ZM")
                    {
                        pc.IsZMApproved = true;
                        pc.ZMApprovedOn = DateTime.Now;
                    }
                    else if (Proposal.SalesLocationLevel == "OA")
                    {
                        pc.IsGMApproved = true;
                        pc.GMApprovedOn = DateTime.Now;
                    }
                    else if (Proposal.SalesLocationLevel == "PMD")
                    {
                        pc.IsPMDManagerApproved = true;
                        pc.PMDManagerApprovedOn = DateTime.Now;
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
    }
}