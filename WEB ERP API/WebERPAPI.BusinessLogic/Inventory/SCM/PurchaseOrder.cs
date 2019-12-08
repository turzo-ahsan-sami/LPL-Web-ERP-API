using System;
using System.Collections.Generic;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Accounts;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.DTO.Inventory.Purchase_Orders;
using WebERPAPI.Data;
using WebERPAPI.Data.Models.PROCESSERVER;
using WebERPAPI.Data.Repository.Inventory.ComparativeStudy;

namespace WebERPAPI.BusinessLogic.Inventory.SCM
{
    public class PurchaseOrder : LogRepositories
    {
        private PurchaseOrderRepositories repo = new PurchaseOrderRepositories();

        #region WRITE DATA

        public POMaster savePurchaseOrder(PurchaseOrderNew purchaseOrder)
        {
            try
            {
                List<PurchaseOrderNewDetails> logs = Library.JSONSerialize.getJSON<PurchaseOrderNewDetails>(purchaseOrder.Data);

                POMaster newPO = repo.savePurchaseOrder(purchaseOrder.Subject, purchaseOrder.SupplierCode, purchaseOrder.DeliveryDate, purchaseOrder.ModeOfPayment, purchaseOrder.TermsConditions, purchaseOrder.CreatedBy);

                if (newPO == null) return null;

                int SLNo = 0;

                foreach (PurchaseOrderNewDetails item in logs)
                {
                    SLNo++;
                    repo.data.MaterialCode = item.MaterialCode;
                    repo.savePurchaseOrderDetail(newPO.POID, purchaseOrder.SupplierCode, SLNo, item.InternalApprovalCode, item.RequisitionCode, item.MaterialCode, item.VersionNo, item.UOM, purchaseOrder.CountryofOrigin, item.Quantity, item.Price, purchaseOrder.VATPercent, purchaseOrder.DiscountPercent);
                }

                return newPO;
            }
            catch (Exception ex)
            {
                setError(ex);
                return null;
            }
        }

        public Boolean closePurchaseOrder(POMaster PODetails)
        {
            return repo.closePurchaseOrder(PODetails);
        }

        public Boolean cancelPurchaseOrder(CommonDataEntryClass Data)
        {
            return repo.cancelPurchaseOrder(Data);
        }

        public Boolean unlockPurchaseOrder(CommonDataEntryClass Data)
        {
            return repo.unlockPurchaseOrder(Data);
        }

        public Boolean forceClosePurchaseOrder(CommonDataEntryClass Data)
        {
            return repo.forceClosePurchaseOrder(Data);
        }

        #endregion WRITE DATA

        public object getPurchaseOrderReport(string POID)
        {
            return repo.getPurchaseOrderReport(POID);
        }

        public Boolean deletePurchaseOrder(string POID)
        {
            return repo.deletePurchaseOrder(POID);
        }

        #region READ DATA

        public string getTermsAndConditions()
        {
            return repo.getTermsAndConditions();
        }

        public List<PurchaseOrderReport> getPurchaseOrders(string DateFrom, string DateTo)
        {
            return repo.getPurchaseOrders(DateFrom, DateTo);
        }

        public List<PurchaseOrderDetails> getPurchaseOrderDetails(string POID)
        {
            return repo.getPurchaseOrderDetails(POID);
        }

        public List<InternalApprovalMaterialsForPurchaseOrderReport> getInternalApprovalMaterialsForPurchaseOrder()
        {
            return repo.getInternalApprovalMaterialsForPurchaseOrder();
        }

        public List<PurchaseOrdersReport> getPurchaseOrdersForClose(string SupplierCode, int IsPOClosed)
        {
            return repo.getPurchaseOrdersForClose(SupplierCode, IsPOClosed);
        }

        public List<PurchaseOrdersForBillSubmit> getPurchaseOrdersForBillSubmit(string SupplierCode)
        {
            return repo.getPurchaseOrdersForBillSubmit(SupplierCode);
        }

        public List<PurchaseOrderMaterials> getPurchaseOrderMaterials(string POID)
        {
            return repo.getPurchaseOrderMaterials(POID);
        }

        public List<PurchaseOrderSuppliersForClose> getPurchaseOrderSuppliersForClose(int IsPOClosed)
        {
            return repo.getPurchaseOrderSuppliersForClose(IsPOClosed);
        }

        public List<PurchaseOrderGRNDetailsReport> getPurchaseOrdersGRNDetails(string POID)
        {
            return repo.getPurchaseOrdersGRNDetails(POID);
        }

        public object getPurchaseOrderByRequisitionCode(string RequisitionCode, string MaterialCode)
        {
            return repo.getPurchaseOrderByRequisitionCode(RequisitionCode, MaterialCode);
        }

        public List<PurchaseOrderQCPassReport> getPurchaseOrderQCPassReport()
        {
            return repo.getPurchaseOrderQCPassReport();
        }

        public List<PurchaseOrdersClosed> getPurchaseOrdersClosed(string SupplierID, string DateFrom, string DateTo)
        {
            return repo.getPurchaseOrdersClosed(SupplierID, DateFrom, DateTo);
        }

        public Boolean verifyPurchaseOrder(CommonDataEntryClass Data)
        {
            return repo.verifyPurchaseOrder(Data);
        }

        public List<PurchaseOrdersForVerification> getPurchaseOrderForVerification()
        {
            return repo.getPurchaseOrderForVerification();
        }

        #endregion READ DATA
    }
}