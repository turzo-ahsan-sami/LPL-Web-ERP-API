using System;

namespace WebERPAPI.DTO
{
    public abstract class BaseEntity
    {
        public Nullable<int> ID { get; set; }
        public Nullable<Boolean> IsActive { get; set; }
        public string CreatedByID { get; set; }
        public Nullable<DateTime> CreatedOn { get; set; }
        public string UpdatedByID { get; set; }
        public Nullable<DateTime> UpdatedOn { get; set; }
    }
}