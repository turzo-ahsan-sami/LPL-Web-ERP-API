using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using WebERPAPI.Data.GenericRepository;
using WebERPAPI.Data.Models.PROCESSERVER;
using WebERPAPI.DTO.InventoryNonProduction;

namespace WebERPAPI.Data.Repository.InventoryNonProduction
{
    public class GRNNPRepositories
    {
        private GRNStockRepositories<Inventory_GRN> GRNMaster = null;
        private GRNStockRepositories<Inventory_GRN_Items> GRNDetails = null;

        // QRN
        private GRNStockRepositories<Inventory_QRN> QRNMaster = null;

        private GRNStockRepositories<Inventory_QRN_Items> QRNDetails = null;

        public GRNNPRepositories()
        {
            GRNMaster = new GRNStockRepositories<Inventory_GRN>();
            GRNDetails = new GRNStockRepositories<Inventory_GRN_Items>();

            // QRN
            QRNMaster = new GRNStockRepositories<Inventory_QRN>();
            QRNDetails = new GRNStockRepositories<Inventory_QRN_Items>();
        }

        public Inventory_GRN saveGRN(Inventory_GRN GRNData)
        {
            string GRNCode = getNewGRNCode();

            if (string.IsNullOrEmpty(GRNCode)) throw new Exception("Failed to generate GRN code. Please try again.");

            GRNData.GRNCode = GRNCode;
            GRNData.IsActive = true;
            GRNData.CreatedOn = DateTime.Now;
            return GRNMaster.Insert(GRNData);
        }

        public Inventory_GRN updatePurchaseOrder(int GRNID, Inventory_GRN GRNData)
        {
            return GRNMaster.Update(GRNData, p => p.ID == GRNID);
        }

        public Boolean saveGRNDetails(Inventory_GRN_Items Details)
        {
            GRNDetails.Insert(Details);
            return true;
        }

        private string getNewGRNCode()
        {
            using (GRNStockEntities db = new GRNStockEntities())
            {
                int count = 0;
                string GRNCode = "";
                DateTime monthFirstDate = DateTime.Now.AddDays(-(DateTime.Now.Day));

                int csNo = db.Inventory_GRN.Where(q => q.CreatedOn >= monthFirstDate).Count();
                csNo++;

                while (count < 9999)
                {
                    if (csNo < 10) GRNCode = "GRN-" + DateTime.Now.ToString("yyMM") + "000" + csNo.ToString();
                    else if (csNo < 100) GRNCode = "GRN-" + DateTime.Now.ToString("yyMM") + "00" + csNo.ToString();
                    else if (csNo < 1000) GRNCode = "GRN-" + DateTime.Now.ToString("yyMM") + "0" + csNo.ToString();
                    else GRNCode = "GRN-" + DateTime.Now.ToString("yyMM") + csNo.ToString();

                    if (db.Inventory_GRN.Where(i => i.GRNCode == GRNCode).FirstOrDefault() == null) return GRNCode;

                    csNo++;
                    count++;
                }

                return GRNCode;
            }
        }

        public List<GRNPendingNP> getGRNPending()
        {
            return new NonProductionCSRepository<GRNPendingNP>().FindUsingSP("getGRNPendingNP ");
        }

        public GRNNPDTO getGRNNP(string GRNCode, int GRNID)
        {
            return new NonProductionCSRepository<GRNNPDTO>().FindOneUsingSP("getGRNNP @GRNCode, @GRNID"
                , new SqlParameter("@GRNCode", GRNCode), new SqlParameter("@GRNID", GRNID));
        }

        public List<GRNDetailsNPDTO> getGRNDetails(string GRNCode, int GRNID)
        {
            return new NonProductionCSRepository<GRNDetailsNPDTO>().FindUsingSP("getGRNDetailsNP @GRNCode, @GRNID"
                , new SqlParameter("@GRNCode", GRNCode), new SqlParameter("@GRNID", GRNID));
        }

        // QRN

        public Inventory_QRN saveQRN(Inventory_QRN QRNData)
        {
            QRNData.IsActive = true;
            QRNData.CreatedOn = DateTime.Now;
            return QRNMaster.Insert(QRNData);
        }

        public Inventory_QRN updateQRN(int GRNID, Inventory_QRN GRNData)
        {
            return QRNMaster.Update(GRNData, p => p.ID == GRNID);
        }

        public Boolean saveQRNDetails(Inventory_QRN_Items Details)
        {
            QRNDetails.Insert(Details);
            return true;
        }

        // User Stores

        public Inventory_UserStores saveUserStore(Inventory_UserStores UserStore)
        {
            UserStore.CreatedOn = DateTime.Now;
            return new GRNStockRepositories<Inventory_UserStores>().Insert(UserStore);
        }

        public Inventory_UserStores updateUserStore(int ID, Inventory_UserStores UserStore)
        {
            UserStore.UpdatedOn = DateTime.Now;
            return new GRNStockRepositories<Inventory_UserStores>().Update(UserStore, (s => s.ID == ID));
        }

        public Inventory_UserStores getUserStore(string EmployeeCode, int StoreID)
        {
            return new GRNStockRepositories<Inventory_UserStores>().FindOne(s => s.EmployeeCode == EmployeeCode && s.StoreID == StoreID && s.IsActive == true);
        }

        public List<UserStoresDTO> getUserStores(string EmployeeCode, int ShowAll)
        {
            return new GRNStockRepositories<UserStoresDTO>().FindUsingSP("getInventoryUserStores @EmployeeID, @ShowAll",
                new SqlParameter("@EmployeeID", EmployeeCode), new SqlParameter("@ShowAll", ShowAll));
        }

        public List<GRNStatusReportNPDTO> getGRNStatusReportNP(string SupplierCode, string DateFrom, string DateTo)
        {
            return new GRNStockRepositories<GRNStatusReportNPDTO>().FindUsingSP("getGRNStatusReportNP @SupplierCode, @DateFrom, @DateTo",
               new SqlParameter("@SupplierCode", SupplierCode), new SqlParameter("@DateFrom", DateFrom), new SqlParameter("@DateTo", DateTo));
        }

        public List<PurchaseOrderGRNsNPDTO> getPurchaseOrderGRNList(string POCode, int POID)
        {
            return new GRNStockRepositories<PurchaseOrderGRNsNPDTO>().FindUsingSP("getPurchaseOrderGRNsNP @POCode, @POID",
                new SqlParameter("@POCode", POCode), new SqlParameter("@POID", POID));
        }
    }
}