using System;
using System.Collections.Generic;
using WebERPAPI.BusinessLogic.Notification;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.Data;
using WebERPAPI.Data.Models.PROCESSERVER;
using WebERPAPI.Data.Repository.Inventory.ComparativeStudy;
using WebERPAPI.Library;

namespace WebERPAPI.BusinessLogic.Inventory.SCM
{
    public class ComparativeStudyImport : LogRepositories
    {
        private ComparativeStudyImportRepositories repo = new ComparativeStudyImportRepositories();

        // NEW CS
        public Comparative_Study_Import saveComparativeStudy(ComparativeStudyImportData CSData)
        {
            try
            {
                List<ComparativeStudyImportDetails> logs = JSONSerialize.getJSON<ComparativeStudyImportDetails>(CSData.Data);

                // Checking Active CS already exists
                foreach (ComparativeStudyImportDetails item in logs)
                {
                    repo.data.MaterialCode = item.MaterialCode;
                    Comparative_Study_Import_Details csd = repo.getComparativeStudyDetails(item.RequisitionCode, item.MaterialCode, item.IndentorCode, item.SupplierCode, item.ManufacturerCode);

                    if (csd != null)
                    {
                        setError("Failed to create new CS. CS already exists." + csd.CSID);
                        return null;
                    }
                }

                // New CS
                Comparative_Study_Import newCS = repo.saveComparativeStudy(CSData.EmployeeID, CSData.Remarks);

                // Validating CS
                if (!validateNewComparativeStudy(newCS)) return null;

                Boolean isCSDetailsSaveSuccessfull = true;

                // Saving CS details
                foreach (ComparativeStudyImportDetails item in logs)
                {
                    repo.data.MaterialCode = item.MaterialCode;
                    isCSDetailsSaveSuccessfull = repo.saveComparativeStudyDetails(newCS.ID, item, CSData.EmployeeID, false);
                    if (!isCSDetailsSaveSuccessfull)
                    {
                        return null;
                    }
                }

                return newCS;
            }
            catch (Exception ex)
            {
                setError(ex);
                return null;
            }
        }

        public Boolean validateNewComparativeStudy(Comparative_Study_Import NewCS)
        {
            try
            {
                if (NewCS != null) return true;

                setError(new Exception("Unable to create CS. Please try again. "));
                return false;
            }
            catch (Exception ex)
            {
                setError(ex);
                return false;
            }
        }

        // CS UPDATE & REVIEW

        public Boolean updateComparativeStudyImportReview(ComparativeStudyData CSDetails)
        {
            try
            {
                List<ComparativeStudyImportDetails> logs = JSONSerialize.getJSON<ComparativeStudyImportDetails>(CSDetails.Data);

                List<ComparativeStudyImportApprovalDetails> emailItems = new List<ComparativeStudyImportApprovalDetails>();

                foreach (ComparativeStudyImportDetails csd in logs)
                {
                    if (repo.approveComparativeStudyDetails(CSDetails, csd, 1)) repo.approveComparativeStudy(csd.CSID.GetValueOrDefault(), CSDetails.EmployeeID, 1);

                    ComparativeStudyImportApprovalDetails eitem = new ComparativeStudyImportApprovalDetails();

                    eitem.CSID = csd.CSID.GetValueOrDefault();
                    eitem.MaterialCode = csd.MaterialCode;
                    //eitem.em = CSDetails.EmployeeID;
                    eitem.RequisitionCode = csd.RequisitionCode;

                    emailItems.Add(eitem);
                }

                new ComparativeStudyNotification().sendCSEmailImport(emailItems, CSDetails.EmployeeID, "Commerical : CS reviewed material details", "taher@labaidpharma.com;softadmin@labaidpharma.com;mahbub.sharawar@labaidpharma.com;");
                //uRepo.saveUserNotification(CSDetails.EmployeeID, "CS Reviewed", "Commerical: CS reviewed material details", "0", NotificationModule.Accounts_CS_Notification);

                return true;
            }
            catch (Exception ex)
            {
                setError(ex);
                return false;
            }
        }

