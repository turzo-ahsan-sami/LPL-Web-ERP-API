using System;
using System.Collections.Generic;
using System.Linq;
using WebERPAPI.BusinessLogic.Interfaces;
using WebERPAPI.BusinessLogic.Inventory;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Inventory.Procurement;
using WebERPAPI.DTO.Inventory.Procurement.Quotation;
using WebERPAPI.Data.Models.PROCESSERVER;
using WebERPAPI.Data.Repository.InventoryNonProduction;
using WebERPAPI.Library;

namespace WebERPAPI.BusinessLogic.InventoryNonProduction
{
    public class QuotationNP : IQuotationNP
    {
        public Exception Error = new Exception();
        private QuotationNPRepositories repo = new QuotationNPRepositories();
        private RequisitionNP reqService = new RequisitionNP();
        private InventorySettings invService = new InventorySettings();
        private RequisitionNPRepositories invRepo = new RequisitionNPRepositories();

        public List<RequisitionNPPending> getRequisitionNPPending(int MainGroupID)
        {
            try
            {
                return repo.getRequisitionNPPending(MainGroupID);
            }
            catch (Exception ex)
            {
                Error = ex;
                return null;
            }
        }

        public List<RequisitionSuppliersNP> getRequisitionSuppliersNP(int RequisitionID)
        {
            try
            {
                return repo.getRequisitionSuppliersNP(RequisitionID);
            }
            catch (Exception ex)
            {
                Error = ex;
                return null;
            }
        }

        public List<InventoryTypes> getUserInventoryTypeList(string employeeid)
        {
            try
            {
                return repo.getUserInventoryTypeList(employeeid);
            }
            catch (Exception ex)
            {
                Error = ex;
                return null;
            }
        }

        public List<UserMainGroup> getUserMainGroupList(string EmployeeID, int InventoryTypeID)
        {
            try
            {
                return repo.getUserMainGroupList(EmployeeID, InventoryTypeID);
            }
            catch (Exception ex)
            {
                Error = ex;
                return null;
            }
        }

        public object getQuotationNew(int RequisitionID)
        {
            try
            {
                List<RequisitionSuppliersNP> Suppliers = repo.getRequisitionSuppliersNP(RequisitionID);
                List<InventoryRequisitionDetails> ItemDetails = reqService.getInventoryRequisitionDetails(RequisitionID);

                return new { ItemDetails, Suppliers };
            }
            catch (Exception ex)
            {
                Error = ex;
                return null;
            }
        }

        // QUOTATION INVITATION

        public Inventory_Quotation_Invitations inviteQuotation(CommonDataEntryClass Quotation)
        {
            try
            {
                // Quotation Validation
                string reqValidation = checkQuotation(Quotation);
                if (!string.IsNullOrEmpty(reqValidation))
                {
                    Error = new Exception("Failed to invite quotation. " + reqValidation);
                    return null;
                }

                int numberOfSuccess = 0;
                List<QuotationInvitationSendDetails> quotationItems = JSONSerialize.getJSON<QuotationInvitationSendDetails>(Quotation.Data);

                // Checking quotation details
                if (quotationItems == null || quotationItems.Count <= 0)
                {
                    Error = new Exception("Failed to invite quotation. No quotation details found. Please try again." + JSONSerialize.ErrorMessage);
                    return null;
                }

                // Quotation Item Validation
                string detailValidation = checkQuotationItemDetails(quotationItems);
                if (!string.IsNullOrEmpty(detailValidation))
                {
                    Error = new Exception("Failed to invite quotation. " + detailValidation);
                    return null;
                }

                // SAVE
                Inventory_Quotation_Invitations newQuotation = repo.saveQuotation(Quotation);

                // Checking the existing Quotation
                if (newQuotation == null)
                {
                    Error = new Exception("Failed to invite quotation. Please try again.");
                    return null;
                }

                // Save Quotation Details
                foreach (QuotationInvitationSendDetails item in quotationItems)
                {
                    if (repo.saveQuotationInvitationDetails(newQuotation.ID, item)) numberOfSuccess++;
                }

                // Verification
                if (numberOfSuccess == 0)
                {
                    Error = new Exception("Failed to save quotation details. Please try again.");
                    return null;
                }

                return newQuotation;
            }
            catch (Exception ex)
            {
                Error = ex;
                return null;
            }
        }

