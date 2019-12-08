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
import { MISService } from '../../services/mis.service';
import { UserService } from '../../services/user.service';
import { AlertMessage } from "../../library/AlertMessage";
import { Library } from "../../library/library";
import { Router } from '@angular/router';
let Alert = class Alert {
    constructor(router, userService, MISService) {
        this.router = router;
        this.userService = userService;
        this.MISService = MISService;
        this.Warning = "";
        this.Message = "";
        this.ClearAlert = false;
        this.ErrorTitle = "";
        this.ErrorDetails = "";
        this.showDetails = false;
    }
    ngOnInit() {
        this.getError();
    }
    getError() {
        try {
            //console.log("In Error Alert");
            var error = AlertMessage.Error;
            //console.log(this.Error);
            if (AlertMessage.ClearAlert) {
                this.Warning = "";
                this.Message = "";
                this.Error = null;
                AlertMessage.ClearAlert = false;
            }
            if (error != null) {
                this.showDetails = false;
                this.Error = error;
                //console.log(this.Error);
                // Checking Status Report
                if (this.Error.status === 401)
                    this.router.navigate(['/login']);
                else if (this.Error.status === 0) {
                    this.callGetError();
                    return "Unable to connect server. Please try again.";
                }
                if (this.Error == null || Library.isNullOrEmpty(this.Error._body)) {
                    this.callGetError();
                    return;
                }
                var errors = JSON.parse(this.Error._body);
                if (errors != null) {
                    this.ErrorTitle = errors.ExceptionMessage;
                    this.ErrorDetails = errors.StackTrace;
                }
                // console.log(errors);
                var IEx = errors.InnerException;
                if (IEx != null) {
                    this.ErrorTitle = IEx.ExceptionMessage;
                    if (this.ErrorDetails.length == 0) {
                        if (IEx.StackTrace != null && IEx.StackTrace.length > 0)
                            this.ErrorDetails = IEx.StackTrace;
                    }
                }
                if (this.ErrorTitle == "") {
                    // console.log("Ignoring error reporting...");
                    this.Error = null;
                }
                AlertMessage.Error = null;
            }
            // Message
            var message = AlertMessage.Message;
            if (message.length > 0) {
                this.Message = message;
                AlertMessage.Message = "";
            }
            // Warning
            var warning = AlertMessage.Warning;
            if (warning.length > 0) {
                this.Warning = warning;
                AlertMessage.Warning = "";
            }
        }
        catch (e) {
            if (e.message != "Unexpected token < in JSON at position 0")
                console.log('Alert Error: ' + e.message);
        }
        this.callGetError();
    }
    callGetError() {
        setTimeout(() => {
            this.getError();
        }, 1000);
    }
    toggleDetails() {
        this.showDetails = !this.showDetails;
    }
    clearErrorData() {
        AlertMessage.Error = this.Error = null;
    }
    sendErrorLog() {
        this.user = this.userService.getLoggedUser();
        var routePath = this.router.routerState.snapshot.url;
        this.MISService.saveErrorLogs(this.user['employeeid'], this.ErrorTitle, this.ErrorDetails, routePath)
            .subscribe(response => this.Message = "We have received the error. Thank you to help us :)", this.Error = null);
        this.Error = null;
    }
};
Alert = __decorate([
    Component({
        selector: 'Alert',
        templateUrl: 'Alert.html'
    }),
    __metadata("design:paramtypes", [Router, UserService, MISService])
], Alert);
export { Alert };
//# sourceMappingURL=Alert.js.map