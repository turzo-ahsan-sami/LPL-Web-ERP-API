var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Component } from '@angular/core';
//Service
import { UserService } from '../../../services/user.service';
import { MISService } from '../../../services/mis.service';
import { AuthGuard } from '../../../authGuard.guard';
import { Library } from '../../../library/library';
import { AlertMessage } from "../../../library/AlertMessage";
let EmailScheduler = class EmailScheduler {
    constructor(userService, authGuard, misService) {
        this.userService = userService;
        this.authGuard = authGuard;
        this.misService = misService;
        // Scheduled Emails
        this.ScheduledEmails = [];
        // Schedule Email
        this.isEmailSchedule = false;
        this.searchText = "";
        this.Employees = [];
        this.SelectedRecipients = [];
        this.daysOfWeek = [];
        this.hoursOfDay = [];
        this.ScheduleType = "";
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        for (var x = 0; x < 7; x++) {
            this.daysOfWeek.push({
                'DayName': moment().startOf('week').add(x - 1, 'days').format('dddd'),
                'IsSelected': false
            });
        }
        this.hoursOfDay = Array.apply(0, Array(25)).map(function (_, i) { return i.toString(); });
        this.clearSelection();
        this.getEmployeesList();
        this.getScheduledEmails();
    }
    getScheduledEmails() {
        this.ScheduledEmails = [];
        this.misService.getScheduledEmails()
            .subscribe(data => this.setScheduledEmails(data), error => AlertMessage.setErrorMessage(error));
    }
    setScheduledEmails(data) {
        this.ScheduledEmails = data;
    }
    clearSelection() {
        this.ScheduleName = "";
        this.Subject = "";
        this.URL = "";
        this.TagName = "";
        this.Content = "";
        this.Hour1 = "0";
        this.Hour2 = "0";
        this.Hour3 = "0";
        this.ScheduleType = "";
        this.SelectedRecipients = [];
    }
    editScheduledEmail(scheduledEmail) {
        this.clearSelection();
        this.ScheduleID = scheduledEmail.ID;
        this.ScheduleName = scheduledEmail.ScheduleName;
        this.Subject = scheduledEmail.EmailSubject;
        this.URL = scheduledEmail.URL;
        this.TagName = scheduledEmail.TagName;
        this.Content = scheduledEmail.EmailContent;
        this.isEmailSchedule = true;
    }
    scheduleNewEmail() {
        this.clearSelection();
        this.ScheduleID = 0;
        this.isEmailSchedule = true;
    }
    getEmployeesList() {
        this.userService.getOfficeActiveEmployeesList('HO')
            .subscribe(data => this.setEmployeesList(data), error => AlertMessage.setErrorMessage(error));
    }
    setEmployeesList(data) {
        this.Employees = data;
        this.searchText = "";
    }
    searchEmployeeOnEnter(event) {
        if (event.key == "Enter")
            this.searchEmployee();
    }
    searchEmployee() {
        this.userService.searchEmployee(this.searchText)
            .subscribe(data => this.setEmployeesList(data), error => AlertMessage.setErrorMessage(error));
    }
    setSearch(searchText) {
        this.searchText = searchText;
        this.searchEmployee();
    }
    selectRecipient(selectedRecipient) {
        for (var employee of this.Employees) {
            if (employee.EmployeeID == selectedRecipient.EmployeeID)
                employee['IsSelected'] = !employee['IsSelected'];
        }
        if (selectedRecipient['IsSelected']) {
            var exists = 0;
            for (var recipient of this.SelectedRecipients) {
                if (recipient.EmployeeID == selectedRecipient.EmployeeID) {
                    exists = 1;
                }
            }
            if (exists == 0)
                this.SelectedRecipients.push(selectedRecipient);
        }
        else if (!selectedRecipient['IsSelected']) {
            this.SelectedRecipients.splice(this.SelectedRecipients.findIndex(v => v.EmployeeID == selectedRecipient.EmployeeID), 1);
        }
    }
    deleteRecipient(selectedRecipient) {
        this.SelectedRecipients.splice(this.SelectedRecipients.findIndex(v => v.EmployeeID == selectedRecipient.EmployeeID), 1);
    }
    setScheduleType(scheduleType) {
        this.ScheduleType = scheduleType;
        if (this.ScheduleType == 'Monthly' || this.ScheduleType == 'Weekly') {
            for (var day of this.daysOfWeek)
                day['IsSelected'] = false;
        }
        else if (this.ScheduleType == 'Daily') {
            for (var day of this.daysOfWeek)
                day['IsSelected'] = true;
        }
    }
    ScheduleEmail() {
        var IsDaily = false, IsWeekly = false, IsMonthly = false;
        if (this.ScheduleType == "") {
            AlertMessage.Warning = "Please Select Schedule Type:  Daily, Weekly or Monthly.";
        }
        else {
            if (this.ScheduleType == 'Monthly')
                IsDaily = false, IsWeekly = false, IsMonthly = true;
            else if (this.ScheduleType == 'Weekly')
                IsDaily = false, IsWeekly = true, IsMonthly = false;
            else if (this.ScheduleType == 'Daily')
                IsDaily = true, IsWeekly = false, IsMonthly = false;
        }
        var Satureday = this.daysOfWeek[0]['IsSelected'];
        var Sunday = this.daysOfWeek[1]['IsSelected'];
        var Monday = this.daysOfWeek[2]['IsSelected'];
        var Tuesday = this.daysOfWeek[3]['IsSelected'];
        var Wednesday = this.daysOfWeek[4]['IsSelected'];
        var Thursday = this.daysOfWeek[5]['IsSelected'];
        var Friday = this.daysOfWeek[6]['IsSelected'];
        var monthlyEmailDate = Library.convertToMySqlDate(this.monthlyEmailDate);
        var EmailRecipientslength = Library.getLength(this.SelectedRecipients);
        var EmailRecipients = '';
        if (EmailRecipientslength > 0) {
            for (var x = 0; x < EmailRecipientslength; x++) {
                EmailRecipients += this.SelectedRecipients[x]['EmployeeID'] + ';';
            }
        }
        else {
            AlertMessage.Warning = "Please Select At Least One Recipient.";
        }
        if (this.ScheduleType != "" && EmailRecipientslength > 0) {
            setTimeout("showLoader()", 100);
            this.misService.SaveNewEmailSchedule(this.ScheduleID, this.ScheduleName, this.Subject, this.Content, this.URL, this.TagName, EmailRecipients, IsDaily, IsWeekly, IsMonthly, Satureday, Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, this.Hour1, this.Hour2, this.Hour3, this.user['employeeid'])
                .subscribe(res => this.EmailScheduleSuccess('Scheduled'), error => AlertMessage.Error = error);
        }
    }
    EmailScheduleSuccess(res) {
        AlertMessage.Message = "Successfully " + res + " Email";
        this.clearSelection();
        this.getScheduledEmails();
        this.isEmailSchedule = false;
        setTimeout("hideLoader()", 2000);
        setTimeout("initJS()", 100);
    }
    deleteScheduledEmail(item) {
        this.misService.deleteScheduledEmail(item.ID)
            .subscribe(res => this.EmailScheduleSuccess('Deleted'), error => AlertMessage.setErrorMessage(error));
    }
    selectHour(hour, status) {
        if (status == 1)
            this.Hour1 = hour;
        if (status == 2)
            this.Hour2 = hour;
        if (status == 3)
            this.Hour3 = hour;
    }
};
EmailScheduler = __decorate([
    Component({
        templateUrl: 'emailScheduler.html'
    }),
    __metadata("design:paramtypes", [UserService, AuthGuard, MISService])
], EmailScheduler);
export { EmailScheduler };
//# sourceMappingURL=emailScheduler.js.map