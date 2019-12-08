using LabaidMIS.Classes;
using LabaidMIS.Classes.Sales;
using LabaidMIS.Classes.Sales.TerritorryAndMarket;
using LabaidMIS.Data.Models.MIS;
using LabaidMIS.Data.Models.PROCESSERVER;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;

namespace LabaidMIS.Data.Repository.Sales
{
    public class TerritoryMarketMapRepositories
    {
        public Exception error = new Exception();

        public List<TerritoryAndMarketList> getTerritoryAndMarket(string TerritoryID)
        {
            try
            {
                using (DMEntities db = new DMEntities())
                {
                    var territoryid = new SqlParameter("@TerritoryID", TerritoryID);

                    return db.Database.SqlQuery<TerritoryAndMarketList>("getTerritoryAndMarket @TerritoryID", territoryid).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<EmployeeWiseTerritoryMarket> getEmployeeWiseMarketReport(string EmployeeCode, string LocationLevel, string LocationCode)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var employeeCode = new SqlParameter("@EmployeeCode", EmployeeCode);
                    var locationLevel = new SqlParameter("@LocationLevel", LocationLevel);
                    var locationCode = new SqlParameter("@LocationCode", LocationCode);

                    return db.Database.SqlQuery<EmployeeWiseTerritoryMarket>("getEmployeeWiseMarketReport @EmployeeCode, @LocationLevel, @LocationCode", employeeCode, locationLevel, locationCode).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<Upazila> getUpazila(int districtid)
        {
            try
            {
                using (DMEntities db = new DMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;
                    return db.Upazilas.Where(u => u.DistrictID == districtid && u.IsActive == true).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public List<District> getDistrict()
        {
            try
            {
                using (DMEntities db = new DMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;
                    return db.Districts.Where(u => u.IsActive == true).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        //public Boolean saveTerritoryAndMarket(TerritoryAndMarketEntry data)
        //{
        //    try
        //    {
        //        using (DMEntities db = new DMEntities())
        //        {
        //            // For a single market
        //            if (data.MarketName.IndexOf(";") == -1)
        //            {
        //                var ID = new SqlParameter("@ID", data.ID);
        //                var TerritoryID = new SqlParameter("@TerritoryID", data.TerritoryID);
        //                var MarketName = new SqlParameter("@MarketName", Library.TextConvert.ToUpperWordFirstLetter(data.MarketName.ToLower().Trim()));
        //                var EmployeeID = new SqlParameter("@EmployeeID", data.EmployeeID);

        //                db.Database.ExecuteSqlCommand("saveTerritoryAndMarket @ID,@TerritoryID,@MarketName,@EmployeeID", ID, TerritoryID, MarketName, EmployeeID);
        //            }
        //            else
        //            {
        //                // For comma or semicolor separated multiple market

        //                string[] markets = new string[0];

        //                if (data.MarketName.IndexOf(";") > -1) markets = data.MarketName.Split(';');

        //                foreach (string market in markets)
        //                {
        //                    if (string.IsNullOrEmpty(market.Trim())) continue;

        //                    var ID = new SqlParameter("@ID", data.ID);
        //                    var TerritoryID = new SqlParameter("@TerritoryID", data.TerritoryID);
        //                    var MarketName = new SqlParameter("@MarketName", Library.TextConvert.ToUpperWordFirstLetter(market.ToLower().Trim()));
        //                    var EmployeeID = new SqlParameter("@EmployeeID", data.EmployeeID);

        //                    db.Database.ExecuteSqlCommand("saveTerritoryAndMarket @ID,@TerritoryID,@MarketName,@EmployeeID", ID, TerritoryID, MarketName, EmployeeID);
        //                }
        //            }

        //            return true;
        //        }
        //    }
        //    catch (Exception ex)
        //    {
        //        error = ex;
        //        return false;
        //    }
        //}

        public Boolean approveAllSalesMarket(CommonDataEntryClass data)
        {
            try
            {
                using (DMEntities db = new DMEntities())
                {
                    string[] markets = data.Code.Split(',');

                    foreach (string ID in markets)
                    {
                        if (string.IsNullOrEmpty(ID)) continue;

                        int MarketID = int.Parse(ID);

                        TerritoryAndMarket market = db.TerritoryAndMarkets.Where(t => t.ID == MarketID).FirstOrDefault();

                        if (market != null)
                        {
                            market.IsApproved = true;
                            market.ApprovedBy = data.EmployeeCode;
                            market.ApprovedOn = DateTime.Now;

                            db.SaveChanges();
                        }
                    }

                    return true;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public Boolean saveMarket(MarketEntry data)
        {
            try
            {
                // Saving Upazila or Thana
                if (!checkAndCreateUpazilaOrThana(data))
                {
                    return false;
                }

                // Saving Market
                using (DMEntities db = new DMEntities())
                {
                    var ID = new SqlParameter("@ID", data.ID);
                    var territoryID = new SqlParameter("@TerritoryID", data.TerritoryID);
                    var MarketName = new SqlParameter("@MarketName", data.MarketName);
                    var UpazilaID = new SqlParameter("@UpazilaID", data.UpazilaID);
                    var ThanaID = new SqlParameter("@ThanaID", data.ThanaID);
                    var EmployeeID = new SqlParameter("@EmployeeID", data.EmployeeID);

                    db.Database.ExecuteSqlCommand("saveMarket @ID, @TerritoryID, @MarketName,@UpazilaID,@ThanaID,@EmployeeID", ID, territoryID, MarketName, UpazilaID, ThanaID, EmployeeID);

                    return true;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public Boolean checkAndCreateUpazilaOrThana(MarketEntry data)
        {
            try
            {
                // UPAZILA
                if (!string.IsNullOrEmpty(data.UpazilaName))
                {
                    UpazilaData up = new UpazilaData();

                    up.ID = data.UpazilaID;
                    up.DistrictID = data.DistrictID;
                    up.UpazilaName = data.UpazilaName;
                    up.EmployeeID = data.EmployeeID;

                    if (!saveUpazila(up)) return false;

                    Upazila upazila = getUpazila(data.UpazilaName);
                    if (upazila != null) data.UpazilaID = upazila.ID;
                }

                // THANA
                if (!string.IsNullOrEmpty(data.ThanaName))
                {
                    ThanaData th = new ThanaData();
                    th.ID = data.ThanaID;
                    th.DistrictID = data.DistrictID;
                    th.ThanaName = data.ThanaName;
                    th.EmployeeID = data.EmployeeID;

                    // Saving Data
                    if (!saveThana(th)) return false;

                    Thana thana = getThana(data.ThanaName);
                    if (thana != null) data.ThanaID = thana.ID;
                }

                return true;
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public List<Thana> getThanas(int DistrictID)
        {
            try
            {
                using (DMEntities db = new DMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;
                    return db.Thanas.Where(u => u.DistrictID == DistrictID && u.IsActive == true).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        private Boolean saveThana(ThanaData entry)
        {
            if (entry.ID != 0)
                return true;

            try
            {
                using (DMEntities db = new DMEntities())
                {
                    var ID = new SqlParameter("@ID", entry.ID);
                    var DistrictID = new SqlParameter("@DistrictID", entry.DistrictID);
                    var ThanaName = new SqlParameter("@ThanaName", entry.ThanaName);
                    var EmployeeID = new SqlParameter("@EmployeeID", entry.EmployeeID);

                    var result = db.Database.ExecuteSqlCommand("saveThana @ID,@DistrictID,@ThanaName,@EmployeeID", ID, DistrictID, ThanaName, EmployeeID);

                    entry.ID = result;

                    return true;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        private Boolean saveUpazila(UpazilaData entry)
        {
            if (entry.ID != 0)
                return true;

            try
            {
                using (DMEntities db = new DMEntities())
                {
                    var ID = new SqlParameter("@ID", entry.ID);
                    var DistrictID = new SqlParameter("@DistrictID", entry.DistrictID);
                    var UpazilaName = new SqlParameter("@UpazilaName", entry.UpazilaName);
                    var EmployeeID = new SqlParameter("@EmployeeID", entry.EmployeeID);

                    var result = db.Database.ExecuteSqlCommand("saveUpazila @ID,@DistrictID,@UpazilaName,@EmployeeID", ID, DistrictID, UpazilaName, EmployeeID);

                    entry.ID = result;

                    return true;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public Boolean approveSalesMarket(CommonDataEntryClass data)
        {
            try
            {
                using (DMEntities db = new DMEntities())
                {
                    TerritoryAndMarket market = db.TerritoryAndMarkets.Where(t => t.ID == data.ID).FirstOrDefault();

                    if (market != null)
                    {
                        market.IsApproved = true;
                        market.ApprovedBy = data.EmployeeCode;
                        market.ApprovedOn = DateTime.Now;

                        db.SaveChanges();

                        return true;
                    }
                }
                return false;
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public Upazila getUpazila(string UpazilaName)
        {
            try
            {
                using (DMEntities db = new DMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;
                    return db.Upazilas.FirstOrDefault(u => u.UpazilaName == UpazilaName);
                }
            }
            catch (Exception ex)
            {
                return null;
            }
        }

        public Thana getThana(string ThanaName)
        {
            try
            {
                using (DMEntities db = new DMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;
                    return db.Thanas.FirstOrDefault(u => u.ThanaName == ThanaName);
                }
            }
            catch (Exception ex)
            {
                return null;
            }
        }

        public Boolean removeTerritoryAndMarket(string ID, string employeeid)
        {
            try
            {
                using (DMEntities db = new DMEntities())
                {
                    int iD = Convert.ToInt32(ID);

                    TerritoryAndMarket data = db.TerritoryAndMarkets.Where(t => t.ID == iD).FirstOrDefault();

                    if (data != null)
                    {
                        data.IsActive = false;
                        data.UpdatedBy = employeeid;
                        data.UpdatedOn = DateTime.Now;
                        db.SaveChanges();

                        return true;
                    }
                }

                return false;
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        public List<MarketList> getMarketList(string EmployeeCode, string LocationLevel, string LocationCode)
        {
            try
            {
                using (MISEntities db = new MISEntities())
                {
                    var employeeCode = new SqlParameter("@EmployeeCode", EmployeeCode);
                    var locationLevel = new SqlParameter("@LocationLevel", LocationLevel);
                    var locationCode = new SqlParameter("@LocationCode", LocationCode);

                    return db.Database.SqlQuery<MarketList>("getMarketList @EmployeeCode, @LocationLevel, @LocationCode", employeeCode, locationLevel, locationCode).ToList();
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