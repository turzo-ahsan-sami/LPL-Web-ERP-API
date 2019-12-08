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
let ChallanService = class ChallanService {
    constructor(masterService) {
        this.masterService = masterService;
    }
    getPendingChallan(LocationCode) {
        return this.masterService.get("/inventory/challan/pending/" + LocationCode);
    }
    getRequestedChallan(LocationCode) {
        return this.masterService.get("/inventory/challan/approval/request/list/" + LocationCode);
    }
    getChallanApproved(LocationCode) {
        return this.masterService.get("/inventory/challan/approved/" + LocationCode);
    }
    getChallanDetails(challanid) {
        return this.masterService.get("/inventory/challan/details/" + challanid);
    }
    getAllChallans(LocationCode) {
        return this.masterService.get("inventory/challan/pending/all/" + LocationCode);
    }
    requestChallans(ChallanID, Reason, EmployeeID) {
        return this.masterService.post("/inventory/challan/approval/request", {
            ChallanID: ChallanID,
            Reason: Reason,
            EmployeeID: EmployeeID
        });
    }
    approveChallans(issueid, remarks, userid, LocationID) {
        return this.masterService.post("/inventory/challan/approve", {
            issueid: issueid,
            remarks: remarks,
            userid: userid,
            LocationID: LocationID
        });
    }
};
ChallanService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [MasterService])
], ChallanService);
export { ChallanService };
//# sourceMappingURL=challan.service.js.map