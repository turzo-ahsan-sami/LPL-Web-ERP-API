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
let FourPService = class FourPService {
    constructor(masterService) {
        this.masterService = masterService;
    }
    getFourPCycleDates() { return this.masterService.get("sales/fourp/cycle/dates"); }
    getFourPCycles(yearno, monthno) { return this.masterService.get("sales/fourp/cycle/" + yearno + "/" + monthno); }
    // generic Wise Share
    getFourPGenericWiseShare(yearno, monthno, cycleid) { return this.masterService.get("sales/fourp/generic/share/" + yearno + "/" + monthno + "/" + cycleid); }
    getFourPCompanyWiseShare(yearno, monthno, cycleid, genericid) { return this.masterService.get("sales/fourp/company/share/" + yearno + "/" + monthno + "/" + cycleid + "/" + genericid); }
    getFourPSKUWiseShare(yearno, monthno, cycleid, genericid) { return this.masterService.get("sales/fourp/sku/share/" + yearno + "/" + monthno + "/" + cycleid + "/" + genericid); }
    getFourPFormulationWiseShare(yearno, monthno, cycleid, genericid) { return this.masterService.get("sales/fourp/formulation/share/" + yearno + "/" + monthno + "/" + cycleid + "/" + genericid); }
    getFourPAllCompanyShare(yearno, monthno, cycleid) { return this.masterService.get("sales/fourp/all/company/share/" + yearno + "/" + monthno + "/" + cycleid); }
    // Region Wise Share
    getFourPTerritoryList(yearno, monthno, cycleid) { return this.masterService.get(" sales/fourp/doctor/territory/details/" + yearno + "/" + monthno + "/" + cycleid); }
    // getFourPDoctorWiseShare(yearno: string, monthno: string, cycleid: string, territoryid: string){return this.masterService.get("sales/fourp/doctor/location/share/" + yearno + "/" + monthno + "/" + cycleid + "/" + territoryid) }
    getFourPDoctorWiseShare(yearno, monthno, cycleid, territoryid) { return this.masterService.get("sales/fourp/doctor/territory/share/" + yearno + "/" + monthno + "/" + cycleid + "/" + territoryid); }
    // getFourPDoctorProduct(territoryid: string, doctorid: any){ return this.masterService.get("sales/fourp/doctor/product/" + territoryid + "/" + doctorid) }
    getFourPDoctorProduct(yearno, monthno, cycleid, territoryid, doctorid) { return this.masterService.get("sales/fourp/doctor/territory/product/" + yearno + "/" + monthno + "/" + cycleid + "/" + territoryid + "/" + doctorid); }
    // getLPLValueShare(yearno: string, monthno: string, cycleid: string, territoryid: string){return this.masterService.get("sales/fourp/doctor/location/lpl/precentage/" + yearno + "/" + monthno + "/" + cycleid + "/" + territoryid) }
    getLPLValueShare(yearno, monthno, cycleid, territoryid) { return this.masterService.get("sales/fourp/doctor/territory/lpl/precentage/" + yearno + "/" + monthno + "/" + cycleid + "/" + territoryid); }
    getGenericCompanyShare(yearno, monthno, cycleid) { return this.masterService.get("sales/fourp/generic/company/share/" + yearno + "/" + monthno + "/" + cycleid); }
};
FourPService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [MasterService])
], FourPService);
export { FourPService };
//# sourceMappingURL=fourP.service.js.map