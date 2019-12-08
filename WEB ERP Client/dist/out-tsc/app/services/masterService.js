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
import { HttpClient } from '@angular/common/http';
import { Config } from "../config";
import { AlertMessage } from '../library/AlertMessage';
let MasterService = class MasterService {
    constructor(http) {
        this.http = http;
    }
    get(URL) {
        if (URL.indexOf('user/last/notification') == -1)
            AlertMessage.init();
        var data = this.http.get(Config.getAPI(URL.trim()), Config.getHeaders());
        setTimeout(() => {
            AlertMessage.hideLoader();
        }, 1000);
        return data;
    }
    post(URL, Body) {
        AlertMessage.init();
        return this.http.post(Config.getAPI(URL.trim()), Body, Config.getHeaders());
    }
    login(URL, Body) {
        AlertMessage.init();
        return this.http.post(Config.getBaseUrl + URL, Body);
    }
    put(URL, Body) {
        AlertMessage.init();
        return this.http.put(Config.getAPI(URL.trim()), Body, Config.getHeaders());
    }
    delete(URL) {
        AlertMessage.init();
        return this.http.delete(Config.getAPI(URL.trim()), Config.getHeaders());
    }
};
MasterService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [HttpClient])
], MasterService);
export { MasterService };
//# sourceMappingURL=masterService.js.map