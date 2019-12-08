using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using WebERPAPI.DTO.Inventory.Material.BlockList;
using WebERPAPI.Data.Models.PROCESSERVER;

namespace WebERPAPI.Data.Repository.Inventory.Materials
{
    public class BlockListRepositories : LogRepositories
    {
        public List<BlockListMaterialStatus> getBlockListMaterialStatus(string DateFrom)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var dateFrom = new SqlParameter("@DateFrom", DateFrom);
                    return db.Database.SqlQuery<BlockListMaterialStatus>("getBlockListMaterialStatus @DateFrom", dateFrom).ToList();
                }
            }
            catch (Exception ex)
            {
                setError(ex);
                return null;
            }
        }

        public List<BlockListMaterialStatusDetails> getBlockListMaterialStatusDetails(string MaterialCode, string DateFrom)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var materialCode = new SqlParameter("@MaterialCode", MaterialCode);
                    var dateFrom = new SqlParameter("@DateFrom", DateFrom);

                    return db.Database.SqlQuery<BlockListMaterialStatusDetails>("getBlockListMaterialStatusDetails @MaterialCode, @DateFrom", materialCode, dateFrom).ToList();
                }
            }
            catch (Exception ex)
            {
                setError(ex);
                return null;
            }
        }
    }
}