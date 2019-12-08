using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.DTO.Inventory.Material;
using WebERPAPI.DTO.Inventory.Requisitions;
using WebERPAPI.DTO.Product;
using WebERPAPI.Data.Models.MIS;
using WebERPAPI.Data.Models.PROCESSERVER;
using WebERPAPI.Data.Repository.Depo;
using WebERPAPI.Data.Repository.Inventory.Materials;
using WebERPAPI.Data.Repository.Product;
using WebERPAPI.Data.Repository.Sales;

namespace WebERPAPI.Data.Repository.Inventory
{
    public class MaterialRepositories
    {
        public Exception error = new Exception();

        public Material getMaterialDetails(string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;
                    return db.Materials.Where(m => m.MaterialCode == MaterialCode).FirstOrDefault();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<MaterialPurchaseHistory> getMaterialPurchaseHistory(string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var materialCode = new SqlParameter("@MaterialCode", MaterialCode);
                    return db.Database.SqlQuery<MaterialPurchaseHistory>("getMaterialPurchaseHistory @MaterialCode", materialCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<MaterialRequisitionQuantity> getMaterialRequisitionQuantity(string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var materialCode = new SqlParameter("@MaterialCode", MaterialCode);
                    return db.Database.SqlQuery<MaterialRequisitionQuantity>("getMaterialRequisitionQuantity @MaterialCode", materialCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<MaterialRequisitionPending> getMaterialRequisitionPending(string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var materialCode = new SqlParameter("@MaterialCode", MaterialCode);
                    return db.Database.SqlQuery<MaterialRequisitionPending>("getMaterialRequisitionPending @MaterialCode", materialCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<MaterialPurchaseOrderQuantity> getMaterialPurchaseOrderQuantity(string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var materialCode = new SqlParameter("@MaterialCode", MaterialCode);
                    return db.Database.SqlQuery<MaterialPurchaseOrderQuantity>("getMaterialPurchaseOrderQuantity @MaterialCode", materialCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<SupplierPurchaseHistory> getMaterialSupplierPurchaseHistory(string SupplierID)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var supplierID = new SqlParameter("@SupplierID", SupplierID);
                    return db.Database.SqlQuery<SupplierPurchaseHistory>("getSupplierPurchaseHistory @SupplierID", supplierID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ProductMaterialStock> getProductMaterialStock(string MaterialCode)
        {
            try
            {
                var materialCode = new SqlParameter("@MaterialCode", MaterialCode);
                using (Models.MIS.MISEntities db = new Models.MIS.MISEntities())
                {
                    return db.Database.SqlQuery<ProductMaterialStock>("getProductMaterialStock @MaterialCode", materialCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<MaterialShortageReport> getProductMaterialShortageReport(int ProductID)
        {
            try
            {
                using (Models.MIS.MISEntities db = new Models.MIS.MISEntities())
                {
                    var productID = new SqlParameter("@ProductID", ProductID);
                    return db.Database.SqlQuery<MaterialShortageReport>("getProductMaterialList @ProductID", productID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<MaterialCategories> getMaterialCategoriesList()
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.Database.SqlQuery<MaterialCategories>("getMaterialCategories").ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<MaterialTypes> getMaterialTypes()
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.Database.SqlQuery<MaterialTypes>("getMaterialTypes").ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<MaterialGRNDetails> getMaterialGRNDetailsList(string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var materialCode = new SqlParameter("@MaterialCode", MaterialCode);
                    return db.Database.SqlQuery<MaterialGRNDetails>("getMaterialGRNDetails @MaterialCode", materialCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<MaterialList> getMaterialList(string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var materialCode = new SqlParameter("@MaterialCode", MaterialCode);
                    return db.Database.SqlQuery<MaterialList>("getMaterialList @MaterialCode", materialCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ProductionScheduleIgnoredMaterial> getIgnoredMaterialList()
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.ProductionScheduleIgnoredMaterials.ToList<ProductionScheduleIgnoredMaterial>();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<MaterialFreeStock> getMaterialFreeStock(string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var materialcode = new SqlParameter("@MaterialCode", MaterialCode);
                    return db.Database.SqlQuery<MaterialFreeStock>("getMaterialFreeStock @MaterialCode", materialcode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<MaterialQuarantineQuantity> getMaterialQuarantineQuantity(string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var materialcode = new SqlParameter("@MaterialCode", MaterialCode);
                    return db.Database.SqlQuery<MaterialQuarantineQuantity>("getMaterialQuarantineQuantity @MaterialCode", materialcode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<MaterialBookingQuantity> getMaterialBookingQuantity(string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var materialcode = new SqlParameter("@MaterialCode", MaterialCode);
                    return db.Database.SqlQuery<MaterialBookingQuantity>("getMaterialBookingQuantity @MaterialCode", materialcode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public int getMaterialMaximumBatchQualifyQuantity(string MaterialCode, decimal FreeStock, decimal bookingQuantity, decimal QuarantineQuantity, out decimal BatchRequireQuantity)
        {
            try
            {
                BatchRequireQuantity = 0;

                int qualifyQuantity = 1;
                ProductRepositories pRepo = new ProductRepositories();
                var products = pRepo.getMaterialInBatchProductList(MaterialCode);
                decimal singleBatchRequiredQuantity = 0;
                int nearQualify = 0;

                foreach (var product in products)
                {
                    singleBatchRequiredQuantity += product.StandardQuantity.GetValueOrDefault();
                }

                BatchRequireQuantity = singleBatchRequiredQuantity;
                FreeStock = (FreeStock + QuarantineQuantity) - bookingQuantity;
                if (FreeStock <= 0) return 0;

                for (int x = 1; x < 20; x++)
                {
                    BatchRequireQuantity = singleBatchRequiredQuantity * x;

                    if (BatchRequireQuantity <= 0) return 99999;

                    if (x == 1 && BatchRequireQuantity > 0)
                    {
                        nearQualify = (int)(FreeStock / BatchRequireQuantity);
                        if (nearQualify > 0) return nearQualify;
                    }

                    if (FreeStock < BatchRequireQuantity)
                    {
                        qualifyQuantity--;
                        return qualifyQuantity;
                    }
                    else qualifyQuantity = x;
                }

                return qualifyQuantity;
            }
            catch
            {
                BatchRequireQuantity = 0;
                return 0;
            }
        }

        public int getMaterialMaximumBatchQualifyQuantity(List<MaterialInBatchProductList> Products, decimal FreeStock, decimal bookingQuantity, decimal QuarantineQuantity, out decimal BatchRequireQuantity)
        {
            try
            {
                BatchRequireQuantity = 0;

                int qualifyQuantity = 1;
                decimal singleBatchRequiredQuantity = 0;
                int nearQualify = 0;

                foreach (var product in Products)
                {
                    singleBatchRequiredQuantity += product.StandardQuantity.GetValueOrDefault();
                }

                BatchRequireQuantity = singleBatchRequiredQuantity;
                FreeStock = (FreeStock + QuarantineQuantity) - bookingQuantity;
                if (FreeStock <= 0) return 0;

                for (int x = 1; x < 20; x++)
                {
                    BatchRequireQuantity = singleBatchRequiredQuantity * x;

                    if (BatchRequireQuantity <= 0) return 999;

                    if (x == 1 && BatchRequireQuantity > 0)
                    {
                        nearQualify = (int)(FreeStock / BatchRequireQuantity);
                        if (nearQualify > 0) return nearQualify;
                    }

                    if (FreeStock < BatchRequireQuantity)
                    {
                        qualifyQuantity--;
                        return qualifyQuantity;
                    }
                    else qualifyQuantity = x;
                }

                return qualifyQuantity;
            }
            catch
            {
                BatchRequireQuantity = 0;
                return 0;
            }
        }

        public Material_Profile getMaterialProfile(string MaterialCode)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    return db.Material_Profile.Where(m => m.MaterialCode == MaterialCode).FirstOrDefault();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<Material_Profile> getMaterialProfileList()
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    return db.Material_Profile.ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean saveIntermediateMaterial(int ProductionLocationID, string MaterialFrom, string MaterialTo)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    IntermediateMaterialConversion imaterial = new IntermediateMaterialConversion();

                    imaterial.ProductionLocationID = ProductionLocationID;
                    imaterial.MaterialCodeFrom = MaterialFrom;
                    imaterial.MaterialCodeTo = MaterialTo;
                    imaterial.IsActive = true;
                    imaterial.CreatedOn = DateTime.Now;

                    db.IntermediateMaterialConversions.Add(imaterial);
                    db.SaveChanges();
                }
                return true;
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public List<IntermaterialMaterialConversion> getIntermaterialMaterialConversion()
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.Database.SqlQuery<IntermaterialMaterialConversion>("getIntermaterialMaterialConversion").ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean deleteIntermaterialMaterialConversion(int ID)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    db.IntermediateMaterialConversions.Remove(db.IntermediateMaterialConversions.Where(m => m.ID == ID).FirstOrDefault());
                    db.SaveChanges();
                }
                return true;
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public List<MaterialUpcomingExpiry> getMaterialUpcomingExpiry(string DateFrom, string DateTo)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var dateFrom = new SqlParameter("@DateFrom", DateFrom);
                    var dateTo = new SqlParameter("@DateTo", DateTo);

                    return db.Database.SqlQuery<MaterialUpcomingExpiry>("getMaterialUpcomingExpiry @DateFrom, @DateTo", dateFrom, dateTo).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<MaterialFloorStock> getMaterialProductionFloorStock(string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var materialcode = new SqlParameter("@MaterialCode", MaterialCode);
                    return db.Database.SqlQuery<MaterialFloorStock>("getMaterialFloorStock @MaterialCode", materialcode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<MaterialFloorStockDetails> getMaterialFloorStockDetails(string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var materialCode = new SqlParameter("@MaterialCode", MaterialCode);
                    return db.Database.SqlQuery<MaterialFloorStockDetails>("getMaterialFloorStockDetails @MaterialCode", materialCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<IntermediateMaterialConversion> getIntermediateMaterials()
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    return db.IntermediateMaterialConversions.ToList<IntermediateMaterialConversion>();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<MaterialIntermediateStock> getMaterialIntermediateStock(string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var materialcode = new SqlParameter("@MaterialCode", MaterialCode);
                    return db.Database.SqlQuery<MaterialIntermediateStock>("getMaterialIntermediateStock @MaterialCode", materialcode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<MaterialPurchaseEvents> getMaterialPurchaseEvents(string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var materialCode = new SqlParameter("@MaterialCode", MaterialCode);
                    return db.Database.SqlQuery<MaterialPurchaseEvents>("getMaterialPurchaseEvents @MaterialCode", materialCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean updateMaterial(Material material)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    Material mat = db.Materials.Where(m => m.MaterialCode == material.MaterialCode).FirstOrDefault();

                    if (mat != null)
                    {
                        mat.MaterialGrade = material.MaterialGrade;
                        mat.MOQ = material.MOQ;
                        mat.MSL = material.MSL;
                        mat.Source = material.Source;
                        mat.ShortSpec = material.ShortSpec;
                        mat.DateUpdated = DateTime.Now;
                        mat.Updatedby = material.Updatedby;

                        db.SaveChanges();
                        return true;
                    }
                    return false;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public List<MaterialVersion> getMaterialVersion(string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var materialcode = new SqlParameter("@MaterialCode", MaterialCode);
                    return db.Database.SqlQuery<MaterialVersion>("getMaterialVersion @MaterialCode", materialcode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<MaterialRequisitions> getMaterialRequisitions(string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var materialCode = new SqlParameter("@MaterialCode", MaterialCode);
                    return db.Database.SqlQuery<MaterialRequisitions>("getMaterialRequisitions @MaterialCode", materialCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<MaterialSupplierDetails> getMaterialSupplierDetails(string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var materialCode = new SqlParameter("@MaterialCode", MaterialCode);
                    return db.Database.SqlQuery<MaterialSupplierDetails>("getMaterialSupplierDetails @MaterialCode", materialCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public object getMaterialLatestEvents()
        {
            try
            {
                DateTime oneWeekBefore = DateTime.Now.AddDays(-7);

                using (InventoryEntities db = new InventoryEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    var PurchaseOrder = (
                           from po in db.POMasters
                           join pd in db.PODetails on po.POID equals pd.POID
                           //join prd in db.POReqDetails on new { req = pd.RequisitionID, mat = pd.MaterialCode } equals new { req = prd.RequisitionID, mat = prd.MaterialCode }
                           join m in db.Materials on pd.MaterialCode equals m.MaterialCode
                           where po.DateAdded > oneWeekBefore
                           orderby po.DateAdded descending
                           select new { po.POID, m.MaterialName, m.MaterialCode, pd.Qty, po.DateAdded, pd.RequisitionID }
                       ).ToList();

                    var LetterOfCredit = (
                           from lc in db.LCs
                           join ld in db.LCDetails on lc.LCID equals ld.LCID
                           //join prd in db.POReqDetails on new { req = pd.RequisitionID, mat = pd.MaterialCode } equals new { req = prd.RequisitionID, mat = prd.MaterialCode }
                           join m in db.Materials on ld.MaterialCode equals m.MaterialCode
                           where lc.DateAdded > oneWeekBefore
                           orderby lc.DateAdded descending
                           select new { lc.LCID, m.MaterialName, m.MaterialCode, ld.Qty, lc.DateAdded, ld.RequisitionID }
                       ).ToList();

                    var GRN = (
                            from g in db.GRNMasters
                            join gd in db.GRNDetails on g.GRNID equals gd.GRNID
                            join m in db.Materials on gd.MaterialCode equals m.MaterialCode
                            where g.DateAdded > oneWeekBefore
                            orderby g.DateAdded descending
                            select new { g.GRNID, m.MaterialName, gd.MaterialCode, gd.ReceiveQty, g.GRNDate, g.POID, g.LCID }
                        ).ToList();

                    return new { PurchaseOrder, LetterOfCredit, GRN };
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<MaterialApprovedSources> getMaterialApprovedSources(string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var materialCode = new SqlParameter("@MaterialCode", MaterialCode);
                    return db.Database.SqlQuery<MaterialApprovedSources>("getMaterialApprovedSources @MaterialCode", materialCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public object getMaterialShortProfile(string MaterialCode)
        {
            try
            {
                DateTime dateFrom = DateTime.Now.AddMonths(-6);

                using (InventoryEntities db = new InventoryEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    var Material = (from m in db.Materials
                                    where m.MaterialCode == MaterialCode
                                    select new { MaterialCode = m.MaterialCode, MaterialName = m.MaterialName, Source = m.Source, m.MaterialGrade }).FirstOrDefault();

                    if (Material == null) return null;

                    var Requisition = (from pr in db.POReqs
                                       join prd in db.POReqDetails on pr.RequisitionID equals prd.RequisitionID
                                       join m in db.Materials on prd.MaterialCode equals m.MaterialCode
                                       where prd.MaterialCode == MaterialCode && pr.DateAdded >= dateFrom
                                       orderby pr.DateAdded descending
                                       select new { pr.RequisitionID, m.MaterialName, Quantity = prd.Qty, prd.VersionNo, prd.ModeOfShipment, Date = pr.DateAdded }).Take(10).ToList();

                    var CS = (from cs in db.Comparative_Study
                              join cd in db.Comparative_Study_Details on cs.ID equals cd.CSID
                              join m in db.Materials on cd.MaterialCode equals m.MaterialCode
                              join prd in db.POReqDetails on new { req = cd.RequisitionCode, mat = cd.MaterialCode } equals new { req = prd.RequisitionID, mat = prd.MaterialCode }
                              where cd.MaterialCode == MaterialCode && cs.CreatedOn >= dateFrom
                              orderby cs.CreatedOn descending
                              select new { cs.CSCode, m.MaterialName, cd.Quantity, Rate = cd.Price, Date = cs.CreatedOn, RequisitionCode = prd.RequisitionID }).Take(10).ToList();

                    var PurchaseOrders = (from po in db.POMasters
                                          join pd in db.PODetails on po.POID equals pd.POID
                                          join prd in db.POReqDetails on new { req = pd.RequisitionID, mat = pd.MaterialCode } equals new { req = prd.RequisitionID, mat = prd.MaterialCode }
                                          join m in db.Materials on pd.MaterialCode equals m.MaterialCode
                                          where pd.MaterialCode == MaterialCode && po.DateAdded >= dateFrom
                                          orderby po.DateAdded descending
                                          select new { po.POID, m.MaterialName, Quantity = pd.Qty, pd.Rate, Date = po.DateAdded, RequisitionCode = prd.RequisitionID }).Take(15).ToList();

                    var LC = (from lc in db.LCs
                              join ld in db.LCDetails on lc.LCID equals ld.LCID
                              join prd in db.POReqDetails on new { req = ld.RequisitionID, mat = ld.MaterialCode } equals new { req = prd.RequisitionID, mat = prd.MaterialCode }
                              join m in db.Materials on ld.MaterialCode equals m.MaterialCode
                              where ld.MaterialCode == MaterialCode && lc.DateAdded >= dateFrom
                              orderby lc.DateAdded descending
                              select new { ld.LCID, m.MaterialName, Quantity = ld.Qty, ld.Rate, Date = lc.DateAdded, RequisitionCode = prd.RequisitionID }).Take(15).ToList();

                    var GRN = (from g in db.GRNMasters
                               join gd in db.GRNDetails on g.GRNID equals gd.GRNID
                               join m in db.Materials on gd.MaterialCode equals m.MaterialCode
                               where gd.MaterialCode == MaterialCode && g.DateAdded >= dateFrom
                               orderby g.DateAdded descending
                               select new { g.GRNID, m.MaterialName, Quantity = gd.ReceiveQty, POID = g.POID, LCID = g.LCID, Date = g.DateAdded }).Take(15).ToList();

                    return new { Material, Requisition, CS, PurchaseOrders, LC, GRN };
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<Material> getMaterialBySearch(string SearchText)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    return (from m in db.Materials
                            where m.MaterialName.Contains(SearchText)
                            select m).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public object getMaterialShortProfileBySearch(SearchTag sTag, string SearchText)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    var Materials = (from m in db.Materials
                                     where m.MaterialName.Contains(SearchText) || m.MaterialCode.Contains(SearchText)
                                     select m).Take(10).ToList();

                    var ProfileData = getMaterialShortProfile(Materials[0].MaterialCode);
                    return new { sTag, Materials, ProfileData };
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<MaterialImportPurchaseHistory> getMaterialImportPurchaseHistory(string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var materialCode = new SqlParameter("@MaterialCode", MaterialCode);
                    return db.Database.SqlQuery<MaterialImportPurchaseHistory>("getMaterialImportPurchaseHistory @MaterialCode", materialCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public string getFinishGoodBrands(string MaterialCode)
        {
            try
            {
                string finishGoodBrands = "";

                using (InventoryEntities db = new InventoryEntities())
                {
                    List<MaterialProductList> products = getMaterialProductList(MaterialCode);

                    foreach (MaterialProductList p in products)
                    {
                        if (!string.IsNullOrEmpty(p.Brand) && finishGoodBrands.IndexOf(p.Brand) == -1) finishGoodBrands += p.Brand + ", ";
                    }
                }

                return Library.TextConvert.removeLastComma(finishGoodBrands);
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<MaterialProductList> getMaterialProductList(string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var materialCode = new SqlParameter("@MaterialCode", MaterialCode);
                    return db.Database.SqlQuery<MaterialProductList>("getMaterialProductList @MaterialCode", materialCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<MaterialWorksheet> getMaterialWorksheet()
        {
            try
            {
                ProductionPlanningRepositories repo = new ProductionPlanningRepositories();
                RequisitionRepositories rRepo = new RequisitionRepositories();
                ProductRepositories pRepo = new ProductRepositories();

                List<MaterialWorksheet> report = new List<MaterialWorksheet>();

                var materialFreeStock = getMaterialFreeStock("0");
                var materialProductionFloorStock = getMaterialProductionFloorStock("0");

                var requisitionQuantity = getMaterialRequisitionPending("0");
                var purchaseOrderQuantity = getMaterialPurchaseOrderQuantity("0");
                var bookingQuantity = pRepo.getProductMaterialBookingQuantity(0);
                var quarantineQuantity = getMaterialQuarantineQuantity("0");

                var materials = getMaterialList("0");

                DateTime reportMonth = DateTime.Now;

                foreach (var material in materials)
                {
                    MaterialWorksheet rpt = new MaterialWorksheet();

                    rpt.MaterialCode = material.MaterialCode;
                    rpt.MaterialName = material.MaterialName;

                    rpt.UOM = material.UOM;
                    rpt.MaterialType = material.ProductTypeName;
                    rpt.MaterialCategory = material.CategoryName;
                    rpt.ProductPriorityCode = material.ProductPriorityCode;

                    rpt.OneBatchRequiredQuantity = material.OneBatchRequiredQuantity;

                    rpt.MOQ = material.MOQ;
                    rpt.SourceType = material.SourceType;
                    rpt.LeadTime = material.LeadTime;
                    rpt.IsIntermediateMaterial = false;

                    if (material.MaterialCode == "PS-IS-009")
                    {
                    }

                    // Current Free Stock
                    var currentFreeStock = materialFreeStock.Where(m => m.MaterialCode == material.MaterialCode).FirstOrDefault();
                    if (currentFreeStock != null) rpt.CurrentFreeStock = currentFreeStock.FreeStockQuantity;

                    // Free Stock
                    var freeStock = materialFreeStock.Where(m => m.MaterialCode == material.MaterialCode).FirstOrDefault();
                    if (freeStock != null) rpt.FreeStock = freeStock.FreeStockQuantity;

                    // Requisition Quantity
                    var requistion = requisitionQuantity.Where(m => m.MaterialCode == rpt.MaterialCode).FirstOrDefault();
                    if (requistion != null)
                    {
                        rpt.RequisitionQuantity = requistion.Quantity;
                        rpt.RequisitionDate = requistion.RequisitionDate;
                    }

                    // Purchase Order Quantity
                    var poQuantity = purchaseOrderQuantity.Where(m => m.MaterialCode == rpt.MaterialCode).FirstOrDefault();
                    if (poQuantity != null) rpt.POQuantity = poQuantity.POQuantity;

                    // Booking Quantity
                    var booking = bookingQuantity.Where(m => m.MaterialCode == rpt.MaterialCode).FirstOrDefault();
                    if (booking != null) rpt.BookingQuantity = booking.BookingQty;

                    //// Quarantine Quantity
                    var quarantine = quarantineQuantity.Where(m => m.MaterialCode == rpt.MaterialCode).FirstOrDefault();
                    if (quarantine != null) rpt.QuarantineQuantity = quarantine.QuarantineQty;

                    report.Add(rpt);
                }

                return report;
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public object getMaterialWorksheetProduct(string MaterialCode)
        {
            try
            {
                List<MaterialProductList> products = getMaterialProductList(MaterialCode);
                ProductSalesRepositories pRepo = new ProductSalesRepositories();
                ProductRepositories productRepo = new ProductRepositories();
                DepotLocationRepositories dRepo = new DepotLocationRepositories();
                DepotSalesClosingRepositories dsRepo = new DepotSalesClosingRepositories();

                var batchProgressData = productRepo.getProductBatchInProgress("0");

                var LastThreeMonthSales = pRepo.getProductLastThreeMonthSales("0");
                // Forecast Quantity
                var productForecastQty = productRepo.getProductMonthForecastQuantity(DateTime.Now, DateTime.Now.AddMonths(3));
                var cwhData = dsRepo.getDepotSalesClosingCWHProducts();
                var transitStock = dsRepo.getDepotTransitQuantity("");

                var depots = dRepo.getDepotLocations();
                depots.Add(new WebERPAPI.Data.Models.PROCESSERVER.Location { LocationID = "0", LocationName = "CWH" });
                Nullable<decimal> productTotalClosing = 0;

                // Loading last data
                List<DepotSalesClosingProduct> lastData = new List<DepotSalesClosingProduct>();
                foreach (var depot in depots)
                {
                    List<DepotSalesClosingProduct> depoData = dsRepo.getDepotSalesClosingProducts(depot.LocationID);
                    lastData.AddRange(depoData);
                }

                List<MaterialWorksheetProduct> report = new List<MaterialWorksheetProduct>();
                DateTime reportMonth = DateTime.Now;
                DateTime forecastDate = DateTime.Now;

                Decimal TotalStock = 0;

                foreach (MaterialProductList product in products)
                {
                    MaterialWorksheetProduct rpt = new MaterialWorksheetProduct();

                    rpt.ProductID = product.ID.GetValueOrDefault();
                    rpt.ProductCode = product.ProductID;
                    rpt.ProductName = product.ProductName;
                    rpt.PackSize = product.PackSize;
                    rpt.BatchSize = product.BatchSize;
                    rpt.ProductPriorityCode = product.ProductPriorityCode;

                    rpt.StandardQuantity = product.StandardQuantity;
                    rpt.OutputQuantity = product.OutputQuantity;

                    var sales = LastThreeMonthSales.Where(p => p.ProductCode == product.ProductID).FirstOrDefault();

                    if (sales != null)
                    {
                        rpt.Month1Quantity = sales.Month1Quantity;
                        rpt.Month2Quantity = sales.Month2Quantity;
                        rpt.Month3Quantity = sales.Month3Quantity;
                        rpt.AVGQuantity = sales.AVGQuantity;
                    }

                    if (product.ID.GetValueOrDefault() == 168)
                    {
                    }

                    TotalStock = 0;

                    var qty = lastData.Where(d => d.ProductID == product.ProductID && d.DepotID != "0").Sum(d => d.TotalClosing);
                    if (qty != null) TotalStock = qty.GetValueOrDefault();

                    // CWH
                    var CWHQty = cwhData.Where(d => d.ProductID == product.ProductID).FirstOrDefault();
                    if (CWHQty != null) TotalStock += CWHQty.ClosingQty.GetValueOrDefault();

                    // TRANSIT
                    var transitQty = transitStock.Where(d => d.ProductCode == product.ProductID).Sum(d => d.TransitQty).Value;
                    if (transitQty != null) TotalStock += transitQty;

                    rpt.ProductTotalStock = TotalStock;

                    var batch = batchProgressData.Where(b => b.ProductCode == product.ProductID).FirstOrDefault();
                    if (batch != null)
                    {
                        rpt.TotalBatchInProgress = batch.NoofBatchInProcess;
                        //rpt.TotalBatchOutputInProgress = batch.BatchOutputInProcess;
                        rpt.TotalBatchInRelease = batch.BatchInRelease;
                        //rpt.TotalBatchOutputInRelease = batch.BatchInReleaseOutput;
                    }

                    forecastDate = DateTime.Now;

                    //MONTH = 1
                    var fq = productForecastQty.Where(f => f.ProductID == product.ID && f.MonthNo == forecastDate.Month).FirstOrDefault();
                    if (fq != null) rpt.ForecastMonth1 = fq.CommercialQuantity;

                    //MONTH = 2
                    forecastDate = forecastDate.AddMonths(1);
                    fq = productForecastQty.Where(f => f.ProductID == product.ID && f.MonthNo == forecastDate.Month).FirstOrDefault();
                    if (fq != null) rpt.ForecastMonth2 = fq.CommercialQuantity;

                    //MONTH = 3
                    forecastDate = forecastDate.AddMonths(1);
                    fq = productForecastQty.Where(f => f.ProductID == product.ID && f.MonthNo == forecastDate.Month).FirstOrDefault();
                    if (fq != null) rpt.ForecastMonth3 = fq.CommercialQuantity;

                    report.Add(rpt);
                }

                return report;
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<ProductMaterialPendingPOOrLCQuantity> getProductMaterialPendingPOOrLCQuantity(int ProductID)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var productID = new SqlParameter("@ProductID", ProductID);
                    return db.Database.SqlQuery<ProductMaterialPendingPOOrLCQuantity>("getProductMaterialPendingPOOrLCQuantity @ProductID", productID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public object getMaterialRequisitionQuantityStatus(string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    SqlParameter materialCode = new SqlParameter("@MaterialCode", MaterialCode);
                    SqlParameter reportTypeID = new SqlParameter("@ReportTypeID", "0");

                    var Requisition = db.Database.SqlQuery<MaterialRequisitionQuantityStatus>("getMaterialRequisitionQuantityStatus @MaterialCode, @ReportTypeID", materialCode, reportTypeID).ToList();

                    SqlParameter materialCode2 = new SqlParameter("@MaterialCode", MaterialCode);
                    SqlParameter reportTypeID2 = new SqlParameter("@ReportTypeID", "1");
                    var PurchaseOrder = db.Database.SqlQuery<MaterialRequisitionQuantityStatusPO>("getMaterialRequisitionQuantityStatus @MaterialCode, @ReportTypeID", materialCode2, reportTypeID2).ToList();

                    SqlParameter materialCode3 = new SqlParameter("@MaterialCode", MaterialCode);
                    SqlParameter reportTypeID3 = new SqlParameter("@ReportTypeID", "2");
                    var PurchaseOrderRemaining = db.Database.SqlQuery<MaterialRequisitionQuantityStatusPORemaining>("getMaterialRequisitionQuantityStatus @MaterialCode, @ReportTypeID", materialCode3, reportTypeID3).ToList();

                    var GRNHistory = getMaterialGRNRequisition(MaterialCode);

                    return new { Requisition, PurchaseOrder, PurchaseOrderRemaining, GRNHistory };
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<MaterialGRNRequisition> getMaterialGRNRequisition(string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var materialCode = new SqlParameter("@MaterialCode", MaterialCode);
                    return db.Database.SqlQuery<MaterialGRNRequisition>("getMaterialGRNRequisition @MaterialCode", materialCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<MaterialRetestQuantity> getMaterialRetestQuantity(string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var materialCode = new SqlParameter("@MaterialCode", MaterialCode);
                    return db.Database.SqlQuery<MaterialRetestQuantity>("getMaterialRetestQuantity @MaterialCode", materialCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<MaterialRetestQuantityDetails> getMaterialRetestQuantityDetails(string MaterialCode)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var materialCode = new SqlParameter("@MaterialCode", MaterialCode);
                    return db.Database.SqlQuery<MaterialRetestQuantityDetails>("getMaterialRetestQuantityDetails @MaterialCode", materialCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }
    }
}