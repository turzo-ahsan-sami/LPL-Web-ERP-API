using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LabaidMIS.Classes.Sales.FourP
{
    public class ComapnyNameHeader
    {
        public string CompanyPrefix { get; set; }
        public string CompanyName { get; set; }
    }

    public class CompanyLocationSummary
    {
        public List<ComapnyNameHeader> Headers { get; set; }

        public List<CompanyLocationReport> National { get; set; }
        public List<CompanyLocationReport> OperationalArea { get; set; }
        public List<CompanyLocationReport> Zone { get; set; }
        public List<CompanyLocationReport> Region { get; set; }
        public List<CompanyLocationReport> Area { get; set; }
    }

    public class LPLLocationSummary
    {
        public List<CompanyLocationShare> LPLNational { get; set; }
        public List<CompanyLocationShare> LPLOperationalArea { get; set; }
        public List<CompanyLocationShare> LPLZone { get; set; }
        public List<CompanyLocationShare> LPLRegion { get; set; }
        public List<CompanyLocationShare> LPLArea { get; set; }
    }
}
