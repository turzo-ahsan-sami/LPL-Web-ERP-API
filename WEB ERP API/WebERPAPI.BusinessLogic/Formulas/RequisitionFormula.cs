using System;

namespace WebERPAPI.BusinessLogic.Formulas
{
    public class RequisitionFormula
    {
        public static string getComparativeStudyStatus(Nullable<decimal> RequisitionQuantity, Nullable<decimal> TotalCSQuantity)
        {
            try
            {
                if (TotalCSQuantity < RequisitionQuantity && TotalCSQuantity > 0) return "CS_PARTIAL";
                else if (TotalCSQuantity >= RequisitionQuantity) return "CS_COMPLETED";
                return "CS_NOT_DONE";
            }
            catch { return "CS_NOT_DONE"; }
        }

        public static string getPurchaseOrderStatus(Nullable<decimal> RequisitionQuantity, Nullable<decimal> TotalPOQuantity)
        {
            try
            {
                if (TotalPOQuantity < RequisitionQuantity && TotalPOQuantity > 0) return "PO_PARTIAL";
                else if (TotalPOQuantity >= RequisitionQuantity) return "PO_COMPLETED";
                return "PO_NOT_DONE";
            }
            catch { return "PO_NOT_DONE"; }
        }

        public static string getLetterOfCreditStatus(Nullable<decimal> RequisitionQuantity, Nullable<decimal> TotalLCQuantity)
        {
            try
            {
                if (TotalLCQuantity < RequisitionQuantity && TotalLCQuantity > 0) return "LC_PARTIAL";
                else if (TotalLCQuantity >= RequisitionQuantity) return "LC_COMPLETED";
                return "LC_NOT_DONE";
            }
            catch { return "LC_NOT_DONE"; }
        }

        public static string getGRNStatus(string MaterialSourceType, Boolean IsRequisitionClosed, Nullable<decimal> RequisitionQuantity, Nullable<decimal> TotalGRNQuantity)
        {
            try
            {
                if (IsRequisitionClosed) return "GRN_COMPLETED";

                MaterialSourceType = MaterialSourceType.ToUpper();

                if (MaterialSourceType == "LOCAL")
                {
                    RequisitionQuantity = RequisitionQuantity.GetValueOrDefault() - (RequisitionQuantity.GetValueOrDefault() * (decimal)0.10);
                }
                else if (MaterialSourceType == "IMPORT")
                {
                    RequisitionQuantity = RequisitionQuantity.GetValueOrDefault() - (RequisitionQuantity.GetValueOrDefault() * (decimal)0.05);
                }

                if (TotalGRNQuantity < RequisitionQuantity && TotalGRNQuantity > 0) return "GRN_PARTIAL";
                else if (TotalGRNQuantity >= RequisitionQuantity) return "GRN_COMPLETED";
                return "GRN_NOT_DONE";
            }
            catch { return "GRN_NOT_DONE"; }
        }

        public static decimal getRequisitionRemainingQuantity(Nullable<decimal> RequisitionQuantity, Nullable<decimal> TotalPOQuantity, Nullable<decimal> TotalLCQuantity, Nullable<decimal> TotalGRNQuantity)
        {
            try
            {
                decimal requMinusQuantity = 0;
                Boolean isImport = false;

                if (TotalPOQuantity == null && TotalLCQuantity == null) return RequisitionQuantity.GetValueOrDefault();

                if (TotalPOQuantity > 0)
                {
                    if (TotalGRNQuantity > TotalPOQuantity) TotalPOQuantity = TotalGRNQuantity;
                    requMinusQuantity = RequisitionQuantity.GetValueOrDefault() - (RequisitionQuantity.GetValueOrDefault() * (decimal)0.10);
                }
                else if (TotalLCQuantity > 0)
                {
                    if (TotalGRNQuantity > TotalLCQuantity) TotalLCQuantity = TotalGRNQuantity;
                    requMinusQuantity = RequisitionQuantity.GetValueOrDefault() - (RequisitionQuantity.GetValueOrDefault() * (decimal)0.05);
                    isImport = true;
                }

                decimal RemainingQuantity = 0.0m;
                if (isImport) RemainingQuantity = (requMinusQuantity - TotalLCQuantity.GetValueOrDefault());
                else RemainingQuantity = (requMinusQuantity - TotalPOQuantity.GetValueOrDefault());

                if (RemainingQuantity <= 0) return 0;
                else
                {
                    if (isImport) return (RequisitionQuantity.GetValueOrDefault() - TotalLCQuantity.GetValueOrDefault());
                    else return (RequisitionQuantity.GetValueOrDefault() - TotalPOQuantity.GetValueOrDefault());
                }
            }
            catch { return 0; }
        }
    }
}