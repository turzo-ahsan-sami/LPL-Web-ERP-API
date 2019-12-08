using LabaidMIS.Data.Repository.Sales;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;

namespace LabaidMIS.Controllers.Sales
{
    public class FourPController : ApiController
    {
        private FourPRepositories repo = new FourPRepositories();

        [HttpGet]
        [Route("~/api/sales/fourp/generic/share/{yearno}/{monthno}/{cycleid}")]
        public HttpResponseMessage getFourPGenericWiseShare(string yearno, string monthno, string cycleid)
        {
            return MISResponse.Return(repo.getFourPGenericWiseShare(yearno, monthno, cycleid), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/fourp/company/share/{yearno}/{monthno}/{cycleid}/{genericid}")]
        public HttpResponseMessage getFourPCompanyWiseShare(string yearno, string monthno, string cycleid, string genericid)
        {
            return MISResponse.Return(repo.getFourPCompanyWiseShare(yearno, monthno, cycleid, genericid), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/fourp/sku/share/{yearno}/{monthno}/{cycleid}/{genericid}")]
        public HttpResponseMessage getFourPSKUWiseShare(string yearno, string monthno, string cycleid, string genericid)
        {
            return MISResponse.Return(repo.getFourPSKUWiseShare(yearno, monthno, cycleid, genericid), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/fourp/region/share/{yearno}/{monthno}/{cycleid}/{territoryid}")]
        public HttpResponseMessage getFourPRegionWiseShare(string yearno, string monthno, string cycleid, string territoryid)
        {
            return MISResponse.Return(repo.getFourPRegionWiseShare(yearno, monthno, cycleid, territoryid), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/fourp/doctor/location/share/{yearno}/{monthno}/{cycleid}/{regionid}/{areaid}/{territoryid}")]
        public HttpResponseMessage getFourPDoctorLocationShare(string yearno, string monthno, string cycleid, string regionid, string areaid, string territoryid)
        {
            return MISResponse.Return(repo.getFourPDoctorLocationShare(yearno, monthno, cycleid, regionid, areaid, territoryid), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/fourp/doctor/territory/share/{yearno}/{monthno}/{cycleid}/{territoryid}")]
        public HttpResponseMessage getFourPDoctorTerritoryShare(int yearno, int monthno, int cycleid, string territoryid)
        {
            return MISResponse.Return(repo.getFourPDoctorTerritoryShare(yearno, monthno, cycleid, territoryid), repo.error, Request);
        }

        /*
        [HttpGet]
        [Route("~/api/sales/fourp/doctor/location/lpl/precentage/{yearno}/{monthno}/{cycleid}/{regionid}/{areaid}/{territoryid}")]
        public HttpResponseMessage getFourPDoctorLPLLocationSharePercentage(string yearno, string monthno, string cycleid, string regionid, string areaid, string territoryid)
        {
            return MISResponse.Return(repo.getFourPDoctorLPLLocationSharePercentage(yearno, monthno, cycleid, regionid, areaid, territoryid), repo.error, Request);
        }
        */


        [HttpGet]
        [Route("~/api/sales/fourp/doctor/territory/lpl/precentage/{yearno}/{monthno}/{cycleid}/{territoryid}")]
        public HttpResponseMessage getFourPDoctorLPLTerritorySharePercentage(string yearno, string monthno, string cycleid, string territoryid)
        {
            return MISResponse.Return(repo.getFourPDoctorLPLTerritorySharePercentage(yearno, monthno, cycleid, territoryid), repo.error, Request);
        }


        [HttpGet]
        [Route("~/api/sales/fourp/doctor/product/{regionid}/{areaid}/{territoryid}/{doctorid}")]
        public HttpResponseMessage getFourPDoctorProduct(string regionid, string areaid, string territoryid, string doctorid)
        {
            return MISResponse.Return(repo.getFourPDoctorProduct(regionid, areaid, territoryid, doctorid), repo.error, Request);
        }


        [HttpGet]
        [Route("~/api/sales/fourp/doctor/territory/product/{yearno}/{monthno}/{cycleid}/{territoryid}/{doctorid}")]
        public HttpResponseMessage getFourPDoctorTerritoryProduct(string yearno, string monthno, string cycleid,string territoryid, string doctorid)
        {
            return MISResponse.Return(repo.getFourPDoctorTerritoryProduct(yearno, monthno, cycleid, territoryid, doctorid), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/fourp/doctor/territory/details/{yearno}/{monthno}/{cycleid}/{employeeid}")]
        public HttpResponseMessage getFourPDoctorTerritoryDetails(string yearno, string monthno, string cycleid, string employeeid)
        {
            return MISResponse.Return(repo.getFourPDoctorTerritoryDetails(yearno, monthno, cycleid, employeeid), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/fourp/all/company/share/{yearno}/{monthno}/{cycleid}")]
        public HttpResponseMessage getFourPAllompanyShare(int yearno, int monthno, int cycleid)
        {
            return MISResponse.Return(repo.getFourPAllCompanyShare(yearno, monthno, cycleid), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/fourp/generic/company/share/{yearno}/{monthno}/{cycleid}")]
        public HttpResponseMessage getFourPGenericCompanyShare(int yearno, int monthno, int cycleid)
        {
            return MISResponse.Return(repo.getFourPGenericCompanyShare( yearno, monthno, cycleid), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/fourp/generic/other/company/share/{yearno}/{monthno}/{cycleid}/{genericid}")]
        public HttpResponseMessage getFourPGenericOtherShare(int yearno, int monthno, int cycleid, int genericid)
        {
            return MISResponse.Return(repo.getFourPGenericOtherShare(yearno, monthno, cycleid, genericid), repo.error, Request);
        }


        [HttpGet]
        [Route("~/api/sales/fourp/cycle/dates")]
        public HttpResponseMessage getFourPCycleDate()
        {
            return MISResponse.Return(repo.getFourPCycleDate(), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/fourp/cycle/{yearno}/{monthno}")]
        public HttpResponseMessage getFourPCycle(int yearno, int monthno)
        {
            return MISResponse.Return(repo.getFourPCycle(yearno, monthno), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/fourp/company/location/share/{yearno}/{monthno}/{cycleid}/{regionid}")]
        public HttpResponseMessage getFourPLocationCompanyShare(int yearno, int monthno, int cycleid, string regionid)
        {
            return MISResponse.Return(repo.getFourPLocationCompanyShare(yearno, monthno, cycleid, regionid), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/fourp/company/territory/share/{yearno}/{monthno}/{cycleid}/{areaid}")]
        public HttpResponseMessage getFourPTerritoryCompanyShare(int yearno, int monthno, int cycleid, string areaid)
        {
            return MISResponse.Return(repo.getFourPTerritoryCompanyShare(yearno, monthno, cycleid, areaid), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/fourp/company/doctor/territory/share/{yearno}/{monthno}/{cycleid}/{territoryid}")]
        public HttpResponseMessage getFourPDoctorTerritoryCompanyShare(int yearno, int monthno, int cycleid, string territoryid)
        {
            return MISResponse.Return(repo.getFourPDoctorTerritoryCompanyShare(yearno, monthno, cycleid, territoryid), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/fourp/company/cycle/share")]
        public HttpResponseMessage getFourPCompanyCycleShare()
        {
            return MISResponse.Return(repo.getFourPCompanyCycleShare(), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/fourp/other/company/cycle/share/{yearno}/{monthno}/{cycleid}")]
        public HttpResponseMessage getFourPOtherCompanyCycleShare(string yearno, string monthno, string cycleid)
        {
            return MISResponse.Return(repo.getFourPOtherCompanyCycleShare(yearno, monthno, cycleid), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/sales/fourp/territory/prescription/share/{yearno}/{monthno}/{sharestart}/{shareend}/{regionid}")]
        public HttpResponseMessage getFourPTerritoryWisePrescriptionShare(int yearno, int monthno,decimal sharestart, decimal shareend, string regionid)
        {
            return MISResponse.Return(repo.getFourPTerritoryWisePrescriptionShare(yearno, monthno, sharestart, shareend, regionid), repo.error, Request);
        }


        [HttpGet]
        [Route("~/api/sales/fourp/territory/month/report/{yearno}/{monthno}/{territoryid}/{reporttype}/{genericid}/{companyid}")]
        public HttpResponseMessage getFourPTerritoryWiseMonthMultipleReport(int yearno, int monthno, string territoryid, string reporttype, int genericid, int companyid)
        {
            return MISResponse.Return(repo.getFourPTerritoryWiseMonthMultipleReport(yearno, monthno, territoryid, reporttype, genericid, companyid), repo.error, Request);
        }


    }
}