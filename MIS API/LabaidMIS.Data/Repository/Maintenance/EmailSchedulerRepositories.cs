using LabaidMIS.Classes.Maintenance;
using LabaidMIS.Data.Models.MIS;
using System;

namespace LabaidMIS.Data.Repository.Maintenance
{
    public class EmailSchedulerRepositories
    {
        public Exception error = new Exception();

        public Boolean saveEmailSchedule(EmailSchedulerNew newSchedule)
        {
            try
            {
                using (MaintenanceEntities db = new MaintenanceEntities())
                {
                    // New Schedule
                    EmailSchedule newSch = new EmailSchedule();

                    newSch.ScheduleName = newSchedule.ScheduleName;
                    newSch.EmailSubject = newSchedule.EmailSubject;
                    newSch.EmailContent = newSchedule.EmailContent;
                    newSch.URL = newSchedule.URL;

                    newSch.AttachmentFilename = newSchedule.AttachmentFilename;
                    newSch.TagName = newSchedule.TagName;

                    newSch.CreatedOn = DateTime.Now;
                    newSch.IsActive = true;
                    newSch.CreatedByID = newSchedule.CreatedByID;

                    db.EmailSchedules.Add(newSch);
                    db.SaveChanges();

                    int newScheduleID = newSch.ID;

                    // Email Recepient
                    string[] emps = newSchedule.EmailRecipients.Split(';');
                    foreach (string employeeID in emps)
                    {
                        if (string.IsNullOrEmpty(employeeID)) continue;

                        EmailSchedule_Recepient er = new EmailSchedule_Recepient();

                        er.EmailScheduleID = newScheduleID;
                        er.RecepientEmployeeID = employeeID;

                        db.EmailSchedule_Recepient.Add(er);
                        db.SaveChanges();
                    }

                    // Schedule

                    EmailSchedule_Schedule es = new EmailSchedule_Schedule();

                    es.EmailScheduleID = newScheduleID;
                    es.IsDaily = newSchedule.IsDaily;
                    es.IsMonthly = newSchedule.IsMonthly;
                    es.IsWeekly = newSchedule.IsWeekly;

                    es.Hour1 = newSchedule.Hour1;
                    es.Hour2 = newSchedule.Hour2;
                    es.Hour3 = newSchedule.Hour3;

                    es.Satureday = newSchedule.Satureday;
                    es.Sunday = newSchedule.Sunday;
                    es.Monday = newSchedule.Monday;
                    es.Tuesday = newSchedule.Tuesday;
                    es.Wednesday = newSchedule.Wednesday;
                    es.Thursday = newSchedule.Thursday;
                    es.Friday = newSchedule.Friday;

                    db.EmailSchedule_Schedule.Add(es);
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