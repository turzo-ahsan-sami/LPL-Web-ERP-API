using LabaidMIS.Classes.Inventory;
using LabaidMIS.Classes.Sales;
using LabaidMIS.Classes.Sales.Sales_Due;
using LabaidMIS.Data.Models.PROCESSERVER;
using LabaidMIS.Data.Repository.LocationRepo;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LabaidMIS.Data.Repository.SalesReportRepos
{
    public class DueListSummaryRepositories : LogRepositories
    {
        private LocationRepositories lRepo = new LocationRepositories();

        public Exception error = new Exception();

        // 2018-10-01 - 2019-05-01
        public object getRegionDueSummaryUpdate(string FromDate, string ToDate)
        {
            try
            {
                // Data
                List<RegionDueSummary> RegionData = getRegionSummeryData(FromDate, ToDate);
                List<SalesLocations> locations = lRepo.getSalesLocations("region").OrderBy(l => l.LocationName).ToList();

                List<SalesDueSummaryReport> Report = new List<SalesDueSummaryReport>();
                List<string> Header = new List<string>();

                DateTime dateFrom = Convert.ToDateTime(FromDate);
                DateTime dateTo = Convert.ToDateTime(ToDate);
                DateTime reportDate = dateFrom;
                int MonthIndex = 1;

                // Making Report Head
                while (reportDate <= dateTo)
                {
                    Header.Add(reportDate.ToString("MMM yy"));
                    reportDate = reportDate.AddMonths(1);
                }

                //After adding all date header lastly add report TOTAL header
                Header.Add("TOTAL");

                // Report Body
                foreach (SalesLocations location in locations)
                {
                    SalesDueSummaryReport rpt = new SalesDueSummaryReport();
                    reportDate = dateFrom;
                    MonthIndex = 1;

                    rpt.LocationID = location.LocationCode;
                    rpt.LocationName = location.LocationName;

                    Nullable<decimal> LocationTotal = 0;

                    while (reportDate <= dateTo)
                    {
                        var locationData = RegionData.FirstOrDefault(s => s.regionid == location.LocationCode && s.yearno == reportDate.Year && s.Monthno == reportDate.Month);

                        setMonthData(rpt, MonthIndex, locationData, null, null);

                        reportDate = reportDate.AddMonths(1);
                        MonthIndex++;
                    }

                    //Setting Due Total
                    setDueTotal(rpt, RegionData, null, null, location.LocationCode);

                    Report.Add(rpt);
                }

                Report = Report.OrderBy(r => r.LocationID).ToList();

                return new { Header, Report };
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        private void setDueTotal(SalesDueSummaryReport rpt, List<RegionDueSummary> regionData, List<DepotDueSummary> depotData, List<LabaidDueSummary> labaidData, string location)
        {
            try
            {
                SalesDueHeads head = new SalesDueHeads();

                if (regionData != null)
                {
                    head.CashDueAmount = regionData.Where(i => i.regionid == location).Sum(item => item.CashDue); ;
                    head.CreditDueAmount = regionData.Where(i => i.regionid == location).Sum(item => item.CreditDue);
                    head.CreditOverDueAmount = regionData.Where(i => i.regionid == location).Sum(item => item.CreditOverDue);
                }

                if (depotData != null)
                {
                    head.CashDueAmount = depotData.Where(i => i.DepotID == location).Sum(item => item.CashDue);
                    head.CreditDueAmount = depotData.Where(i => i.DepotID == location).Sum(item => item.CreditDue);
                    head.CreditOverDueAmount = depotData.Where(i => i.DepotID == location).Sum(item => item.CreditOverDue);
                }

                if (labaidData != null)
                {
                    head.CashDueAmount = labaidData.Where(i => i.LocationID == location).Sum(item => item.AmountDue);
                }

                rpt.Total = new List<SalesDueHeads>();
                rpt.Total.Add(head);
            }
            catch (Exception ex)
            {
                setError(ex);
            }
        }

        public object getDepotDueSummary(string FromDate, string ToDate)
        {
            try
            {
                // Data
                List<DepotDueSummary> DepotData = getDepotSummeryData(FromDate, ToDate);
                List<Locations> locations = lRepo.getDepotLocations().OrderBy(l => l.LocationName).ToList();

                List<SalesDueSummaryReport> Report = new List<SalesDueSummaryReport>();
                List<string> Header = new List<string>();

                DateTime dateFrom = Convert.ToDateTime(FromDate);
                DateTime dateTo = Convert.ToDateTime(ToDate);
                DateTime reportDate = dateFrom;
                int MonthIndex = 1;

                // Making Report Head
                while (reportDate <= dateTo)
                {
                    Header.Add(reportDate.ToString("MMM yy"));
                    reportDate = reportDate.AddMonths(1);
                }

                // After adding all date header lastly add report TOTAL header
                Header.Add("TOTAL");

                // Report Body
                foreach (Locations location in locations)
                {
                    SalesDueSummaryReport rpt = new SalesDueSummaryReport();
                    reportDate = dateFrom;
                    MonthIndex = 1;

                    rpt.LocationID = location.LocationCode;
                    rpt.LocationName = location.LocationName;

                    while (reportDate <= dateTo)
                    {
                        var locationData = DepotData.FirstOrDefault(s => s.DepotID == location.LocationCode && s.yearno == reportDate.Year && s.Monthno == reportDate.Month);

                        setMonthData(rpt, MonthIndex, null, locationData, null);

                        reportDate = reportDate.AddMonths(1);
                        MonthIndex++;
                    }

                    //Setting Due Total
                    setDueTotal(rpt, null, DepotData, null, location.LocationCode);

                    Report.Add(rpt);
                }

                Report = Report.OrderBy(r => r.LocationID).ToList();

                return new { Header, Report };
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public object getLabaidDueSummary(string FromDate, string ToDate)
        {
            try
            {
                // Data
                List<LabaidDueSummary> LabaidData = getLabaidSummeryData(FromDate, ToDate);
                List<string> locations = lRepo.getLabaidChemistLocations().Select(l => l.Location).Distinct().ToList();

                List<SalesDueSummaryReport> Report = new List<SalesDueSummaryReport>();
                List<string> Header = new List<string>();

                DateTime dateFrom = Convert.ToDateTime(FromDate);
                DateTime dateTo = Convert.ToDateTime(ToDate);
                DateTime reportDate = dateFrom;
                int MonthIndex = 1;

                // Making Report Head
                while (reportDate <= dateTo)
                {
                    Header.Add(reportDate.ToString("MMM yy"));
                    reportDate = reportDate.AddMonths(1);
                }

                //After adding all date header lastly add report TOTAL header
                Header.Add("TOTAL");

                // Report Body
                foreach (string location in locations)
                {
                    SalesDueSummaryReport rpt = new SalesDueSummaryReport();
                    reportDate = dateFrom;
                    MonthIndex = 1;

                    rpt.LocationName = location;

                    while (reportDate <= dateTo)
                    {
                        var locationData = LabaidData.FirstOrDefault(s => s.LocationID == location && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month);

                        setMonthData(rpt, MonthIndex, null, null, locationData);

                        reportDate = reportDate.AddMonths(1);
                        MonthIndex++;
                    }

                    //Setting Due Total
                    setDueTotal(rpt, null, null, LabaidData, location);

                    Report.Add(rpt);
                }

                Report = Report.OrderBy(r => r.LocationID).ToList();

                return new { Header, Report };
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        private void setMonthData(SalesDueSummaryReport rpt, int MonthNo, RegionDueSummary regionData=null, DepotDueSummary depotData=null, LabaidDueSummary labaidData = null)
        {
            try
            {
                SalesDueHeads sales = getDueHeadAmount(regionData, depotData, labaidData);

                switch (MonthNo)
                {
                    case 1:
                        rpt.Month1 = new List<SalesDueHeads>();
                        rpt.Month1.Add(sales);
                        break;

                    case 2:
                        rpt.Month2 = new List<SalesDueHeads>();
                        rpt.Month2.Add(sales);
                        break;

                    case 3:
                        rpt.Month3 = new List<SalesDueHeads>();
                        rpt.Month3.Add(sales);
                        break;

                    case 4:
                        rpt.Month4 = new List<SalesDueHeads>();
                        rpt.Month4.Add(sales);
                        break;

                    case 5:
                        rpt.Month5 = new List<SalesDueHeads>();
                        rpt.Month5.Add(sales);
                        break;

                    case 6:
                        rpt.Month6 = new List<SalesDueHeads>();
                        rpt.Month6.Add(sales);
                        break;

                    case 7:
                        rpt.Month7 = new List<SalesDueHeads>();
                        rpt.Month7.Add(sales);
                        break;

                    case 8:
                        rpt.Month8 = new List<SalesDueHeads>();
                        rpt.Month8.Add(sales);
                        break;

                    case 9:
                        rpt.Month9 = new List<SalesDueHeads>();
                        rpt.Month9.Add(sales);
                        break;

                    case 10:
                        rpt.Month10 = new List<SalesDueHeads>();
                        rpt.Month10.Add(sales);
                        break;

                    case 11:
                        rpt.Month11 = new List<SalesDueHeads>();
                        rpt.Month11.Add(sales);
                        break;

                    case 12:
                        rpt.Month12 = new List<SalesDueHeads>();
                        rpt.Month12.Add(sales);
                        break;

                    case 13:
                        rpt.Month13 = new List<SalesDueHeads>();
                        rpt.Month13.Add(sales);
                        break;

                    case 14:
                        rpt.Month14 = new List<SalesDueHeads>();
                        rpt.Month14.Add(sales);
                        break;

                    case 15:
                        rpt.Month15 = new List<SalesDueHeads>();
                        rpt.Month15.Add(sales);
                        break;

                    case 16:
                        rpt.Month16 = new List<SalesDueHeads>();
                        rpt.Month16.Add(sales);
                        break;

                    case 17:
                        rpt.Month17 = new List<SalesDueHeads>();
                        rpt.Month17.Add(sales);
                        break;

                    case 18:
                        rpt.Month18 = new List<SalesDueHeads>();
                        rpt.Month18.Add(sales);
                        break;

                    case 19:
                        rpt.Month19 = new List<SalesDueHeads>();
                        rpt.Month19.Add(sales);
                        break;

                    case 20:
                        rpt.Month20 = new List<SalesDueHeads>();
                        rpt.Month20.Add(sales);
                        break;

                    case 21:
                        rpt.Month21 = new List<SalesDueHeads>();
                        rpt.Month21.Add(sales);
                        break;

                    case 22:
                        rpt.Month22= new List<SalesDueHeads>();
                        rpt.Month22.Add(sales);
                        break;

                    case 23:
                        rpt.Month23 = new List<SalesDueHeads>();
                        rpt.Month23.Add(sales);
                        break;

                    case 24:
                        rpt.Month24 = new List<SalesDueHeads>();
                        rpt.Month24.Add(sales);
                        break;
                }
            }
            catch (Exception ex)
            {
                setError(ex);
            }
        }

        public List<RegionDueSummary> getRegionSummeryData(string FromDate, string ToDate)
        {
            try
            {
                using (SDEntities db = new SDEntities())
                {
                    var fromDate = new SqlParameter("@FromDate", FromDate);
                    var toDate = new SqlParameter("@ToDate", ToDate);

                    return db.Database.SqlQuery<RegionDueSummary>("rptDueReportByRegion @FromDate, @ToDate", fromDate, toDate).ToList();
                }
            }
            catch (Exception ex)
            {
                setError(ex);
                return null;
            }
        }

        public List<DepotDueSummary> getDepotSummeryData(string FromDate, string ToDate)
        {
            try
            {
                using (SDEntities db = new SDEntities())
                {
                    var fromDate = new SqlParameter("@FromDate", FromDate);
                    var toDate = new SqlParameter("@ToDate", ToDate);

                    return db.Database.SqlQuery<DepotDueSummary>("rptDueReportByDepot @FromDate, @ToDate", fromDate, toDate).ToList();
                }
            }
            catch (Exception ex)
            {
                setError(ex);
                return null;
            }
        }

        public List<LabaidDueSummary> getLabaidSummeryData(string FromDate, string ToDate)
        {
            try
            {
                using (SDEntities db = new SDEntities())
                {
                    var fromDate = new SqlParameter("@FromDate", FromDate);
                    var toDate = new SqlParameter("@ToDate", ToDate);

                    return db.Database.SqlQuery<LabaidDueSummary>("rptLabaidDueReport @FromDate, @ToDate", fromDate, toDate).ToList();
                }
            }
            catch (Exception ex)
            {
                setError(ex);
                return null;
            }
        }

        private SalesDueHeads getDueHeadAmount(RegionDueSummary regionData = null, DepotDueSummary depotData = null, LabaidDueSummary labaidData = null)
        {
            SalesDueHeads head = new SalesDueHeads();

            if (regionData != null)
            {
                head.CashDueAmount = regionData.CashDue;
                head.CreditDueAmount = regionData.CreditDue;
                head.CreditOverDueAmount = regionData.CreditOverDue;
            }

            if (depotData != null)
            {
                head.CashDueAmount = depotData.CashDue;
                head.CreditDueAmount = depotData.CreditDue;
                head.CreditOverDueAmount = depotData.CreditOverDue;
            }

            if (labaidData != null)
            {
                head.CashDueAmount = labaidData.AmountDue;
            }

            return head;
        }
    }
}