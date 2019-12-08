using LabaidMIS.Classes;
using LabaidMIS.Classes.Inventory;
using LabaidMIS.Classes.Product;
using LabaidMIS.Classes.SalesAnalysis;
using LabaidMIS.Data.Models.MIS;
using LabaidMIS.Data.Models.PROCESSERVER;
using System.Collections.Generic;

namespace LabaidMIS.Data.Repository.Product
{
    public interface IProductRepositories
    {
        List<BrandProducts> getBrandProducts(string BrandId, bool IncludeSample);

        List<MaterialInBatchProductList> getMaterialInBatchProductList(string MaterialCode);

        List<MaterialProduct> getMaterialProductList(string MaterialCode);

        List<ProductForecastQuantityLast3Months> getProduct3MonthsForecastQuantity(string BrandId);

        List<Classes.Product.ProductSalesQuantity> getProduct3MonthsSalesQuantity(string BrandId);

        List<ProductActiveMaterial> getProductAllActiveMaterial();

        List<ProductBatchInProgress> getProductBatchInProgress(string ProductCode);

        List<ProductBatchDetails> getProductBatchInProgressDetails(int ProductID, int BatchStatus);

        List<BOMMaster> getProductBOMDetails();

        List<DepotSalesClosingProduct> getProductDepotSalesClosing(string ProductID);

        List<Product_Forecast_Quantity> getProductForecastQuantity(int YearNo, int MonthNo);

        List<Product_Forecast_Sample_Quantity> getProductForecastSampleQuantity(int YearNo, int MonthNo);

        List<ProductGrowthAverage> getProductGrowthAverage(string ProductID);

        List<ProductMapping> getProductMapping(string ProductID);

        List<ProductMaterialBookingDetails> getProductMaterialBatchDetailsForInProgress(int ProductID, string MaterialCode);

        List<ProductMaterialBookingDetails> getProductMaterialBookingDetails(int ProductID, string MaterialCode);

        List<ProductMaterialBookingQuantity> getProductMaterialBookingQuantity(int ProductID);

        List<ProductMaterialClosingQuantity> getProductMaterialClosingQuantity(int ProductID);

        List<ProductMaterial> getProductMaterialDetails(int ProductID);

        List<ProductMaterialList> getProductMaterialList(int ProductID);

        List<ProductMaterialQuarantineDetails> getProductMaterialQuarantineDetails(int ProductID, string MaterialCode);

        List<ProductMaterialQuarantineQuantity> getProductMaterialQuarantineQuantity(int ProductID);

        List<ProductMaterialRequisitionDetails> getProductMaterialRequisitionDetails(string MaterialCode);

        List<ProductMaterialRequisitionQuantity> getProductMaterialRequisitionQuantity(int ProductID);

        //List<ProductMaterialReTestQuantity> getProductMaterialReTestQuantity(int ProductID);
        List<Product_Forecast_Quantity> getProductNMonthForecastQuantity(int TotalMonth);

        List<Product_Forecast_Sample_Quantity> getProductNMonthForecastSampleQuantity(int TotalMonth);

        List<ProductPriority> getProductPriorities();

        List<ProductSampleList> getProductSampleList(string ProductID);

        List<ProductSampleStock> getProductSampleStockList();

        List<ProductSampleStockReport> getProductSampleStockReport();

        List<ProductBatchCreationDetails> getProductScheduledBatchDetails(string ProductID, string ScheduleCode);

        List<TopSellingProducts> getTopSellingProducts(int OrderbyQuantity);
    }
}