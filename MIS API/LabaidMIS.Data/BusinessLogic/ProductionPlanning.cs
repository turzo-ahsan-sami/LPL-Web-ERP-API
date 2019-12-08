using System;

namespace LabaidMIS.Data.BusinessLogic
{
    public class ProductionPlanning
    {
        public static decimal getMaterialAvailableQuantity(Nullable<decimal> StockQuantity, Nullable<decimal> TotalBatchRequiredQuantity)
        {
            try
            {
                return StockQuantity.GetValueOrDefault() - TotalBatchRequiredQuantity.GetValueOrDefault();
            }
            catch { return 0; }
        }

        public static decimal getMaterialNewRequisitionQuantity(Nullable<decimal> AvailableQuantity, Nullable<decimal> RequisitionQuantity, Nullable<decimal> PurchaseOrderQuantity, Nullable<decimal> PORemainingQuantity)
        {
            try
            {
                decimal TotalPendingQuantity = (RequisitionQuantity.GetValueOrDefault() + PurchaseOrderQuantity.GetValueOrDefault() + PORemainingQuantity.GetValueOrDefault());
                if (AvailableQuantity.GetValueOrDefault() < 0) return (AvailableQuantity.GetValueOrDefault() * -1) - TotalPendingQuantity;
                else return 0;
            }
            catch { return 0; }
        }

        public static decimal getPORemainingQuantity(Nullable<decimal> RequisitionQuantity, Nullable<decimal> PODoneQuantity)
        {
            try
            {
                return RequisitionQuantity.GetValueOrDefault() - PODoneQuantity.GetValueOrDefault();
            }
            catch { return 0; }
        }

        public static decimal getActualFreeStockQuantity(Nullable<decimal> FreeStockQuantity, Nullable<decimal> QurantineQuantity, Nullable<decimal> BookingQuantity)
        {
            try
            {
                return (FreeStockQuantity.GetValueOrDefault() + QurantineQuantity.GetValueOrDefault()) - BookingQuantity.GetValueOrDefault();
            }
            catch { return 0; }
        }

        
        public static decimal getActualFreeStock(decimal MaterialFreeStock, decimal QuarantineQuantity, decimal BookingQuantity)
        {
            try
            {
                return (MaterialFreeStock + QuarantineQuantity) - BookingQuantity;
            }
            catch { return 0; }
        }

        public static decimal getAvailableQuantity(decimal ActualQuantity, decimal RequiredBatchQuantity)
        {
            try
            {
                return ActualQuantity - RequiredBatchQuantity;
            }
            catch { return 0; }
        }
        
    }
}