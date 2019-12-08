using System;

namespace WebERPAPI.DTO
{
    public abstract class BaseEntityDTO
    {
        public Nullable<int> ID { get; set; }
        public string CreatedByID { get; set; }
        public string CreatedBy { get; set; }
        public Nullable<DateTime> CreatedOn { get; set; }
        public string UpdatedByID { get; set; }
        public string UpdatedBy { get; set; }
        public Nullable<DateTime> UpdatedOn { get; set; }
    }
}