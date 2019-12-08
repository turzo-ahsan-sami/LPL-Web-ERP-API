using System;

namespace WebERPAPI.DTO.Product
{
    public class ProductGrowthAverage
    {
        public Nullable<int> ProductID { get; set; }
        public Nullable<decimal> QuantityGrowthAVG { get; set; }
    }
}