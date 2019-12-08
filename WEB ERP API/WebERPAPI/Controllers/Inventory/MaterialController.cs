using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.DTO.Product;
using WebERPAPI.Data.Models.PROCESSERVER;
using WebERPAPI.Data.Repository.Inventory;
using WebERPAPI.Data.Repository.Product;

namespace WebERPAPI.Controllers.Inventory
{
    [Authorize]
    public class MaterialController : ApiController
    {
        private MaterialRepositories repo = new MaterialRepositories();
        private RequisitionRepositories rRepo = new RequisitionRepositories();
        private ProductRepositories pRepo = new ProductRepositories();

        [HttpGet]
        [Route("~/api/inventory/material/profile/{materialcode}")]
        public HttpResponseMessage getMaterialProfile(string materialcode)
        {
            try
            {
                // MATERIAL INFO
                var material = repo.getMaterialList(materialcode);

                // MATERIAL FREE STOCK
                var freeStock = repo.getMaterialGRNDetailsList(materialcode);

                // MATERIAL PRODUCTION FLOOR STOCK
                var productionFloorStock = repo.getMaterialFloorStockDetails(materialcode);

                // BOM DETAILS
                var productDetails = pRepo.getMaterialProductList(materialcode);

                //REQUISITION
                var requisition = pRepo.getProductMaterialRequisitionDetails(materialcode);

                // QUARANTINE
                var quarantineQuantity = repo.getMaterialQuarantineQuantity(materialcode);

                // PURCHASE HISTORY
                var purchaseHistory = repo.getMaterialPurchaseHistory(materialcode);

                // PURCHASE EVENTS
                var purchaseEvents = repo.getMaterialPurchaseEvents(materialcode);

                // MATERIAL LATEST REQUISITIONS
                var requisitions = repo.getMaterialRequisitions(materialcode);

                // MATERIAL CANCELED REQUISITIONS
                var canceledRequisitions = rRepo.getRequisitionCanceled(materialcode);

                if (freeStock != null) return Request.CreateResponse(HttpStatusCode.OK, new { material, freeStock, productionFloorStock, productDetails, requisition, quarantineQuantity, purchaseHistory, purchaseEvents, requisitions, canceledRequisitions });
                else return Request.CreateResponse(HttpStatusCode.OK, repo.error);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/inventory/material/list/{materialcode}")]
        public HttpResponseMessage getMaterialList(string materialcode)
        {
            return MISResponse.Return(repo.getMaterialList(materialcode), repo.error, Request);
        }

        [HttpPut]
        [Route("~/api/inventory/material/update")]
        public HttpResponseMessage updateMaterial([FromBody] Material material)
        {
            return MISResponse.Return(repo.updateMaterial(material), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/material/purchase/history/{materialcode}")]
        public HttpResponseMessage getMaterialPurchaseHistory(string materialcode)
        {
            return MISResponse.Return(repo.getMaterialPurchaseHistory(materialcode), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/material/purchase/supplier/history/{supplierid}")]
        public HttpResponseMessage getMaterialSupplierPurchaseHistory(string supplierid)
        {
            return MISResponse.Return(repo.getMaterialSupplierPurchaseHistory(supplierid), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/material/free/stock/{materialcode}")]
        public HttpResponseMessage getProductMaterialStock(string materialcode)
        {
            try
            {
                var MaterialStock = repo.getProductMaterialStock(materialcode);
                var Materials = repo.getProductMaterialShortageReport(0);
                return MISResponse.Return(new { Materials, MaterialStock }, repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/inventory/material/requisition/quantity/{materialcode}")]
        public HttpResponseMessage getMaterialRequisitionQuantity(string materialcode)
        {
            return MISResponse.Return(repo.getMaterialRequisitionQuantity(materialcode), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/material/purchase/order/quantity/{materialcode}")]
        public HttpResponseMessage getMaterialPurchaseOrderQuantity(string materialcode)
        {
            return MISResponse.Return(repo.getMaterialRequisitionQuantity(materialcode), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/material/shortage/list")]
        public HttpResponseMessage getProductMaterialShortageReport()
        {
            return MISResponse.Return(repo.getProductMaterialShortageReport(0), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/material/categories")]
        public HttpResponseMessage getMaterialCategoriesList()
        {
            return MISResponse.Return(repo.getMaterialCategoriesList(), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/material/types")]
        public HttpResponseMessage getMaterialTypes()
        {
            return MISResponse.Return(repo.getMaterialTypes(), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/material/stock/details")]
        public HttpResponseMessage getMaterialStockDetails()
        {
            try
            {
                List<MaterialStockDetails> report = new List<MaterialStockDetails>();

                ProductRepositories pRepo = new ProductRepositories();
                var materialFreeStock = pRepo.getProductMaterialClosingQuantity(0);
                var requisitionQuantity = pRepo.getProductMaterialRequisitionQuantity(0);
                var bookingQuantity = pRepo.getProductMaterialBookingQuantity(0);
                var quarantineQuantity = pRepo.getProductMaterialQuarantineQuantity(0);

                var materials = repo.getMaterialList("0");

                foreach (var material in materials)
                {
                    MaterialStockDetails rpt = new MaterialStockDetails();

                    rpt.MaterialCode = material.MaterialCode;
                    rpt.MaterialName = material.MaterialName;
                    rpt.UOM = material.UOM;
                    rpt.MaterialType = material.ProductTypeName;
                    rpt.MaterialCategory = material.CategoryName;

                    rpt.MOQ = material.MOQ;
                    rpt.SourceType = material.SourceType;
                    rpt.LeadTime = material.LeadTime;

                    // Free Stock
                    var item = materialFreeStock.Where(m => m.MaterialCode == rpt.MaterialCode).FirstOrDefault();
                    if (item != null) rpt.FreeStock = item.ClosingQty;

                    // Requisition Quantity
                    var requistion = requisitionQuantity.Where(m => m.MaterialCode == rpt.MaterialCode).FirstOrDefault();
                    if (requistion != null) rpt.RequisitionQuantity = requistion.RequisitionQty;

                    // Booking Quantity
                    var booking = bookingQuantity.Where(m => m.MaterialCode == rpt.MaterialCode).FirstOrDefault();
                    if (booking != null) rpt.BookingQuantity = booking.BookingQty;

                    // Quarantine Quantity
                    var quarantine = quarantineQuantity.Where(m => m.MaterialCode == rpt.MaterialCode).FirstOrDefault();
                    if (quarantine != null) rpt.QuarantineQuantity = quarantine.QuarantineQty;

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
        [Route("~/api/inventory/material/maximum/batch/qualify/{materialcode}")]
        public HttpResponseMessage getMaterialMaximumBatchQualifyQuantity(string materialcode)
        {
            try
            {
                decimal freeStockQuantity = 0;
                decimal quarantineQuantity = 0;
                decimal bookingQuantity = 0;
                decimal BatchRequireQuantity = 0;

                var freeStock = repo.getMaterialFreeStock(materialcode);
                var quarantine = repo.getMaterialQuarantineQuantity(materialcode);
                var booking = repo.getMaterialBookingQuantity(materialcode);

                if (freeStock.Count > 0) freeStockQuantity = freeStock.FirstOrDefault().FreeStockQuantity.GetValueOrDefault();
                if (quarantine.Count() > 0) quarantineQuantity = quarantine.FirstOrDefault().QuarantineQty.GetValueOrDefault();
                if (booking.Count() > 0) bookingQuantity = booking.FirstOrDefault().BookingQuantity.GetValueOrDefault();

                int qualifyQuantity = repo.getMaterialMaximumBatchQualifyQuantity(materialcode, freeStockQuantity, bookingQuantity, quarantineQuantity, out BatchRequireQuantity);

                return MISResponse.Return(qualifyQuantity, repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        // ------------------ INTERMEDIATE MATERIAL

        [HttpPost]
        [Route("~/api/inventory/intermediate/material/conversion/save")]
        public HttpResponseMessage saveIntermediateMaterial([FromBody] NewIntermediateMaterialConversion NewIMC)
        {
            try
            {
                string[] mFrom = NewIMC.materialfrom.Split(';');
                string[] mTo = NewIMC.materialto.Split(';');

                if (mFrom.Count() == 2 && mTo.Count() == 2)
                {
                    repo.saveIntermediateMaterial(Scripting.valueInt(NewIMC.productionlocationid), mFrom[0], mTo[0]);
                }
                else if (mFrom.Count() == 2 && mTo.Count() > 1)
                {
                    foreach (string st in mTo)
                    {
                        if (string.IsNullOrEmpty(st)) continue;

                        repo.saveIntermediateMaterial(Scripting.valueInt(NewIMC.productionlocationid), mFrom[0], st);
                    }
                }
                else if (mFrom.Count() > 1 && mTo.Count() == 2)
                {
                    foreach (string st in mFrom)
                    {
                        if (string.IsNullOrEmpty(st)) continue;
                        repo.saveIntermediateMaterial(Scripting.valueInt(NewIMC.productionlocationid), st, mTo[0]);
                    }
                }

                return MISResponse.Return(true, repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/inventory/intermediate/material/conversion")]
        public HttpResponseMessage getIntermaterialMaterialConversion()
        {
            return MISResponse.Return(repo.getIntermaterialMaterialConversion(), repo.error, Request);
        }

        [HttpDelete]
        [Route("~/api/inventory/intermediate/material/delete/{id}")]
        public HttpResponseMessage deleteIntermaterialMaterialConversion(int id)
        {
            return MISResponse.Return(repo.deleteIntermaterialMaterialConversion(id), repo.error, Request, "Successfully deleted");
        }

        [HttpGet]
        [Route("~/api/inventory/material/intermediate/details/{materialcode}")]
        public HttpResponseMessage getMaterialIntermediateStock(string materialcode)
        {
            return MISResponse.Return(repo.getMaterialIntermediateStock(materialcode), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/material/supplier/list/{materialcode}")]
        public HttpResponseMessage getMaterialSupplierDetails(string materialcode)
        {
            return MISResponse.Return(repo.getMaterialSupplierDetails(materialcode), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/material/latest/events")]
        public HttpResponseMessage getMaterialLatestEvents()
        {
            return MISResponse.Return(repo.getMaterialLatestEvents(), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/material/short/profile/{materialcode}")]
        public HttpResponseMessage getMaterialLatestEvents(string materialcode)
        {
            return MISResponse.Return(repo.getMaterialShortProfile(materialcode), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/material/worksheet")]
        public HttpResponseMessage getMaterialWorksheet()
        {
            return MISResponse.Return(repo.getMaterialWorksheet(), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/material/worksheet/product/{materialcode}")]
        public HttpResponseMessage getMaterialWorksheet(string materialcode)
        {
            return MISResponse.Return(repo.getMaterialWorksheetProduct(materialcode), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/material/requisition/status/report/{materialcode}")]
        public HttpResponseMessage getMaterialRequisitionQuantityStatus(string materialcode)
        {
            return MISResponse.Return(repo.getMaterialRequisitionQuantityStatus(materialcode), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/material/retest/quantity/details/{materialcode}")]
        public HttpResponseMessage getMaterialRetestQuantityDetails(string materialcode)
        {
            return MISResponse.Return(repo.getMaterialRetestQuantityDetails(materialcode), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/material/approved/sources/{materialcode}")]
        public HttpResponseMessage getMaterialApprovedSources(string materialcode)
        {
            return MISResponse.Return(repo.getMaterialApprovedSources(materialcode), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/material/product/details/{materialcode}")]
        public HttpResponseMessage getMaterialProductList(string materialcode)
        {
            return MISResponse.Return(pRepo.getMaterialProductList(materialcode), repo.error, Request);
        }

        //[HttpPost]
        //[Route("~/api/inventory/material/approved/source/save")]
        //public HttpResponseMessage saveIntermediateMaterial([FromBody] NewIntermediateMaterialConversion NewIMC)
        //{
        //    try
        //    {
        //        string[] mFrom = NewIMC.materialfrom.Split(';');
        //        string[] mTo = NewIMC.materialto.Split(';');

        //        if (mFrom.Count() == 2 && mTo.Count() == 2)
        //        {
        //            repo.saveIntermediateMaterial(Scripting.valueInt(NewIMC.productionlocationid), mFrom[0], mTo[0]);
        //        }
        //        else if (mFrom.Count() == 2 && mTo.Count() > 1)
        //        {
        //            foreach (string st in mTo)
        //            {
        //                if (string.IsNullOrEmpty(st)) continue;

        //                repo.saveIntermediateMaterial(Scripting.valueInt(NewIMC.productionlocationid), mFrom[0], st);
        //            }
        //        }
        //        else if (mFrom.Count() > 1 && mTo.Count() == 2)
        //        {
        //            foreach (string st in mFrom)
        //            {
        //                if (string.IsNullOrEmpty(st)) continue;
        //                repo.saveIntermediateMaterial(Scripting.valueInt(NewIMC.productionlocationid), st, mTo[0]);
        //            }
        //        }

        //        return MISResponse.Return(true, repo.error, Request);
        //    }
        //    catch (Exception ex)
        //    {
        //        return MISResponse.Error(ex, Request);
        //    }
        //}
    }
}