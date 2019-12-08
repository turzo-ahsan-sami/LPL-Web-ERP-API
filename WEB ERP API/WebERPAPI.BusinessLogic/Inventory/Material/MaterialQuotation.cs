using System.Collections.Generic;
using WebERPAPI.DTO.Inventory.Material;
using WebERPAPI.Data;
using WebERPAPI.Data.Repository.Inventory;

namespace WebERPAPI.BusinessLogic.Inventory.Material
{
    public class MaterialQuotation : LogRepositories
    {
        private RequisitionRepositories repo = new RequisitionRepositories();

        public List<MaterialQuotations> getMaterialQuotations(string MaterialCode)
        {
            return repo.getMaterialQuotations(MaterialCode);
        }
    }
}