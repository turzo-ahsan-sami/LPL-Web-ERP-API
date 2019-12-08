using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Inventory.ComparativeStudyNP;
using WebERPAPI.DTO.Inventory.PurchaseOrdersNP;
using WebERPAPI.Data.GenericRepository;
using WebERPAPI.Data.Models.PROCESSERVER;

namespace WebERPAPI.Data.Repository.InventoryNonProduction
{
    public class PurchaseOrdersNPRepositories
    {
        private NonProductionCSRepository<Inventory_Purchase_Orders> POMaster = null;
        private NonProductionCSRepository<Inventory_Purchase_Order_Detail> PODetails = null;

        public PurchaseOrdersNPRepositories()
        {
            POMaster = new NonProductionCSRepository<Inventory_Purchase_Orders>();
            PODetails = new NonProductionCSRepository<Inventory_Purchase_Order_Detail>();
        }

        public Inventory_Purchase_Orders savePurchaseOrder(Inventory_Purchase_Orders POData)
        {
            string POCode = getNewPurchaseOrderCode();

            if (string.IsNullOrEmpty(POCode)) throw new Exception("Failed to generate Purchase order code. Please try again.");

            POData.POCode = POCode;
            POData.CreatedOn = DateTime.Now;
            return POMaster.Insert(POData);
        }

        public Inventory_Purchase_Orders updatePurchaseOrder(int POID, Inventory_Purchase_Orders POData)
        {
            return POMaster.Update(POData, p => p.ID == POID);
        }

        public Boolean savePurchaseOrderDetails(Inventory_Purchase_Order_Detail Details)
        {
            PODetails.Insert(Details);
            return true;
        }

        public Inventory_Purchase_Orders getExistingPurchaseOrder(int RequisitionID)
        {
            Inventory_Purchase_Order_Detail POD = PODetails.FindOne(
                    p => p.RequisitionID == RequisitionID
                    && p.IsActive == true
                );

            if (POD == null) return null;
            return POMaster.FindOne(p => p.ID == POD.POID && p.IsCanceled == false);
        }

        private string getNewPurchaseOrderCode()
        {
            using (NonProductionCSEntities db = new NonProductionCSEntities())
            {
                int count = 0;
                string POCode = "";
                DateTime monthFirstDate = DateTime.Now.AddDays(-(DateTime.Now.Day));

                int csNo = db.Inventory_Purchase_Orders.Where(q => q.CreatedOn >= monthFirstDate).Count();
                csNo++;

                while (count < 999)
                {
                    if (csNo < 10) POCode = "PON-" + DateTime.Now.ToString("yyMM") + "00" + csNo.ToString();
                    else if (csNo < 100) POCode = "PON-" + DateTime.Now.ToString("yyMM") + "0" + csNo.ToString();
                    //else if (csNo < 1000) POCode = "PON-" + DateTime.Now.ToString("yyMM") + "0" + csNo.ToString();
                    else POCode = "PON-" + DateTime.Now.ToString("yyMM") + csNo.ToString();

                    if (db.Inventory_Purchase_Orders.Where(i => i.POCode == POCode).FirstOrDefault() == null) return POCode;

                    csNo++;
                    count++;
                }

                return POCode;
            }
        }

        public List<ComparativeStudySuppliersNP> getComparativeStudySuppliersNP(string EmployeeCode)
        {
            return new NonProductionCSRepository<ComparativeStudySuppliersNP>()
                    .FindUsingSP("getComparativeStudySuppliersNP  @EmployeeCode",
                    new SqlParameter("@EmployeeCode", EmployeeCode));
        }

        public List<ComparativeStudyForPurchaseNP> getComparativeStudyForPurchaseNP(int MainGroupID, string SupplierCode)
        {
            return new NonProductionCSRepository<ComparativeStudyForPurchaseNP>()
                    .FindUsingSP("getComparativeStudyForPurchaseNP @MainGroupID, @SupplierCode",
                    new SqlParameter("@MainGroupID", MainGroupID), new SqlParameter("@SupplierCode", SupplierCode));
        }

        public Inventory_Purchase_Orders updatePurchaseOrderStatus(CommonDataEntryClass POData)
        {
            Inventory_Purchase_Orders po = POMaster.FindOne(p => p.ID == POData.ID);

            if (po != null)
            {
                if (POData.ActionGroupID == ActionGroup.CANCELED)
                {
                    po.IsCanceled = true;

                    po.CanceledReason = POData.Remarks;
                    po.CanceledByID = POData.EmployeeCode;
                    po.CanceledOn = DateTime.Now;
                }
                else if (POData.ActionGroupID == ActionGroup.VERIFIED)
                {
                    po.IsVerified = true;

                    po.VerifiedRemarks = POData.Remarks;
                    po.VerifiedByID = POData.EmployeeCode;
                    po.VerifiedOn = DateTime.Now;
                }

                POMaster.Update(po, p => p.ID == POData.ID);
            }

            return po;
        }

