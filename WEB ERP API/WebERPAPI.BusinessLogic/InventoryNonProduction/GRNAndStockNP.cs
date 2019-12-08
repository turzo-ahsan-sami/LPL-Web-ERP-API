using System;
using System.Collections.Generic;
using WebERPAPI.BusinessLogic.Interfaces;
using WebERPAPI.BusinessLogic.Map;
using WebERPAPI.Data.Models.PROCESSERVER;
using WebERPAPI.Data.Repository.InventoryNonProduction;
using WebERPAPI.DTO.InventoryNonProduction;
using WebERPAPI.Library;

namespace WebERPAPI.BusinessLogic.InventoryNonProduction
{
    public class GRNAndStockNP : IGRNAndStockNP
    {
        public Exception Error = new Exception();
        private GRNNPRepositories repo = new GRNNPRepositories();

        public Inventory_GRN saveGRN(GRNNewDTO GRNData)
        {
            try
            {
                // GRN Validation
                string reqValidation = checkGRN(GRNData);
                if (!string.IsNullOrEmpty(reqValidation))
                {
                    Error = new Exception("Failed to save GRN. " + reqValidation);
                    return null;
                }

                int numberOfSuccess = 0;

                Inventory_GRN GRN = new GRNNPMap().map(GRNData);
                List<GRNNewItemsDTO> grnItems = JSONSerialize.getJSON<GRNNewItemsDTO>(GRNData.Data);

                // Checking PO details
                if (grnItems == null || grnItems.Count <= 0)
                {
                    Error = new Exception("Failed to save GRN. No GRN details found. Please try again." + JSONSerialize.ErrorMessage);
                    return null;
                }

                // GRN Item Validation
                string detailValidation = checkGRNDetails(grnItems, true);
                if (!string.IsNullOrEmpty(detailValidation))
                {
                    Error = new Exception("Failed to save GRN." + detailValidation);
                    return null;
                }

                // SAVE
                Inventory_GRN newGRN = repo.saveGRN(GRN);

                // Checking the existing PO
                if (newGRN == null)
                {
                    Error = new Exception("Failed to save GRN. Please try again.");
                    return null;
                }

                // GRN DETAILS
                foreach (GRNNewItemsDTO item in grnItems)
                {
                    Inventory_GRN_Items newGD = new GRNNPMap().map(item);

                    newGD.GRNID = newGRN.ID;
                    newGD.IsActive = true;
                    newGD.CreatedByID = GRNData.CreatedByID;
                    newGD.CreatedOn = DateTime.Now;
                    newGD.POID = GRNData.POID;
                    // Saving New PO Details
                    if (repo.saveGRNDetails(newGD)) numberOfSuccess++;
                }

                // Verification
                if (numberOfSuccess == 0)
                {
                    Error = new Exception("Failed to save GRN details. Please try again.");
                    return null;
                }

                return newGRN;
            }
            catch (Exception ex)
            {
                Error = ex;
                return null;
            }
        }

        private string checkGRN(GRNNewDTO GRNData)
        {
            try
            {
                DateTime lastReceiveDate = DateTime.Now.AddHours(-(DateTime.Now.Hour + 2));

                if (string.IsNullOrEmpty(GRNData.Data)) return "GRN details not found.";
                if (string.IsNullOrEmpty(GRNData.CreatedByID)) return "Employee code not found";
                if (GRNData.POID <= 0) return "PO ID not found";

                return "";
            }
            catch (Exception ex) { return ex.Message; }
        }

        private string checkGRNDetails(List<GRNNewItemsDTO> GRNItems, Boolean PreventDuplicate = false)
        {
            try
            {
                foreach (GRNNewItemsDTO item in GRNItems)
                {
                    if (item.Rate <= 0) return "Invalid item rate. Rate must be larger than 0";
                    if (item.ItemID <= 0) return "Item id not found";

                    //item.
                }

                return "";
            }
            catch (Exception ex) { return ex.Message; }
        }

        public object getGRNReport(string GRNCode, int GRNID)
        {
            try
            {
                GRNNPDTO GRN = repo.getGRNNP(GRNCode, GRNID);
                List<GRNDetailsNPDTO> GRNDetails = repo.getGRNDetails(GRNCode, GRNID);

                return new { GRN, GRNDetails };
            }
            catch (Exception ex) { Error = ex; return null; }
        }

        // QRN

        public List<GRNPendingNP> getGRNPending()
        {
            try
            {
                return repo.getGRNPending();
            }
            catch (Exception ex) { Error = ex; return null; }
        }

