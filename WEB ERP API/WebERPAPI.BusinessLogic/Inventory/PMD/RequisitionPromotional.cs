using LabaidERP.Classes.Inventory.PMD;
using System;
using System.Collections.Generic;
using WebERPAPI.Classes;
using WebERPAPI.Classes.Inventory.PMD;
using WebERPAPI.Data.Models.PROCESSERVER;
using WebERPAPI.Data.Repository.Inventory;

namespace WebERPAPI.BusinessLogic.Inventory.PMD
{
    public class RequisitionPromotional
    {
        public Exception Error = new Exception();
        private RequisitionPromotionalRepositories repo = new RequisitionPromotionalRepositories();

        public List<Promo_Item_MainGroup> getPromotionalMainGroupItem()
        {
            return repo.getPromotionalMainGroupItem();
        }

        public List<Promo_Item_SubGroup> getPromotionalSubGroupItem(int MainGroupId)
        {
            return repo.getPromotionalSubGroupItem(MainGroupId);
        }

        public Promo_Item_MainGroup saveMainGroup(CommonDataEntryClass Data)
        {
            return repo.saveMainGroup(Data);
        }

        public Promo_Item_SubGroup saveSubGroup(CommonDataEntryClass Data)
        {
            return repo.saveSubGroup(Data);
        }

        public Promo_Item_MainGroup removeMainGroup(int ID, string EmployeeID)
        {
            return repo.removeMainGroup(ID, EmployeeID);
        }

        public Promo_Item_SubGroup removeSubGroup(int ID, string EmployeeID)
        {
            return repo.removeSubGroup(ID, EmployeeID);
        }

        public List<PromotionalItems> getPromotionalItemBySearch(int SubGroupID, string SearchText)
        {
            return repo.getPromotionalItemBySearch(SubGroupID, SearchText);
        }

        public PromoItem savePromotionalItem(PromotionalItemNew Data)
        {
            return repo.savePromotionalItem(Data);
        }
    }
}