        // ACCOUNTS APPROVE
        public Boolean comparativeStudyImportAccountsApprove(ComparativeStudyImportApprovalData CSDetails)
        {
            try
            {
                List<ComparativeStudyImportApprovalDetails> logs = JSONSerialize.getJSON<ComparativeStudyImportApprovalDetails>(CSDetails.Data);

                foreach (ComparativeStudyImportApprovalDetails item in logs)
                {
                    if (repo.approveComparativeStudyImport(item, CSDetails.EmployeeID, 2)) repo.approveComparativeStudy(item.CSID, CSDetails.EmployeeID, 2);
                }

                new ComparativeStudyNotification().sendCSEmailImport(logs, CSDetails.EmployeeID, "Accounts: CS reviewed material details", "softadmin@labaidpharma.com;mahbub.sharawar@labaidpharma.com;");
                //uRepo.saveUserNotification(CSDetails.EmployeeID, "CS Reviewed", "Accounts: CS reviewed material details", "0", NotificationModule.SCM_CS_Notification);
                return true;
            }
            catch (Exception ex)
            {
                setError(ex);
                return false;
            }
        }

        // MAKETING APPROVE
        public Boolean comparativeStudyImportMarketingVerify(ComparativeStudyImportApprovalData CSDetails)
        {
            try
            {
                List<ComparativeStudyImportApprovalDetails> logs = JSONSerialize.getJSON<ComparativeStudyImportApprovalDetails>(CSDetails.Data);

                foreach (ComparativeStudyImportApprovalDetails item in logs)
                {
                    if (repo.approveComparativeStudyImport(item, CSDetails.EmployeeID, 3)) repo.approveComparativeStudy(item.CSID, CSDetails.EmployeeID, 3);
                }

                new ComparativeStudyNotification().sendCSEmailImport(logs, CSDetails.EmployeeID, "Marketing: CS reviewed material details", "softadmin@labaidpharma.com;mahbub.sharawar@labaidpharma.com;");
                //uRepo.saveUserNotification(CSDetails.EmployeeID, "CS Reviewed", "Accounts: CS reviewed material details", "0", NotificationModule.SCM_CS_Notification);
                return true;
            }
            catch (Exception ex)
            {
                setError(ex);
                return false;
            }
        }

        // MANAGEMENT APPROVE
        public Boolean comparativeStudyImportManagementApprove(ComparativeStudyImportApprovalData CSDetails)
        {
            try
            {
                List<ComparativeStudyImportApprovalDetails> logs = JSONSerialize.getJSON<ComparativeStudyImportApprovalDetails>(CSDetails.Data);

                foreach (ComparativeStudyImportApprovalDetails item in logs)
                {
                    if (repo.approveComparativeStudyImport(item, CSDetails.EmployeeID, 4)) repo.approveComparativeStudy(item.CSID, CSDetails.EmployeeID, 4);
                }

                int InternalApprovalID = 0;
                if (logs.Count > 0)
                {
                    InternalApprovalID = repo.saveInternalApproval(CSDetails.EmployeeID);

                    if (InternalApprovalID > 0)
                    {
                        foreach (ComparativeStudyImportApprovalDetails item in logs)
                        {
                            if (repo.approveComparativeStudyImport(item, CSDetails.EmployeeID, 4))
                            {
                                repo.saveInternalApprovalDetails(InternalApprovalID, item);
                            }
                        }
                    }

                    new ComparativeStudyNotification().sendCSEmailImport(logs, CSDetails.EmployeeID, "Management: CS reviewed material details", "softadmin@labaidpharma.com;mahbub.sharawar@labaidpharma.com;");
                }

                //MISResponse.saveUserActivities("CS_MANAGEMENT_APPROVE_LOCAL", repo.data);

                return true;
            }
            catch (Exception ex)
            {
                setError(ex);
                return false;
            }
        }

        public Boolean deleteComparativeStudy(int CSID)
        {
            return repo.deleteComparativeStudy(CSID);
        }

        public List<Comparative_Study_Import_Details> getComparativeStudyByCSID(int CSID)
        {
            return repo.getComparativeStudyByCSID(CSID);
        }

        public object getComparativeStudyReport(string CSCode)
        {
            return repo.getComparativeStudyReport(CSCode);
        }

        public List<ComparativeStudyImportDTO> getComparativeStudyImport(string DepartmentCode, string CSCode = "0")
        {
            return repo.getComparativeStudyImport(DepartmentCode, CSCode);
        }

        public Boolean cancelComparativeStudy(CommonDataEntryClass Data)
        {
            return repo.cancelComparativeStudy(Data);
        }

        public List<InternalApprovalIndentor> getInternalApprovalIndentor()
        {
            return repo.getInternalApprovalIndentor();
        }

        public Boolean rollbackComparativeStudy(CommonDataEntryClass Data)
        {
            return repo.rollbackComparativeStudy(Data);
        }
    }
}