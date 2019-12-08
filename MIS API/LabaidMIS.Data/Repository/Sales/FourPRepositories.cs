using LabaidMIS.Classes;
using LabaidMIS.Classes.Sales.FourP;
using LabaidMIS.Data.Models.PROCESSERVER;
using LabaidMIS.Library;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LabaidMIS.Data.Repository.Sales
{
    public class FourPRepositories
    {
        public Exception error = new Exception();

        private class LocationType
        {
            public static string National = "NA";
            public static string OperationalArea = "OM";
            public static string Zone = "ZM";
            public static string Region = "RM";
            public static string Area = "AM";
            public static string Territory = "MP";
        }

        public class CompanyWiseGenericData
        {
            public List<GenericCompanyData> Top10CompanyData { get; set; }
            public List<GenericCompanyData> OtherCompanyData { get; set; }
        }

        #region FourP Generic Wise Share

        public List<GenericWiseData> getFourPGenericWiseShare(string yearno, string monthno, string cycleid)
        {
            try
            {
                using (DMEntities db = new DMEntities())
                {
                    var YearNo = new SqlParameter("@YearNo", yearno);
                    var MonthNo = new SqlParameter("@MonthNo", monthno);
                    var CycleID = new SqlParameter("@CycleID", cycleid);

                    return db.Database.SqlQuery<GenericWiseData>("getFourP_GenericWiseShare @YearNo,@MonthNo,@CycleID", YearNo, MonthNo, CycleID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }

        }


        #endregion





        #region FourP Company Wise Share

        public List<CompanyWiseData> getFourPCompanyWiseShare(string yearno, string monthno, string cycleid, string genericid)
        {
            try
            {
                using (DMEntities db = new DMEntities())
                {
                    var YearNo = new SqlParameter("@YearNo", yearno);
                    var MonthNo = new SqlParameter("@MonthNo", monthno);
                    var CycleID = new SqlParameter("@CycleID", cycleid);
                    var GenericID = new SqlParameter("@GenericID", genericid);

                    return db.Database.SqlQuery<CompanyWiseData>("getFourP_CompanyWiseShare @YearNo,@MonthNo,@CycleID,@GenericID", YearNo, MonthNo, CycleID, GenericID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        #endregion




        #region FourP All Company Share

        public List<CompanyAllData> getFourPAllCompanyShare(int yearno, int monthno, int cycleid)
        {
            try
            {
                using (DMEntities db = new DMEntities())
                {
                    var YearNo = new SqlParameter("@YearNo", yearno);
                    var MonthNo = new SqlParameter("@MonthNo", monthno);
                    var CycleID = new SqlParameter("@CycleID", cycleid);

                    return db.Database.SqlQuery<CompanyAllData>("getFourP_AllCompanyShare @YearNo,@MonthNo,@CycleID", YearNo, MonthNo, CycleID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        #endregion

        /*
        public Nullable<decimal> getFourPDoctorLPLLocationSharePercentage(string yearno, string monthno, string cycleid, string regionid, string areaid, string territoryid)
        {
            regionid = String.IsNullOrEmpty(regionid) ? "0" : regionid;
            areaid = String.IsNullOrEmpty(areaid) ? "0" : areaid; ;
            territoryid = String.IsNullOrEmpty(territoryid) ? "0" : territoryid;

            try
            {
                using (DMEntities db = new DMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    var YearNo = new SqlParameter("@YearNo", yearno);
                    var MonthNo = new SqlParameter("@MonthNo", monthno);
                    var CycleID = new SqlParameter("@CycleID", cycleid);
                    var RegionID = new SqlParameter("@RegionID", regionid);
                    var AreaID = new SqlParameter("@AreaID", areaid);
                    var TerritoryID = new SqlParameter("@TerritoryID", territoryid);

                    var data = db.Database.SqlQuery<SingleValueDecimal>("getFourP_DoctorLPLLocationSharePercentage @YearNo,@MonthNo,@CycleID,@RegionID,@AreaID,@TerritoryID", YearNo, MonthNo, CycleID, RegionID, AreaID, TerritoryID).FirstOrDefault();
                    if (data != null) return data.ReturnValue;
                    else return 0;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        } 
        */



        #region  FourP Doctor LPL Territory Share Percentage

        public object getFourPDoctorLPLTerritorySharePercentage(string yearno, string monthno, string cycleid, string territoryid)
        {
            try
            {
                using (DMEntities db = new DMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    var YearNo = new SqlParameter("@YearNo", yearno);
                    var MonthNo = new SqlParameter("@MonthNo", monthno);
                    var CycleID = new SqlParameter("@CycleID", cycleid);
                    var TerritoryID = new SqlParameter("@TerritoryID", territoryid);

                    var data = db.Database.SqlQuery<SingleValueDecimal>("getFourP_DoctorLPLTerritorySharePercentage @YearNo,@MonthNo,@CycleID,@TerritoryID", YearNo, MonthNo, CycleID, TerritoryID).FirstOrDefault();
                    if (data != null) return data.ReturnValue;
                    else return 0;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        #endregion





        #region FourP Doctor Territory Product

        public object getFourPDoctorTerritoryProduct(string yearno, string monthno, string cycleid, string territoryid, string doctorid)
        {
            try
            {
                using (DMEntities db = new DMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    var YearNo = new SqlParameter("@YearNo", yearno);
                    var MonthNo = new SqlParameter("@MonthNo", monthno);
                    var CycleID = new SqlParameter("@CycleID", cycleid);
                    var TerritoryID = new SqlParameter("@TerritoryID", territoryid);
                    var DoctorID = new SqlParameter("@DoctorID", doctorid);


                    List<DoctorProduct> DoctorProduct = db.Database.SqlQuery<DoctorProduct>("getFourP_DoctorTerritoryProduct @YearNo,@MonthNo,@CycleID,@TerritoryID,@DoctorID", YearNo, MonthNo, CycleID, TerritoryID, DoctorID).ToList();

                    DoctorProductCount DoctorProductCount = getDoctorProductCount(DoctorProduct);

                    return new { DoctorProduct , DoctorProductCount };
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        #endregion





        #region FourP Territory Company Share

        public object getFourPTerritoryCompanyShare(int yearno, int monthno, int cycleid, string areaid)
        {
            try
            {
                DateTime ReportMonth = new DateTime(yearno, monthno, 1);
                int PrevMonthNo = ReportMonth.AddMonths(-1).Month;

                List<vwTerrAreaRegionEmpName> Locations = new List<vwTerrAreaRegionEmpName>();

                using (DMEntities db = new DMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;
                    Locations = db.vwTerrAreaRegionEmpNames.Where(d => d.AreaID == areaid).ToList();
                }
                string[] DistinctAreaTerritoryIDs = Locations.OrderBy(d => d.TerritoryID.Trim()).Select(d => d.TerritoryID).Distinct().ToArray();


                List<CompanyLocationShare> LPLTerritoryCompanyData = getCompanyLocationData(yearno, monthno, cycleid, "", areaid, LocationType.Territory, true);
                List<CompanyLocationShare> PrevLPLTerritoryCompanyData = getCompanyLocationData(yearno, PrevMonthNo, cycleid, "", areaid, LocationType.Territory, true);


                List<CompanyLocationShare> LPLAndOtherTerritories = new List<CompanyLocationShare>();

                foreach (string TerritoryID in DistinctAreaTerritoryIDs)
                {
                    vwTerrAreaRegionEmpName TerritoryInfo = Locations.Where(d => d.TerritoryID == TerritoryID).FirstOrDefault();
                    CompanyLocationShare companyShare = new CompanyLocationShare();


                    CompanyLocationShare LPLLocationShare = LPLTerritoryCompanyData.Where(d => d.LocationID == TerritoryID).FirstOrDefault();
                    CompanyLocationShare PrevLocationShare = PrevLPLTerritoryCompanyData.Where(d => d.LocationID == TerritoryID).FirstOrDefault();

                    if (LPLLocationShare == null)
                    {
                        companyShare.LocationID = TerritoryInfo.TerritoryID;
                        companyShare.LocationName = TerritoryInfo.TerritoryName;
                        companyShare.EmployeeName = TerritoryInfo.EmployeeName;
                        companyShare.MobileNo = TerritoryInfo.MIOMobile;
                        companyShare.CompanyID = 0;
                        companyShare.CompanyName = "N/A";
                        companyShare.CompanyPrefix = "N/A";
                        companyShare.Unit = 0;
                        companyShare.UnitShare = 0;
                        companyShare.Value = 0;
                        companyShare.ValueShare = 0;
                        companyShare.PrevUnit = 0;
                        companyShare.PrevUnitShare = 0;
                        companyShare.UnitShareDifference = 0;

                        if (PrevLocationShare != null)
                        {
                            companyShare.PrevUnit = PrevLocationShare.Unit;
                            companyShare.PrevUnitShare = PrevLocationShare.UnitShare;
                            companyShare.UnitShareDifference = PrevLocationShare.UnitShareDifference;
                        }
                    }
                    else
                    {
                        companyShare = LPLLocationShare;
                    }

                    LPLAndOtherTerritories.Add(companyShare);

                }

                var LPLTerritory = LPLAndOtherTerritories;

                var LPLTerritories = LPLTerritoryCompanyData.Select(d => d.LocationID).ToArray();


                List<CompanyLocationShare> Territory = getCompanyLocationData(yearno, monthno, cycleid, "", areaid, LocationType.Territory, false);

                List<CompanyAllData> companyAllData = getFourPAllCompanyShare(yearno, monthno, cycleid).ToList();
                List<CompanyAllData> top10CompanyData = companyAllData.Take(10).ToList();

                List<CompanyLocationReport> TerritoryReport = new List<CompanyLocationReport>();

                // Getting SUM of Share, for other Companies
                var CompanyIDs = top10CompanyData.Select(d => d.CompanyID).ToArray();

                List<string> DistinctTerritoryIDs = Territory.Where(x => LPLTerritories.Contains(x.LocationID)).Select(d => d.LocationID).Distinct().ToList();

                // Foe Each area and in that area for each company the data is evulated
                foreach (string TerritoryID in DistinctAreaTerritoryIDs)
                {
                    int CompanyIndex = 0;

                    CompanyLocationReport territoryReport = new CompanyLocationReport();
                    territoryReport.Company11 = new CompanyLocationValue();

                    var OthersAreaCompanies = Territory.Where(x => !CompanyIDs.Contains(x.CompanyID) && x.LocationID == TerritoryID).Select(d => d.UnitShare).Sum();

                    territoryReport.Company11.UnitShare = OthersAreaCompanies; territoryReport.Company11.CompanyID = 0; territoryReport.Company11.CompanyName = "Others";

                    foreach (CompanyAllData cdata in top10CompanyData)
                    {
                        CompanyLocationValue territoryCompanyValue = new CompanyLocationValue();

                        var TerritoryData = Territory.FirstOrDefault(d => d.CompanyID == cdata.CompanyID && d.LocationID == TerritoryID);

                        AssignCompanyValue(territoryReport, TerritoryData, territoryCompanyValue, cdata);
                        AssignCompanyReportData(territoryReport,null, territoryCompanyValue, CompanyIndex);

                        var TerritoryInfo = Locations.FirstOrDefault(d => d.TerritoryID == TerritoryID);
                        territoryReport.LocationID = TerritoryInfo.TerritoryID;
                        territoryReport.LocationName = TerritoryInfo.TerritoryName;

                        CompanyIndex++;
                    }

                    TerritoryReport.Add(territoryReport);
                }

                return new { LPLTerritory, TerritoryReport };
            }
            catch(Exception ex)
            {
                error = ex;
                return null;
            }

        }

        #endregion





        #region  FourP Doctor Territory Company Share


        public object getFourPDoctorTerritoryCompanyShare(int yearno, int monthno, int cycleid, string territoryid)
        {
            List<DoctorShare> DoctorTerritoryShare = getFourPDoctorTerritoryShare(yearno, monthno, cycleid, territoryid).Where(d => d.LPLUnitShare > 0).ToList();

            //Getting All the Companies
            List<CompanyAllData> companyAllData = getFourPAllCompanyShare(yearno, monthno, cycleid).ToList();
            List<CompanyAllData> top10CompanyData = companyAllData.Take(10).ToList();
            var CompanyIDs = top10CompanyData.Select(d => d.CompanyID).ToArray();

            //Generating the headers required for TOP TEN COMPANIES
            List<ComapnyNameHeader> Headers = GenerateLocationCompanyHeader(top10CompanyData);

            List<CompanyDoctorShare> CompanyDoctorShare = getCompanyDoctorShare(yearno, monthno, cycleid);

            List<Nullable<int>> DistinctDoctorIds = DoctorTerritoryShare.Select(d => d.DoctorID).ToList();

            List<CompanyDoctorReport> CompanyDoctorReports = new List<CompanyDoctorReport>();

            foreach (Nullable<int> DoctorID in DistinctDoctorIds)
            {
                int CompanyIndex = 0;

                CompanyDoctorReport doctorReport = new CompanyDoctorReport();
                doctorReport.Company11 = new CompanyLocationValue();

                var OthersCompaniesSum = CompanyDoctorShare.Where(x => !CompanyIDs.Contains(x.CompanyID) && x.PhysicianID == DoctorID).Select(d => d.UnitShare).Sum();

                doctorReport.Company11.UnitShare = OthersCompaniesSum; doctorReport.Company11.CompanyID = 0; doctorReport.Company11.CompanyName = "Others";

                foreach (CompanyAllData cdata in top10CompanyData)
                {
                    CompanyLocationValue doctorCompanyValue = new CompanyLocationValue();

                    var TerritoryData = CompanyDoctorShare.FirstOrDefault(d => d.CompanyID == cdata.CompanyID && d.PhysicianID == DoctorID);

                    var DoctorInfo = CompanyDoctorShare.FirstOrDefault(d => d.PhysicianID == DoctorID);

                    doctorCompanyValue.CompanyID = cdata.CompanyID;
                    doctorCompanyValue.CompanyName = cdata.CompanyName;

                    doctorReport.DoctorID = DoctorInfo.PhysicianID;
                    doctorReport.DoctorName = DoctorInfo.PhysicianName;

                    if (TerritoryData == null)
                    {
                        doctorCompanyValue.UnitShare = 0;
                    }
                    else
                    {
                        doctorCompanyValue.UnitShare = TerritoryData.UnitShare;
                    }

                    AssignCompanyReportData(null, doctorReport, doctorCompanyValue, CompanyIndex);
                    CompanyIndex++;

                }

                CompanyDoctorReports.Add(doctorReport);

            }

            return new { DoctorTerritoryShare, Headers, CompanyDoctorReports };
        }

        private List<ComapnyNameHeader> GenerateLocationCompanyHeader(List<CompanyAllData> companyInfo)
        {
            List<ComapnyNameHeader> report = new List<ComapnyNameHeader>();

            var companyDataReport = companyInfo.Where(d => d.IsLabaid == false).ToList();

            foreach (CompanyAllData data in companyInfo)
            {
                ComapnyNameHeader c = new ComapnyNameHeader();
                c.CompanyName = data.CompanyName;
                c.CompanyPrefix = data.CompanyPrefix;
                report.Add(c);
            }

            ComapnyNameHeader others = new ComapnyNameHeader();
            others.CompanyName = "Others";
            others.CompanyPrefix = "Others";
            report.Add(others);

            return report;
        }

        private List<CompanyDoctorShare> getCompanyDoctorShare(int yearno, int monthno, int cycleid)
        {
            try
            {
                using (DMEntities db = new DMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    var YearNo = new SqlParameter("@YearNo", yearno);
                    var MonthNo = new SqlParameter("@MonthNo", monthno);
                    var CycleID = new SqlParameter("@CycleID", cycleid);

                    return db.Database.SqlQuery<CompanyDoctorShare>("getFourP_CompanyDoctorTerritoryShare @YearNo,@MonthNo,@CycleID", YearNo, MonthNo, CycleID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        private void AssignCompanyReportData(CompanyLocationReport rpt, CompanyDoctorReport drpt, CompanyLocationValue companyValue, int CompanyIndex)
        {
            if (rpt != null)
            {
                switch (CompanyIndex)
                {
                    case 0:
                        rpt.Company1 = companyValue;
                        break;
                    case 1:
                        rpt.Company2 = companyValue;
                        break;
                    case 2:
                        rpt.Company3 = companyValue;
                        break;
                    case 3:
                        rpt.Company4 = companyValue;
                        break;
                    case 4:
                        rpt.Company5 = companyValue;
                        break;
                    case 5:
                        rpt.Company6 = companyValue;
                        break;
                    case 6:
                        rpt.Company7 = companyValue;
                        break;
                    case 7:
                        rpt.Company8 = companyValue;
                        break;
                    case 8:
                        rpt.Company9 = companyValue;
                        break;
                    case 9:
                        rpt.Company10 = companyValue;
                        break;
                    case 10:
                        rpt.Company11 = companyValue;
                        break;
                    default:
                        break;
                }
            }
            if (drpt != null)
            {
                switch (CompanyIndex)
                {
                    case 0:
                        drpt.Company1 = companyValue;
                        break;
                    case 1:
                        drpt.Company2 = companyValue;
                        break;
                    case 2:
                        drpt.Company3 = companyValue;
                        break;
                    case 3:
                        drpt.Company4 = companyValue;
                        break;
                    case 4:
                        drpt.Company5 = companyValue;
                        break;
                    case 5:
                        drpt.Company6 = companyValue;
                        break;
                    case 6:
                        drpt.Company7 = companyValue;
                        break;
                    case 7:
                        drpt.Company8 = companyValue;
                        break;
                    case 8:
                        drpt.Company9 = companyValue;
                        break;
                    case 9:
                        drpt.Company10 = companyValue;
                        break;
                    case 10:
                        drpt.Company11 = companyValue;
                        break;
                    default:
                        break;
                }
            }

        }

        #endregion

        private List<CompanyLocationShare> getCompanyLocationData(int yearno, int monthno, int cycleid, string regionid,string areaid, string locationtype, bool islpl=false)
        {
            List<CompanyLocationShare> companyLocationShare = new List<CompanyLocationShare>();

            try
            {
                var YearNo = new SqlParameter("@YearNo", yearno);
                var MonthNo = new SqlParameter("@MonthNo", monthno);
                var CycleID = new SqlParameter("@CycleID", cycleid);
                var RegionID = new SqlParameter("@RegionID", regionid);
                var AreaID = new SqlParameter("@AreaID", areaid);
                var LocationType = new SqlParameter("@LocationType", locationtype);

                using (DMEntities db = new DMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    if (islpl)
                        companyLocationShare = db.Database.SqlQuery<CompanyLocationShare>("getFourP_CompanyLPLLocationShare @YearNo,@MonthNo,@CycleID,@RegionID,@AreaID,@LocationType", YearNo, MonthNo, CycleID, RegionID, AreaID, LocationType).ToList();
                    else
                        companyLocationShare = db.Database.SqlQuery<CompanyLocationShare>("getFourP_CompanyLocationShare @YearNo,@MonthNo,@CycleID,@RegionID,@AreaID,@LocationType", YearNo, MonthNo, CycleID, RegionID, AreaID, LocationType).ToList();
                }

                return companyLocationShare;
            }
            catch(Exception ex)
            {
                error = ex;
                return null;
            }
        }


        #region FourP Location Company Share

        public object getFourPLocationCompanyShare(int yearno, int monthno, int cycleid, string regionid)
        {
            try
            {
                DateTime ReportMonth = new DateTime(yearno, monthno, 1);
                int PrevMonthNo = ReportMonth.AddMonths(-1).Month;

                List<CompanyLocationShare> LPLNational = getCompanyLocationData(yearno, monthno, cycleid, regionid, "", LocationType.National, true);
                List<CompanyLocationShare> LPLOperationalArea = getCompanyLocationData(yearno, monthno, cycleid, regionid, "", LocationType.OperationalArea, true);
                List<CompanyLocationShare> LPLZone = getCompanyLocationData(yearno, monthno, cycleid, regionid, "", LocationType.Zone, true);
                List<CompanyLocationShare> LPLRegion = getCompanyLocationData(yearno, monthno, cycleid, regionid, "", LocationType.Region, true);
                List<CompanyLocationShare> LPLArea = getCompanyLocationData(yearno, monthno, cycleid, regionid, "", LocationType.Area, true);
                List<CompanyLocationShare> PrevLPLArea = getCompanyLocationData(yearno, PrevMonthNo, cycleid, regionid, "", LocationType.Area, true);
                //List<CompanyLocationShare> LPLTerritory = getCompanyLocationData(yearno, monthno, cycleid, "", LPLArea[0].LocationID, LocationType.Territory, true);


                List<vwTerrAreaRegionEmpName> Locations = new List<vwTerrAreaRegionEmpName>();

                using (DMEntities db = new DMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;
                    Locations = db.vwTerrAreaRegionEmpNames.Where(d => d.RegionID == regionid).ToList();
                }


                string[] DistinctRegionAreaIDs = Locations.Select(d => d.AreaID.Trim()).Distinct().OrderBy(d => d).ToArray();

                //GETTING the LPL and Other Area Info for Location Company Share

                List<CompanyLocationShare> LPLAndOtherAreas = new List<CompanyLocationShare>();

                foreach (string AreaID in DistinctRegionAreaIDs)
                {
                    vwTerrAreaRegionEmpName AreaInfo = Locations.Where(d => d.AreaID == AreaID).FirstOrDefault();
                    CompanyLocationShare companyShare = new CompanyLocationShare();


                    CompanyLocationShare LPLLocationShare = LPLArea.Where(d => d.LocationID == AreaID).FirstOrDefault();
                    CompanyLocationShare PrevLocationShare = PrevLPLArea.Where(d => d.LocationID == AreaID).FirstOrDefault();

                    if (LPLLocationShare == null)
                    {
                        companyShare.LocationID = AreaInfo.AreaID;
                        companyShare.LocationName = AreaInfo.AreaName;
                        companyShare.EmployeeName = AreaInfo.ASMName;
                        companyShare.MobileNo = AreaInfo.ASMMobile;
                        companyShare.CompanyID = 0;
                        companyShare.CompanyName = "N/A";
                        companyShare.CompanyPrefix = "N/A";
                        companyShare.Unit = 0;
                        companyShare.UnitShare = 0;
                        companyShare.Value = 0;
                        companyShare.ValueShare = 0;
                        companyShare.PrevUnit = 0;
                        companyShare.PrevUnitShare = 0;
                        companyShare.UnitShareDifference = 0;

                        if (PrevLocationShare != null)
                        {
                            companyShare.PrevUnit = PrevLocationShare.Unit;
                            companyShare.PrevUnitShare = PrevLocationShare.UnitShare;
                            companyShare.UnitShareDifference = PrevLocationShare.UnitShareDifference;
                        }
                    }
                    else
                    {
                        companyShare = LPLLocationShare;
                    }

                    LPLAndOtherAreas.Add(companyShare);

                }


                //var LPLAreas = LPLArea.Select(d => d.LocationID).ToArray();




                LPLLocationSummary LPLReport = new LPLLocationSummary();

                LPLReport.LPLNational = LPLNational;
                LPLReport.LPLOperationalArea = LPLOperationalArea;
                LPLReport.LPLZone = LPLZone;
                LPLReport.LPLRegion = LPLRegion;
                LPLReport.LPLArea = LPLAndOtherAreas;

                CompanyLocationSummary CompanyReport = getTop10CompanyLocationData(yearno, monthno, cycleid, regionid, DistinctRegionAreaIDs);

                return new { LPLReport, CompanyReport };
            }
            catch(Exception ex)
            {
                error = ex;
                return null;
            }

        }

        #endregion

        private CompanyLocationSummary getTop10CompanyLocationData(int yearno, int monthno, int cycleid, string regionid, string[] LPLAreas)
        {
            try
            {
                CompanyLocationSummary report = new CompanyLocationSummary();

                // Reterving all Region Wise Location Datas

                List<CompanyLocationShare> National = getCompanyLocationData(yearno, monthno, cycleid, regionid, "", LocationType.National, false);
                List<CompanyLocationShare> OperationalArea = getCompanyLocationData(yearno, monthno, cycleid, regionid, "", LocationType.OperationalArea, false);
                List<CompanyLocationShare> Zone = getCompanyLocationData(yearno, monthno, cycleid, regionid, "", LocationType.Zone, false);
                List<CompanyLocationShare> Region = getCompanyLocationData(yearno, monthno, cycleid, regionid, "", LocationType.Region, false);
                List<CompanyLocationShare> Area = getCompanyLocationData(yearno, monthno, cycleid, regionid, "", LocationType.Area, false);

                //Getting All the Companies
                List<CompanyAllData> companyAllData = getFourPAllCompanyShare(yearno, monthno, cycleid).ToList();
                List<CompanyAllData> top10CompanyData = companyAllData.Take(10).ToList();

                //Generating the headers required for TOP TEN COMPANIES
                List<ComapnyNameHeader> Headers = GenerateLocationCompanyHeader(top10CompanyData);

                //Initializing the Report Fields for CompanyLocationSummary
                List<CompanyLocationReport> NationalReport = new List<CompanyLocationReport>();
                List<CompanyLocationReport> OperationalAreaReport = new List<CompanyLocationReport>();
                List<CompanyLocationReport> ZoneReport = new List<CompanyLocationReport>();
                List<CompanyLocationReport> RegionReport = new List<CompanyLocationReport>();
                List<CompanyLocationReport> AreaReport = new List<CompanyLocationReport>();

                //Initializing the signle report field for each Location Type
                CompanyLocationReport nationalReport = new CompanyLocationReport();
                CompanyLocationReport operationalAreaReport = new CompanyLocationReport();
                CompanyLocationReport zoneReport = new CompanyLocationReport();
                CompanyLocationReport regionReport = new CompanyLocationReport();

                // Getting SUM of Share, for other Companies
                var CompanyIDs = top10CompanyData.Select(d => d.CompanyID).ToArray();

                var OthersNationalCompanies = National.Where(x => !CompanyIDs.Contains(x.CompanyID)).Select(d => d.UnitShare).Sum();
                var OthersOACompanies = OperationalArea.Where(x => !CompanyIDs.Contains(x.CompanyID)).Select(d => d.UnitShare).Sum();
                var OthersZoneCompanies = Zone.Where(x => !CompanyIDs.Contains(x.CompanyID)).Select(d => d.UnitShare).Sum();
                var OthersRegionCompanies = Region.Where(x => !CompanyIDs.Contains(x.CompanyID)).Select(d => d.UnitShare).Sum();

                nationalReport.Company11 = new CompanyLocationValue();
                operationalAreaReport.Company11 = new CompanyLocationValue();
                zoneReport.Company11 = new CompanyLocationValue();
                regionReport.Company11 = new CompanyLocationValue();

                nationalReport.Company11.UnitShare = OthersNationalCompanies; nationalReport.Company11.CompanyID = 0; nationalReport.Company11.CompanyName = "Others";
                operationalAreaReport.Company11.UnitShare = OthersOACompanies; operationalAreaReport.Company11.CompanyID = 0; operationalAreaReport.Company11.CompanyName = "Others";
                zoneReport.Company11.UnitShare = OthersZoneCompanies; zoneReport.Company11.CompanyID = 0; zoneReport.Company11.CompanyName = "Others";
                regionReport.Company11.UnitShare = OthersRegionCompanies; regionReport.Company11.CompanyID = 0; regionReport.Company11.CompanyName = "Others";


                int CompanyIndex = 0;

                // For Each company get the Location Wise Data and Assign it to correct fields
                // Here for each Region there will always single National, Operational Area, Zone, Region
                // But for each Region there are multiple areas so it needs to be accounted seperately
                foreach (CompanyAllData cdata in top10CompanyData)
                {
                    CompanyLocationValue nationalCompanyValue = new CompanyLocationValue();
                    var NationalData = National.FirstOrDefault(d => d.CompanyID == cdata.CompanyID);
                    AssignCompanyValue(nationalReport, NationalData, nationalCompanyValue, cdata);
                    AssignCompanyReportData(nationalReport,null, nationalCompanyValue, CompanyIndex);


                    CompanyLocationValue operationalAreaCompanyValue = new CompanyLocationValue();
                    var OAData = OperationalArea.FirstOrDefault(d => d.CompanyID == cdata.CompanyID);
                    AssignCompanyValue(operationalAreaReport, OAData, operationalAreaCompanyValue, cdata);
                    AssignCompanyReportData(operationalAreaReport, null, operationalAreaCompanyValue, CompanyIndex);


                    CompanyLocationValue zoneCompanyValue = new CompanyLocationValue();
                    var ZoneData = Zone.FirstOrDefault(d => d.CompanyID == cdata.CompanyID);
                    AssignCompanyValue(zoneReport, ZoneData, zoneCompanyValue, cdata);
                    AssignCompanyReportData(zoneReport, null, zoneCompanyValue, CompanyIndex);


                    CompanyLocationValue regionCompanyValue = new CompanyLocationValue();
                    var RegionData = Region.FirstOrDefault(d => d.CompanyID == cdata.CompanyID);
                    AssignCompanyValue(regionReport, RegionData, regionCompanyValue, cdata);
                    AssignCompanyReportData(regionReport, null, regionCompanyValue, CompanyIndex);

                    CompanyIndex++;
                }

                // National is single valued always so assigining the name of it
                nationalReport.LocationID = "National";
                nationalReport.LocationName = "National";

                // Adding the Report 
                NationalReport.Add(nationalReport);
                OperationalAreaReport.Add(operationalAreaReport);
                ZoneReport.Add(zoneReport);
                RegionReport.Add(regionReport);

                // Assigning the reports in CompanyLocationSummary
                report.National = NationalReport;
                report.OperationalArea = OperationalAreaReport;
                report.Zone = ZoneReport;
                report.Region = RegionReport;



                //Get all the Distinct areas for that specefic Region
                //List<string> DistinctAreaIDs = Area.Select(d => d.LocationID).Distinct().ToList();
                List<string> DistinctAreaIDs = Area.Where(x => LPLAreas.Contains(x.LocationID)).Select(d => d.LocationID).Distinct().ToList();

                // Foe Each area and in that area for each company the data is evulated
                foreach (string AreaID in DistinctAreaIDs)
                {
                    CompanyIndex = 0;

                    CompanyLocationReport areaReport = new CompanyLocationReport();
                    areaReport.Company11 = new CompanyLocationValue();

                    var OthersAreaCompanies = Area.Where(x => !CompanyIDs.Contains(x.CompanyID) && x.LocationID == AreaID).Select(d => d.UnitShare).Sum();

                    areaReport.Company11.UnitShare = OthersAreaCompanies; areaReport.Company11.CompanyID = 0; areaReport.Company11.CompanyName = "Others";

                    foreach (CompanyAllData cdata in top10CompanyData)
                    {
                        CompanyLocationValue areaCompanyValue = new CompanyLocationValue();

                        var AreaData = Area.FirstOrDefault(d => d.CompanyID == cdata.CompanyID && d.LocationID == AreaID);

                        AssignCompanyValue(areaReport, AreaData, areaCompanyValue, cdata);
                        AssignCompanyReportData(areaReport, null, areaCompanyValue, CompanyIndex);

                        var AreaInfo = Area.FirstOrDefault(d => d.LocationID == AreaID);
                        areaReport.LocationID = AreaInfo.LocationID;
                        areaReport.LocationName = AreaInfo.LocationName;

                        CompanyIndex++;
                    }

                    AreaReport.Add(areaReport);
                }

                // Finally Assign the repot data
                report.Area = AreaReport;

                // Assign the generated headers
                report.Headers = Headers;

                return report;
            }
            catch(Exception ex)
            {
                error = ex;
                return null;
            }
        }

        private void AssignCompanyValue(CompanyLocationReport rpt, CompanyLocationShare locationDatas, CompanyLocationValue value, CompanyAllData cdata)
        {
            value.CompanyID = cdata.CompanyID;
            value.CompanyName = cdata.CompanyName;

            if(locationDatas == null)
            {
                rpt.LocationID = "";
                rpt.LocationName = "";
                value.UnitShare = 0;
            }
            else
            {
                rpt.LocationID = locationDatas.LocationID;
                rpt.LocationName = locationDatas.LocationName;
                value.UnitShare = locationDatas.UnitShare;
            }
        }



        #region FourP Generic Company Share

        public object getFourPGenericCompanyShare(int yearno, int monthno, int cycleid)
        {

            try
            {
                using (DMEntities db = new DMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    var YearNo = new SqlParameter("@YearNo", yearno);
                    var MonthNo = new SqlParameter("@MonthNo", monthno);
                    var CycleID = new SqlParameter("@CycleID", cycleid);

                    // GATHERING ALL DATA
                    List<GenericCompanyData> genericCompanyDatas = db.Database.SqlQuery<GenericCompanyData>("getFourP_GenericCompanyShare @YearNo,@MonthNo,@CycleID", YearNo, MonthNo, CycleID).ToList();
                    List<CompanyAllData> companyAllData = getFourPAllCompanyShare( yearno, monthno, cycleid).ToList();
                    List<CompanyAllData> top10CompanyData = companyAllData.Take(10).ToList();

                    //Getting the LPL Company Obejct
                    CompanyAllData LPLCompany = companyAllData.Where(d => d.CompanyPrefix == "LPL").FirstOrDefault();

                    //Generating Headers
                    List<ComapnyNameHeader> Header = GenerateGenericCompanyHeader(top10CompanyData);

                    // Getting list of Distinct Generic IDs
                    List<Nullable<int>> GenericIDs = genericCompanyDatas.Select(d => d.GenericID).Distinct().ToList();


                    List<GenericCompanyReport> report = new List<GenericCompanyReport>();

                    //Evaluating for Each GenericIDs
                    foreach (Nullable<int> genericID in GenericIDs)
                    {
                        int CompanyIndex = 0;

                        GenericCompanyReport rpt = new GenericCompanyReport();

                        var genericDatas = genericCompanyDatas.Where(d => d.GenericID == genericID).ToList();

                        rpt.GenericID = genericDatas[0].GenericID;
                        rpt.GenericName = genericDatas[0].GenericName;
                        rpt.GenericUnitBase = genericDatas[0].GenericUnitBase;
                        rpt.GenericUnitShare = genericDatas[0].GenericUnitShare;
                        rpt.GenericValueShare = genericDatas[0].GenericValueShare;
                        rpt.IsLabaid = genericDatas[0].IsLabaid;

                        //Assigning LPL Value to report - Company0
                        GenericCompanyValue LPLValue = new GenericCompanyValue();
                        AssignLPLGenericCompanyData(genericDatas, LPLValue, LPLCompany);
                        rpt.Company0 = LPLValue;
                    

                        GenericCompanyValue Total = new GenericCompanyValue();
                        Total.CompanyID = 0;
                        Total.CompanyName = "Total";
                        Total.SharePercentage = 0;
                        Total.Rank = 0;

                        //Evaluating for that specific genericID, for each Company
                        foreach (CompanyAllData cdata in top10CompanyData)
                        {
                            GenericCompanyValue companyValue = new GenericCompanyValue();

                            var data = genericDatas.FirstOrDefault(d => d.CompanyID == cdata.CompanyID);

                            companyValue.CompanyID = cdata.CompanyID;
                            companyValue.CompanyName = cdata.CompanyName;

                            if (data == null)
                            {
                                companyValue.SharePercentage = 0;
                                companyValue.Rank = 0;

                            }
                            else
                            {
                                Total.SharePercentage += data.PresUnitShare;
                                companyValue.SharePercentage = data.PresUnitShare;
                                companyValue.Rank = data.UnitRank;
                            }

                            AssignGenericCompanyData(rpt, companyValue, CompanyIndex);

                            CompanyIndex++;
                            
                        }

                        GenericCompanyValue OtherValues = new GenericCompanyValue();
                        AssignOthersGenericCompanyData(genericDatas, OtherValues, top10CompanyData);
                        rpt.Company11 = OtherValues;

                        Total.SharePercentage += OtherValues.SharePercentage;
                        rpt.Company12 = Total;

                        report.Add(rpt);
                    }

                    return new { Header, report };
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        #endregion




        #region FourP Generic Other Share

        public CompanyWiseGenericData getFourPGenericOtherShare(int yearno, int monthno, int cycleid, int genericid)
        {

            try
            {
                using (DMEntities db = new DMEntities())
                {
                    var YearNo = new SqlParameter("@YearNo", yearno);
                    var MonthNo = new SqlParameter("@MonthNo", monthno);
                    var CycleID = new SqlParameter("@CycleID", cycleid);

                    // GATHERING ALL DATA
                    List<GenericCompanyData> genericCompanyDatas = db.Database.SqlQuery<GenericCompanyData>("getFourP_GenericCompanyShare @YearNo,@MonthNo,@CycleID", YearNo, MonthNo, CycleID).Where(d => d.GenericID == genericid).ToList();

                    List<CompanyAllData> companyAllData = getFourPAllCompanyShare(yearno, monthno, cycleid).ToList();
                    List<CompanyAllData> top10CompanyData = companyAllData.Take(10).ToList();
                    List<CompanyAllData> otherCompanyData = companyAllData.Skip(10).Take(companyAllData.Count - 10).ToList();

                    var top10CompanyIDs = top10CompanyData.Select(d => d.CompanyID).ToList();
                    var otherCompanyIDs = otherCompanyData.Select(d => d.CompanyID).ToList();

                    List<GenericCompanyData> Top10GenericCompanyData = new List<GenericCompanyData>();
                    List<GenericCompanyData> OtherGenericCompanyData = new List<GenericCompanyData>();

                    var hasGenericValueData = genericCompanyDatas.Where(d => d.GenericUnitBase > 0).FirstOrDefault();


                    foreach (Nullable<int> Cid in top10CompanyIDs)
                    {
                        var data = genericCompanyDatas.Where(d => d.CompanyID == Cid).FirstOrDefault();

                        if (data == null)
                        {
                            data = new GenericCompanyData();

                            var companyData = top10CompanyData.Where(d => d.CompanyID == Cid).FirstOrDefault();
                            data.CompanyID = companyData.CompanyID;
                            data.CompanyName = companyData.CompanyName;
                            data.CompanyPrefix = companyData.CompanyPrefix;

                            if(hasGenericValueData == null)
                            {
                                data.GenericID = 0;
                                data.GenericName = "";
                                data.GenericUnitBase = 0;
                                data.GenericUnitShare =0;
                                data.GenericValueShare = 0;
                            }
                            else
                            {
                                data.GenericID = hasGenericValueData.GenericID;
                                data.GenericName = hasGenericValueData.GenericName;
                                data.GenericUnitBase = hasGenericValueData.GenericUnitBase;
                                data.GenericUnitShare = hasGenericValueData.GenericUnitShare;
                                data.GenericValueShare = hasGenericValueData.GenericValueShare;
                            }

                            data.IsLabaid = companyData.CompanyPrefix == "LPL" ? true : false;
                            data.PresUnit = 0;
                            data.PresUnitShare = 0;
                            data.UnitRank = 0;
                        }
                        else
                        {
                            data.IsLabaid = data.CompanyPrefix == "LPL" ? true : false;
                        }

                        Top10GenericCompanyData.Add(data);
                    }

                    foreach (Nullable<int> Cid in otherCompanyIDs)
                    {
                        var data = genericCompanyDatas.Where(d => d.CompanyID == Cid).FirstOrDefault();

                        if (data == null)
                        {
                            data = new GenericCompanyData();

                            var companyData = otherCompanyData.Where(d => d.CompanyID == Cid).FirstOrDefault();
                            data.CompanyID = companyData.CompanyID;
                            data.CompanyName = companyData.CompanyName;
                            data.CompanyPrefix = companyData.CompanyPrefix;

                            if (hasGenericValueData == null)
                            {
                                data.GenericID = 0;
                                data.GenericName = "";
                                data.GenericUnitBase = 0;
                                data.GenericUnitShare = 0;
                                data.GenericValueShare = 0;
                            }
                            else
                            {
                                data.GenericID = hasGenericValueData.GenericID;
                                data.GenericName = hasGenericValueData.GenericName;
                                data.GenericUnitBase = hasGenericValueData.GenericUnitBase;
                                data.GenericUnitShare = hasGenericValueData.GenericUnitShare;
                                data.GenericValueShare = hasGenericValueData.GenericValueShare;
                            }

                            data.IsLabaid = companyData.CompanyPrefix == "LPL" ? true : false;
                            data.PresUnit = 0;
                            data.PresUnitShare = 0;
                            data.UnitRank = 0;
                        }
                        else
                        {
                            data.IsLabaid = data.CompanyPrefix == "LPL" ? true : false;
                        }

                        OtherGenericCompanyData.Add(data);
                    }

                    CompanyWiseGenericData companyWiseGenericData = new CompanyWiseGenericData();
                    companyWiseGenericData.Top10CompanyData = Top10GenericCompanyData;
                    companyWiseGenericData.OtherCompanyData = OtherGenericCompanyData;

                    return companyWiseGenericData;
                }
            }
            catch(Exception ex)
            {
                error = ex;
                return null;
            }
        }

        #endregion

        private List<ComapnyNameHeader> GenerateGenericCompanyHeader(List<CompanyAllData> top10CompanyData)
        {
            List<ComapnyNameHeader> report = new List<ComapnyNameHeader>();

            var companyDataReport = top10CompanyData.Where(d => d.IsLabaid == false).ToList();

            ComapnyNameHeader lpl = new ComapnyNameHeader();
            lpl.CompanyName = "Labaid Pharmaceuticals Ltd";
            lpl.CompanyPrefix = "LPL";
            report.Add(lpl);

            foreach(CompanyAllData data in top10CompanyData)
            {
                ComapnyNameHeader c = new ComapnyNameHeader();
                c.CompanyName = data.CompanyName;
                c.CompanyPrefix = data.CompanyPrefix;
                report.Add(c);
            }

            ComapnyNameHeader others = new ComapnyNameHeader();
            others.CompanyName = "Others";
            others.CompanyPrefix = "Others";
            report.Add(others);

            ComapnyNameHeader total = new ComapnyNameHeader();
            total.CompanyName = "Total";
            total.CompanyPrefix = "Total";
            report.Add(total);

            return report;
        }

        private void AssignOthersGenericCompanyData(List<GenericCompanyData> genericDatas, GenericCompanyValue companyValue, List<CompanyAllData> top10companyData)
        {
            companyValue.SharePercentage = 0;
            companyValue.CompanyID = 0;
            companyValue.CompanyName = "Others";

            var CompanyIDs = top10companyData.Select(d => d.CompanyID).ToArray();
            var otherCompanies = genericDatas.Where(x => !CompanyIDs.Contains(x.CompanyID));

            foreach (GenericCompanyData data in otherCompanies)
            {
                companyValue.SharePercentage += data.PresUnitShare;
            }
        }

        private void AssignLPLGenericCompanyData(List<GenericCompanyData> genericDatas, GenericCompanyValue LPLValue, CompanyAllData LPLCompany)
        {
            LPLValue.SharePercentage = 0;

            LPLValue.CompanyID = LPLCompany.CompanyID;
            LPLValue.CompanyName = LPLCompany.CompanyName;

            var data = genericDatas.FirstOrDefault(d => d.CompanyID == LPLCompany.CompanyID);

            if (data == null)
            {
                LPLValue.Rank = 0;
                LPLValue.SharePercentage = 0;
            }
            else
            {
                LPLValue.Rank = data.UnitRank;
                LPLValue.SharePercentage = data.PresUnitShare;
            }
        }

        private void AssignGenericCompanyData(GenericCompanyReport rpt, GenericCompanyValue companyValue, int CompanyIndex)
        {
            switch(CompanyIndex)
            {
                case 0:
                    rpt.Company1 = companyValue;
                    break;
                case 1:
                    rpt.Company2 = companyValue;
                    break;
                case 2:
                    rpt.Company3 = companyValue;
                    break;
                case 3:
                    rpt.Company4 = companyValue;
                    break;
                case 4:
                    rpt.Company5 = companyValue;
                    break;
                case 5:
                    rpt.Company6 = companyValue;
                    break;
                case 6:
                    rpt.Company7 = companyValue;
                    break;
                case 7:
                    rpt.Company8 = companyValue;
                    break;
                case 8:
                    rpt.Company9 = companyValue;
                    break;
                case 9:
                    rpt.Company10 = companyValue;
                    break;
                case 10:
                    rpt.Company11 = companyValue;
                    break;
                default:
                    break;
            }

        }

        private DoctorProductCount getDoctorProductCount(List<DoctorProduct> doctorProduct)
        {
            DoctorProductCount data = new DoctorProductCount();

            data.NoOfGeneric = doctorProduct.Select(d => d.GenericID).Distinct().Count();

            data.NoOfProduct = doctorProduct.Select(d => d.ProductID).Distinct().Count();

            data.NoOfUnit = doctorProduct.Where(d => d.CompanyPrefix != "LPL").Select(d => d.PresUnit).Sum();

            data.NoOfLPLUnit = doctorProduct.Where(d => d.CompanyPrefix == "LPL").Select(d => d.PresUnit).Sum();

            data.Total = data.NoOfUnit + data.NoOfLPLUnit;

            data.LPLValue = doctorProduct.Where(d => d.CompanyPrefix == "LPL").Select(d => d.PValue).Sum();

            return data;
        }


        #region FourP Doctor Territory Details

        public List<DoctorTerritoryDetails> getFourPDoctorTerritoryDetails(string yearno, string monthno, string cycleid, string employeeid)
        {
            try
            {
                using (DMEntities db = new DMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    var YearNo = new SqlParameter("@YearNo", yearno);
                    var MonthNo = new SqlParameter("@MonthNo", monthno);
                    var CycleID = new SqlParameter("@CycleID", cycleid);
                    var EmployeeID = new SqlParameter("@EmployeeID", employeeid);

                    return db.Database.SqlQuery<DoctorTerritoryDetails>("getFourP_DoctorTerritoryDetails @YearNo,@MonthNo,@CycleID,@EmployeeID", YearNo, MonthNo, CycleID, EmployeeID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        #endregion





        #region FourP Doctor Location Share

        public List<DoctorShare> getFourPDoctorLocationShare(string yearno, string monthno, string cycleid, string regionid, string areaid, string territoryid)
        {
            regionid = String.IsNullOrEmpty(regionid) ? "0" : regionid;
            areaid = String.IsNullOrEmpty(areaid) ? "0" : areaid; ;
            territoryid = String.IsNullOrEmpty(territoryid) ? "0" : territoryid;

            try
            {
                using (DMEntities db = new DMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    var YearNo = new SqlParameter("@YearNo", yearno);
                    var MonthNo = new SqlParameter("@MonthNo", monthno);
                    var CycleID = new SqlParameter("@CycleID", cycleid);
                    var RegionID = new SqlParameter("@RegionID", regionid);
                    var AreaID = new SqlParameter("@AreaID", areaid);
                    var TerritoryID = new SqlParameter("@TerritoryID", territoryid);

                    return db.Database.SqlQuery<DoctorShare>("getFourP_DoctorLocationShare @YearNo,@MonthNo,@CycleID,@RegionID,@AreaID,@TerritoryID", YearNo, MonthNo, CycleID, RegionID, AreaID, TerritoryID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        #endregion




        #region FourP Doctor Product

        public List<DoctorProduct> getFourPDoctorProduct(string regionid, string areaid, string territoryid, string doctorid)
        {
            try
            {
                using (DMEntities db = new DMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    var RegionID = new SqlParameter("@RegionID", regionid);
                    var AreaID = new SqlParameter("@AreaID", areaid);
                    var TerritoryID = new SqlParameter("@TerritoryID", territoryid);
                    var DoctorID = new SqlParameter("@DoctorID", doctorid);


                    return db.Database.SqlQuery<DoctorProduct>("getFourP_DoctorProduct @RegionID,@AreaID,@TerritoryID,@DoctorID", RegionID, AreaID, TerritoryID, DoctorID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        #endregion





        #region FourP SKU Wise Share

        public List<SKUWiseData> getFourPSKUWiseShare(string yearno, string monthno, string cycleid, string genericid)
        {
            try
            {
                using (DMEntities db = new DMEntities())
                {
                    var YearNo = new SqlParameter("@YearNo", yearno);
                    var MonthNo = new SqlParameter("@MonthNo", monthno);
                    var CycleID = new SqlParameter("@CycleID", cycleid);
                    var GenericID = new SqlParameter("@GenericID", genericid);

                    return db.Database.SqlQuery<SKUWiseData>("getFourP_SKUWiseShare @YearNo,@MonthNo,@CycleID,@GenericID", YearNo, MonthNo, CycleID, GenericID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        #endregion





        #region FourP Region Wise Share

        public List<DoctorShare> getFourPRegionWiseShare(string yearno, string monthno, string cycleid, string territoryid)
        {
            try
            {
                using (DMEntities db = new DMEntities())
                {
                    var YearNo = new SqlParameter("@YearNo", yearno);
                    var MonthNo = new SqlParameter("@MonthNo", monthno);
                    var CycleID = new SqlParameter("@CycleID", cycleid);
                    var TerritoryID = new SqlParameter("@TerritoryID", territoryid);

                    return db.Database.SqlQuery<DoctorShare>("getFourP_RegionWiseShare @YearNo,@MonthNo,@CycleID,@TerritoryID", YearNo, MonthNo, CycleID, TerritoryID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        #endregion





        #region FourP Doctor Territory Share

        public List<DoctorShare> getFourPDoctorTerritoryShare(int yearno, int monthno, int cycleid, string territoryid)
        {
            try
            {
                using (DMEntities db = new DMEntities())
                {
                    var YearNo = new SqlParameter("@YearNo", yearno);
                    var MonthNo = new SqlParameter("@MonthNo", monthno);
                    var CycleID = new SqlParameter("@CycleID", cycleid);
                    var TerritoryID = new SqlParameter("@TerritoryID", territoryid);

                    return db.Database.SqlQuery<DoctorShare>("getFourP_DoctorTerritoryShare @YearNo,@MonthNo,@CycleID,@TerritoryID", YearNo, MonthNo, CycleID, TerritoryID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        #endregion





        #region FourP Cycle Date

        public object getFourPCycleDate()
        {
            try
            {
                List<FourPCycleData> data = getFourPCycleDatas();

                List<Nullable<int>> Years = data.Select(d => d.YearNo).Distinct().OrderBy(d => d.Value).ToList();
                List<Nullable<int>> months = data.Select(d => d.MonthNo).Distinct().OrderBy(d => d.Value).ToList();


                List<Month> Months = new List<Month>();

                for (int i = 0; i < months.Count; i++)
                {
                    Month m = new Month();
                    m.MonthNo = months[i];
                    m.MonthName = TimeConvert.getMonthName(months[i].Value);

                    Months.Add(m);
                }

                return new { Years, Months };
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        #endregion





        #region FourP Cycle

        public List<Cycle> getFourPCycle(int yearno, int monthno)
        {
            try
            {
                List<FourPCycleData> data = getFourPCycleDatas();

                List<Nullable<int>> Years = data.Select(d => d.YearNo).Distinct().ToList();
                List<Nullable<int>> Months = data.Select(d => d.MonthNo).Distinct().ToList();

                List<Cycle> Cycles = new List<Cycle>();

                List<Nullable<int>> CycleIDs = data.Where(d => d.YearNo == yearno && d.MonthNo == monthno).Select(d => d.CycleID).Distinct().OrderBy(d => d.Value).ToList();
                List<string> CycleNames = data.Where(d => d.YearNo == yearno && d.MonthNo == monthno).Select(d => d.CycleName).Distinct().OrderBy(d => d).ToList();

                for (int i = 0; i < CycleIDs.Count; i++)
                {
                    Cycle c = new Cycle();
                    c.CycleID = CycleIDs[i];
                    c.CycleName = CycleNames[i];

                    Cycles.Add(c);
                }

                return Cycles;
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }

        }

        #endregion




        private List<FourPCycleData> getFourPCycleDatas()
        {
            try
            {
                using (DMEntities db = new DMEntities())
                {
                    List<FourPCycleData> data = db.Database.SqlQuery<FourPCycleData>("getFourPCycleData").ToList();

                    return data;
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }



        #region FourP Company Cycle Share


        public object getFourPCompanyCycleShare()
        {
            //Getting All the Companies
            List<CompanyAllData> companyAllInfo = getFourPCompanyInfoByUnitRank();
            List<CompanyAllData> top20CompanyData = companyAllInfo.Take(20).ToList();
            List<CompanyAllData> otherCompanyInfo = companyAllInfo.Skip(20).ToList();
            CompanyAllData LPLComapny = companyAllInfo.Where(d => d.CompanyPrefix == "LPL").FirstOrDefault();
            List<Nullable<int>> top20CompanyIDs = top20CompanyData.Select(d => d.CompanyID).ToList();

            //Generating the headers required for TOP 20 COMPANIES
            ComapnyNameHeader LPLHeader = new ComapnyNameHeader();
            LPLHeader.CompanyPrefix = LPLComapny.CompanyPrefix;
            LPLHeader.CompanyName = LPLComapny.CompanyName;
            List<ComapnyNameHeader> Headers = GenerateLocationCompanyHeader(top20CompanyData);
            Headers.Insert(0, LPLHeader);

            //Gettings the Cycle Datas
            List<FourPCycleData> cycleDatas = getFourPCycleDatas();

            //CompanyCycleData
            List<CompanyCycleData> companyCycleData = getFourPCompanyCycleData();
            companyCycleData = companyCycleData.Select(c => { c.UnitShare = Decimal.Round(c.UnitShare.Value, 3); return c; }).ToList();

            List<CompanyCycleReport> CycleReportSummary = new List<CompanyCycleReport>();

            foreach (FourPCycleData cycleData in cycleDatas)
            {
                CompanyCycleReport cycleReport = new CompanyCycleReport();

                List<CompanyCycleData> companyCycleReport = companyCycleData.Where(d => d.YearNo == cycleData.YearNo && d.MonthNo == cycleData.MonthNo && d.CycleID == cycleData.CycleID).ToList();

                cycleReport.ProcessMonth = cycleData.MonthName + ", "+ cycleData.YearNo;
                cycleReport.ProcessCycle = cycleData.CycleName;
                cycleReport.YearNo = companyCycleReport[0].YearNo;
                cycleReport.MonthNo = companyCycleReport[0].MonthNo;
                cycleReport.CycleID = companyCycleReport[0].CycleID;
                cycleReport.CycleBase = companyCycleReport[0].CycleBase;

                CompanyCycleData LPLCompanyCycleReport = companyCycleReport.Where(d => d.CompanyPrefix=="LPL").FirstOrDefault();

                CompanyCycleValue LPL = new CompanyCycleValue();
                LPL.CompanyID = LPLCompanyCycleReport.CompanyID;
                LPL.CompanyName = LPLCompanyCycleReport.CompanyName;
                LPL.CompanyBase = LPLCompanyCycleReport.Unit;
                LPL.UnitRank = LPLCompanyCycleReport.UnitRank;
                LPL.UnitShare = LPLCompanyCycleReport.UnitShare;
                LPL.Value = LPLCompanyCycleReport.Value;
                LPL.ValueShare = LPLCompanyCycleReport.ValueShare;

                cycleReport.Company1 = LPL;

                int CompanyIndex = 1;

                foreach (CompanyAllData cdata in top20CompanyData)
                {
                    CompanyCycleData companyCycle = companyCycleReport.Where(d => d.CompanyID == cdata.CompanyID).FirstOrDefault();

                    CompanyCycleValue companyValue = new CompanyCycleValue();
                    companyValue.CompanyID = companyCycle.CompanyID;
                    companyValue.CompanyName = companyCycle.CompanyName;
                    companyValue.CompanyBase = companyCycle.Unit;
                    companyValue.UnitRank = companyCycle.UnitRank;
                    companyValue.UnitShare = companyCycle.UnitShare;
                    companyValue.Value = companyCycle.Value;
                    companyValue.ValueShare = companyCycle.ValueShare;

                    AssignCompanyCycleData(cycleReport, companyValue, CompanyIndex);

                    CompanyIndex++;
                }

                CompanyCycleValue Others = new CompanyCycleValue();
                Others.CompanyID = 0;
                Others.CompanyName = "Others";
                Others.CompanyBase = 0;
                Others.UnitRank = 0;
                Others.UnitShare = 0;
                Others.Value = 0;
                Others.ValueShare = 0;

                var otherCompanies = companyCycleReport.Where(x => !top20CompanyIDs.Contains(x.CompanyID));

                foreach (CompanyCycleData data in otherCompanies)
                {
                    Others.CompanyBase += data.Unit;
                    Others.UnitShare += Decimal.Round(data.UnitShare.Value,3);
                    Others.Value += data.Value;
                    Others.ValueShare += Decimal.Round(data.ValueShare.Value, 3);
                }

                cycleReport.Company22 = Others;

                CycleReportSummary.Add(cycleReport);
            }

            return new { Headers, CycleReportSummary };
        }

        private void AssignCompanyCycleData(CompanyCycleReport rpt, CompanyCycleValue companyValue, int CompanyIndex)
        {
            switch (CompanyIndex)
            {
                case 0:
                    rpt.Company1 = companyValue;
                    break;
                case 1:
                    rpt.Company2 = companyValue;
                    break;
                case 2:
                    rpt.Company3 = companyValue;
                    break;
                case 3:
                    rpt.Company4 = companyValue;
                    break;
                case 4:
                    rpt.Company5 = companyValue;
                    break;
                case 5:
                    rpt.Company6 = companyValue;
                    break;
                case 6:
                    rpt.Company7 = companyValue;
                    break;
                case 7:
                    rpt.Company8 = companyValue;
                    break;
                case 8:
                    rpt.Company9 = companyValue;
                    break;
                case 9:
                    rpt.Company10 = companyValue;
                    break;
                case 10:
                    rpt.Company11 = companyValue;
                    break;
                case 11:
                    rpt.Company12 = companyValue;
                    break;
                case 12:
                    rpt.Company13 = companyValue;
                    break;
                case 13:
                    rpt.Company14 = companyValue;
                    break;
                case 14:
                    rpt.Company15 = companyValue;
                    break;
                case 15:
                    rpt.Company16 = companyValue;
                    break;
                case 16:
                    rpt.Company17 = companyValue;
                    break;
                case 17:
                    rpt.Company18 = companyValue;
                    break;
                case 18:
                    rpt.Company19 = companyValue;
                    break;
                case 19:
                    rpt.Company20 = companyValue;
                    break;
                case 20:
                    rpt.Company21 = companyValue;
                    break;
                case 21:
                    rpt.Company22 = companyValue;
                    break;
                default:
                    break;
            }

        }

        private List<CompanyAllData> getFourPCompanyInfoByUnitRank()
        {
            try
            {
                using (DMEntities db = new DMEntities())
                {
                    return db.Database.SqlQuery<CompanyAllData>("getFourP_RankWiseCompany").ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        private List<CompanyCycleData> getFourPCompanyCycleData(string yearno="", string monthno="", string cycleid="")
        {
            try
            {
                using (DMEntities db = new DMEntities())
                {
                    var YearNo = new SqlParameter("@YearNo", yearno);
                    var MonthNo = new SqlParameter("@MonthNo", monthno);
                    var CycleID = new SqlParameter("@CycleID", cycleid);

                    if (String.IsNullOrEmpty(yearno) || String.IsNullOrEmpty(monthno) || String.IsNullOrEmpty(cycleid))
                        return db.Database.SqlQuery<CompanyCycleData>("getFourP_CompanyCycleShare").ToList();
                    else
                        return db.Database.SqlQuery<CompanyCycleData>("getFourP_OtherCompanyCycleShare @YearNo,@MonthNo,@CycleID", YearNo, MonthNo, CycleID).ToList();

                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        #endregion



        public object getFourPOtherCompanyCycleShare(string yearno, string monthno, string cycleid)
        {


            //CompanyCycleData

            List<CompanyCycleData> companyCycleData = getFourPCompanyCycleData(yearno, monthno, cycleid);

            companyCycleData = companyCycleData.Select(c => { c.UnitShare = Decimal.Round(c.UnitShare.Value, 3); return c; }).ToList();

            List<CompanyAllData> companyAllInfo = getFourPCompanyInfoByUnitRank();

            var top20CompanyInfo = companyAllInfo.Take(20).ToList();
            var CompanyIDs = top20CompanyInfo.Select(d => d.CompanyID).ToList();

            List<CompanyCycleData> Top20Company = new List<CompanyCycleData>();

            List<CompanyCycleData> OtherCompany = new List<CompanyCycleData>();

            foreach (CompanyAllData company in top20CompanyInfo)
            {
                CompanyCycleData cdata = companyCycleData.Where(d => d.CompanyID == company.CompanyID).FirstOrDefault();

                if (cdata != null)
                    Top20Company.Add(cdata);
                else
                {
                    CompanyCycleData data = new CompanyCycleData();

                    data.YearNo = Convert.ToInt32(yearno);
                    data.MonthNo = Convert.ToInt32(monthno);
                    data.CycleID = Convert.ToInt32(cycleid);

                    data.CompanyID = company.CompanyID;
                    data.CompanyName = company.CompanyName;
                    data.CompanyPrefix = company.CompanyPrefix;

                    data.CycleBase = 0;
                    data.Unit = 0;
                    data.UnitShare = 0;
                    data.Value = 0;
                    data.ValueShare = 0;
                    data.UnitRank = 0;

                    Top20Company.Add(data);
                }
            }

            OtherCompany = companyCycleData.Where(d => !CompanyIDs.Contains(d.CompanyID)).ToList();


            //var otherThen20CompanyIDs = companyAllInfo.Where(d => !CompanyIDs.Contains(d.CompanyID));
            //foreach (CompanyAllData company in otherThen20CompanyInfo)
            //{
            //    CompanyCycleData cdata = companyCycleData.Where(d => d.CompanyID == company.CompanyID).FirstOrDefault();

            //    if (cdata != null)
            //        OtherCompany.Add(cdata);
            //    else
            //    {
            //        CompanyCycleData data = new CompanyCycleData();

            //        data.YearNo = Convert.ToInt32(yearno);
            //        data.MonthNo = Convert.ToInt32(monthno);
            //        data.CycleID = Convert.ToInt32(cycleid);

            //        data.CompanyID = company.CompanyID;
            //        data.CompanyName = company.CompanyName;
            //        data.CompanyPrefix = company.CompanyPrefix;

            //        data.CycleBase = 0;
            //        data.Unit = 0;
            //        data.UnitShare = 0;
            //        data.Value = 0;
            //        data.ValueShare = 0;
            //        data.UnitRank = 0;

            //        OtherCompany.Add(data);
            //    }
            //}


            //CompanyCycleData
            //List<CompanyCycleData> companyCycleData = getFourPCompanyCycleData(yearno, monthno, cycleid);

            //List<CompanyCycleData> Top20Company = companyCycleData.Take(20).ToList();
            //List<CompanyCycleData> OtherCompany = companyCycleData.Skip(20).ToList();

            return new { Top20Company, OtherCompany };
        }


        #region Territory Monthly Share

        public List<TerritoryMonthShare> getFourPTerritoryWisePrescriptionShare(int yearno, int monthno, decimal sharestart, decimal shareend, string regionid)
        {
            try
            {
                using (DMEntities db = new DMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    var YearNo = new SqlParameter("@YearNo", yearno);
                    var MonthNo = new SqlParameter("@MonthNo", monthno);
                    var PresShareStart = new SqlParameter("@PresShareStart", sharestart);
                    var PresShareEnd = new SqlParameter("@PresShareEnd", shareend);
                    var RegionID = new SqlParameter("@RegionID", regionid);

                    return db.Database.SqlQuery<TerritoryMonthShare>("getFourP_TerritoryMonthWiseShare @YearNo,@MonthNo,@PresShareStart,@PresShareEnd,@RegionID", YearNo, MonthNo, PresShareStart, PresShareEnd,  RegionID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }


        #endregion


        public object getFourPTerritoryWiseMonthMultipleReport(int yearno, int monthno, string territoryid, string reporttype, int genericid, int companyid)
        {
            try
            {
                using (DMEntities db = new DMEntities())
                {
                    db.Configuration.LazyLoadingEnabled = false;

                    if (reporttype == "generic")
                    {
                        var YearNo = new SqlParameter("@YearNo", yearno);
                        var MonthNo = new SqlParameter("@MonthNo", monthno);
                        var TerritoryID = new SqlParameter("@TerritoryID", territoryid);
                        var ReportType = new SqlParameter("@ReportType", reporttype);

                        return db.Database.SqlQuery<TerritoryWiseGenericMonthShare>
                                ("getFourP_TerritoryWiseMonthMultipleReport " +
                                " @YearNo,@MonthNo,@TerritoryID,@ReportType", 
                                   YearNo, MonthNo, TerritoryID, ReportType
                                ).ToList();
                    }

                    if (reporttype == "company")
                    {
                        var YearNo = new SqlParameter("@YearNo", yearno);
                        var MonthNo = new SqlParameter("@MonthNo", monthno);
                        var TerritoryID = new SqlParameter("@TerritoryID", territoryid);
                        var ReportType = new SqlParameter("@ReportType", reporttype);
                        var GenericID = new SqlParameter("@GenericID", genericid);

                        return db.Database.SqlQuery<TerritoryWiseCompanyMonthShare>(
                            "getFourP_TerritoryWiseMonthMultipleReport " +
                            " @YearNo,@MonthNo,@TerritoryID,@ReportType,@GenericID", 
                            YearNo, MonthNo, TerritoryID, ReportType, GenericID
                            ).ToList();
                    }

                    if (reporttype == "sku")
                    {
                        var YearNo = new SqlParameter("@YearNo", yearno);
                        var MonthNo = new SqlParameter("@MonthNo", monthno);
                        var TerritoryID = new SqlParameter("@TerritoryID", territoryid);
                        var ReportType = new SqlParameter("@ReportType", reporttype);
                        var GenericID = new SqlParameter("@GenericID", genericid);

                        return db.Database.SqlQuery<TerritoryWiseSKUMonthShare>(
                            "getFourP_TerritoryWiseMonthMultipleReport " +
                            " @YearNo,@MonthNo,@TerritoryID,@ReportType,@GenericID",
                            YearNo, MonthNo, TerritoryID, ReportType, GenericID
                            ).ToList();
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

    }
}
