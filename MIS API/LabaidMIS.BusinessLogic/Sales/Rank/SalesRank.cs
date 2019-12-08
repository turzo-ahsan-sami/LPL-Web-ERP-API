using LabaidMIS.Classes.Sales.Rank;
using LabaidMIS.Classes.Product;
using LabaidMIS.Data.Models.MIS;
using LabaidMIS.Data.Repository;
using LabaidMIS.Data.Repository.Sales;
using System;
using System.Collections.Generic;
using System.Linq;



namespace LabaidMIS.BL.Sales.Rank
{
    public class SalesRank
    {
        public Exception error = new Exception();

        //SalesRankRepositories repo = new SalesRankRepositories();
        BrandRepositories bRepo = new BrandRepositories();


        public List<EmployeeBrandRankReport> getEmployeeBrandRankReport(string EmployeeID)
        {
            try
            {
                DateTime DateFrom = new DateTime(DateTime.Now.Year, DateTime.Now.AddMonths(-6).Month, 1);
                DateTime DateTo = DateTime.Now;

                List<EmployeeBrandRankReport> report = new List<EmployeeBrandRankReport>();
                List<EmployeeBrandRank> rankData = repo.getEmployeeBrandRank(EmployeeID, DateFrom.ToString("yyyy-MM-dd"), DateTo.ToString("yyyy-MM-dd"));
                List<Brands> brands = bRepo.getBrandList();

                DateTime invoiceDate = DateTo;
                int x = 0;


                foreach(Brands brand in brands)
                {
                    EmployeeBrandRankReport rpt = new EmployeeBrandRankReport();

                    rpt.BrandID = brand.BrandId;
                    rpt.BrandName = brand.BrandName;

                    invoiceDate = DateTo;

                    while (invoiceDate > DateFrom)
                    {
                        x = 1;

                        EmployeeBrandRank rank = rankData.Where(d => d.BrandID == brand.BrandId && d.YearNo == invoiceDate.Year && d.MonthNo == invoiceDate.Month).FirstOrDefault();

                        if (rank != null)
                        {
                            if (x == 1) rpt.Month1Rank = rank.RankNo;
                            else if (x == 2) rpt.Month2Rank = rank.RankNo;
                            else if (x == 3) rpt.Month3Rank = rank.RankNo;
                            else if (x == 4) rpt.Month4Rank = rank.RankNo;
                            else if (x == 5) rpt.Month5Rank = rank.RankNo;
                            else if (x == 6) rpt.Month6Rank = rank.RankNo;
                        }

                        x++;
                    }
                    

                    report.Add(rpt);
                }


                return report;
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }

        }
    }
}
