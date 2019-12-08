using System.Collections.Generic;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.DTO.Product;
using WebERPAPI.Data.Models.MIS;
using WebERPAPI.Data.Models.PROCESSERVER;

namespace WebERPAPI.Data.Repository.Inventory
{
    public interface IMaterialRepositories
    {
        bool deleteIntermaterialMaterialConversion(int ID);

        List<ProductionScheduleIgnoredMaterial> getIgnoredMaterialList();

        List<IntermaterialMaterialConversion> getIntermaterialMaterialConversion();

        List<MaterialBookingQuantity> getMaterialBookingQuantity(string MaterialCode);

        List<MaterialCategories> getMaterialCategoriesList();

        Material getMaterialDetails(string MaterialCode);

        List<MaterialFreeStock> getMaterialFreeStock(string MaterialCode);

        List<MaterialGRNDetails> getMaterialGRNDetailsList(string MaterialCode);

        List<MaterialList> getMaterialList(string MaterialCode);

        int getMaterialMaximumBatchQualifyQuantity(List<MaterialInBatchProductList> Products, decimal FreeStock, decimal bookingQuantity, decimal QuarantineQuantity, out decimal BatchRequireQuantity);

        int getMaterialMaximumBatchQualifyQuantity(string MaterialCode, decimal FreeStock, decimal bookingQuantity, decimal QuarantineQuantity, out decimal BatchRequireQuantity);

        Material_Profile getMaterialProfile(string MaterialCode);

        List<Material_Profile> getMaterialProfileList();

        List<MaterialPurchaseHistory> getMaterialPurchaseHistory(string MaterialCode);

        List<MaterialPurchaseOrderQuantity> getMaterialPurchaseOrderQuantity(string MaterialCode);

        List<MaterialQuarantineQuantity> getMaterialQuarantineQuantity(string MaterialCode);

        List<MaterialRequisitionQuantity> getMaterialRequisitionQuantity(string MaterialCode);

        List<SupplierPurchaseHistory> getMaterialSupplierPurchaseHistory(string SupplierID);

        List<MaterialTypes> getMaterialTypes();

        List<MaterialShortageReport> getProductMaterialShortageReport(int ProductID);

        List<ProductMaterialStock> getProductMaterialStock(string MaterialCode);

        bool saveIntermediateMaterial(int ProductionLocationID, string MaterialFrom, string MaterialTo);
    }
}