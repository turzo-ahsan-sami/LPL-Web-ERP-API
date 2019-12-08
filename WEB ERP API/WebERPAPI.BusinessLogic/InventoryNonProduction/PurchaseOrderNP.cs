using System;
using System.Collections.Generic;
using WebERPAPI.BusinessLogic.Map;
using WebERPAPI.BusinessLogic.Formulas;
using WebERPAPI.BusinessLogic.Interfaces;
using WebERPAPI.Data.Models.PROCESSERVER;
using WebERPAPI.Data.Repository.InventoryNonProduction;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Inventory.ComparativeStudyNP;
using WebERPAPI.DTO.Inventory.PurchaseOrdersNP;
using WebERPAPI.Library;

namespace WebERPAPI.BusinessLogic.InventoryNonProduction
{
    public class PurchaseOrderNP : IPurchaseOrderNP
    {
        public Exception Error = new Exception();
        private PurchaseOrdersNPRepositories repo = new PurchaseOrdersNPRepositories();
        private RequisitionNPRepositories invRepo = new RequisitionNPRepositories();

        public Inventory_Purchase_Orders savePurchaseOrder(PurchaseOrderNPNew POData)
        {
            try
            {
                // PO Validation
                string reqValidation = checkPurchaseOrder(POData);
                if (!string.IsNullOrEmpty(reqValidation))
                {
                    Error = new Exception("Failed to save purchase order. " + reqValidation);
                    return null;
                }

                int numberOfSuccess = 0;
                int RequisitionID = 0;

                Inventory_Purchase_Orders PO = new PurchaseOrderNPMap().map(POData);
                List<PurchaseOrderDetailsNew> csItems = JSONSerialize.getJSON<PurchaseOrderDetailsNew>(POData.Data);

                // Checking PO details
                if (csItems == null || csItems.Count <= 0)
                {
                    Error = new Exception("Failed to save purchase order . No purchase order details found. Please try again." + JSONSerialize.ErrorMessage);
                    return null;
                }

                // PO Item Validation
                string detailValidation = checkPurchaseOrderDetails(csItems, PO, true);
                if (!string.IsNullOrEmpty(detailValidation))
                {
                    Error = new Exception("Failed to save purchase order." + detailValidation);
                    return null;
                }

                RequisitionID = csItems[0].RequisitionID;

                // SAVE

                //Inventory_Purchase_Orders newPO = repo.getExistingPurchaseOrder(RequisitionID);

                //if (newPO == null) newPO = repo.savePurchaseOrder(PO);
                //else repo.updatePurchaseOrder(PO.ID, PO);

                Inventory_Purchase_Orders newPO = repo.savePurchaseOrder(PO);

                // Checking the existing PO
                if (newPO == null)
                {
                    Error = new Exception("Failed to save purchase order. Please try again.");
                    return null;
                }

                // Cancel all Existing PO Details
                //repo.cancelAllExistingCSDetails(newPO.ID, POData.EmployeeCode);

                // Save PO Details

                foreach (PurchaseOrderDetailsNew item in csItems)
                {
                    Inventory_Purchase_Order_Detail newPD = new PurchaseOrderNPMap().map(item);

                    newPD.CreatedByID = POData.EmployeeCode;
                    newPD.POID = newPO.ID;
                    newPD.IsActive = true;
                    // Saving New PO Details
                    if (repo.savePurchaseOrderDetails(newPD)) numberOfSuccess++;
                }

                // Verification
                if (numberOfSuccess == 0)
                {
                    Error = new Exception("Failed to save purchase order details. Please try again.");
                    return null;
                }

                return newPO;
            }
            catch (Exception ex)
            {
                Error = ex;
                return null;
            }
        }

