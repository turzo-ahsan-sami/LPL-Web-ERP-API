using System;
using System.Collections.Generic;
using System.Net;
using System.Net.Http;
using System.Web.Http;
using System.Web.Script.Serialization;
using WebERPAPI.BusinessLogic.Inventory.Material;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.DTO.Inventory.Requisitions;
using WebERPAPI.Data.Repository.Inventory;

namespace WebERPAPI.Controllers.Inventory
{
    [Authorize]
    public class RequisitionController : ApiController
    {
        private MaterialRequisition service = new MaterialRequisition();
        private RequisitionRepositories repo = new RequisitionRepositories();

        [HttpGet]
        [Route("~/api/inventory/requisition/pending/{sourcetype}/{datefrom}/{showall}")]
        public HttpResponseMessage getRequisitionPending(string sourcetype, string datefrom, int showall)
        {
            return MISResponse.Return(repo.getRequisitionPending(sourcetype, "0", 0, showall), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/requisition/ppic/pending/{sourcetype}")]
        public HttpResponseMessage getRequisitionPPICPending(string sourcetype)
        {
            //return MISResponse.Return(service.getRequisitionPPICPending(sourcetype), repo.error, Request);
            return MISResponse.Return(repo.getRequisitionPending(sourcetype, "0", 0, 0), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/PPIC/requisition/pending")]
        public HttpResponseMessage getPPICRequisition()
        {
            RequisitionRepositories repo = new RequisitionRepositories();
            return MISResponse.Return(repo.getPPICRequisitionReport(), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/requisition/details/{requisitioncode}")]
        public HttpResponseMessage getRequisitionDetails(string requisitioncode)
        {
            return MISResponse.Return(repo.getRequisitionDetails(requisitioncode), repo.error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/PPIC/requisition/save")]
        public HttpResponseMessage requisitionSave([FromBody] PPICNewRequisitionData requisition)
        {
            try
            {
                string jsonString = Library.JSONSerialize.DecodeBase64(requisition.Data);

                JavaScriptSerializer ser = new JavaScriptSerializer();
                List<PPICNewRequisition> logs = ser.Deserialize<List<PPICNewRequisition>>(jsonString);

                string RequisitionID = repo.saveNewRequisition(requisition.EmployeeCode, requisition.MaterialTypeCode, requisition.Remarks);

                if (string.IsNullOrEmpty(RequisitionID))
                {
                    return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, repo.error);
                }

                int x = 0;
                foreach (PPICNewRequisition item in logs)
                {
                    x++;
                    repo.saveRequisitionDetails(RequisitionID, x, item.MaterialCode, item.RequisitionQuantity, item.VersionNo, item.DeliveryDate, item.MaterialGrade, item.ModeOfShipment);
                }
                return MISResponse.Return(true, repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpDelete]
        [Route("~/api/inventory/PPIC/requisition/delete/{requisitioncode}/{employeeid}")]
        public HttpResponseMessage deletePPICRequisition(string requisitioncode, string employeeid)
        {
            return MISResponse.Return(repo.deletePPICRequisition(requisitioncode, employeeid), repo.error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/requisition/followup/save")]
        public HttpResponseMessage saveRequisitionFollowUp([FromBody] RequisitionFollowUpData requisition)
        {
            try
            {
                string jsonString = Library.JSONSerialize.DecodeBase64(requisition.Data);
                JavaScriptSerializer ser = new JavaScriptSerializer();
                List<RequisitionFollowUpNew> logs = ser.Deserialize<List<RequisitionFollowUpNew>>(jsonString);

                foreach (RequisitionFollowUpNew item in logs)
                {
                    repo.saveRequisitionFollowUp(item, requisition.EmployeeName);
                }
                return MISResponse.Return(true, repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpPut]
        [Route("~/api/inventory/requisition/followup/update")]
        public HttpResponseMessage updateRequisitionFollowUp([FromBody] RequisitionFollowUpData requisition)
        {
            try
            {
                string jsonString = Library.JSONSerialize.DecodeBase64(requisition.Data);
                JavaScriptSerializer ser = new JavaScriptSerializer();
                List<RequisitionFollowUpNew> logs = ser.Deserialize<List<RequisitionFollowUpNew>>(jsonString);

                foreach (RequisitionFollowUpNew item in logs)
                {
                    repo.updateRequisitionFollowUp(item, requisition.EmployeeName);
                }
                return MISResponse.Return(true, repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/inventory/requisition/followup/list")]
        public HttpResponseMessage getPurchaseOrderByRequisitionCode()
        {
            return MISResponse.Return(repo.getRequisitionFollowUp(), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/requisition/report/{requisitioncode}")]
        public HttpResponseMessage getRequistionReport(string requisitioncode)
        {
            return MISResponse.Return(repo.getRequistionReport(requisitioncode), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/requisitions/by/search/{searchtext}")]
        public HttpResponseMessage getRequistionsBySearch(string searchtext)
        {
            return MISResponse.Return(repo.getRequisitionBySearch(searchtext), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/requisition/quantity/summary")]
        public HttpResponseMessage getRequisitionQuantitySummary()
        {
            return MISResponse.Return(repo.getRequisitionQuantitySummary("0"), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/requisition/canceled")]
        public HttpResponseMessage getRequisitionCanceled()
        {
            return MISResponse.Return(repo.getRequisitionCanceled(), repo.error, Request);
        }

        [HttpPut]
        [Route("~/api/inventory/requisition/cancel")]
        public HttpResponseMessage cancelRequisition([FromBody] RequisitionCancel data)
        {
            return MISResponse.Return(repo.cancelRequisition(data), repo.error, Request);
        }

        [HttpPut]
        [Route("~/api/inventory/requisition/update")]
        public HttpResponseMessage updateRequisition([FromBody] RequisitionUpdate Req)
        {
            try
            {
                string jsonString = Library.JSONSerialize.DecodeBase64(Req.Data);

                JavaScriptSerializer ser = new JavaScriptSerializer();
                List<RequisitionMaterialUpdate> logs = ser.Deserialize<List<RequisitionMaterialUpdate>>(jsonString);

                return MISResponse.Return(repo.updateRequisition(logs, Req.RequisitionID, Req.EmployeeCode, Req.Remarks), repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/inventory/requisition/material/list/{requisitioncodes}")]
        public HttpResponseMessage getRequisitionMaterialList(string requisitioncodes)
        {
            try
            {
                var materials = repo.getRequisitionMaterialList(requisitioncodes);
                return MISResponse.Return(new { materials, repo.supplierList }, repo.error, Request);
            }
            catch (Exception ex)
            {
                return MISResponse.Error(ex, Request);
            }
        }

        [HttpGet]
        [Route("~/api/inventory/requisition/import/material/list/{requisitioncodes}")]
        public HttpResponseMessage getRequisitionImportMaterialList(string requisitioncodes)
        {
            try
            {
                var materials = repo.getRequisitionImportMaterialList(requisitioncodes);
                return MISResponse.Return(new { materials, repo.supplierImport }, repo.error, Request);
            }
            catch (Exception ex) { return MISResponse.Error(ex, Request); }
        }

        [HttpGet]
        [Route("~/api/inventory/requisition/status/{datefrom}/{dateto}/{sourcetype}")]
        public HttpResponseMessage getRequisitionStatusReport(string datefrom, string dateto, string sourcetype)
        {
            return MISResponse.Return(service.getRequisitionStatusReport(datefrom, dateto, sourcetype), repo.error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/requisition/rollback")]
        public HttpResponseMessage rollbackRequisition([FromBody] CommonDataEntryClass Data)
        {
            return MISResponse.Return(repo.rollbackRequisition(Data), repo.error, Request);
        }

        [HttpPost]
        [Route("~/api/inventory/parts/and/machine/log/save")]
        public HttpResponseMessage savePartsAndMachineLog([FromBody] PartsAndMachineLogs Data)
        {
            return MISResponse.Return(service.savePartsAndMachineLog(Data), repo.error, Request);
        }

        [HttpDelete]
        [Route("~/api/inventory/parts/and/machine/log/delete/{logid}/{employeeid}")]
        public HttpResponseMessage deletePartsAndMachineLog(int logid, string employeeid)
        {
            return MISResponse.Return(service.deletePartsAndMachineLog(logid, employeeid), repo.error, Request);
        }

        [HttpGet]
        [Route("~/api/inventory/parts/and/machine/log/list")]
        public HttpResponseMessage getPartsAndMachineAccessoriesLog()
        {
            return MISResponse.Return(service.getPartsAndMachineAccessoriesLog(), repo.error, Request);
        }
    }
}