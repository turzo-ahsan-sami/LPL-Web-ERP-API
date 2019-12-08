using System;
using System.Collections.Generic;
using WebERPAPI.DTO.Inventory.PurchaseOrdersNP;

namespace WebERPAPI.BusinessLogic.Formulas
{
    public class PurchaseOrderFormula
    {
        private static decimal MAX_VAT_PERCENT = 0.15m;

        public static decimal getMaxVatAmount(decimal ItemQuantity, decimal Rate)
        {
            return (ItemQuantity * Rate) * MAX_VAT_PERCENT;
        }

        public static decimal getVatAmount(decimal ItemQuantity, decimal Rate, decimal VATPercent)
        {
            return (ItemQuantity * Rate) * VATPercent;
        }

        public static decimal getItemPrice(decimal ItemQuantity, decimal Rate)
        {
            return (ItemQuantity * Rate);
        }

        public static decimal getPurchaseOrderTotalAmount(decimal ItemPrice, decimal VATAmount, decimal Discount)
        {
            return (ItemPrice + VATAmount) - Discount;
        }

        public static Boolean isVATAmountCorrect(decimal ItemQuantity, decimal Rate, decimal VatAmount)
        {
            return VatAmount <= getMaxVatAmount(ItemQuantity, Rate) ? true : false;
        }

        public static Boolean setVATAmountCorrect(List<PurchaseOrderDetailsNew> POItems)
        {
            decimal totalVATAmount = 0;
            foreach (PurchaseOrderDetailsNew item in POItems)
            {
                item.VATAmount = getVatAmount(item.Quantity, item.Rate, item.VATPercent);
            }

            return false;
        }
    }
}