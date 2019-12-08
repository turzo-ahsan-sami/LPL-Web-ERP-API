using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace LabaidMIS.Classes.Sales
{
    public class DoctorTerritroyList
    {
        public string TerritoryID { get; set; }

        public string TerritoryName { get; set; }
        public string DoctorCode { get; set; }
        public string DoctorName { get; set; }
        public string Degree { get; set; }
        public string Designation { get; set; }

        public Nullable<int> SpecialityID { get; set; }
        public string Speciality { get; set; }
        public string Mobile { get; set; }
        public string EmailID { get; set; }
        public Nullable<DateTime> BirthDay { get; set; }

        public Nullable<DateTime> MarriageDay { get; set; }
        public string PotentialLevel { get; set; }
        public string ChamberAddress { get; set; }
        public string HChamberAddress { get; set; }
        public string Likings { get; set; }

        public string Dislikings { get; set; }
        public string PreftoLabaid { get; set; }
        public string Comments { get; set; }
        public string AvgNoofPatient { get; set; }
        public string AvgNoofPres { get; set; }

        public string ReftoLabaid { get; set; }
        public string ReftoOther { get; set; }
        public string TypeofPatient { get; set; }
        public string SupportiveMedicine { get; set; }
        public string ChoiceofProducts { get; set; }

        public string ApproachtoGenPres { get; set; }
        public string PatientsInvNo { get; set; }
        public string LabDiagPatientsNo { get; set; }
        public string DiagLabFasc { get; set; }
        public string LabDiagTestFavor { get; set; }

        public string RefPatientNo { get; set; }
        public string HospitalDemand { get; set; }
        public string HospitalComments { get; set; }
        public string GenRef1 { get; set; }
        public string GenRef2 { get; set; }

        public string GenRef3 { get; set; }
        public string GenRef4 { get; set; }
        public string GenRef5 { get; set; }
        public string PresCom1 { get; set; }
        public string PresCom2 { get; set; }

        public string PresCom3 { get; set; }
        public string PresCom4 { get; set; }
        public string PresCom5 { get; set; }
        public string CompetitorsActivity { get; set; }
        public string MPersonName { get; set; }

        public string MPersonDesignation { get; set; }
        public string MPersonMobile { get; set; }
    }
}
