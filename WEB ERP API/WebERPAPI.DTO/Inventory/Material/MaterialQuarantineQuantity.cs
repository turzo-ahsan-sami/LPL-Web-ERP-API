using System;

namespace WebERPAPI.DTO.Inventory
{
    public class MaterialQuarantineQuantity
    {
        public string MaterialCode { get; set; }
        public Nullable<decimal> QuarantineQty { get; set; }
    }
}