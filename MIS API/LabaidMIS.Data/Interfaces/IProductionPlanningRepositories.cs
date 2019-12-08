using LabaidMIS.Classes.Inventory;
using LabaidMIS.Data.Models.MIS;
using LabaidMIS.Data.Models.PROCESSERVER;
using System;
using System.Collections.Generic;

namespace LabaidMIS.Data.Repository.Inventory
{
    public interface IProductionPlanningRepositories
    {
        bool createMRP();

        void deleteZeroBatchRequired(int MPSID);

        int getCurrentMonthTotalSchedule(DateTime ScheduleStartDate);

        List<DosageForm> getDosageForm();

        List<InventoryPPICProductionScheduleDetails> getInventoryPPICProductionScheduleDetails(int ScheduleID);

        List<InventoryPPICProductionSchedule> getInventoryPPICProductionScheduleList();

        int getLastMPSID();

        int getLastScheduleID();

        List<MaterialMonthlyShortage> getMaterialMonthlyShortageReport(int Year, int Month);

        List<MaterialProductMonthlyBatch> getMaterialProductMonthlyBatch(string MaterialCode);

        List<Material_Shortage> getMaterialShortageList();

        string getNewMPSCode(int YearNo, int MonthNo);

        List<ProductBatchTotalQuantity> getPPICBatchScheduleByProduct();

        List<PPICProductBatchMonthlyScheduleQuantity> getPPICProductBatchMonthlyScheduleQuantity();

        List<ProductScheduleBatchDetails> getPPICProductBatchScheduleList(int ProductID);

        List<Inventory_ProductionPlanning_BatchSchedule_Details> getPPICProductBatchScheduleListForAllProducts();

        string getPPICScheduleCode(DateTime ScheduleStartDate);

        List<PPICProductBatchCreationSummary> getProductBatchCreationSummary();

        List<ProductionPlanningProduct> getProductionPlanningProducts();

        List<ProcessDef> getProductionProcessList();

        List<Inventory_ProductionPlanning_Details> getProductionScheduleDetails(int MPSID);

        List<MPSDetails> getProductionScheduleList();

        List<Inventory_ProductionPlanning_MaterialDetails> getProductionScheduleMaterialDetails(int DetailsID);

        List<Inventory_ProductionPlanning_MaterialDetails> getProductionScheduleMaterialDetails(string MPSCode);

        List<ProductionStatus> getProductionStatus(string ProductLocation = "0");

        List<ProductionTransferStatement> getProductionTransferStatement(string FromDate, string ToDate);

        List<ProductMaterialShortageDetails> getProductMaterialShortageDetails(string ProductID);

        bool saveMaterialShortageReport(MaterialShortageReportData bs, string EmployeeID);

        bool saveNewPPICProductionSchedule(Inventory_PPIC_ProductionSchedule schedule);

        int savePPICSchedule(DateTime ScheduleStartDate, string CreatedByID, int ProductID);

        bool savePPICScheduleDetails(int ScheduleID, int ProductID, ProductScheduleBatchDetails bs);

        int saveProductionPlanningDetails(int MPSID, MasterProductionSchedule mps);

        Inventory_ProductionPlanning_Master saveProductionPlanningMaster(string MPSCode, DateTime ScheduleDate, int YearNo, int MonthNo, int BatchInProgress, int TotalBatchRequired, int UserID);

        bool saveProductionPlanningMaterialDetails(int DetailsID, int ProductID, string MaterialCode, decimal? TotalBatchQuantity, decimal? FreeStock, decimal? RequisitionQuantity, decimal? BookingQuantity, decimal? QuarantineQuantity);

        bool saveProductionScheduleDetails(ProductionScheduleDetails details, int ScheduleID, string CreatedByID);

        void updateMaterialShortage(string MPSCode);
    }
}