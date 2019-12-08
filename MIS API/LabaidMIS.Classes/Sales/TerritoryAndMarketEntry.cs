using System;

namespace LabaidMIS.Classes.Sales
{
    public class TerritoryAndMarketList
    {
        public Nullable<int> ID { get; set; }

        public string TerritoryID { get; set; }
        public string TerritoryName { get; set; }
        public string MarketName { get; set; }
        public string UpazilaName { get; set; }
        public string ThanaName { get; set; }

        public string DistrictName { get; set; }
        public Nullable<Boolean> IsApproved { get; set; }
        public string ApprovedByID { get; set; }
        public string ApprovedBy { get; set; }
        public Nullable<DateTime> ApprovedOn { get; set; }

        public string CreatedByID { get; set; }
        public string CreatedBy { get; set; }
        public Nullable<DateTime> CreatedOn { get; set; }
        public string UpdatedByID { get; set; }
        public string UpdatedBy { get; set; }

        public Nullable<DateTime> UpdatedOn { get; set; }
    }
}