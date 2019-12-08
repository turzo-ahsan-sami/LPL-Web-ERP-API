using LabaidMIS.Classes.Challan;
using LabaidMIS.Classes.Inventory;
using System.Collections.Generic;

namespace LabaidMIS.Data.Repository.Inventory
{
    public interface IChallanRepositories
    {
        bool approveChallan(string issueid, string remarks, string userid, string LocationID);

        List<ChallanApprovalRequestList> getChallanApprovalRequestList(string LocationCode);

        List<ChallanApproved> getChallanApproved(string LocationCode);

        List<ChallanIssueDetails> getChallanDetails(string issueid);

        List<Challan> getChallanPending(string LocationCode);

        List<Challan> getChallanPendingAll(string LocationCode);

        bool saveChallanApprovalRequest(string ChallanID, string Reason, string RequestedByID);
    }
}