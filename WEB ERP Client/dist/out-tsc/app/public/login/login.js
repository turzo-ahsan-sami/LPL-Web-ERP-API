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
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
//Service
import { UserService } from '../../services/user.service';
import { Library } from '../../library/library';
import { AuthorizedUser } from '../../library/AuthorizedUser';
let Login = class Login {
    constructor(_fb, userService, router, http) {
        this._fb = _fb;
        this.userService = userService;
        this.router = router;
        this.http = http;
        this.message = "";
        this.errors = "";
        this.signInForm = this._fb.group({
            'usercode': [null, Validators.compose([Validators.required, Validators.min(2), Validators.maxLength(100)])],
            'password': [null, Validators.compose([Validators.required, Validators.minLength(5), Validators.maxLength(20)])]
        });
    }
    ngOnInit() {
        setTimeout("getBrowserDetails()", 100);
        const headers = new HttpHeaders()
            .set('Content-Type', 'application/json; charset=utf-8');
        // this.http.get("https://jsonplaceholder.typicode.com/todos/1",{ headers } )
        // .subscribe(
        // 	data => console.log(data),
        // 	error => console.log(error)
        // );
        // this.http.get("https://api.lplmis.com/lplmis/api/it/apitest/",{ headers } )
        // .subscribe(
        // 	data => console.log(data),
        // 	error => console.log(error)
        // );
        // this.http.get("https://api.lplmis.com/api/it/apitest/", Config.getHeaders() )
        // .subscribe(
        // 	data => console.log(data),
        // 	error => console.log(error)
        // );
    }
    signIn(user) {
        this.errors = this.message = "";
        setTimeout("showLoader()", 100);
        this.userService.signIn(user.usercode, user.password, "")
            .subscribe(response => this.setSignIn(response), error => this.setErrorMessage(error));
    }
    setSignIn(res) {
        setTimeout("hideLoader()", 100);
        var token = res['access_token'];
        var err = res['error'];
        this.userService.setToken(res);
        if (token == null || token == undefined || token.length == 0) {
            this.errors = "Invalid email or password";
        }
        else if (err != undefined && err.length > 0) {
            this.errors = err;
        }
        else {
            localStorage.setItem('token', token);
            this.user = this.userService.getLoggedUser();
            var GUID = $('#divGUID').text();
            var deviceInfo = $('#divDeviceInfo').text();
            var locationInfo = $('#divLocationInfo').text();
            this.userService.updateLog(this.user['userid'], GUID, deviceInfo, locationInfo)
                .subscribe(error => this.setErrorMessage(error));
            this.userService.getUserFavoriteMenus(this.user['userid'])
                .subscribe(data => this.setUserFavoriteMenu(data), error => this.setErrorMessage(error));
            if (this.checkOneTimeNotify())
                return;
            var backTo = localStorage.getItem('backto');
            backTo = this.checkBackURL(backTo);
            // Ignore list
            if (backTo == "hrms/addressbook")
                backTo = "";
            // console.log(backTo);
            if (Library.isNullOrEmpty(backTo))
                AuthorizedUser.navToDashboard(this.user, this.router);
            else
                this.router.navigate([backTo]);
        }
    }
    checkOneTimeNotify() {
        var oneTimeNotify = localStorage.getItem('one_time_notify');
        // console.log('oneTimeNotify',oneTimeNotify);
        if (Library.isNullOrEmpty(oneTimeNotify)) {
            localStorage.setItem('one_time_notify', '1');
            this.router.navigate(['celebrate']);
            return true;
        }
        return false;
    }
    setErrorMessage(error) {
        setTimeout("hideLoader()", 100);
        console.log(error);
        if (error != null && error['_body'] != null && error['_body'].indexOf('invalid_grant') > -1)
            this.errors = "Invalid user code or password";
        else
            this.errors = "Unable to log in.";
    }
    setUserFavoriteMenu(data) {
        localStorage.setItem('favmenu', Library.encode(data));
    }
    checkBackURL(url) {
        try {
            // console.log(url);
            // Ignored list
            if (!Library.isNullOrEmpty(url) && (url.indexOf('accessdenied') > -1 || url.indexOf('login') > -1))
                return "";
            url = url.substr(url.indexOf('.com') + 5);
            if (Library.isNullOrEmpty(url))
                return "";
            url = url.substr(url.indexOf('#') + 2);
            if (Library.isNullOrEmpty(url))
                return "";
            url = url.trim();
            if (Library.isNullOrEmpty(url))
                return "";
            if (url == "/")
                return "";
            return url;
        }
        catch (e) {
            console.log(e.message);
        }
    }
};
Login = __decorate([
    Component({
        templateUrl: 'login.html'
    }),
    __metadata("design:paramtypes", [FormBuilder, UserService, Router, HttpClient])
], Login);
export { Login };
//# sourceMappingURL=login.js.map