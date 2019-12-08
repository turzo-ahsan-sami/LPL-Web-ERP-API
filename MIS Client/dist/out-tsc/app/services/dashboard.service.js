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
import { MasterService } from './masterService';
import { Config } from "../config";
import { HttpClient } from '@angular/common/http';
let DashboardService = class DashboardService {
    constructor(masterService, http) {
        this.masterService = masterService;
        this.http = http;
        console.log('dashboard service');
    }
    loadSyncEventList() {
        return this.masterService.get("/sync/event/list");
    }
    // PPIC DASHBOARD
    getProductionStatusforWIP(productionlocation) {
        return this.masterService.get("inventory/PPIC/production/status/" + productionlocation);
    }
    getUserMenuBrowsingHistoryDetails(UserID) {
        return this.masterService.get("user/menu/browsing/history/details/" + UserID);
    }
    getTerritorySalesDifference() {
        return this.masterService.get("sales/territory/wise/mis/sd/sales/difference");
    }
    // Leave Form	
    generateLeaveForm(EmployeeID) {
        return this.http.get(("http://192.168.42.74/api/generate/leave/form/" + EmployeeID), Config.getHeaders());
    }
    getUserMenuBrowsingHistory(UserID) {
        return this.masterService.get("user/menu/browsing/history/" + UserID);
    }
};
DashboardService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [MasterService, HttpClient])
], DashboardService);
export { DashboardService };
//# sourceMappingURL=dashboard.service.js.map