using System.Collections.Generic;
using WebERPAPI.DTO.Inventory.Material.BlockList;
using WebERPAPI.Data;
using WebERPAPI.Data.Repository.Inventory.Materials;

namespace WebERPAPI.BusinessLogic.Inventory.Material
{
    public class BlockList : LogRepositories
    {
        private BlockListRepositories repo = new BlockListRepositories();

        public List<BlockListMaterialStatus> getBlockListMaterialStatus(string DateFrom)
        {
            return repo.getBlockListMaterialStatus(DateFrom);
        }

        public List<BlockListMaterialStatusDetails> getBlockListMaterialStatusDetails(string MaterialCode, string DateFrom)
        {
            return repo.getBlockListMaterialStatusDetails(MaterialCode, DateFrom);
        }
    }
}