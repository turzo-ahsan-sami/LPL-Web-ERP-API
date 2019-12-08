using System.Collections.Generic;
using WebERPAPI.BusinessLogic.Formulas;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.DTO.Inventory.Requisitions;
using WebERPAPI.Data;
using WebERPAPI.Data.Models.PROCESSERVER;
using WebERPAPI.Data.Repository.Inventory;

namespace WebERPAPI.BusinessLogic.Inventory.Material
{
    public class MaterialRequisition : LogRepositories
    {
        private RequisitionRepositories repo = new RequisitionRepositories();

        public List<RequisitionPending> getRequisitionPPICPending(string SourceType)
        {
            return repo.getRequisitionPPICPending(SourceType);
        }

        public List<RequisitionStatusReport> getRequisitionStatusReport(string DateFrom, string DateTo, string SourceType)
        {
            List<RequisitionStatusReport> data = repo.getRequisitionStatusReport(DateFrom, DateTo, SourceType);

            foreach (RequisitionStatusReport d in data)
            {
                d.CSStatus = RequisitionFormula.getComparativeStudyStatus(d.Quantity, d.TotalCSQuantity);
                d.POStatus = RequisitionFormula.getPurchaseOrderStatus(d.Quantity, d.TotalPOQuantity);
                d.LCStatus = RequisitionFormula.getLetterOfCreditStatus(d.Quantity, d.TotalLCQuantity);
                d.GRNStatus = RequisitionFormula.getGRNStatus(d.Source, d.IsRequisitionClosed.GetValueOrDefault(), d.Quantity, d.TotalGRNQuantity);

                d.RequisitionPendingQuantity = RequisitionFormula.getRequisitionRemainingQuantity(d.Quantity, d.POQuantity, d.TotalLCQuantity, d.TotalGRNQuantity);
            }

            return data;
        }

        public PartsAndMachineAccessoriesLog savePartsAndMachineLog(PartsAndMachineLogs Data)
        {
            return repo.savePartsAndMachineLog(Data);
        }

        public PartsAndMachineAccessoriesLog deletePartsAndMachineLog(int LogId, string EmployeeID)
        {
            return repo.deletePartsAndMachineLog(LogId, EmployeeID);
        }

        public List<PartsAndMachineAccessoriesLog> getPartsAndMachineAccessoriesLog()
        {
            return repo.getPartsAndMachineAccessoriesLog();
        }
    }
}