        private string checkQuotation(CommonDataEntryClass Quotation)
        {
            try
            {
                DateTime lastReceiveDate = DateTime.Now.AddHours(-(DateTime.Now.Hour + 2));

                if (string.IsNullOrEmpty(Quotation.Data)) return "Quotation details not found.";
                if (Quotation.Date == null || Quotation.Date < lastReceiveDate) return "Invalid quotation last receive date.";
                if (string.IsNullOrEmpty(Quotation.EmployeeCode)) return "Employee code not found";

                return "";
            }
            catch (Exception ex) { return ex.Message; }
        }

        private string checkQuotationItemDetails(List<QuotationInvitationSendDetails> QuotationItems)
        {
            try
            {
                foreach (QuotationInvitationSendDetails item in QuotationItems)
                {
                    if (item.RequisitionID <= 0) return "Requisition id not found";
                    if (item.ItemID <= 0) return "Item id not found";
                    if (string.IsNullOrEmpty(item.SupplierCode)) return "Supplier Code not found";

                    Inventory_Items invItem = invRepo.getInventoryItem(item.ItemID);
                    if (item.Quantity < invItem.MOQ) return "Quotation item quantity must be higher or equal to Minimum Order Quantity(MOQ)";

                    Inventory_Quotation_Invitations quotation = getActiveExistingQuotation(item.RequisitionID);
                    if (quotation != null)
                    {
                        return "Quotation is already invited. ( QuotationCode = " + quotation.QuotationCode + ", Created on: " + quotation.CreatedOn.GetValueOrDefault().ToString("dd MMM yyyy") + ")";
                    }
                }

                return "";
            }
            catch (Exception ex) { return ex.Message; }
        }

        // CANCEL QUOTATION
        public Inventory_Quotation_Invitations cancelQuotation(CommonDataEntryClass Quotation)
        {
            try
            {
                if (string.IsNullOrEmpty(Quotation.Remarks))
                {
                    Error = new Exception("Failed to cancel quotation. Please enter reason to cancel.");
                    return null;
                }

                if (string.IsNullOrEmpty(Quotation.EmployeeCode))
                {
                    Error = new Exception("Failed to cancel quotation. Employee Code not found.");
                    return null;
                }

                return repo.cancelQuotation(Quotation);
            }
            catch (Exception ex)
            {
                Error = ex;
                return null;
            }
        }

        public Inventory_Quotation_Invitations getActiveExistingQuotation(int RequisitionID)
        {
            try
            {
                return repo.getActiveExistingQuotation(RequisitionID);
            }
            catch (Exception ex)
            {
                Error = ex;
                return null;
            }
        }

        public List<QuotationsNonProduction> getQuotationsNonProduction(int MainGroupID, int ActionGroupID)
        {
            try
            {
                return repo.getQuotationsNonProduction(MainGroupID, ActionGroupID);
            }
            catch (Exception ex)
            {
                Error = ex;
                return null;
            }
        }

