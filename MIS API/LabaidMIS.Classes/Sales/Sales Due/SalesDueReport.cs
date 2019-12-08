using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LabaidMIS.Classes.Sales.Sales_Due
{
    /*public class SalesDueReport
    {
        public string LocationID { get; set; }
        public string LocationName { get; set; }

        public List<SalesDueData> DueData { get; set; }
    }

    public class SalesDueData
    {
        public Nullable<int> YearNo { get; set; }

        public SalesDueHeads Month1 { get; set; }
        public SalesDueHeads Month2 { get; set; }
        public SalesDueHeads Month3 { get; set; }
        public SalesDueHeads Month4 { get; set; }
        public SalesDueHeads Month5 { get; set; }
        public SalesDueHeads Month6 { get; set; }
        public SalesDueHeads Month7 { get; set; }
        public SalesDueHeads Month8 { get; set; }
        public SalesDueHeads Month9 { get; set; }
        public SalesDueHeads Month10 { get; set; }
        public SalesDueHeads Month11 { get; set; }
        public SalesDueHeads Month12 { get; set; }
    }*/

    public class SalesDueHeads
    {
        public Nullable<decimal> CashDueAmount { get; set; }
        public Nullable<decimal> CreditDueAmount { get; set; }
        public Nullable<decimal> CreditOverDueAmount { get; set; }
    }

    public class SalesDueSummaryReport
    {
        public string LocationID { get; set; }
        public string LocationName { get; set; }

        public List<SalesDueHeads> Month1 { get; set; }
        public List<SalesDueHeads> Month2 { get; set; }
        public List<SalesDueHeads> Month3 { get; set; }
        public List<SalesDueHeads> Month4 { get; set; }
        public List<SalesDueHeads> Month5 { get; set; }
        public List<SalesDueHeads> Month6 { get; set; }

        public List<SalesDueHeads> Month7 { get; set; }
        public List<SalesDueHeads> Month8 { get; set; }
        public List<SalesDueHeads> Month9 { get; set; }
        public List<SalesDueHeads> Month10 { get; set; }
        public List<SalesDueHeads> Month11 { get; set; }
        public List<SalesDueHeads> Month12 { get; set; }

        public List<SalesDueHeads> Month13 { get; set; }
        public List<SalesDueHeads> Month14 { get; set; }
        public List<SalesDueHeads> Month15 { get; set; }
        public List<SalesDueHeads> Month16 { get; set; }
        public List<SalesDueHeads> Month17 { get; set; }
        public List<SalesDueHeads> Month18 { get; set; }

        public List<SalesDueHeads> Month19 { get; set; }
        public List<SalesDueHeads> Month20 { get; set; }
        public List<SalesDueHeads> Month21 { get; set; }
        public List<SalesDueHeads> Month22 { get; set; }
        public List<SalesDueHeads> Month23 { get; set; }
        public List<SalesDueHeads> Month24 { get; set; }

        public List<SalesDueHeads> Total { get; set; }
    }
}