using LabaidMIS.Classes.Sales;
using LabaidMIS.Data.Models.PROCESSERVER;
using System;
using System.Collections.Generic;
using System.Data.SqlClient;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LabaidMIS.Data.Repository.Sales
{
    public class DoctorTerritoryMapRepositories
    {
        public Exception error = new Exception();

        public List<DoctorTerritroyList> getAllDoctorInfo(string employeeid)
        {
            try
            {
                using (DMEntities db = new DMEntities())
                {
                    var EmployeeID = new SqlParameter("@EmployeeID", employeeid);

                    return db.Database.SqlQuery<DoctorTerritroyList>("getAllDoctorTerritoryList @EmployeeID", EmployeeID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }

        }

        public Boolean mapDoctorTerritory(DoctorTerritoryMapEntry entry)
        {
            try
            {
                using (DMEntities db = new DMEntities())
                {
                    // Finding existing  DocTerritory

                    string[] dIDs = entry.DoctorID.Split(',');

                    foreach (string DoctorID in dIDs)
                    {
                        if (!string.IsNullOrEmpty(DoctorID))
                        {
                            DocTerritory dt = db.DocTerritories.Where(o => o.DoctorCode == DoctorID).FirstOrDefault();

                            DocTerritory newdt = new DocTerritory();

                            newdt.TerritoryID = entry.TerritoryID;
                            newdt.DoctorCode = DoctorID;
                            newdt.TeamCode = "PH";

                            if (dt != null)
                            {
                                db.DocTerritories.Remove(dt);
                            }

                            db.DocTerritories.Add(newdt);
                        }
                    }

                    AddDcotorTerritoryLog("ADD NEW", entry.TerritoryID, entry.DoctorID, entry.EmployeeID);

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

        public object getDoctorBySearch(string searchtext)
        {
            try
            {
                using (DMEntities db = new DMEntities())
                {
                    string jsonString = Library.JSONSerialize.DecodeBase64(searchtext);

                    var SearchText = new SqlParameter("@SearchText", jsonString);

                    return db.Database.SqlQuery<DoctorTerritroyList>("getDoctorBySearch @SearchText", SearchText).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public object getDoctorInfo(string territoryid)
        {
            try
            {
                using (DMEntities db = new DMEntities())
                {
                    var TerritoryID = new SqlParameter("@TerritoryID", territoryid);

                    return db.Database.SqlQuery<DoctorTerritroyList>("getUnassignedDoctorList @TerritoryID", TerritoryID).ToList();
                }
            }
            catch (Exception ex)
            {
                error = ex;
                return null;
            }
        }

        public Boolean deleteDoctorTerritory(string territoryid, string doctorid, string employeeid)
        {
            try
            {
                using (DMEntities db = new DMEntities())
                {
                    // Finding existing  DocTerritory

                    if (String.IsNullOrEmpty(territoryid))
                    {
                        DocTerritory dt = db.DocTerritories.Where(o => o.DoctorCode == doctorid).FirstOrDefault();

                        if (dt != null)
                        {
                            db.DocTerritories.RemoveRange(db.DocTerritories.Where(o => o.DoctorCode == doctorid));

                            db.SaveChanges();

                            AddDcotorTerritoryLog("DELETE ALL", "ALL", doctorid, employeeid);
                        }
                    }
                    else
                    {
                        DocTerritory dt = db.DocTerritories.Where(o => o.DoctorCode == doctorid && o.TerritoryID == territoryid).FirstOrDefault();

                        if (dt != null)
                        {
                            db.DocTerritories.Remove(dt);
                            db.SaveChanges();

                            AddDcotorTerritoryLog("DELETE", territoryid, doctorid, employeeid);
                        }
                    }

                }
                return true;
            }
            catch (Exception ex)
            {
                error = ex;
                return false;
            }
        }

        private bool AddDcotorTerritoryLog(string logMessage, string territoryid, string doctorid, string employeeid)
        {
            try
            {
                using (DMEntities db = new DMEntities())
                {
                    // Finding existing  DocTerritory

                    DoctorTerritoryMapLog log = new DoctorTerritoryMapLog();

                    log.LogDetails = logMessage;
                    log.TerritoryID = territoryid;
                    log.DoctorID = doctorid;
                    log.AddedBy = employeeid;
                    log.DateAdded = DateTime.Now;

                    db.DoctorTerritoryMapLogs.Add(log);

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
    }
}
