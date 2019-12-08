using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Challan;
using WebERPAPI.DTO.Employee;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.Data.Models.PROCESSERVER;
using WebERPAPI.Data.Repository.LocationRepo;

namespace WebERPAPI.Data.Repository.Inventory
{
    public class ChallanRepositories : IChallanRepositories
    {
        public Exception error = new Exception();

        public List<Challan> getChallanPending(string LocationCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var locationCode = new SqlParameter("@LocationCode", LocationCode);
                    return db.Database.SqlQuery<Challan>("getChallanPending @LocationCode", locationCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<Challan> getChallanPendingAll(string LocationCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var locationCode = new SqlParameter("@LocationCode", LocationCode);
                    return db.Database.SqlQuery<Challan>("getChallanPendingAll @LocationCode", locationCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ChallanApproved> getChallanApproved(string LocationCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var locationCode = new SqlParameter("@LocationCode", LocationCode);
                    return db.Database.SqlQuery<ChallanApproved>("getChallanApproved @LocationCode", locationCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ChallanIssueDetails> getChallanDetails(string issueid)
        {
            try
            {
                var IssueID = new SqlParameter("@ChallanID", issueid);

                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.Database.SqlQuery<ChallanIssueDetails>("getChallanDetails @ChallanID", IssueID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean approveChallan(string issueid, string remarks, string userid, string LocationID)
        {
            try
            {
                if (remarks == null) remarks = "";

                var IssueID = new SqlParameter("@ChallanID", issueid);
                var Remarks = new SqlParameter("@Remarks", remarks);
                var UserId = new SqlParameter("@UserId", userid);

                using (InventoryEntities db = new InventoryEntities())
                {
                    db.Database.ExecuteSqlCommand("saveChallanApprove @ChallanID, @Remarks, @UserId", IssueID, Remarks, UserId);
                    sendChallanApprovalSMS(issueid, LocationID);
                }

                return true;
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        private void sendChallanApprovalSMS(string ChallanID, string LocationID)
        {
            try
            {
                UserRepositories repo = new UserRepositories();
                UserSMS sms = new UserSMS();

                LocationRepositories lRepo = new LocationRepositories();

                EmployeeDetails emp = lRepo.getDICEmployeeDetails(LocationID);

                sms.RecipientEmployeeID = emp.EmployeeID;
                sms.RecipientMobileNo = emp.Mobile;
                sms.SenderEmployeeID = "LPL02917"; // Fakir Ali noor
                sms.SMSContent = "Challan (" + ChallanID + ") has been approved.";
                sms.Reason = "Challan Approval";

                repo.sendUserSMS(sms);
                repo.saveNewNotification("LPL02917", sms.RecipientEmployeeID, "Challan Approved!!!", sms.SMSContent);
                //repo.saveNewNotification("LPL02917", "LPL02693", "Challan Approved!!!", sms.SMSContent);
            }
            catch { }
        }

        public List<ChallanApprovalRequestList> getChallanApprovalRequestList(string LocationCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var locationCode = new SqlParameter("@LocationCode", LocationCode);
                    return db.Database.SqlQuery<ChallanApprovalRequestList>("getChallanApprovalRequestList @LocationCode", locationCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean saveChallanApprovalRequest(string ChallanID, string Reason, string RequestedByID)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var challanRequest = db.Challan_Approval_Request.Where(ca => ca.ChallanID == ChallanID && ca.RequestedByID == RequestedByID).FirstOrDefault();
                    if (challanRequest == null)
                    {
                        Challan_Approval_Request newRequest = new Challan_Approval_Request();
                        newRequest.ChallanID = ChallanID;
                        newRequest.Reason = Reason;
                        newRequest.IsActive = true;
                        newRequest.RequestedOn = DateTime.Now;
                        newRequest.RequestedByID = RequestedByID;

                        db.Challan_Approval_Request.Add(newRequest);
                        db.SaveChanges();

                        sendChallanApprovalRequestSMS(ChallanID, Reason, RequestedByID);

                        return true;
                    }
                    else
                    {
                        error = new Exception("This challan (" + ChallanID + ") is already requested for approval.");
                        return false;
                    }
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        private void sendChallanApprovalRequestSMS(string ChallanID, string Reason, string RequestedByID)
        {
            try
            {
                UserRepositories repo = new UserRepositories();
                UserSMS sms = new UserSMS();

                sms.RecipientEmployeeID = "LPL02917"; // Fakir Ali Noor
                sms.RecipientMobileNo = "8801766660345";
                sms.SenderEmployeeID = RequestedByID;
                sms.SMSContent = "Challan ID : " + ChallanID + ". " + Reason;
                sms.Reason = "Challan Approval Request";

                repo.sendUserSMS(sms);

                repo.saveNewNotification(RequestedByID, sms.RecipientEmployeeID, "New Challan Request", sms.SMSContent);
                repo.saveNewNotification(RequestedByID, "LPL03393", "New Challan Request", sms.SMSContent);
            }
            catch { }
        }
    }
}