        public Inventory_QRN saveQRN(QRNNewDTO QRNData)
        {
            try
            {
                // QRN Validation
                string reqValidation = checkQRN(QRNData);
                if (!string.IsNullOrEmpty(reqValidation))
                {
                    Error = new Exception("Failed to save QRN. " + reqValidation);
                    return null;
                }

                int numberOfSuccess = 0;

                Inventory_QRN QRN = new GRNNPMap().map(QRNData);
                List<QRNNewItemsDTO> qrnItems = JSONSerialize.getJSON<QRNNewItemsDTO>(QRNData.Data);

                // Checking PO details
                if (qrnItems == null || qrnItems.Count <= 0)
                {
                    Error = new Exception("Failed to save QRN. No QRN details found. Please try again." + JSONSerialize.ErrorMessage);
                    return null;
                }

                // GRN Item Validation
                string detailValidation = checkQRNDetails(qrnItems, true);
                if (!string.IsNullOrEmpty(detailValidation))
                {
                    Error = new Exception("Failed to save QRN." + detailValidation);
                    return null;
                }

                // SAVE
                Inventory_QRN newQRN = repo.saveQRN(QRN);

                // Checking the existing QRN
                if (newQRN == null)
                {
                    Error = new Exception("Failed to save QRN. Please try again.");
                    return null;
                }

                // QRN DETAILS
                foreach (QRNNewItemsDTO item in qrnItems)
                {
                    Inventory_QRN_Items newGD = new GRNNPMap().map(item);

                    newGD.QRNID = newQRN.ID;
                    newGD.IsActive = true;
                    newGD.CreatedByID = QRNData.CreatedByID;
                    newGD.CreatedOn = DateTime.Now;
                    // Saving New PO Details
                    if (repo.saveQRNDetails(newGD)) numberOfSuccess++;
                }

                // Verification
                if (numberOfSuccess == 0)
                {
                    Error = new Exception("Failed to save QRN details. Please try again.");
                    return null;
                }

                return newQRN;
            }
            catch (Exception ex)
            {
                Error = ex;
                return null;
            }
        }

        private string checkQRN(QRNNewDTO QRNData)
        {
            try
            {
                DateTime lastReceiveDate = DateTime.Now.AddHours(-(DateTime.Now.Hour + 2));

                if (QRNData.GRNID <= 0) return "GRN ID not found";
                if (string.IsNullOrEmpty(QRNData.Data)) return "GRN details not found.";
                if (string.IsNullOrEmpty(QRNData.CreatedByID)) return "Employee code not found";

                return "";
            }
            catch (Exception ex) { return ex.Message; }
        }

        private string checkQRNDetails(List<QRNNewItemsDTO> QRNItems, Boolean PreventDuplicate = false)
        {
            try
            {
                foreach (QRNNewItemsDTO item in QRNItems)
                {
                    if (item.ItemID <= 0) return "Item id not found";
                }

                return "";
            }
            catch (Exception ex) { return ex.Message; }
        }

        public Inventory_UserStores saveUserStore(UserStoreNewDTO UserStore)
        {
            try
            {
                Inventory_UserStores newStore = new GRNNPMap().map(UserStore);

                Inventory_UserStores store = repo.getUserStore(UserStore.EmployeeCode, UserStore.StoreID);
                if (store == null) return repo.saveUserStore(newStore);
                else
                {
                    store.UpdatedByID = UserStore.CreatedByID;
                    store.IsActive = UserStore.IsActive;
                    return repo.updateUserStore(store.ID, store);
                }
            }
            catch (Exception ex) { Error = ex; return null; }
        }

        public List<UserStoresDTO> getUserStores(string EmployeeCode, int ShowAll)
        {
            try
            {
                return repo.getUserStores(EmployeeCode, ShowAll);
            }
            catch (Exception ex) { Error = ex; return null; }
        }

        public List<GRNStatusReportNPDTO> getGRNStatusReportNP(string SupplierCode, string DateFrom, string DateTo)
        {
            try
            {
                return repo.getGRNStatusReportNP(SupplierCode, DateFrom, DateTo);
            }
            catch (Exception ex) { Error = ex; return null; }
        }

        public List<PurchaseOrderGRNsNPDTO> getPurchaseOrderGRNList(string POCode, int POID)
        {
            try
            {
                return repo.getPurchaseOrderGRNList(POCode, POID);
            }
            catch (Exception ex) { Error = ex; return null; }
        }
    }
}