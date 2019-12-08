using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using WebERPAPI.DTO;
using WebERPAPI.DTO.Inventory;
using WebERPAPI.DTO.Inventory.Material.Search;
using WebERPAPI.Data.Models.PROCESSERVER;
using WebERPAPI.Data.Repository.Inventory;
using WebERPAPI.Library;

namespace WebERPAPI.Data.Repository
{
    public class SearchRepositories
    {
        private RequisitionRepositories rRepo = new RequisitionRepositories();
        private SupplierRepositories sRepo = new SupplierRepositories();
        private MaterialRepositories mRepo = new MaterialRepositories();

        public Exception error = new Exception();

        public object getSearchResult(string EmployeeCode, string SearchText)
        {
            try
            {
                string SearchWord1 = "";
                string SearchWord2 = "";
                string SearchWord3 = "";

                SearchText = JSONSerialize.DecodeBase64(SearchText);

                //if (SearchText == "LC" || SearchText == "PO" || SearchText == "CS" || SearchText == "QUOTATION")
                //{
                //    return getLatestDataReport(SearchText);
                //}

                try
                {
                    string[] ST = SearchText.Split(' ');
                    int x = 0;
                    foreach (string s in ST)
                    {
                        if (!string.IsNullOrEmpty(s))
                        {
                            x++;
                            if (x == 1) SearchWord1 = s;
                            else if (x == 2) SearchWord2 = s;
                            else if (x == 3) SearchWord3 = s;
                        }
                    }
                }
                catch { }

                SearchTag sTag = new SearchTag();
                SingleValueString searchData = getSearchEntityName(EmployeeCode, SearchWord1, SearchWord2, SearchWord3);

                string searchTag = "";
                if (searchData != null && !string.IsNullOrEmpty(searchData.ReturnValue)) searchTag = searchData.ReturnValue;

                sTag.Tag = searchTag;
                sTag.Code = "";

                if (searchTag == "SUPPLIER")
                {
                    List<SupplierList> supplier = sRepo.getSupplierBySearch(SearchText);

                    if (supplier.Count() > 1) return supplier;
                    else return sRepo.getSupplierSupplyChainProfile(sTag);
                }
                else if (searchTag == "MATERIAL")
                {
                    return mRepo.getMaterialShortProfileBySearch(sTag, SearchText); ;
                }

                return rRepo.getRequisitionBySearch(SearchText);
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public SearchTag getSearchTag(string SearchText)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var tag = new SqlParameter("@SearchText", SearchText);
                    return db.Database.SqlQuery<SearchTag>("getSearchTag @SearchText", tag).FirstOrDefault();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public SingleValueString getSearchEntityName(string EmployeeID, string SearchWord1, string SearchWord2, string SearchWord3)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var employeeID = new SqlParameter("@EmployeeID", EmployeeID);
                    var searchWord1 = new SqlParameter("@SearchWord1", SearchWord1);
                    var searchWord2 = new SqlParameter("@SearchWord2", SearchWord2);
                    var searchWord3 = new SqlParameter("@SearchWord3", SearchWord3);

                    return db.Database.SqlQuery<SingleValueString>("getSearchEntityName @EmployeeID, @SearchWord1, @SearchWord2, @SearchWord3", employeeID, searchWord1, searchWord2, searchWord3).FirstOrDefault();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public object getLatestDataReport(string SearchText)
        {
            try
            {
                if (SearchText == "LC")
                {
                    var LC = getLatestData("LC");
                    var CS = getLatestData("CS");
                    var QUOTATION = getLatestData("QUOTATION");

                    return new { LC, CS, QUOTATION };
                }
                else if (SearchText == "PO")
                {
                    var PO = getLatestData("PO");
                    var CS = getLatestData("CS");
                    var QUOTATION = getLatestData("QUOTATION");

                    return new { PO, CS, QUOTATION };
                }
                else if (SearchText == "CS")
                {
                    var CS = getLatestData("CS");
                    var QUOTATION = getLatestData("QUOTATION");
                    return new { CS, QUOTATION };
                }
                else if (SearchText == "QUOTATION")
                {
                    var QUOTATION = getLatestData("QUOTATION");
                    return new { QUOTATION };
                }

                return null;
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public object getLatestData(string SearchText)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var tag = new SqlParameter("@SearchText", SearchText);

                    if (SearchText == "LC")
                    {
                        return db.Database.SqlQuery<LatestDataReportLC>("getLatestDataReport @SearchText", tag).ToList();
                    }
                    else if (SearchText == "PO")
                    {
                        return db.Database.SqlQuery<LatestDataReportPO>("getLatestDataReport @SearchText", tag).ToList();
                    }
                    else if (SearchText == "CS")
                    {
                        return db.Database.SqlQuery<LatestDataReportCS>("getLatestDataReport @SearchText", tag).ToList();
                    }
                    else if (SearchText == "QUOTATION")
                    {
                        return db.Database.SqlQuery<LatestDataReportQUOTATION>("getLatestDataReport @SearchText", tag).ToList();
                    }
                    return null;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<Material> getSearchResultMaterial(string SearchWord1, string SearchWord2, string SearchWord3)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var entityName = new SqlParameter("@SearchText", "MATERIAL");
                    var searchWord1 = new SqlParameter("@SearchWord1", SearchWord1);
                    var searchWord2 = new SqlParameter("@SearchWord2", SearchWord2);
                    var searchWord3 = new SqlParameter("@SearchWord3", SearchWord3);

                    return db.Database.SqlQuery<Material>("getSearchResult @EntityName, @SearchWord1, @SearchWord2, @SearchWord3", entityName, searchWord1, searchWord2, searchWord3).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<Supplier> getSearchResultSupplier(string SearchWord1, string SearchWord2, string SearchWord3)
        {
            try
            {
                using (InventoryEntities db = new InventoryEntities())
                {
                    var entityName = new SqlParameter("@SearchText", "SUPPLIER");
                    var searchWord1 = new SqlParameter("@SearchWord1", SearchWord1);
                    var searchWord2 = new SqlParameter("@SearchWord2", SearchWord2);
                    var searchWord3 = new SqlParameter("@SearchWord3", SearchWord3);

                    return db.Database.SqlQuery<Supplier>("getSearchResult @EntityName, @SearchWord1, @SearchWord2, @SearchWord3", entityName, searchWord1, searchWord2, searchWord3).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        //public List<Product> getSearchResultProduct(string SearchWord1, string SearchWord2, string SearchWord3)
        //{
        //    try
        //    {
        //        using (InventoryEntities db = new InventoryEntities())
        //        {
        //            var entityName = new SqlParameter("@SearchText", "PRODUCT");
        //            var searchWord1 = new SqlParameter("@SearchWord1", SearchWord1);
        //            var searchWord2 = new SqlParameter("@SearchWord2", SearchWord2);
        //            var searchWord3 = new SqlParameter("@SearchWord3", SearchWord3);

        //            return db.Database.SqlQuery<Product>("getSearchResult @EntityName, @SearchWord1, @SearchWord2, @SearchWord3", entityName, searchWord1, searchWord2, searchWord3).ToList();
        //        }
        //    }
        //    catch (Exception ex)
        //    {
        //        error = ex;
        //        return null;
        //    }
        //}
    }
}