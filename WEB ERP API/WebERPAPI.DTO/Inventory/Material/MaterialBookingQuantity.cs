using System;

namespace WebERPAPI.DTO.Inventory
{
    public class MaterialBookingQuantity
    {
        public string MaterialCode { get; set; }
        public Nullable<decimal> BookingQuantity { get; set; }
    }
}