using System;

namespace LabaidMIS.Classes.Sales.TerritorryAndMarket
{
    public class MarketList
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
        public string MarketCode { get; set; }
        public string MarketName { get; set; }

        public Nullable<int> DistrictID { get; set; }
        public string DistrictName { get; set; }

        public Nullable<int> UpazilaID { get; set; }
        public string UpazilaName { get; set; }
        public Nullable<int> ThanaID { get; set; }
        public string ThanaName { get; set; }

        public Nullable<bool> IsActive { get; set; }
        public Nullable<bool> IsApproved { get; set; }
        public string ApprovedBy { get; set; }
        public Nullable<System.DateTime> ApprovedOn { get; set; }

        public string CreatedBy { get; set; }
        public Nullable<System.DateTime> CreatedOn { get; set; }
        public string UpdatedBy { get; set; }
        public Nullable<System.DateTime> UpdatedOn { get; set; }
    }
}