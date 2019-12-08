using System;

namespace LabaidMIS.Classes.Inventory.Material.BlockList
{
    public class BlockListMaterialStatus
    {
        public string MaterialCode { get; set; }

        public string MaterialName { get; set; }
        public string MaterialGrade { get; set; }
        public string UOM { get; set; }
        public Nullable<decimal> MOQ { get; set; }
        public Nullable<int> TotalBlockList { get; set; }

        public Nullable<decimal> ApprovedQuantity { get; set; }
        public Nullable<DateTime> LastBlockListEntry { get; set; }
        public Nullable<int> TotalLC { get; set; }
        public Nullable<decimal> LCQuantity { get; set; }
        public Nullable<int> TotalGRN { get; set; }

        public Nullable<decimal> TotalGRNQuantity { get; set; }
    }
}