        public object getQuotationsDetailsNP(int QuotationID, string QuotationCode)
        {
            try
            {
                List<QuotationDetailsNP> Report = new List<QuotationDetailsNP>();

                List<QuotationItemsNP> Items = repo.getQuotationItemsNP(QuotationID, QuotationCode);
                List<QuotationSuppliersNP> Suppliers = repo.getQuotationSuppliersNP(QuotationID, QuotationCode);
                //List<Inventory_Quotation_Invitation_Details> QuotationDetails = repo.getQuotationDetails(QuotationID);
                List<Inventory_Quotation_Received_Details> QuotationReceiveDetails = repo.getQuotationReceiveDetails(QuotationID);

                foreach (QuotationItemsNP item in Items)
                {
                    QuotationDetailsNP rpt = new QuotationDetailsNP();

                    rpt.ItemID = item.ItemID;

                    rpt.ItemCode = item.ItemCode;
                    rpt.ItemName = item.ItemName;
                    rpt.ItemNameWithSpec = item.ItemName;
                    rpt.Quantity = item.Quantity;
                    rpt.MOQ = item.MOQ;
                    rpt.UOM = item.UOM;

                    rpt.DeliveryDate = item.DeliveryDate;
                    rpt.SubGroupId = item.SubGroupId;
                    rpt.SubGroupName = item.SubGroupName;
                    rpt.RequisitionID = item.RequisitionID;
                    rpt.RequisitionCode = item.RequisitionCode;

                    // SPECIFICATION

                    rpt.Specifications = new List<ItemSpecification>();

                    List<ItemSpecification> Specs = invRepo.getItemSpecifications(item.ItemID.GetValueOrDefault());

                    if (Specs != null)
                    {
                        rpt.Specifications.AddRange(Specs);
                        rpt.ItemNameWithSpec = invService.getItemNameWithSpec(item.ItemName, Specs);
                    }

                    // Adding item suppliers
                    AddSuppliersToReport(rpt, item, Suppliers, QuotationReceiveDetails, null);

                    Report.Add(rpt);
                };

                foreach (QuotationSuppliersNP supplier in Report[0].Suppliers)
                {
                    if (supplier.AllItemTotalPrice == null) supplier.AllItemTotalPrice = 0;

                    foreach (QuotationDetailsNP item in Report)
                    {
                        QuotationSuppliersNP qt = item.Suppliers.FirstOrDefault(s => s.SupplierCode == supplier.SupplierCode);
                        supplier.AllItemTotalPrice += Formulas.PurchaseOrderFormula.getItemPrice(qt.Quantity.GetValueOrDefault(), qt.Rate.GetValueOrDefault());
                    }
                }

                return Report;
            }
            catch (Exception ex)
            {
                Error = ex;
                return null;
            }
        }

        public List<Bill_PaymentType> getBillPaymentTypes()
        {
            try
            {
                return repo.getBillPaymentTypes();
            }
            catch (Exception ex)
            {
                Error = ex;
                return null;
            }
        }

        public Inventory_Quotation_Received receiveQuotation(CommonDataEntryClass Quotation)
        {
            try
            {
                // Quotation Validation
                string reqValidation = checkQuotationReceive(Quotation);
                if (!string.IsNullOrEmpty(reqValidation))
                {
                    Error = new Exception("Failed to invite quotation. " + reqValidation);
                    return null;
                }

                int numberOfSuccess = 0;
                int QuotationID = 0;

                List<Inventory_Quotation_Received_Details> quotationItems = JSONSerialize.getJSON<Inventory_Quotation_Received_Details>(Quotation.Data);

                // Checking quotation details
                if (quotationItems == null || quotationItems.Count <= 0)
                {
                    Error = new Exception("Failed to invite quotation. No quotation details found. Please try again." + JSONSerialize.ErrorMessage);
                    return null;
                }

                // Quotation Item Validation
                string detailValidation = checkQuotationReceiveItemDetails(quotationItems);
                if (!string.IsNullOrEmpty(detailValidation))
                {
                    Error = new Exception("Failed to invite quotation. " + detailValidation);
                    return null;
                }

                QuotationID = quotationItems[0].QuotationID;

                // SAVE

                Inventory_Quotation_Received receivedQuotation = repo.getExistingQuotationReceive(QuotationID);

                if (receivedQuotation == null) receivedQuotation = repo.receiveQuotation(QuotationID, Quotation);
                else repo.updateQuotationReceive(receivedQuotation.ID, QuotationID, Quotation);

                // Checking the existing Quotation
                if (receivedQuotation == null)
                {
                    Error = new Exception("Failed to receive quotation. Please try again.");
                    return null;
                }

                // Save Quotation Details

                repo.cancelAllReceive(QuotationID, Quotation.EmployeeCode);

                foreach (Inventory_Quotation_Received_Details supplier in quotationItems)
                {
                    if (repo.saveQuotationReceiveDetails(receivedQuotation.ID, supplier, Quotation.EmployeeCode)) numberOfSuccess++;
                }

                // Verification
                if (numberOfSuccess == 0)
                {
                    Error = new Exception("Failed to save quotation details. Please try again.");
                    return null;
                }

                return receivedQuotation;
            }
            catch (Exception ex)
            {
                Error = ex;
                return null;
            }
        }

        private string checkQuotationReceive(CommonDataEntryClass Quotation)
        {
            try
            {
                DateTime lastReceiveDate = DateTime.Now.AddHours(-(DateTime.Now.Hour + 2));

                if (string.IsNullOrEmpty(Quotation.Data)) return "Quotation details not found.";
                if (string.IsNullOrEmpty(Quotation.EmployeeCode)) return "Employee code not found";

                return "";
            }
            catch (Exception ex) { return ex.Message; }
        }

