using System;

namespace LabaidMIS.Classes.Sales
{
    public class MarketListOld
    {
        public string ZoneCode { get; set; }

        public string ZoneName { get; set; }
        public string RegionCode { get; set; }
        public string RegionName { get; set; }
        public string AreaCode { get; set; }
        public string AreaName { get; set; }

        public string TerritoryCode { get; set; }
        public string TerritoryName { get; set; }
        public Nullable<int> MarketID { get; set; }
        public string MarketName { get; set; }
        public Nullable<Boolean> IsApproved { get; set; }

        public Nullable<DateTime> ApprovedOn { get; set; }
        public string ApprovedBy { get; set; }
    }
}