        public Boolean cancelAllExistingPODetails(int POID, string EmployeeID)
        {
            using (NonProductionCSEntities db = new NonProductionCSEntities())
            {
                List<Inventory_Purchase_Order_Detail> PODetails = db.Inventory_Purchase_Order_Detail.Where(q => q.POID == POID && q.IsActive == true).ToList();

                foreach (Inventory_Purchase_Order_Detail pod in PODetails)
                {
                    if (pod != null)
                    {
                        pod.IsActive = false;
                        pod.UpdatedByID = EmployeeID;
                        pod.UpdatedOn = DateTime.Now;
                        db.SaveChanges();
                    }
                }
                return true;
            }
        }

        public List<ComparativeStudyItemsForPurchaseOrderNP> getComparativeStudyItemsForPurchaseOrder(int CSID, string SupplierCode)
        {
            return new NonProductionCSRepository<ComparativeStudyItemsForPurchaseOrderNP>()
                    .FindUsingSP("getComparativeStudyItemsForPurchaseOrderNP @CSID, @SupplierCode",
                    new SqlParameter("@CSID", CSID), new SqlParameter("@SupplierCode", SupplierCode));
        }

        public Inventory_Purchase_Order_Detail getPurchaseOrderDetails(int RequisitionID, int ItemID)
        {
            return PODetails.FindOne(
                        p => p.RequisitionID == RequisitionID
                        && p.ItemID == ItemID
                        && p.IsActive == true
                    );
        }

        public Inventory_Purchase_Orders getPurchaseOrder(int RequisitionID, int ItemID)
        {
            Inventory_Purchase_Order_Detail POD = getPurchaseOrderDetails(RequisitionID, ItemID);
            if (POD == null) return null;
            return POMaster.FindOne(p => p.ID == POD.POID);
        }

        public Inventory_Purchase_Orders getPurchaseOrder(int POID)
        {
            return POMaster.FindOne(p => p.ID == POID);
        }

        public Inventory_Purchase_Orders getPurchaseOrderToday(int RequisitionID, int ItemID)
        {
            DateTime today = Scripting.getTodaysDateOnly();
            Inventory_Purchase_Order_Detail POD = PODetails.FindOne(
                    p => p.RequisitionID == RequisitionID
                    && p.ItemID == ItemID
                    && p.IsActive == true
                    && p.CreatedOn >= today
                );
            if (POD == null) return null;
            return POMaster.FindOne(p => p.ID == POD.POID);
        }

        public List<PurchaseOrdersNPToVerifyDTO> getPurchaseOrderToVerify()
        {
            return new NonProductionCSRepository<PurchaseOrdersNPToVerifyDTO>().FindUsingSP("getPurchaseOrdersToVerify ");
        }

        public PurchaseOrderNPDTO getPurchaseOrderNP(string POCode, int POID)
        {
            return new NonProductionCSRepository<PurchaseOrderNPDTO>()
                .FindOneUsingSP("getPurchaseOrderNP @POCode, @POID"
                , new SqlParameter("@POCode", POCode), new SqlParameter("@POID", POID));
        }

        public List<PurchaseOrderDetailsNP> getPurchaseOrderDetailsNP(int POID)
        {
            return new NonProductionCSRepository<PurchaseOrderDetailsNP>()
                .FindUsingSP("getPurchaseOrderDetailsNP  @POID", new SqlParameter("@POID", POID));
        }

        public PurchaseOrderSignaturesNPDTO getPurchaseOrderSignatureNP(string POCode, int POID)
        {
            return new NonProductionCSRepository<PurchaseOrderSignaturesNPDTO>()
                .FindOneUsingSP("getPurchaseOrderSignaturesNP @POCode, @POID"
                , new SqlParameter("@POCode", POCode), new SqlParameter("@POID", POID));
        }

        public List<PurchaseOrderNPDTO> getPurchaseOrderStatusReport(int MainGroupID, string DateFrom, string DateTo, string SearchText)
        {
            SearchText = SearchText.Trim();
            return new NonProductionCSRepository<PurchaseOrderNPDTO>()
               .FindUsingSP("getPurchaseOrderStatusReportNP @MainGroupID, @DateFrom, @DateTo, @SearchText"
               , new SqlParameter("@MainGroupID", MainGroupID), new SqlParameter("@DateFrom", DateFrom), new SqlParameter("@DateTo", DateTo)
               , new SqlParameter("@SearchText", SearchText));
        }
    }
}