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
import 'rxjs/add/operator/map';
let PublicService = class PublicService {
    constructor(masterService) {
        this.masterService = masterService;
    }
    loadVendorQuotations(TOKEN) {
        return this.masterService.get("inventory/quotation/by/token/" + TOKEN);
    }
    submitVentorQuotationEntry(Token, Data, Remarks) {
        return this.masterService.post("inventory/vendor/quotation/receive/save", { Token: Token, Data: Data, Remarks: Remarks });
    }
};
PublicService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [MasterService])
], PublicService);
export { PublicService };
//# sourceMappingURL=public.service.js.map