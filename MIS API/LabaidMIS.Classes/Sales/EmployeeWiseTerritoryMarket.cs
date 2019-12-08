using System;

namespace LabaidMIS.Classes.Sales
{
    public class EmployeeWiseTerritoryMarket
    {
        public Nullable<int> LocationID { get; set; }

        public string LocationName { get; set; }
        public string LocationCode { get; set; }
        public Nullable<decimal> STPercent { get; set; }
        public string EmployeeID { get; set; }
        public string EmployeeName { get; set; }

        public string Designation { get; set; }
        public string Mobile { get; set; }
        public Nullable<DateTime> JoiningDate { get; set; }
        public string ProfileImageName { get; set; }
        public Nullable<int> TotalMarket { get; set; }
        public Nullable<int> NotApprovedMarketTotal { get; set; }
    }
}