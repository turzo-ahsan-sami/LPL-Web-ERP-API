using System;
using System.IO;
using System.Net;
using System.Net.Http;
using System.Web;
using System.Web.Http;
using WebERPAPI.BusinessLogic.Inventory;
using WebERPAPI.DTO.Accounts;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.Data.Models.PROCESSERVER;
using WebERPAPI.Data.Repository.Inventory;
using WebERPAPI.Data.Repository.Inventory.ComparativeStudy;

namespace WebERPAPI.Controllers.Inventory
{
    [Authorize]
    public class SupplierController : ApiController
    {
        private SupplierRepositories repo = new SupplierRepositories();

        private SupplierService service = new SupplierService();

        [HttpGet]
        [Route("~/api/inventory/supplier/list")]
        public HttpResponseMessage getSupplierList()
        {
            return MISResponse.Return(repo.getSupplierList(), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/supplier/indentor/list")]
        public HttpResponseMessage getSupplierAndIndentorList()
        {
            try
            {
                return MISResponse.Return(repo.getSupplierAndIndentorList(), repo.error, Request);
            }
            catch (Exception ex) { return MISResponse.Error(ex, Request); }
        }

        [HttpGet]
        [Route("~/api/inventory/supplier/profile/{suppliercode}")]
        public HttpResponseMessage getSupplierProfile(string suppliercode)
        {
            try
            {
                BillMasterRepositories bRepo = new BillMasterRepositories();

                // SUPPLIER INFO
                var supplierInfo = repo.getSupplierDetails(suppliercode);

                // PURCHASE HISTORY
                var purchaseHistory = repo.getSupplierPurchaseHistory(suppliercode);

                // BILL DETAILS
                var pendingBills = bRepo.getSupplierBills(suppliercode, false, DateTime.Now.AddYears(-2).ToString("yyyy-MM-dd"), DateTime.Now.ToString("yyyy-MM-dd"));
                var settledBills = bRepo.getSupplierBills(suppliercode, true, DateTime.Now.AddYears(-2).ToString("yyyy-MM-dd"), DateTime.Now.ToString("yyyy-MM-dd"));

                if (supplierInfo != null) return Request.CreateResponse(HttpStatusCode.OK, new { supplierInfo, purchaseHistory, pendingBills, settledBills });
                else return Request.CreateResponse(HttpStatusCode.OK, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/inventory/supplier/details/{suppliercode}")]
        public HttpResponseMessage getSupplierDetails(string suppliercode)
        {
            try
            {
                return MISResponse.Return(repo.getSupplierDetails(suppliercode), repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/inventory/supplier/pending/bills/summery/details/{datefrom}/{dateto}")]
        public HttpResponseMessage getMaterialProfile(string datefrom, string dateto)
        {
            try
            {
                BillMasterRepositories repo = new BillMasterRepositories();
                return MISResponse.Return(repo.getSupplierPendingMasterBillTotal(datefrom, dateto), repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpPost]
        [Route("~/api/inventory/supplier/tds/save")]
        public HttpResponseMessage saveSupplierTDS([FromBody] SupplierTDSNew TDS)
        {
            try
            {
                return MISResponse.Return(repo.saveSupplierTDS(TDS), repo.error, Request, "Successfully received");
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/inventory/supplier/design/submit/material/{submitstatus}")]
        public HttpResponseMessage getMaterialForDesignSubmit(int submitstatus)
        {
            try
            {
                PurchaseOrderRepositories repo = new PurchaseOrderRepositories();
                return MISResponse.Return(repo.getMaterialForDesignSubmit(submitstatus), repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpPost]
        [Route("~/api/inventory/supplier/design/submit")]
        public HttpResponseMessage submitDeisgnToSupplier([FromBody] SupplierDesignSubmitNew newDesign)
        {
            try
            {
                var fullPath = HttpContext.Current.Server.MapPath("~/StaticContent/emailformat");
                var filePath = Path.Combine(fullPath, "DesignSubmit.html");

                return MISResponse.Return(repo.saveSupplierDesign(newDesign, filePath), repo.error, Request, "Successfully received");
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpPost]
        [Route("~/api/inventory/supplier/update")]
        public HttpResponseMessage updateSupplier([FromBody] Supplier supplier)
        {
            try
            {
                return MISResponse.Return(repo.updateSupplier(supplier), repo.error, Request, "Successfully updated");
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/inventory/purchase/order/supplier/list/{suppliertype}")]
        public HttpResponseMessage getPurchaseOrderSupplier(string suppliertype)
        {
            return MISResponse.Return(service.getPurchaseOrderSupplier(suppliertype), repo.error, Request);
        }
    }
}