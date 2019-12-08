using System;
using System.Collections.Generic;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.Data;
using WebERPAPI.Data.Models.PROCESSERVER;
using WebERPAPI.Data.Repository.Inventory;
using WebERPAPI.Library;

namespace WebERPAPI.BusinessLogic.Inventory.SCM
{
    public class QuotationLocal : LogRepositories
    {
        public QuotationLocalRepositories repo = new QuotationLocalRepositories();

        public Quotation_Received saveQuotationReceive(QuotationReceiveData QData)
        {
            try
            {
                if (!validateQuotationReceive(QData)) return null;

                List<QuotationReceivedDetails> QuotationDetails = JSONSerialize.getJSON<QuotationReceivedDetails>(QData.Data);

                if (QData.IsReceiveComplete == false) QData.IsReceiveComplete = repo.isReceiveCompleted(QuotationDetails);

                Quotation_Received qr = repo.saveQuotationReceive(QData.QuotationInvitationID, QData.QuotationReceivedOn, QData.EmployeeID, QData.Remarks, QData.IsReceiveComplete);

                if (qr == null)
                {
                    setError(repo.error);
                    return null;
                }

                foreach (QuotationReceivedDetails item in QuotationDetails)
                {
                    repo.saveQuotationReceivedDetails(QData.QuotationInvitationID, item.RequisitionCode, item, qr.ID);
                }

                return qr;
            }
            catch (Exception ex)
            {
                setError(ex);
                return null;
            }
        }

        public Boolean validateQuotationReceive(QuotationReceiveData QData)
        {
            try
            {
                if (QData == null) return false;
                if (string.IsNullOrEmpty(QData.QuotationReceivedOn) || string.IsNullOrEmpty(QData.Data)) return false;
                return true;
            }
            catch (Exception ex)
            {
                setError(ex);
                return false;
            }
        }

        // QUOTATION DELETE
        public Boolean deleteQuotationReceive(int QuotationID)
        {
            return repo.deleteQuotationReceive(QuotationID);
        }

        public Boolean cancelQuotation(CommonDataEntryClass QData)
        {
            return repo.cancelQuotation(QData);
        }

        public List<Quotation_Received_Details> getQuotationReceiveDetails(int QuotationID)
        {
            return repo.getQuotationReceiveDetails(QuotationID);
        }

        public Quotation_Invitations getQuotation(string QuotationCode)
        {
            return repo.getQuotation(QuotationCode);
        }

        public Quotation_Received getQuotationReceive(string QuotationCode)
        {
            return repo.getQuotationReceive(QuotationCode);
        }
    }
}