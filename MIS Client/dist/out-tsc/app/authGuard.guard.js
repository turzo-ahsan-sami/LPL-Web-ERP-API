var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
//Service
import { UserService } from './services/user.service';
import { Config } from "./config";
import { Library } from './library/library';
import { AlertMessage } from './library/AlertMessage';
let AuthGuard = class AuthGuard {
    constructor(router, route, userService) {
        this.router = router;
        this.route = route;
        this.userService = userService;
        this.PrivilegeID = 0;
        this.canReloadReport = false;
        // USER PERMISSION
        this.HasView = false;
        this.HasInsert = false;
        this.HasUpdate = false;
        this.HasDelete = false;
        this.HasPrint = false;
        this.HasFullAccess = false;
        this.UserPrivilege = {
            HasView: false,
            HasInsert: false,
            HasUpdate: false,
            HasDelete: false,
            HasPrint: false,
            HasFullAccess: false,
        };
    }
    setReloadReport(canReloadReport) {
        this.canReloadReport = canReloadReport;
    }
    getReloadReport() {
        return this.canReloadReport;
    }
    canActivate(next, state) {
        if (this.userService.hasAuthentication()) {
            return true;
        }
        else {
            this.router.navigate(['/login']);
            return false;
        }
    }
    setErrorMessage(res) {
        if (res.status != null && res.status !== undefined) {
            if (res.status === 0)
                return "Unable to connect server. Please try again.";
            else if (res.status === 400) {
                // console.log(res._body);
                return "Please try again.";
            }
            else if (res.status === 401)
                this.router.navigate(['/login']);
            else if (res.status === 500) {
                this.saveError(res.url);
                var message = res._body;
                return "Unable to process the request. Please try again later! " + message;
            }
        }
        if (res._body != null) {
            this.errorBody = JSON.parse(res._body)['error'];
            return "Unable to process. " + this.errorBody;
        }
        return res;
    }
    saveError(errordetails) {
        console.log(errordetails);
        // if(errordetails.length>=500) errordetails = errordetails.substr(0,499);
        // return this.http.post(this.userUrl + "/error/create",{
        // 	error_details: errordetails
        // },
        // {headers: new Headers({'X-Requested-With': 'XMLHttpRequest', 'Content-Type': 'application/json'})}
        // );
    }
    hasUserThisMenuPrivilege(user) {
        try {
            //if(this.checkOneTimeNotify()) return;
            if (user == null) {
                this.router.navigate(['/login']);
                return;
            }
            AlertMessage.init();
            var serverPath = Config.getBaseUrl;
            var url = window.location.href.toLowerCase();
            // if(!Library.isNullOrEmpty(serverPath) &&  serverPath.indexOf('localhost')>-1) return;
            // Ignore List
            // if(url.indexOf('localhost')>-1 || url.indexOf('dashboard')>-1 || user['isitlogin']==true) return;
            // Ignored route list
            if (url.indexOf("user/details") > -1)
                return;
            // Checking Route
            var routePath = this.router.routerState.snapshot.url;
            if (routePath.substr(0, 1) == "/")
                routePath = routePath.substr(1);
            if (Library.isNullOrEmpty(routePath))
                return;
            // Route Protection
            this.userService.checkUserThisMenuPrivilege(user['userid'], routePath)
                .subscribe(data => this.setRouteProtection(data), error => this.setErrorMessage(error));
            this.favMenus = Library.decode(localStorage.getItem('favmenu'));
            return;
        }
        catch (e) {
            return;
        }
    }
    // user permission for shared components
    hasUserThisComponentPrivilege(user, routePath) {
        try {
            if (Library.isNullOrEmpty(user)) {
                this.router.navigate(['/login']);
                return;
            }
            if (Library.isNullOrEmpty(routePath)) {
                this.router.navigate(['/login']);
                return;
            }
            AlertMessage.init();
            this.userService.checkUserThisMenuPrivilege(user['userid'], routePath)
                .subscribe(data => this.setRouteProtection(data), error => this.setErrorMessage(error));
            return;
        }
        catch (e) {
            return;
        }
    }
    setRouteProtection(data) {
        if (Library.isNullOrEmpty(data)) {
            this.router.navigate(['accessdenied']);
            return null;
        }
        // TODO
        // Store privilege data in Static Global Class
        // console.log('setting permission in config : ', data);
        this.setPermission(data);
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
    isThisRoute(Route) {
        // Checking Route
        var routePath = this.router.routerState.snapshot.url;
        if (routePath.substr(0, 1) == "/")
            routePath = routePath.substr(1);
        if (routePath.indexOf(Route) > -1)
            return true;
        else
            return false;
    }
    // USER PERMISSION
    setPermission(UserPrivilege) {
        this.HasView = Library.isNullOrEmptyInput(UserPrivilege) ? false : UserPrivilege.HasView;
        this.HasInsert = Library.isNullOrEmptyInput(UserPrivilege) ? false : UserPrivilege.HasInsert;
        this.HasUpdate = Library.isNullOrEmptyInput(UserPrivilege) ? false : UserPrivilege.HasUpdate;
        this.HasDelete = Library.isNullOrEmptyInput(UserPrivilege) ? false : UserPrivilege.HasDelete;
        this.HasPrint = Library.isNullOrEmptyInput(UserPrivilege) ? false : UserPrivilege.HasPrint;
        this.HasFullAccess = Library.isNullOrEmptyInput(UserPrivilege) ? false : UserPrivilege.HasFullAccess;
        this.UserPrivilege = {
            HasView: this.HasView || this.HasFullAccess,
            HasInsert: this.HasInsert || this.HasFullAccess,
            HasUpdate: this.HasUpdate || this.HasFullAccess,
            HasDelete: this.HasDelete || this.HasFullAccess,
            HasPrint: this.HasPrint || this.HasFullAccess,
            HasFullAccess: this.HasFullAccess
        };
    }
    getPermission() {
        return this.UserPrivilege;
    }
    reset() {
        this.HasView = false;
        this.HasInsert = false;
        this.HasUpdate = false;
        this.HasDelete = false;
        this.HasPrint = false;
        this.HasFullAccess = false;
    }
};
AuthGuard = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [Router, ActivatedRoute, UserService])
], AuthGuard);
export { AuthGuard };
//# sourceMappingURL=authGuard.guard.js.map