        private string checkQuotationReceiveItemDetails(List<Inventory_Quotation_Received_Details> Suppliers)
        {
            try
            {
                foreach (Inventory_Quotation_Received_Details supplier in Suppliers)
                {
                    if (supplier.RequisitionID <= 0) return "Requisition id not found";
                    if (supplier.QuotationID <= 0) return "Invitation ID not found";
                    if (supplier.ItemID <= 0) return "Item id not found";
                    if (string.IsNullOrEmpty(supplier.SupplierCode)) return "Supplier Code not found";

                    Inventory_Items invItem = invRepo.getInventoryItem(supplier.ItemID);
                    if (supplier.Quantity < invItem.MOQ) return "Quotation item quantity must be higher or equal to Minimum Order Quantity(MOQ)";

                    //Inventory_Quotation_Invitations quotation = getActiveExistingQuotation(supplier.RequisitionID);
                    //if (quotation != null)
                    //{
                    //    return "Quotation is already invited. ( QuotationCode = " + quotation.QuotationCode + ", Created on: " + quotation.CreatedOn.GetValueOrDefault().ToString("dd MMM yyyy") + ")";
                    //}
                }

                return "";
            }
            catch (Exception ex) { return ex.Message; }
        }

        public Boolean AddSuppliersToReport(QuotationDetailsNP rpt, QuotationItemsNP Item, List<QuotationSuppliersNP> Suppliers, List<Inventory_Quotation_Received_Details> ReceiveDetails, List<Inventory_Comparative_Study_Details> CSDetails)
        {
            rpt.Suppliers = new List<QuotationSuppliersNP>();
            if (Suppliers == null || Suppliers.Count == 0) return false;

            // Adding Item Suppliers
            List<QuotationSuppliersNP> itemSuppliers = Suppliers.Where(s => s.ItemID == Item.ItemID).ToList();
            if (itemSuppliers == null || itemSuppliers.Count == 0) return false;
            rpt.Suppliers.AddRange(itemSuppliers);

            //
            if (ReceiveDetails == null || ReceiveDetails.Count == 0)
            {
                foreach (QuotationSuppliersNP supplier in rpt.Suppliers) { supplier.Quantity = supplier.InvitedQuantity; }
                return true;
            }

            // LOWEST BIDDER
            Inventory_Quotation_Received_Details lowestBidder = ReceiveDetails.Where(
                    q => q.ItemID == Item.ItemID &&
                    q.Rate > 0).OrderBy(q => q.Rate).FirstOrDefault();

            // Setting Receive Details
            foreach (QuotationSuppliersNP supplier in rpt.Suppliers)
            {
                supplier.IsSelected = false;

                // Receive details
                Inventory_Quotation_Received_Details rcDetails = ReceiveDetails.FirstOrDefault(
                                        q => q.QuotationID == supplier.QuotationID
                                        && q.RequisitionID == supplier.RequisitionID
                                        && q.ItemID == Item.ItemID
                                        && q.SupplierCode == supplier.SupplierCode);
                if (rcDetails != null)
                {
                    supplier.Quantity = rcDetails.Quantity;
                    supplier.Rate = rcDetails.Rate;
                    supplier.BillPaymentTypeID = rcDetails.BillPaymentTypeID;
                    supplier.CreditDays = rcDetails.CreditDays;
                    supplier.VendorRemarks = rcDetails.VendorRemarks;
                }
                else supplier.Quantity = supplier.InvitedQuantity;

                // LOWEST BIDDER
                if (lowestBidder != null && lowestBidder.SupplierCode == supplier.SupplierCode) supplier.IsLowestBidder = true;

                // Comparative study
                if (CSDetails != null)
                {
                    Inventory_Comparative_Study_Details csd = CSDetails.FirstOrDefault(
                        c => c.ItemID == Item.ItemID
                        && c.RequisitionID == Item.RequisitionID
                        && c.SupplierCode == supplier.SupplierCode
                        && c.IsActive == true);

                    if (csd != null)
                    {
                        supplier.Quantity = csd.Quantity;
                        supplier.Rate = csd.Rate;
                        supplier.IsSelected = true;
                    }
                }
            }
            return true;
        }
    }
}