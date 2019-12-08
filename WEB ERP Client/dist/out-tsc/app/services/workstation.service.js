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
import 'rxjs/add/operator/map';
import { MasterService } from './masterService';
let WorkstationService = class WorkstationService {
    constructor(masterService) {
        this.masterService = masterService;
    }
    getWorkstationList() { return this.masterService.get("workstation/list"); }
    getDatabaseBackupConfigList() { return this.masterService.get("maintenance/database/backup/config/list"); }
    getDatabaseBackupLog(ipaddress) { return this.masterService.get("maintenance/database/backup/log/list/" + ipaddress); }
    getDatabaseBackupValidation() { return this.masterService.get("maintenance/database/backup/data/validation"); }
    saveDatabaseBackupConfig(Data, EmployeeID) {
        return this.masterService.post(" maintenance/database/backup/config/save", { Data: Data, EmployeeID: EmployeeID });
    }
};
WorkstationService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [MasterService])
], WorkstationService);
export { WorkstationService };
//# sourceMappingURL=workstation.service.js.map