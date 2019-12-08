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
let LCService = class LCService {
    constructor(masterService) {
        this.masterService = masterService;
    }
    // LC Report
    getLCReport(LCCode) { return this.masterService.get("inventory/lc/report/" + LCCode); }
    // PRE LC
    getProformaInvoiceReceivedMaterials(PICode) { return this.masterService.get("inventory/proforma/invoice/received/materials/" + PICode); }
    // Save Pre LC
    savePreLetterOfCredit(PreLC, Data, EmployeeID) {
        return this.masterService.post("inventory/letter/of/credit/save", {
            LCDate: PreLC.LCDate,
            CurrencyConversionRate: PreLC.CurrencyConversionRate,
            BankID: PreLC.BankID,
            AdvisoryBankID: PreLC.AdvisoryBankID,
            PreLCDate: PreLC.PreLCDate,
            InsuranceDate: PreLC.InsuranceDate,
            InsuranceNumber: PreLC.InsuranceNumber,
            InsuranceValue: PreLC.InsuranceValue,
            Margin: PreLC.Margin,
            LCType: PreLC.LCType,
            CreditFacility: PreLC.CreditFacility,
            IRCNumber: PreLC.IRCNumber,
            LCAFormNo: PreLC.LCAFormNo,
            InsuranceCoverNote: PreLC.InsuranceCoverNote,
            Remarks: PreLC.Remarks,
            Data: Data,
            EmployeeID: EmployeeID
        });
    }
    // POST LC
    getLetterOfCreditList(LCCode, BankApprovalStatus) { return this.masterService.get("inventory/letter/of/credit/list/" + LCCode + "/" + BankApprovalStatus); }
    ;
    savePostLetterOfCredit(PostLC, Data, EmployeeID) {
        return this.masterService.post("inventory/post/letter/of/credit/save", {
            LCID: PostLC.LCID,
            LCCode: PostLC.LCCode,
            LCNumber: PostLC.LCNumber,
            LastShipmentDate: PostLC.LastShipmentDate,
            ExpireDate: PostLC.ExpireDate,
            LCDate: PostLC.LCDate,
            CurrencyConversionRate: PostLC.CurrencyConversionRate,
            BankID: PostLC.BankID,
            AdvisoryBankID: PostLC.AdvisoryBankID,
            PreLCDate: PostLC.PreLCDate,
            InsuranceDate: PostLC.InsuranceDate,
            InsuranceNumber: PostLC.InsuranceNumber,
            InsuranceValue: PostLC.InsuranceValue,
            Margin: PostLC.Margin,
            LCType: PostLC.LCType,
            CreditFacility: PostLC.CreditFacility,
            IRCNumber: PostLC.IRCNumber,
            LCAFormNo: PostLC.LCAFormNo,
            InsuranceCoverNote: PostLC.InsuranceCoverNote,
            Remarks: PostLC.Remarks,
            Data: Data,
            EmployeeID: EmployeeID
        });
    }
    getLetterOfCredit(LCCode) { return this.masterService.get("inventory/letter/of/credit/" + LCCode); }
    ;
};
LCService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [MasterService])
], LCService);
export { LCService };
//# sourceMappingURL=lc.service.js.map