        public Inventory_Purchase_Orders updatePurchaseOrder(PurchaseOrderNPNew POData)
        {
            try
            {
                // PO Validation
                string reqValidation = checkPurchaseOrder(POData);
                if (!string.IsNullOrEmpty(reqValidation))
                {
                    Error = new Exception("Failed to save purchase order. " + reqValidation);
                    return null;
                }

                int numberOfSuccess = 0;
                int RequisitionID = 0;

                Inventory_Purchase_Orders PO = new PurchaseOrderNPMap().map(POData);
                List<PurchaseOrderDetailsNew> csItems = JSONSerialize.getJSON<PurchaseOrderDetailsNew>(POData.Data);

                // Checking PO details
                if (csItems == null || csItems.Count <= 0)
                {
                    Error = new Exception("Failed to save purchase order. No purchase order details found. Please try again." + JSONSerialize.ErrorMessage);
                    return null;
                }

                // PO Item Validation
                string detailValidation = checkPurchaseOrderDetails(csItems, PO);
                if (!string.IsNullOrEmpty(detailValidation))
                {
                    Error = new Exception("Failed to save purchase order." + detailValidation);
                    return null;
                }

                RequisitionID = csItems[0].RequisitionID;

                // SAVE

                Inventory_Purchase_Orders existingPO = repo.getPurchaseOrder(POData.ID);
                // Checking the existing PO
                if (existingPO == null)
                {
                    Error = new Exception("Failed to save purchase order. Please try again.");
                    return null;
                }

                existingPO.TermsAndConditions = PO.TermsAndConditions;
                existingPO.UpdatedByID = PO.UpdatedByID;
                existingPO.UpdatedOn = DateTime.Now;
                existingPO.RequiredDate = PO.RequiredDate;
                existingPO.BillPaymentTypeID = PO.BillPaymentTypeID;
                if (!string.IsNullOrEmpty(PO.Remarks)) existingPO.Remarks += "; " + PO.Remarks;

                existingPO.TotalPrice = PO.TotalPrice;
                existingPO.VATAmount = PO.VATAmount;
                existingPO.Discount = PO.Discount;
                existingPO.TotalAmount = PO.TotalAmount;

                repo.updatePurchaseOrder(POData.ID, existingPO);

                // Cancel all Existing PO Details
                repo.cancelAllExistingPODetails(POData.ID, POData.EmployeeCode);

                // Save PO Details

                foreach (PurchaseOrderDetailsNew item in csItems)
                {
                    Inventory_Purchase_Order_Detail newPD = new PurchaseOrderNPMap().map(item);

                    newPD.CreatedByID = POData.EmployeeCode;
                    newPD.POID = POData.ID;
                    newPD.IsActive = true;

                    // Saving New PO Details
                    if (repo.savePurchaseOrderDetails(newPD)) numberOfSuccess++;
                }

                // Verification
                if (numberOfSuccess == 0)
                {
                    Error = new Exception("Failed to save purchase order details. Please try again.");
                    return null;
                }

                return existingPO;
            }
            catch (Exception ex)
            {
                Error = ex;
                return null;
            }
        }

        private string checkPurchaseOrder(PurchaseOrderNPNew POData)
        {
            try
            {
                DateTime lastReceiveDate = DateTime.Now.AddHours(-(DateTime.Now.Hour + 2));

                if (string.IsNullOrEmpty(POData.Data)) return "Purchase order details not found.";
                if (string.IsNullOrEmpty(POData.EmployeeCode)) return "Employee code not found";

                return "";
            }
            catch (Exception ex) { return ex.Message; }
        }

        private string checkPurchaseOrderDetails(List<PurchaseOrderDetailsNew> POItems, Inventory_Purchase_Orders PO, Boolean PreventDuplicate = false)
        {
            try
            {
                decimal TotalItemPrice = 0;
                decimal TotalVATAmount = 0;

                foreach (PurchaseOrderDetailsNew item in POItems)
                {
                    if (item.RequisitionID <= 0) return "Requisition id not found";
                    if (item.Rate <= 0) return "Invalid item rate. Rate must be larger than 0";
                    if (item.ItemID <= 0) return "Item id not found";

                    Inventory_Items invItem = invRepo.getInventoryItem(item.ItemID);
                    if (item.Quantity < invItem.MOQ) return "Comparative study item quantity must be higher or equal to Minimum Order Quantity(MOQ)";

                    if (PreventDuplicate)
                    {
                        Inventory_Purchase_Orders ExistingPO = getPurchaseOrderToday(item.RequisitionID, item.ItemID);
                        if (ExistingPO != null)
                        {
                            return "Purchase order is already exists. ( PO Code = " + ExistingPO.POCode + ", Created on: " + ExistingPO.CreatedOn.GetValueOrDefault().ToString("dd MMM yyyy") + ")";
                        }
                    }

                    TotalItemPrice += PurchaseOrderFormula.getItemPrice(item.Quantity, item.Rate);
                    TotalVATAmount += PurchaseOrderFormula.getVatAmount(item.Quantity, item.Rate, item.VATPercent);
                    //item.
                }

                PO.TotalPrice = TotalItemPrice;
                PO.VATAmount = TotalVATAmount;
                PO.TotalAmount = PurchaseOrderFormula.getPurchaseOrderTotalAmount(TotalItemPrice, TotalVATAmount, PO.Discount.GetValueOrDefault());

                return "";
            }
            catch (Exception ex) { return ex.Message; }
        }

