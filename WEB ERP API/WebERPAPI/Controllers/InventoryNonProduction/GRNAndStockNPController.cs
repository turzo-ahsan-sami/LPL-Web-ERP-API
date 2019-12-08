using System.Net.Http;
using System.Web.Http;
using WebERPAPI.BusinessLogic.InventoryNonProduction;
using WebERPAPI.DTO;
using WebERPAPI.DTO.InventoryNonProduction;

namespace WebERPAPI.Controllers.InventoryNonProduction
{
    public class GRNAndStockNPController : ApiController
    {
        private GRNAndStockNP service = new GRNAndStockNP();

        [HttpPost]
        [Route("~/api/inventory/np/grn/save")]
        public HttpResponseMessage saveGRN([FromBody] GRNNewDTO GRNData)
        {
            return MISResponse.Return(service.saveGRN(GRNData), service.Error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/np/user/store/save")]
        public HttpResponseMessage saveUserStore([FromBody] UserStoreNewDTO UserStore)
        {
            return MISResponse.Return(service.saveUserStore(UserStore), service.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/np/user/stores/{employeeid}/{showall}")]
        public HttpResponseMessage getUserStores(string employeeid, int showall)
        {
            return MISResponse.Return(service.getUserStores(employeeid, showall), service.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/np/grn/pending")]
        public HttpResponseMessage getGRNPending()
        {
            return MISResponse.Return(service.getGRNPending(), service.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/np/grn/report/{grncode}/{grnid}")]
        public HttpResponseMessage getGRNReport(string grncode, int grnid)
        {
            return MISResponse.Return(service.getGRNReport(grncode, grnid), service.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/np/purchase/order/grn/list/{pocode}/{poid}")]
        public HttpResponseMessage getPurchaseOrderGRNList(string pocode, int poid)
        {
            return MISResponse.Return(service.getPurchaseOrderGRNList(pocode, poid), service.Error, Request);
        }

        // QRN
        [HttpPost]
        [Route("~/api/inventory/np/qrn/save")]
        public HttpResponseMessage saveQRN([FromBody] QRNNewDTO QRNData)
        {
            return MISResponse.Return(service.saveQRN(QRNData), service.Error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/np/grn/status/report/{suppliercode}/{datefrom}/{dateto}")]
        public HttpResponseMessage getGRNStatusReportNP(string suppliercode, string datefrom, string dateto)
        {
            return MISResponse.Return(service.getGRNStatusReportNP(suppliercode, datefrom, dateto), service.Error, Request);
        }
    }
}