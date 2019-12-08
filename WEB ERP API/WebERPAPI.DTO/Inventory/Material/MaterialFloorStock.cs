using System;

namespace WebERPAPI.DTO.Inventory
{
    public class MaterialFloorStock
    {
        public string MaterialCode { get; set; }
        public Nullable<decimal> ProductFloorStock { get; set; }
    }
}