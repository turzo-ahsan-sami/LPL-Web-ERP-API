using System;

namespace WebERPAPI.DTO.Product
{
    public class MaterialFreeStock
    {
        public string MaterialCode { get; set; }
        public Nullable<decimal> FreeStockQuantity { get; set; }
    }
}