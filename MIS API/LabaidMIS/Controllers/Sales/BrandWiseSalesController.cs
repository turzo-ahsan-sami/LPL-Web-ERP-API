using LabaidMIS.Classes.Inventory;
using LabaidMIS.Classes.Sales;
using LabaidMIS.Data.Repository;
using LabaidMIS.Data.Repository.LocationRepo;
using LabaidMIS.Data.Repository.Sales;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net.Http;
using System.Web.Http;

namespace LabaidMIS.Controllers.Sales
{
    [Authorize]
    public class BrandWiseSalesController : ApiController
    {
        private BrandWiseSalesRepositories repo = new BrandWiseSalesRepositories();

        [HttpGet]
        [Route("~/api/brand/wise/yearly/sales")]
        public HttpResponseMessage getBrandWiseYearlySales()
        {
            return MISResponse.Return(repo.getBrandWiseYearlySales(), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/brand/wise/yearly/sales/details/{brandid}/{locationlevel}/{locationid}")]
        public HttpResponseMessage getBrandWiseYearlySalesDetails(string brandid, string locationlevel, string locationid)
        {
            try
            {
                var productSales = repo.getBrandWiseYearlyProductSales(brandid);
                var productDailySales = repo.getBrandWiseYearlyProductDailySales(brandid);
                var zoneSales = repo.getBrandWiseYearlyLocationSales(brandid, locationlevel, locationid);

                return MISResponse.Return(new { productSales, productDailySales, zoneSales }, repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/brand/wise/location/sales/{brandid}/{locationlevel}/{locationid}")]
        public HttpResponseMessage getBrandWiseYearlyLocationSales(string brandid, string locationlevel, string locationid)
        {
            return MISResponse.Return(repo.getBrandWiseYearlyLocationSales(brandid, locationlevel, locationid), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/brand/top/selling/{topnumber}")]
        public HttpResponseMessage getBrandTopSelling(int topnumber)
        {
            try
            {
                BrandRepositories repo = new BrandRepositories();
                return MISResponse.Return(repo.getBrandTopSelling(topnumber), repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/brand/top/wise/zonal/growth")]
        public HttpResponseMessage getTopBrandWiseZonalGrowth()
        {
            try
            {
                BrandRepositories repo = new BrandRepositories();
                BrandWiseSalesRepositories bRepo = new BrandWiseSalesRepositories();

                var brandSales = repo.getBrandTopSelling(10);

                List<TopBrandWiseZonalGrowth> report = new List<TopBrandWiseZonalGrowth>();

                foreach (BrandTopSelling bsales in brandSales)
                {
                    TopBrandWiseZonalGrowth rpt = new TopBrandWiseZonalGrowth();

                    rpt.BrandID = bsales.BrandId;
                    rpt.BrandName = bsales.BrandName;
                    rpt.CurrentMonthSales = bsales.CurrentMonthSales;

                    rpt.ZonalDetails = new List<BrandWiseZonalSales>();

                    List<BrandWiseZonalSales> zonal = bRepo.getBrandWiseZonalSales(rpt.BrandID.GetValueOrDefault().ToString());

                    List<BrandWiseZonalRankDetails> brandRank = repo.getBrandWiseZonalRankDetails(rpt.BrandID.GetValueOrDefault().ToString());

                    if (zonal != null)
                    {
                        foreach (BrandWiseZonalSales b in zonal)
                        {
                            b.RankAVG = brandRank.Where(r => r.LocationCode == b.LocationCode).FirstOrDefault().RankAVG;
                            b.OverallAVG += b.RankAVG;
                        }
                    }

                    rpt.ZonalDetails.AddRange(zonal);

                    report.Add(rpt);
                }

                return MISResponse.Return(report, repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/brand/top/wise/mpo/performance/{datefrom}/{dateto}")]
        public HttpResponseMessage getTopBrandWiseMPOPerformance(string datefrom, string dateto)
        {
            try
            {
                BrandRepositories repo = new BrandRepositories();
                BrandWiseSalesRepositories bRepo = new BrandWiseSalesRepositories();
                LocationRepositories lRepo = new LocationRepositories();

                var brandSales = repo.getBrandTopSelling(10);

                List<TopBrandWiseMPOPerformance> report = new List<TopBrandWiseMPOPerformance>();

                List<SalesLocations> locations = new List<SalesLocations>();

                locations = lRepo.getLocationList("TM", "0");

                var mpoSales = bRepo.getBrandWiseMPOSales(datefrom, dateto);

                foreach (SalesLocations l in locations)
                {
                    TopBrandWiseMPOPerformance rpt = new TopBrandWiseMPOPerformance();

                    rpt.RegionID = l.RegionID;
                    rpt.RegionCode = l.RegionCode;
                    rpt.RegionName = l.RegionName;

                    rpt.ParentID = l.ParentId;
                    rpt.ParentLocationCode = l.ParentLocationCode;
                    rpt.ParentLocationName = l.ParentLocationName;

                    rpt.LocationID = l.LocationID;
                    rpt.LocationCode = l.LocationCode;
                    rpt.LocationName = l.LocationName;
                    rpt.STPercent = l.STPercent;

                    rpt.BrandDetails = new List<BrandWiseMPOSales>();

                    foreach (BrandTopSelling b in brandSales)
                    {
                        BrandWiseMPOSales bsales = new BrandWiseMPOSales();

                        bsales.BrandID = b.BrandId;

                        var sales = mpoSales.Where(s => s.BrandID == b.BrandId && s.LocationID == l.LocationID).FirstOrDefault();
                        if (sales != null)
                        {
                            bsales.CurrentMonthSales = sales.CurrentMonthSales;
                            bsales.LastMonthSales = sales.LastMonthSales;
                        }

                        rpt.BrandDetails.Add(bsales);
                    }

                    report.Add(rpt);
                }

                return MISResponse.Return(new { brandSales, report }, repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }
    }
}