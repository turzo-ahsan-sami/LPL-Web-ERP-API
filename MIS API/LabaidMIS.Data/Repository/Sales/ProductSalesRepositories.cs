using LabaidMIS.Classes;
using LabaidMIS.Classes.Inventory;
using LabaidMIS.Classes.Product;
using LabaidMIS.Classes.Sales;
using LabaidMIS.Classes.SalesAnalysis;
using LabaidMIS.Data.Models.MIS;
using LabaidMIS.Data.Repository.LocationRepo;
using LabaidMIS.Data.Repository.Product;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;

namespace LabaidMIS.Data.Repository.Sales
{
    public class ProductSalesRepositories : IProductSalesRepositories
    {
        public Exception error = new Exception();

        public List<ProductWeeklyWiseReport> getProductWeeklyWiseReport(string LocationLevel, string ParentLocationCode, string ReportDate)
        {
            try
            {
                List<ProductWeeklyWiseReport> report = new List<ProductWeeklyWiseReport>();

                BrandRepositories brand = new BrandRepositories();
                LocationRepositories lRepo = new LocationRepositories();
                ProductRepositories pRepo = new ProductRepositories();

                var products = brand.getAllBrandProductList().OrderBy(p => p.ProductName);
                var productGrowthAvg = pRepo.getProductGrowthAverage("0");

                var salesQuantity = getProductWiseWeeklySalesReport(LocationLevel, ParentLocationCode, ReportDate);

                List<SalesLocations> locations = new List<SalesLocations>();

                if (LocationLevel == "ZM" && ParentLocationCode == "0") locations = lRepo.getLocationList("OA", ParentLocationCode);
                else locations = lRepo.getLocationList(LocationLevel, ParentLocationCode);

                foreach (var product in products)
                {
                    ProductWeeklyWiseReport rpt = new ProductWeeklyWiseReport();

                    rpt.ProductID = product.ProductID;
                    rpt.ProductCode = product.ProductCode;
                    rpt.ProductName = product.ProductName;
                    rpt.PackSize = product.PackSize;
                    rpt.TP = product.TP;

                    var gAVG = productGrowthAvg.Where(p => p.ProductID == product.ProductID).FirstOrDefault();
                    if (gAVG != null) rpt.GrowthAVG = gAVG.QuantityGrowthAVG;

                    List<ProductWeeklyWiseTerritoryDetails> territoryDetails = new List<ProductWeeklyWiseTerritoryDetails>();

                    foreach (SalesLocations location in locations)
                    {
                        var sale = salesQuantity.Where(p => p.ProductID == product.ProductID && p.LocationID == location.LocationID).FirstOrDefault();

                        ProductWeeklyWiseTerritoryDetails td = new ProductWeeklyWiseTerritoryDetails();

                        td.LocationID = location.LocationID;
                        td.LocationCode = location.LocationCode;
                        td.LocationName = location.LocationName;

                        if (sale != null)
                        {
                            td.CurrentMonthWeek1Quantity = sale.CurrentMonthWeek1Quantity;
                            td.CurrentMonthWeek2Quantity = sale.CurrentMonthWeek2Quantity;
                            td.CurrentMonthWeek3Quantity = sale.CurrentMonthWeek3Quantity;
                            td.CurrentMonthWeek4Quantity = sale.CurrentMonthWeek4Quantity;

                            td.PreviousMonth1Week1Quantity = sale.PreviousMonth1Week1Quantity;
                            td.PreviousMonth1Week2Quantity = sale.PreviousMonth1Week2Quantity;
                            td.PreviousMonth1Week3Quantity = sale.PreviousMonth1Week3Quantity;
                            td.PreviousMonth1Week4Quantity = sale.PreviousMonth1Week4Quantity;

                            td.PreviousMonth2Week1Quantity = sale.PreviousMonth2Week1Quantity;
                            td.PreviousMonth2Week2Quantity = sale.PreviousMonth2Week2Quantity;
                            td.PreviousMonth2Week3Quantity = sale.PreviousMonth2Week3Quantity;
                            td.PreviousMonth2Week4Quantity = sale.PreviousMonth2Week4Quantity;
                        }

                        territoryDetails.Add(td);
                    }

                    rpt.TerritoryDetails = new List<ProductWeeklyWiseTerritoryDetails>();
                    rpt.TerritoryDetails.AddRange(territoryDetails);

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

        public List<ProductWeeklyWiseValueReport> getProductWeeklyValueReport(string LocationLevel, string ParentLocationCode, string ReportDate)
        {
            try
            {
                List<ProductWeeklyWiseValueReport> report = new List<ProductWeeklyWiseValueReport>();

                BrandRepositories brandRepo = new BrandRepositories();
                LocationRepositories lRepo = new LocationRepositories();
                ProductRepositories pRepo = new ProductRepositories();

                var brands = brandRepo.getBrandList().OrderBy(p => p.BrandName);
                var productGrowthAvg = pRepo.getProductGrowthAverage("0");

                var salesValue = getProductWiseWeeklySalesValueReport(LocationLevel, ParentLocationCode, ReportDate);

                List<SalesLocations> locations = new List<SalesLocations>();

                if (LocationLevel == "ZM" && ParentLocationCode == "0") locations = lRepo.getLocationList("OA", ParentLocationCode);
                else locations = lRepo.getLocationList(LocationLevel, ParentLocationCode);

                foreach (var brand in brands)
                {
                    ProductWeeklyWiseValueReport rpt = new ProductWeeklyWiseValueReport();

                    rpt.BrandID = brand.BrandId;
                    rpt.BrandName = brand.BrandName;

                    var gAVG = productGrowthAvg.Where(p => p.ProductID == brand.BrandId).FirstOrDefault();
                    if (gAVG != null) rpt.GrowthAVG = gAVG.QuantityGrowthAVG;

                    List<ProductWeeklyWiseSalesValueLocationDetails> territoryDetails = new List<ProductWeeklyWiseSalesValueLocationDetails>();

                    foreach (SalesLocations location in locations)
                    {
                        var sale = salesValue.Where(p => p.BrandID == brand.BrandId && p.LocationID == location.LocationID).FirstOrDefault();

                        ProductWeeklyWiseSalesValueLocationDetails td = new ProductWeeklyWiseSalesValueLocationDetails();

                        td.LocationID = location.LocationID;
                        td.LocationCode = location.LocationCode;
                        td.LocationName = location.LocationName;

                        if (sale != null)
                        {
                            td.CurrentMonthWeek1Value = sale.CurrentMonthWeek1Value;
                            td.CurrentMonthWeek2Value = sale.CurrentMonthWeek2Value;
                            td.CurrentMonthWeek3Value = sale.CurrentMonthWeek3Value;
                            td.CurrentMonthWeek4Value = sale.CurrentMonthWeek4Value;

                            td.PreviousMonth1Week1Value = sale.PreviousMonth1Week1Value;
                            td.PreviousMonth1Week2Value = sale.PreviousMonth1Week2Value;
                            td.PreviousMonth1Week3Value = sale.PreviousMonth1Week3Value;
                            td.PreviousMonth1Week4Value = sale.PreviousMonth1Week4Value;

                            td.PreviousMonth2Week1Value = sale.PreviousMonth2Week1Value;
                            td.PreviousMonth2Week2Value = sale.PreviousMonth2Week2Value;
                            td.PreviousMonth2Week3Value = sale.PreviousMonth2Week3Value;
                            td.PreviousMonth2Week4Value = sale.PreviousMonth2Week4Value;
                        }

                        territoryDetails.Add(td);
                    }

                    rpt.LocationDetails = new List<ProductWeeklyWiseSalesValueLocationDetails>();
                    rpt.LocationDetails.AddRange(territoryDetails);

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

        public object getProductMonthlyAverageReport(string LocationLevel, string ParentLocationCode, string ReportDate, string BrandId)
        {
            try
            {
                var salesData = getProductWiseMonthlySalesAverage(LocationLevel, ParentLocationCode, ReportDate, "0");

                List<ProductMonthlyWiseReport> report = new List<ProductMonthlyWiseReport>();

                BrandRepositories brand = new BrandRepositories();
                LocationRepositories lRepo = new LocationRepositories();
                ProductRepositories pRepo = new ProductRepositories();

                List<BrandProducts> products = new List<BrandProducts>();

                if (BrandId == "0") products = brand.getAllBrandProductList().OrderBy(p => p.ProductName).ToList();
                else products = pRepo.getBrandProducts(BrandId).OrderBy(p => p.ProductName).ToList();

                var productGrowthAvg = pRepo.getProductGrowthAverage("0");

                var salesQuantity = getProductWiseMonthlySalesAverage(LocationLevel, ParentLocationCode, ReportDate, "0");

                List<SalesLocations> locations = new List<SalesLocations>();

                if (LocationLevel == "ZM" && ParentLocationCode == "0") locations = lRepo.getLocationList("OA", ParentLocationCode);
                else locations = lRepo.getLocationList(LocationLevel, ParentLocationCode);

                DateTime dateFrom = new DateTime(2018, 1, 1);
                DateTime dateTo = DateTime.Now;
                DateTime reportDate = dateFrom;

                foreach (var product in products)
                {
                    ProductMonthlyWiseReport rpt = new ProductMonthlyWiseReport();

                    rpt.ProductID = product.ProductID;
                    rpt.ProductCode = product.ProductCode;
                    rpt.ProductName = product.ProductName;
                    rpt.PackSize = product.PackSize;
                    rpt.TP = product.TP;

                    var gAVG = productGrowthAvg.Where(p => p.ProductID == product.ProductID).FirstOrDefault();
                    if (gAVG != null) rpt.GrowthAVG = gAVG.QuantityGrowthAVG;

                    List<ProductMonthlyWiseLocationDetails> LocationDetails = new List<ProductMonthlyWiseLocationDetails>();

                    foreach (SalesLocations location in locations)
                    {
                        reportDate = dateFrom;

                        ProductMonthlyWiseLocationDetails details = new ProductMonthlyWiseLocationDetails();

                        details.LocationID = location.LocationID;
                        details.LocationCode = location.LocationCode;
                        details.LocationName = location.LocationName;
                        details.STPercent = location.STPercent;

                        //Month 1
                        var sale = salesQuantity.Where(s => s.ProductID == product.ProductID && s.LocationID == location.LocationID && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).FirstOrDefault();
                        if (sale != null) details.Month1SalesQuantity = sale.TotalQuantity;

                        var National = salesQuantity.Where(s => s.ProductID == product.ProductID && s.LocationID == 0 && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).FirstOrDefault();
                        if (National != null) details.Month1NationalQuantity = National.TotalQuantity;

                        //Month 2
                        reportDate = reportDate.AddMonths(1);
                        sale = salesQuantity.Where(s => s.ProductID == product.ProductID && s.LocationID == location.LocationID && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).FirstOrDefault();
                        if (sale != null) details.Month2SalesQuantity = sale.TotalQuantity;

                        National = salesQuantity.Where(s => s.ProductID == product.ProductID && s.LocationID == 0 && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).FirstOrDefault();
                        if (National != null) details.Month2NationalQuantity = National.TotalQuantity;

                        //Month 3
                        reportDate = reportDate.AddMonths(1);
                        sale = salesQuantity.Where(s => s.ProductID == product.ProductID && s.LocationID == location.LocationID && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).FirstOrDefault();
                        if (sale != null) details.Month3SalesQuantity = sale.TotalQuantity;

                        National = salesQuantity.Where(s => s.ProductID == product.ProductID && s.LocationID == 0 && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).FirstOrDefault();
                        if (National != null) details.Month3NationalQuantity = National.TotalQuantity;

                        // Average 1
                        details.Average1SalesQuantity = (int)Math.Ceiling((details.Month1SalesQuantity.GetValueOrDefault() + details.Month2SalesQuantity.GetValueOrDefault() + details.Month3SalesQuantity.GetValueOrDefault()) / 3.0);
                        details.National1QuantityAverage = (int)Math.Ceiling((details.Month1NationalQuantity.GetValueOrDefault() + details.Month2NationalQuantity.GetValueOrDefault() + details.Month3NationalQuantity.GetValueOrDefault()) / 3.0);

                        //Month 4
                        reportDate = reportDate.AddMonths(1);
                        sale = salesQuantity.Where(s => s.ProductID == product.ProductID && s.LocationID == location.LocationID && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).FirstOrDefault();
                        if (sale != null) details.Month4SalesQuantity = sale.TotalQuantity;

                        National = salesQuantity.Where(s => s.ProductID == product.ProductID && s.LocationID == 0 && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).FirstOrDefault();
                        if (National != null) details.Month4NationalQuantity = National.TotalQuantity;

                        //Month 5
                        reportDate = reportDate.AddMonths(1);
                        sale = salesQuantity.Where(s => s.ProductID == product.ProductID && s.LocationID == location.LocationID && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).FirstOrDefault();
                        if (sale != null) details.Month5SalesQuantity = sale.TotalQuantity;

                        National = salesQuantity.Where(s => s.ProductID == product.ProductID && s.LocationID == 0 && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).FirstOrDefault();
                        if (National != null) details.Month5NationalQuantity = National.TotalQuantity;

                        //Month 6
                        reportDate = reportDate.AddMonths(1);
                        sale = salesQuantity.Where(s => s.ProductID == product.ProductID && s.LocationID == location.LocationID && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).FirstOrDefault();
                        if (sale != null) details.Month6SalesQuantity = sale.TotalQuantity;

                        National = salesQuantity.Where(s => s.ProductID == product.ProductID && s.LocationID == 0 && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).FirstOrDefault();
                        if (National != null) details.Month6NationalQuantity = National.TotalQuantity;

                        // Average 2
                        details.Average2SalesQuantity = (int)Math.Ceiling((details.Month4SalesQuantity.GetValueOrDefault() + details.Month5SalesQuantity.GetValueOrDefault() + details.Month6SalesQuantity.GetValueOrDefault()) / 3.0);
                        details.National2QuantityAverage = (int)Math.Ceiling((details.Month4NationalQuantity.GetValueOrDefault() + details.Month5NationalQuantity.GetValueOrDefault() + details.Month6NationalQuantity.GetValueOrDefault()) / 3.0);

                        //Month 7
                        reportDate = reportDate.AddMonths(1);
                        sale = salesQuantity.Where(s => s.ProductID == product.ProductID && s.LocationID == location.LocationID && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).FirstOrDefault();
                        if (sale != null) details.Month7SalesQuantity = sale.TotalQuantity;

                        National = salesQuantity.Where(s => s.ProductID == product.ProductID && s.LocationID == 0 && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).FirstOrDefault();
                        if (National != null) details.Month7NationalQuantity = National.TotalQuantity;

                        //Month 8
                        reportDate = reportDate.AddMonths(1);
                        sale = salesQuantity.Where(s => s.ProductID == product.ProductID && s.LocationID == location.LocationID && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).FirstOrDefault();
                        if (sale != null) details.Month8SalesQuantity = sale.TotalQuantity;

                        National = salesQuantity.Where(s => s.ProductID == product.ProductID && s.LocationID == 0 && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).FirstOrDefault();
                        if (National != null) details.Month8NationalQuantity = National.TotalQuantity;

                        //Month 9
                        reportDate = reportDate.AddMonths(1);
                        sale = salesQuantity.Where(s => s.ProductID == product.ProductID && s.LocationID == location.LocationID && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).FirstOrDefault();
                        if (sale != null) details.Month9SalesQuantity = sale.TotalQuantity;

                        National = salesQuantity.Where(s => s.ProductID == product.ProductID && s.LocationID == 0 && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).FirstOrDefault();
                        if (National != null) details.Month9NationalQuantity = National.TotalQuantity;

                        // Average 3
                        details.Average3SalesQuantity = (int)Math.Ceiling((details.Month7SalesQuantity.GetValueOrDefault() + details.Month8SalesQuantity.GetValueOrDefault() + details.Month9SalesQuantity.GetValueOrDefault()) / 3.0);
                        details.National3QuantityAverage = (int)Math.Ceiling((details.Month7NationalQuantity.GetValueOrDefault() + details.Month8NationalQuantity.GetValueOrDefault() + details.Month9NationalQuantity.GetValueOrDefault()) / 3.0);

                        //Month 10
                        reportDate = reportDate.AddMonths(1);
                        sale = salesQuantity.Where(s => s.ProductID == product.ProductID && s.LocationID == location.LocationID && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).FirstOrDefault();
                        if (sale != null) details.Month10SalesQuantity = sale.TotalQuantity;

                        National = salesQuantity.Where(s => s.ProductID == product.ProductID && s.LocationID == 0 && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).FirstOrDefault();
                        if (National != null) details.Month10NationalQuantity = National.TotalQuantity;

                        //Month 11
                        reportDate = reportDate.AddMonths(1);
                        sale = salesQuantity.Where(s => s.ProductID == product.ProductID && s.LocationID == location.LocationID && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).FirstOrDefault();
                        if (sale != null) details.Month11SalesQuantity = sale.TotalQuantity;

                        National = salesQuantity.Where(s => s.ProductID == product.ProductID && s.LocationID == 0 && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).FirstOrDefault();
                        if (National != null) details.Month11NationalQuantity = National.TotalQuantity;

                        //Month 12
                        reportDate = reportDate.AddMonths(1);
                        sale = salesQuantity.Where(s => s.ProductID == product.ProductID && s.LocationID == location.LocationID && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).FirstOrDefault();
                        if (sale != null) details.Month12SalesQuantity = sale.TotalQuantity;

                        National = salesQuantity.Where(s => s.ProductID == product.ProductID && s.LocationID == 0 && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).FirstOrDefault();
                        if (National != null) details.Month12NationalQuantity = National.TotalQuantity;

                        // Average 4
                        details.Average4SalesQuantity = (int)Math.Ceiling((details.Month10SalesQuantity.GetValueOrDefault() + details.Month11SalesQuantity.GetValueOrDefault() + details.Month12SalesQuantity.GetValueOrDefault()) / 3.0);
                        details.National4QuantityAverage = (int)Math.Ceiling((details.Month10NationalQuantity.GetValueOrDefault() + details.Month11NationalQuantity.GetValueOrDefault() + details.Month12NationalQuantity.GetValueOrDefault()) / 3.0);

                        LocationDetails.Add(details);
                    }

                    rpt.LocationDetails = new List<ProductMonthlyWiseLocationDetails>();
                    rpt.LocationDetails.AddRange(LocationDetails);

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

        public List<ProductWiseWeeklySalesReportData> getProductWiseWeeklySalesReport(string LocationLevel, string ParentLocationCode, string ReportDate)
        {
            try
            {
                var parentLocationCode = new SqlParameter("@ParentLocationCode", ParentLocationCode);
                var locationLevel = new SqlParameter("@LocationLevel", LocationLevel);
                var reportDate = new SqlParameter("@ReportDate", ReportDate);

                using (Models.MIS.MISEntities db = new Models.MIS.MISEntities())
                {
                    return db.Database.SqlQuery<ProductWiseWeeklySalesReportData>("getProductWiseWeeklySalesQuantity @LocationLevel, @ParentLocationCode, @ReportDate", locationLevel, parentLocationCode, reportDate).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ProductWiseWeeklySalesValueReportData> getProductWiseWeeklySalesValueReport(string LocationLevel, string ParentLocationCode, string ReportDate)
        {
            try
            {
                var parentLocationCode = new SqlParameter("@ParentLocationCode", ParentLocationCode);
                var locationLevel = new SqlParameter("@LocationLevel", LocationLevel);
                var reportDate = new SqlParameter("@ReportDate", ReportDate);

                using (Models.MIS.MISEntities db = new Models.MIS.MISEntities())
                {
                    return db.Database.SqlQuery<ProductWiseWeeklySalesValueReportData>("getProductWiseWeeklySalesValue @LocationLevel, @ParentLocationCode, @ReportDate", locationLevel, parentLocationCode, reportDate).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ProductWiseWeeklySales> getProductWiseWeeklySales(string LocationLevel, string ParentLocationCode, string ReportDate)
        {
            try
            {
                var parentLocationCode = new SqlParameter("@ParentLocationCode", ParentLocationCode);
                var locationLevel = new SqlParameter("@LocationLevel", LocationLevel);
                var reportDate = new SqlParameter("@ReportDate", ReportDate);

                using (Models.MIS.MISEntities db = new Models.MIS.MISEntities())
                {
                    return db.Database.SqlQuery<ProductWiseWeeklySales>("getProductWiseWeeklySales @LocationLevel, @ParentLocationCode, @ReportDate", locationLevel, parentLocationCode, reportDate).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ProductWiseMonthlySalesValueReport> getProductWiseMonthlySales(string LocationLevel, string ParentLocationCode, string ReportDate)
        {
            try
            {
                var parentLocationCode = new SqlParameter("@ParentLocationCode", ParentLocationCode);
                var locationLevel = new SqlParameter("@LocationLevel", LocationLevel);

                using (Models.MIS.MISEntities db = new Models.MIS.MISEntities())
                {
                    var saleValue = db.Database.SqlQuery<ProductWiseMonthlySalesValue>("getProductWiseMonthlySales @LocationLevel, @ParentLocationCode", locationLevel, parentLocationCode).ToList();

                    List<ProductWiseMonthlySalesValueReport> report = new List<ProductWiseMonthlySalesValueReport>();

                    LocationRepositories repo = new LocationRepositories();
                    List<SalesLocations> locations = new List<SalesLocations>();

                    if (LocationLevel == "ZM" && ParentLocationCode == "0") locations = repo.getLocationList("OA", ParentLocationCode);
                    else locations = repo.getLocationList(LocationLevel, ParentLocationCode);

                    DateTime dateFrom = new DateTime(2018, 1, 1);

                    foreach (SalesLocations location in locations)
                    {
                        ProductWiseMonthlySalesValueReport rpt = new ProductWiseMonthlySalesValueReport();
                        dateFrom = new DateTime(2018, 1, 1);

                        rpt.LocationID = location.LocationID;
                        rpt.LocationCode = location.LocationCode;

                        //MONTH 1
                        var sale = saleValue.Where(s => s.LocationID == location.LocationID && s.YearNo == dateFrom.Year && s.MonthNo == dateFrom.Month).FirstOrDefault();
                        if (sale != null) rpt.Month1Sales = sale.TotalSales;

                        //MONTH 2
                        dateFrom = dateFrom.AddMonths(1);
                        sale = saleValue.Where(s => s.LocationID == location.LocationID && s.YearNo == dateFrom.Year && s.MonthNo == dateFrom.Month).FirstOrDefault();
                        if (sale != null) rpt.Month2Sales = sale.TotalSales;

                        //MONTH 3
                        dateFrom = dateFrom.AddMonths(1);
                        sale = saleValue.Where(s => s.LocationID == location.LocationID && s.YearNo == dateFrom.Year && s.MonthNo == dateFrom.Month).FirstOrDefault();
                        if (sale != null) rpt.Month3Sales = sale.TotalSales;

                        rpt.Quarter1SalesAverage = (int)Math.Ceiling((rpt.Month1Sales.GetValueOrDefault() + rpt.Month2Sales.GetValueOrDefault() + rpt.Month3Sales.GetValueOrDefault()) / 3);

                        //MONTH 4
                        dateFrom = dateFrom.AddMonths(1);
                        sale = saleValue.Where(s => s.LocationID == location.LocationID && s.YearNo == dateFrom.Year && s.MonthNo == dateFrom.Month).FirstOrDefault();
                        if (sale != null) rpt.Month4Sales = sale.TotalSales;

                        //MONTH 5
                        dateFrom = dateFrom.AddMonths(1);
                        sale = saleValue.Where(s => s.LocationID == location.LocationID && s.YearNo == dateFrom.Year && s.MonthNo == dateFrom.Month).FirstOrDefault();
                        if (sale != null) rpt.Month5Sales = sale.TotalSales;

                        //MONTH 6
                        dateFrom = dateFrom.AddMonths(1);
                        sale = saleValue.Where(s => s.LocationID == location.LocationID && s.YearNo == dateFrom.Year && s.MonthNo == dateFrom.Month).FirstOrDefault();
                        if (sale != null) rpt.Month6Sales = sale.TotalSales;

                        rpt.Quarter2SalesAverage = (int)Math.Ceiling((rpt.Month4Sales.GetValueOrDefault() + rpt.Month5Sales.GetValueOrDefault() + rpt.Month6Sales.GetValueOrDefault()) / 3);

                        //MONTH 7
                        dateFrom = dateFrom.AddMonths(1);
                        sale = saleValue.Where(s => s.LocationID == location.LocationID && s.YearNo == dateFrom.Year && s.MonthNo == dateFrom.Month).FirstOrDefault();
                        if (sale != null) rpt.Month7Sales = sale.TotalSales;

                        //MONTH 8
                        dateFrom = dateFrom.AddMonths(1);
                        sale = saleValue.Where(s => s.LocationID == location.LocationID && s.YearNo == dateFrom.Year && s.MonthNo == dateFrom.Month).FirstOrDefault();
                        if (sale != null) rpt.Month8Sales = sale.TotalSales;

                        //MONTH 9
                        dateFrom = dateFrom.AddMonths(1);
                        sale = saleValue.Where(s => s.LocationID == location.LocationID && s.YearNo == dateFrom.Year && s.MonthNo == dateFrom.Month).FirstOrDefault();
                        if (sale != null) rpt.Month9Sales = sale.TotalSales;

                        rpt.Quarter3SalesAverage = (int)Math.Ceiling((rpt.Month7Sales.GetValueOrDefault() + rpt.Month8Sales.GetValueOrDefault() + rpt.Month9Sales.GetValueOrDefault()) / 3);

                        //MONTH 10
                        dateFrom = dateFrom.AddMonths(1);
                        sale = saleValue.Where(s => s.LocationID == location.LocationID && s.YearNo == dateFrom.Year && s.MonthNo == dateFrom.Month).FirstOrDefault();
                        if (sale != null) rpt.Month10Sales = sale.TotalSales;

                        //MONTH 11
                        dateFrom = dateFrom.AddMonths(1);
                        sale = saleValue.Where(s => s.LocationID == location.LocationID && s.YearNo == dateFrom.Year && s.MonthNo == dateFrom.Month).FirstOrDefault();
                        if (sale != null) rpt.Month11Sales = sale.TotalSales;

                        //MONTH 12
                        dateFrom = dateFrom.AddMonths(1);
                        sale = saleValue.Where(s => s.LocationID == location.LocationID && s.YearNo == dateFrom.Year && s.MonthNo == dateFrom.Month).FirstOrDefault();
                        if (sale != null) rpt.Month12Sales = sale.TotalSales;

                        rpt.Quarter4SalesAverage = (int)Math.Ceiling((rpt.Month10Sales.GetValueOrDefault() + rpt.Month11Sales.GetValueOrDefault() + rpt.Month12Sales.GetValueOrDefault()) / 3);

                        report.Add(rpt);
                    }

                    return report;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ProductDailySalesQuantity> getProductDailySalesQuantity(string ProductID, string ReportDate)
        {
            try
            {
                var reportDate = new SqlParameter("@ReportDate", ReportDate);
                var productID = new SqlParameter("@ProductID", ProductID);

                using (Models.MIS.MISEntities db = new Models.MIS.MISEntities())
                {
                    return db.Database.SqlQuery<ProductDailySalesQuantity>("getProductDailySalesQuantity @ProductID, @ReportDate", reportDate, productID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ProductWiseMonthlySalesAverageData> getProductWiseMonthlySalesAverage(string LocationLevel, string LocationID, string LocationCode, string BrandID)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var locationLevel = new SqlParameter("@LocationLevel", LocationLevel);
                    var locationId = new SqlParameter("@LocationID", LocationID);
                    var locationCode = new SqlParameter("@LocationCode", LocationCode);
                    var brandID = new SqlParameter("@BrandID", BrandID);

                    return db.Database.SqlQuery<ProductWiseMonthlySalesAverageData>("getProductWiseMonthlySalesQuantityAverage  @LocationLevel, @LocationID, @LocationCode, @BrandID", locationLevel, locationId, locationCode, brandID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<BrandWiseMonthlySalesValueAverageData> getBrandWiseMonthlySalesValueAverage(string LocationLevel, string ParentLocationCode, string ReportDate)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var locationLevel = new SqlParameter("@LocationLevel", LocationLevel);
                    var parentLocationCode = new SqlParameter("@ParentLocationCode", ParentLocationCode);
                    var reportDate = new SqlParameter("@ReportDate", ReportDate);

                    return db.Database.SqlQuery<BrandWiseMonthlySalesValueAverageData>("getProductWiseMonthlySalesValueAverage  @LocationLevel, @ParentLocationCode, @ReportDate", locationLevel, parentLocationCode, reportDate).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        // Sales Value Report

        public object getProductMonthlySalesValueAverageReport(string LocationLevel, string ParentLocationCode, string ReportDate)
        {
            try
            {
                var salesData = getProductWiseMonthlySalesAverage(LocationLevel, ParentLocationCode, ReportDate, "0");

                List<BrandMonthlyWiseSalesValueReport> report = new List<BrandMonthlyWiseSalesValueReport>();
                List<ProductWiseMonthlyTotalSalesValue> reportTotal = new List<ProductWiseMonthlyTotalSalesValue>();

                BrandRepositories bRepo = new BrandRepositories();
                LocationRepositories lRepo = new LocationRepositories();
                ProductRepositories pRepo = new ProductRepositories();

                var brands = bRepo.getBrandList();
                var productGrowthAvg = pRepo.getProductGrowthAverage("0");

                var salesValue = getBrandWiseMonthlySalesValueAverage(LocationLevel, ParentLocationCode, ReportDate);

                List<SalesLocations> locations = new List<SalesLocations>();

                if (LocationLevel == "ZM" && ParentLocationCode == "0") locations = lRepo.getLocationList("OA", ParentLocationCode);
                else locations = lRepo.getLocationList(LocationLevel, ParentLocationCode);

                DateTime dateFrom = new DateTime(2018, 1, 1);
                DateTime dateTo = DateTime.Now;
                DateTime reportDate = dateFrom;

                foreach (Brands brand in brands)
                {
                    BrandMonthlyWiseSalesValueReport rpt = new BrandMonthlyWiseSalesValueReport();

                    rpt.BrandId = brand.BrandId;
                    rpt.BrandName = brand.BrandName;

                    List<BrandMonthlyWiseSalesValueLocationDetails> LocationDetails = new List<BrandMonthlyWiseSalesValueLocationDetails>();

                    foreach (SalesLocations location in locations)
                    {
                        reportDate = dateFrom;

                        BrandMonthlyWiseSalesValueLocationDetails details = new BrandMonthlyWiseSalesValueLocationDetails();

                        details.LocationID = location.LocationID;
                        details.LocationCode = location.LocationCode;
                        details.LocationName = location.LocationName;
                        details.STPercent = location.STPercent;

                        //Month 1
                        var sale = salesValue.Where(s => s.BrandId == brand.BrandId && s.LocationID == location.LocationID && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).FirstOrDefault();
                        if (sale != null) details.Month1SalesValue = sale.TotalSales;

                        //Month 2
                        reportDate = reportDate.AddMonths(1);
                        sale = salesValue.Where(s => s.BrandId == brand.BrandId && s.LocationID == location.LocationID && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).FirstOrDefault();
                        if (sale != null) details.Month2SalesValue = sale.TotalSales;

                        //Month 3
                        reportDate = reportDate.AddMonths(1);
                        sale = salesValue.Where(s => s.BrandId == brand.BrandId && s.LocationID == location.LocationID && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).FirstOrDefault();
                        if (sale != null) details.Month3SalesValue = sale.TotalSales;

                        //Month 4
                        reportDate = reportDate.AddMonths(1);
                        sale = salesValue.Where(s => s.BrandId == brand.BrandId && s.LocationID == location.LocationID && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).FirstOrDefault();
                        if (sale != null) details.Month4SalesValue = sale.TotalSales;

                        //Month 5
                        reportDate = reportDate.AddMonths(1);
                        sale = salesValue.Where(s => s.BrandId == brand.BrandId && s.LocationID == location.LocationID && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).FirstOrDefault();
                        if (sale != null) details.Month5SalesValue = sale.TotalSales;

                        //Month 6
                        reportDate = reportDate.AddMonths(1);
                        sale = salesValue.Where(s => s.BrandId == brand.BrandId && s.LocationID == location.LocationID && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).FirstOrDefault();
                        if (sale != null) details.Month6SalesValue = sale.TotalSales;

                        //Month 7
                        reportDate = reportDate.AddMonths(1);
                        sale = salesValue.Where(s => s.BrandId == brand.BrandId && s.LocationID == location.LocationID && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).FirstOrDefault();
                        if (sale != null) details.Month7SalesValue = sale.TotalSales;

                        //Month 8
                        reportDate = reportDate.AddMonths(1);
                        sale = salesValue.Where(s => s.BrandId == brand.BrandId && s.LocationID == location.LocationID && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).FirstOrDefault();
                        if (sale != null) details.Month8SalesValue = sale.TotalSales;

                        //Month 9
                        reportDate = reportDate.AddMonths(1);
                        sale = salesValue.Where(s => s.BrandId == brand.BrandId && s.LocationID == location.LocationID && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).FirstOrDefault();
                        if (sale != null) details.Month9SalesValue = sale.TotalSales;

                        //Month 10
                        reportDate = reportDate.AddMonths(1);
                        sale = salesValue.Where(s => s.BrandId == brand.BrandId && s.LocationID == location.LocationID && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).FirstOrDefault();
                        if (sale != null) details.Month10SalesValue = sale.TotalSales;

                        //Month 11
                        reportDate = reportDate.AddMonths(1);
                        sale = salesValue.Where(s => s.BrandId == brand.BrandId && s.LocationID == location.LocationID && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).FirstOrDefault();
                        if (sale != null) details.Month11SalesValue = sale.TotalSales;

                        //Month 12
                        reportDate = reportDate.AddMonths(1);
                        sale = salesValue.Where(s => s.BrandId == brand.BrandId && s.LocationID == location.LocationID && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).FirstOrDefault();
                        if (sale != null) details.Month12SalesValue = sale.TotalSales;

                        LocationDetails.Add(details);
                    }

                    rpt.LocationDetails = new List<BrandMonthlyWiseSalesValueLocationDetails>();
                    rpt.LocationDetails.AddRange(LocationDetails);

                    report.Add(rpt);
                }

                foreach (SalesLocations location in locations)
                {
                    reportDate = dateFrom;
                    ProductWiseMonthlyTotalSalesValue total = new ProductWiseMonthlyTotalSalesValue();

                    total.LocationID = location.LocationID;
                    total.LocationCode = location.LocationCode;

                    // Month 1
                    var sale = salesValue.Where(s => s.LocationID == location.LocationID && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).Sum(s => s.TotalSales);
                    if (sale != null) total.Month1Sales = sale;

                    // Month 2
                    reportDate = reportDate.AddMonths(1);
                    sale = salesValue.Where(s => s.LocationID == location.LocationID && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).Sum(s => s.TotalSales);
                    if (sale != null) total.Month2Sales = sale;

                    // Month 3
                    reportDate = reportDate.AddMonths(1);
                    sale = salesValue.Where(s => s.LocationID == location.LocationID && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).Sum(s => s.TotalSales);
                    if (sale != null) total.Month3Sales = sale;

                    // Month 4
                    reportDate = reportDate.AddMonths(1);
                    sale = salesValue.Where(s => s.LocationID == location.LocationID && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).Sum(s => s.TotalSales);
                    if (sale != null) total.Month4Sales = sale;

                    // Month 5
                    reportDate = reportDate.AddMonths(1);
                    sale = salesValue.Where(s => s.LocationID == location.LocationID && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).Sum(s => s.TotalSales);
                    if (sale != null) total.Month5Sales = sale;

                    // Month 6
                    reportDate = reportDate.AddMonths(1);
                    sale = salesValue.Where(s => s.LocationID == location.LocationID && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).Sum(s => s.TotalSales);
                    if (sale != null) total.Month6Sales = sale;

                    // Month 7
                    reportDate = reportDate.AddMonths(1);
                    sale = salesValue.Where(s => s.LocationID == location.LocationID && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).Sum(s => s.TotalSales);
                    if (sale != null) total.Month7Sales = sale;

                    // Month 8
                    reportDate = reportDate.AddMonths(1);
                    sale = salesValue.Where(s => s.LocationID == location.LocationID && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).Sum(s => s.TotalSales);
                    if (sale != null) total.Month8Sales = sale;

                    // Month 9
                    reportDate = reportDate.AddMonths(1);
                    sale = salesValue.Where(s => s.LocationID == location.LocationID && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).Sum(s => s.TotalSales);
                    if (sale != null) total.Month9Sales = sale;

                    // Month 10
                    reportDate = reportDate.AddMonths(1);
                    sale = salesValue.Where(s => s.LocationID == location.LocationID && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).Sum(s => s.TotalSales);
                    if (sale != null) total.Month10Sales = sale;

                    // Month 11
                    reportDate = reportDate.AddMonths(1);
                    sale = salesValue.Where(s => s.LocationID == location.LocationID && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).Sum(s => s.TotalSales);
                    if (sale != null) total.Month11Sales = sale;

                    // Month 12
                    reportDate = reportDate.AddMonths(1);
                    sale = salesValue.Where(s => s.LocationID == location.LocationID && s.YearNo == reportDate.Year && s.MonthNo == reportDate.Month).Sum(s => s.TotalSales);
                    if (sale != null) total.Month12Sales = sale;

                    reportTotal.Add(total);
                }

                return new { report, reportTotal };
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ProductLastThreeMonthSales> getProductLastThreeMonthSales(string ProductID)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var productID = new SqlParameter("@ProductID", ProductID);
                    return db.Database.SqlQuery<ProductLastThreeMonthSales>("getProductLastThreeMonthSales @ProductID", productID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        //public List<ProductWiseWeeklySalesReportData> getProductWiseWeeklySalesReport(string LocationLevel, string ParentLocationCode, string ReportDate)
        //{
        //    try
        //    {
        //        var parentLocationCode = new SqlParameter("@ParentLocationCode", ParentLocationCode);
        //        var locationLevel = new SqlParameter("@LocationLevel", LocationLevel);
        //        var reportDate = new SqlParameter("@ReportDate", ReportDate);

        //        using (Models.MIS.MISEntities db = new Models.MIS.MISEntities())
        //        {
        //            return db.Database.SqlQuery<ProductWiseWeeklySalesReportData>("getProductWiseWeeklySalesQuantity @LocationLevel, @ParentLocationCode, @ReportDate", locationLevel, parentLocationCode, reportDate).ToList();
        //        }
        //    }
        //    catch (Exception ex)
        //    {
        //        error = ex;
        //        return null;
        //    }
        //}
    }
}