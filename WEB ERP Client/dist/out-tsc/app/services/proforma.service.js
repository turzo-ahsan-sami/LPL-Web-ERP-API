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
let ProformaService = class ProformaService {
    constructor(masterService) {
        this.masterService = masterService;
    }
    getProformaInvitations(Receivestatus) { return this.masterService.get("inventory/proforma/invoice/invitations/" + Receivestatus); }
    saveProformaInvoiceInvitation(CSID, MaterialCode, RequisitionCode, EmployeeID) {
        return this.masterService.post("inventory/proforma/invoice/invite", {
            CSID: CSID,
            MaterialCode: MaterialCode,
            RequisitionCode: RequisitionCode,
            EmployeeID: EmployeeID
        });
    }
    saveProformaInvoiceEntry(ProformaInvoice, Data, EmployeeID) {
        return this.masterService.post("inventory/proforma/invoice/receive", {
            PICode: ProformaInvoice.PICode,
            CSID: ProformaInvoice.CSID,
            RequisitionCode: ProformaInvoice.RequisitionCode,
            MaterialCode: ProformaInvoice.MaterialCode,
            PINumber: ProformaInvoice.PINumber,
            ReviseNumber: ProformaInvoice.ReviseNumber,
            RevisedDate: ProformaInvoice.RevisedDate,
            OriginOfGoods: ProformaInvoice.OriginOfGoods,
            PackingInfo: ProformaInvoice.PackingInfo,
            TransShipment: ProformaInvoice.TransShipment,
            PartShipment: ProformaInvoice.PartShipment,
            ShelfLife: ProformaInvoice.ShelfLife,
            DocumentsForExporter: ProformaInvoice.DocumentsForExporter,
            Payment: ProformaInvoice.Payment,
            Delivery: ProformaInvoice.Delivery,
            Data: Data,
            EmployeeID: EmployeeID
        });
    }
    updateProformaBlockList(BlocklistCode, ApprovedReferenceNumber, ApprovedOn, EmployeeID) {
        return this.masterService.post("inventory/proforma/block/list/update", {
            BlocklistCode: BlocklistCode,
            ApprovedReferenceNumber: ApprovedReferenceNumber,
            ApprovedOn: ApprovedOn,
            EmployeeID: EmployeeID
        });
    }
    getProformaBlockList(BlocklistCode, ApproveStatus) { return this.masterService.get("inventory/proforma/block/list/" + BlocklistCode + "/" + ApproveStatus); }
    getProformaBlockListReport(BlocklistCode) { return this.masterService.get("inventory/proforma/block/list/report/" + BlocklistCode); }
    deleteProformaBlockList(BlocklistCode) { return this.masterService.delete("inventory/proforma/block/list/delete/" + BlocklistCode); }
    saveProformaBlockList(BlockListEntry, EmployeeID) {
        return this.masterService.post("inventory/proforma/block/list/save", {
            ReferenceCode: BlockListEntry.ReferenceCode,
            SubmissionDate: BlockListEntry.SubmissionDate,
            FinancialYearStart: BlockListEntry.FinancialYearStart,
            FinancialYearEnd: BlockListEntry.FinancialYearEnd,
            ProductExecutiveID: BlockListEntry.ProductExecutiveID,
            EmployeeID: EmployeeID
        });
    }
    SaveProformaMaterials(Data, CreatedByID) {
        return this.masterService.post("inventory/proforma/block/details/save", {
            Data: Data,
            CreatedByID: CreatedByID
        });
    }
    getProformaInvoiceCreditTermList() { return this.masterService.get("inventory/proforma/invoice/credit/term/list"); }
    getBlockListLedger(MaterialCode) { return this.masterService.get("inventory/block/list/ledger/" + MaterialCode); }
    getBankOfSupplierList() { return this.masterService.get("inventory/proforma/bankofsupplier/list"); }
    saveBankOfSupplier(BankOfSeller) {
        return this.masterService.post("inventory/proforma/bankofsupplier/save", {
            ShortName: BankOfSeller.ShortName,
            SwiftCode: BankOfSeller.SwiftCode,
            Branch: BankOfSeller.Branch,
            BankName: BankOfSeller.BankName,
            Address: BankOfSeller.Address,
            Country: BankOfSeller.Country,
            Email: BankOfSeller.Email,
            WebSite: BankOfSeller.WebSite,
            Remarks: BankOfSeller.Remarks,
            CreatedByID: BankOfSeller.CreatedByID
        });
    }
};
ProformaService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [MasterService])
], ProformaService);
export { ProformaService };
//# sourceMappingURL=proforma.service.js.map