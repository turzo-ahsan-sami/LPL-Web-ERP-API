using System;
using System.Linq;
using WebERPAPI.BusinessLogic.Formulas;
using WebERPAPI.Data.Repository.Inventory;
using WebERPAPI.Data.Repository.Product;

namespace WebERPAPI.BusinessLogic.Inventory.PPIC
{
    public class ProductionPlanning
    {
        private ProductionPlanningRepositories repo = new ProductionPlanningRepositories();
        private MaterialRepositories mRepo = new MaterialRepositories();
        private ProductRepositories pRepo = new ProductRepositories();

        public Exception error = new Exception();

        // MATERIAL SHORTAGE REPORT
        public object getMaterialShortageReport(int YearNo, int MonthNo)
        {
            try
            {
                var materials = repo.getMaterialMonthlyShortageReport(YearNo, MonthNo);

                var materialFreeStock = mRepo.getMaterialFreeStock("0");
                var materialProductionFloorStock = mRepo.getMaterialProductionFloorStock("0");

                var requisitionQuantity = mRepo.getMaterialRequisitionQuantity("0");
                var purchaseOrderQuantity = mRepo.getMaterialPurchaseOrderQuantity("0");
                var bookingQuantity = pRepo.getProductMaterialBookingQuantity(0);
                var quarantineQuantity = pRepo.getProductMaterialQuarantineQuantity(0);
                var intermediateMaterials = mRepo.getIntermediateMaterials();
                var materialVersion = mRepo.getMaterialVersion("0");
                var partialPO = mRepo.getProductMaterialPendingPOOrLCQuantity(0);
                var retestQuantity = mRepo.getMaterialRetestQuantity("0");

                foreach (var material in materials)
                {
                    material.IsIntermediateMaterial = false;

                    if (material.MaterialCode == "PS-SC-020")
                    {
                    }

                    if (materialVersion != null)
                    {
                        var version = materialVersion.Where(m => m.MaterialCode == material.MaterialCode).FirstOrDefault();
                        if (version != null)
                        {
                            material.VersionNo = version.VersionNo;
                        }
                    }

                    var ims = intermediateMaterials.Where(m => m.MaterialCodeFrom == material.MaterialCode).FirstOrDefault();
                    if (ims != null) material.IsIntermediateMaterial = true;

                    // Current Free Stock
                    var currentFreeStock = materialFreeStock.Where(m => m.MaterialCode == material.MaterialCode).FirstOrDefault();
                    if (currentFreeStock != null) material.CurrentFreeStock = currentFreeStock.FreeStockQuantity;

                    // Free Stock
                    var freeStock = materialFreeStock.Where(m => m.MaterialCode == material.MaterialCode).FirstOrDefault();
                    if (freeStock != null) material.FreeStock = freeStock.FreeStockQuantity;

                    // Production Floor Stock
                    var pfStock = materialProductionFloorStock.Where(m => m.MaterialCode == material.MaterialCode).FirstOrDefault();
                    if (pfStock != null) material.ProductionFloorStock = pfStock.ProductFloorStock;

                    // Requisition Quantity
                    var requistion = requisitionQuantity.Where(m => m.MaterialCode == material.MaterialCode).FirstOrDefault();
                    if (requistion != null)
                    {
                        material.RequisitionQuantity = requistion.RequisitionQuantity;
                        material.RequisitionDate = requistion.RequisitionDate;
                    }

                    // Purchase Order Quantity
                    var poQuantity = purchaseOrderQuantity.Where(m => m.MaterialCode == material.MaterialCode).FirstOrDefault();
                    if (poQuantity != null) material.POQuantity = poQuantity.POQuantity;

                    // Booking Quantity
                    var booking = bookingQuantity.Where(m => m.MaterialCode == material.MaterialCode).FirstOrDefault();
                    if (booking != null) material.BookingQuantity = booking.BookingQty;

                    // Quarantine Quantity
                    var quarantine = quarantineQuantity.Where(m => m.MaterialCode == material.MaterialCode).FirstOrDefault();
                    if (quarantine != null) material.QuarantineQuantity = quarantine.QuarantineQty;

                    if (retestQuantity != null)
                    {
                        var retestQty = retestQuantity.FirstOrDefault(r => r.Materialcode == material.MaterialCode);
                        if (retestQty != null) material.RetestQuantity = retestQty.ReTestQty;
                    }

                    var POR = partialPO.FirstOrDefault(p => p.MaterialCode == material.MaterialCode);
                    if (POR != null)
                    {
                        material.PORequisitionQuantity = POR.RequisitionQuantity;
                        material.PODoneQuantity = POR.POQuantity;

                        material.PORemainingQuantity = ProductionPlanningFormula.getPORemainingQuantity(POR.RequisitionQuantity, POR.POQuantity);
                        if (material.PORemainingQuantity < 0) material.PORemainingQuantity = 0;
                    }

                    material.ActualStockQuantity = ProductionPlanningFormula.getActualFreeStockQuantity(material.FreeStock, material.QuarantineQuantity, material.BookingQuantity);
                    material.AvailableQuantity = ProductionPlanningFormula.getMaterialAvailableQuantity(material.ActualStockQuantity, material.TotalBatchRequiredQuantity);
                    material.NewRequisitionQuantity = ProductionPlanningFormula.getMaterialNewRequisitionQuantity(material.AvailableQuantity, material.RequisitionQuantity, material.POQuantity, material.PORemainingQuantity);

                    if (material.NewRequisitionQuantity < 0) material.NewRequisitionQuantity = 0;
                }

                return materials;
            }
            catch (Exception ex) { error = ex; return null; }
        }
    }
}