        public List<ComparativeStudySuppliersNP> getComparativeStudySuppliersNP(string EmployeeCode)
        {
            try
            {
                return repo.getComparativeStudySuppliersNP(EmployeeCode);
            }
            catch (Exception ex) { Error = ex; return null; }
        }

        public List<ComparativeStudyForPurchaseNP> getComparativeStudyForPurchaseNP(int MainGroupID, string SupplierCode)
        {
            try
            {
                return repo.getComparativeStudyForPurchaseNP(MainGroupID, SupplierCode);
            }
            catch (Exception ex) { Error = ex; return null; }
        }

        public Inventory_Purchase_Orders updatePurchaseOrderStatus(CommonDataEntryClass POData)
        {
            try
            {
                return repo.updatePurchaseOrderStatus(POData);
            }
            catch (Exception ex) { Error = ex; return null; }
        }

        public List<ComparativeStudyItemsForPurchaseOrderNP> getComparativeStudyItemsForPurchaseOrder(int CSID, string SupplierCode)
        {
            try
            {
                return repo.getComparativeStudyItemsForPurchaseOrder(CSID, SupplierCode);
            }
            catch (Exception ex) { Error = ex; return null; }
        }

        public Inventory_Purchase_Order_Detail getPurchaseOrderDetails(int RequisitionID, int ItemID)
        {
            try
            {
                return repo.getPurchaseOrderDetails(RequisitionID, ItemID);
            }
            catch (Exception ex) { Error = ex; return null; }
        }

        public Inventory_Purchase_Orders getPurchaseOrder(int RequisitionID, int ItemID)
        {
            try
            {
                return repo.getPurchaseOrder(RequisitionID, ItemID);
            }
            catch (Exception ex) { Error = ex; return null; }
        }

        public Inventory_Purchase_Orders getPurchaseOrderToday(int RequisitionID, int ItemID)
        {
            try
            {
                return repo.getPurchaseOrderToday(RequisitionID, ItemID);
            }
            catch (Exception ex) { Error = ex; return null; }
        }

        public List<PurchaseOrdersNPToVerifyDTO> getPurchaseOrderToVerify()
        {
            try
            {
                return repo.getPurchaseOrderToVerify();
            }
            catch (Exception ex) { Error = ex; return null; }
        }

        public object getPurchaseOrderReport(string POCode, int POID)
        {
            try
            {
                PurchaseOrderNPDTO PO = repo.getPurchaseOrderNP(POCode, POID);
                if (PO == null) throw new Exception("Purchase order master data not found");

                List<PurchaseOrderDetailsNP> PODetails = repo.getPurchaseOrderDetailsNP(PO.ID.GetValueOrDefault());
                PurchaseOrderSignaturesNPDTO Signatures = repo.getPurchaseOrderSignatureNP(POCode, POID);

                return new { PO, PODetails, Signatures };
            }
            catch (Exception ex) { Error = ex; return null; }
        }

        public List<PurchaseOrderNPDTO> getPurchaseOrderStatusReport(int MainGroupID, string DateFrom, string DateTo, string SearchText)
        {
            try
            {
                return repo.getPurchaseOrderStatusReport(MainGroupID, DateFrom, DateTo, SearchText);
            }
            catch (Exception ex) { Error = ex; return null; }
        }
    }
}