using System;

namespace LabaidMIS.Classes.Sales.TerritorryAndMarket
{
    public class MarketEntry
    {
        public int ID { get; set; }

        public int DistrictID { get; set; }

        public string TerritoryID { get; set; }

        public string MarketCode { get; set; }
        public string MarketName { get; set; }
        public int UpazilaID { get; set; }
        public string UpazilaName { get; set; }
        public int ThanaID { get; set; }
        public string ThanaName { get; set; }

        public string EmployeeID { get; set; }
    }
}