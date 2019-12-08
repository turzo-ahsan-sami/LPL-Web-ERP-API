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
import { AlertMessage } from "../../../library/AlertMessage";
import { Library } from '../../../library/library';
import { DomSanitizer } from '@angular/platform-browser';
//Service
import { UserService } from '../../../services/user.service';
import { Common } from '../../../library/common';
import { Config } from '../../../config';
import { MaterialService } from '../../../services/material.service';
let SharedComponentInvoker = class SharedComponentInvoker {
    constructor(userService, materialService, sanitizer) {
        this.userService = userService;
        this.materialService = materialService;
        this.sanitizer = sanitizer;
        this.RefCode = "";
        this.ModuleName = "";
        this.MaterialProfile = false;
        this.SupplierProfile = false;
        this.CSReport = false;
        this.LCReport = false;
        this.BillReport = false;
        this.RequisitionReport = false;
        this.QuotationReport = false;
        this.POReport = false;
        this.ProformaInvoiceReport = false;
        this.moreSearch = false;
        this.RequisitionDetails = false;
        this.BookingDetails = false;
        this.QuarantineDetails = false;
        this.JournalVoucher = false;
        this.RetestQuantity = false;
        this.POCode = "";
        this.QuotationCode = "";
        this.MaterialCode = "";
        this.SupplierCode = "";
        this.BillCode = "";
        this.CSCode = "";
        this.LCCode = "";
        this.PICode = "";
        this.VoucherID = "";
        this.ReqMaterialCode = "";
        this.BookingMaterialCode = "";
        this.QuarantineMaterialCode = "";
        this.RequisitionCode = "";
        this.RetestMaterialCode = "";
        this.searchResult = [];
        this.RequisitionList = [];
        this.CSList = [];
        this.POList = [];
        this.LCList = [];
        this.GRNList = [];
        this.MaterialList = [];
    }
    ngOnInit() {
        this.user = this.userService.getLoggedUser();
    }
    ngDoCheck() {
        if (!Library.isNullOrEmpty(AlertMessage.RefCode)) {
            this.RefCode = "";
            this.ModuleName = "";
            // console.log(AlertMessage.RefCode);
            // console.log(AlertMessage.ModuleName);
            setTimeout(() => {
                if (!Library.isNullOrEmpty(AlertMessage.RefCode))
                    this.setReferenceComponent();
            }, 500);
        }
        if (!Library.isNullOrEmpty(AlertMessage.ClosePanelCode))
            this.resetPanel(AlertMessage.ClosePanelCode, false);
    }
    setReferenceComponent() {
        this.ModuleName = AlertMessage.ModuleName;
        this.RefCode = AlertMessage.RefCode;
        this.resetPanel(this.ModuleName, false);
        setTimeout(() => {
            this.resetPanel(this.ModuleName, true);
        }, 500);
        AlertMessage.RefCode = "";
        AlertMessage.ModuleName = "";
    }
    resetPanel(PanelCode, ClosePanel) {
        if (PanelCode == "MP") {
            this.MaterialProfile = ClosePanel;
            this.MaterialCode = this.RefCode;
            setTimeout("setTopZIndex('srMaterial')", 600);
            // console.log(this.MaterialCode);
        }
        else if (PanelCode == "SP") {
            this.SupplierProfile = ClosePanel;
            this.SupplierCode = this.RefCode;
            setTimeout("setTopZIndex('srSupplier')", 600);
        }
        else if (PanelCode == "PR") {
            this.RequisitionReport = ClosePanel;
            this.RequisitionCode = this.RefCode;
            setTimeout("setTopZIndex('srRequisition')", 600);
        }
        else if (PanelCode == "BR") {
            this.BillReport = ClosePanel;
            this.BillCode = this.RefCode;
            setTimeout("setTopZIndex('srBill')", 600);
        }
        else if (PanelCode == "CS") {
            this.CSReport = ClosePanel;
            this.CSCode = this.RefCode;
            setTimeout("setTopZIndex('srCS')", 600);
        }
        else if (PanelCode == "QR") {
            this.QuotationReport = ClosePanel;
            this.QuotationCode = this.RefCode;
            setTimeout("setTopZIndex('srQuotation')", 600);
        }
        else if (PanelCode == "PO") {
            this.POReport = ClosePanel;
            this.POCode = this.RefCode;
            setTimeout("setTopZIndex('srPO')", 600);
        }
        else if (PanelCode == "LC") {
            this.LCReport = ClosePanel;
            this.LCCode = this.RefCode;
            setTimeout("setTopZIndex('srLC')", 600);
        }
        else if (PanelCode == "PI") {
            this.ProformaInvoiceReport = ClosePanel;
            this.PICode = this.RefCode;
            setTimeout("setTopZIndex('srPI')", 600);
        }
        else if (PanelCode == "RD") {
            this.RequisitionDetails = ClosePanel;
            this.ReqMaterialCode = this.RefCode;
            setTimeout("setTopZIndex('srRD')", 600);
        }
        else if (PanelCode == "BD") {
            this.BookingDetails = ClosePanel;
            this.BookingMaterialCode = this.RefCode;
            setTimeout("setTopZIndex('srBD')", 600);
        }
        else if (PanelCode == "QD") {
            this.QuarantineDetails = ClosePanel;
            this.QuarantineMaterialCode = this.RefCode;
            setTimeout("setTopZIndex('srQD')", 600);
        }
        else if (PanelCode == "JV") {
            this.JournalVoucher = ClosePanel;
            this.VoucherID = this.RefCode;
            setTimeout("setTopZIndex('srJV')", 600);
        }
        else if (PanelCode == "RetQty") {
            this.RetestQuantity = ClosePanel;
            this.RetestMaterialCode = this.RefCode;
            setTimeout("setTopZIndex('srRQ')", 600);
        }
        else if (ClosePanel) {
            // console.log("Calling ...");
            this.userService.getSearchResult(this.user['employeeid'], this.RefCode)
                .subscribe(data => this.setSearchResult(data), error => AlertMessage.setErrorMessage(error));
        }
        AlertMessage.ClosePanelCode = "";
    }
    setSearchResult(data) {
        Config.log(data);
        this.searchResult = data;
        this.moreSearch = true;
        this.SearchTag = data['sTag'];
        // console.log(this.SearchTag);
        // console.log(this.SearchTag['Tag']);
        if (this.SearchTag['Tag'] == "MATERIAL") {
            this.MaterialList = data['Materials'];
        }
        this.RequisitionList = data['ProfileData']['Requisition'];
        this.CSList = data['ProfileData']['CS'];
        this.POList = data['ProfileData']['PurchaseOrders'];
        this.LCList = data['ProfileData']['LC'];
        this.GRNList = data['ProfileData']['GRN'];
        // console.log(this.MaterialList);
        // console.log(this.CSList);
        // console.log(this.POList);
        setTimeout("initJS()", 100);
    }
    getTableHeader(PropertyName) {
        if (PropertyName) {
            var keyName = PropertyName.toString().split(/(.*[a-z])(?=[A-Z])/);
            if (keyName)
                return keyName.join(" ");
            else
                return keyName;
        }
    }
    getShortProfile(MaterialCode) {
        this.materialService.getMaterialShortProfile(MaterialCode)
            .subscribe(data => this.setShortProfileData(data), error => AlertMessage.setErrorMessage(error));
    }
    setShortProfileData(data) {
        // console.log(data);		
        this.RequisitionList = data['Requisition'];
        this.CSList = data['CS'];
        this.POList = data['PurchaseOrders'];
        this.LCList = data['LC'];
        this.GRNList = data['GRN'];
    }
    sortData(fieldName) {
        this.searchResult = Library.sortArray(this.searchResult, fieldName);
    }
    isModuleCode(itemName) {
        if (Library.isNullOrEmpty(Common.getModuleNameFromCode(itemName)))
            return false;
        return true;
    }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        if (Library.isNullOrEmpty(ModuleName))
            AlertMessage.ModuleName = Common.getModuleNameFromCode(RefCode);
        else
            AlertMessage.ModuleName = ModuleName;
        AlertMessage.RefCode = RefCode;
    }
};
SharedComponentInvoker = __decorate([
    Component({
        templateUrl: 'SharedComponentInvoker.html',
        selector: 'SharedComponent'
    }),
    __metadata("design:paramtypes", [UserService, MaterialService, DomSanitizer])
], SharedComponentInvoker);
export { SharedComponentInvoker };
//# sourceMappingURL=SharedComponentInvoker.js.map