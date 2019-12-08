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
import { Library } from "../../../../library/library";
import { AlertMessage } from "../../../../library/AlertMessage";
import { AuthorizedUser } from "../../../../library/AuthorizedUser";
import { Common } from "../../../../library/common";
//Service
import { UserService } from '../../../../services/user.service';
import { InventoryService } from "../../../../services/inventory.service";
import { ComparativeStudyService } from "../../../../services/comparativeStudy.service";
import { QuotationService } from "../../../../services/quotation.service";
import { BillService } from "../../../../services/bill.service";
//Guard
import { AuthGuard } from '../../../../authGuard.guard';
let QuotationReceiveImport = class QuotationReceiveImport {
    constructor(authGuard, inventoryService, comparativeStudy, quotationService, userService, billService) {
        this.authGuard = authGuard;
        this.inventoryService = inventoryService;
        this.comparativeStudy = comparativeStudy;
        this.quotationService = quotationService;
        this.userService = userService;
        this.billService = billService;
        this.SourceType = "import";
        this.receiveStatus = 0;
        this.selectedTabCode = "PQ";
        // For Filter
        this.QuotationSupplierDetails = [];
        this.PurchaseHistory = [];
        this.selectedQuotation = null;
        this.dateFrom = "";
        this.showPrint = false;
        this.selectedRequisitionMaterial = null;
        this.subReportName = "";
        this.ProfileMaterial = null;
        this.ProfileSupplier = null;
        this.isPrint = false;
        this.searchText = "";
        this.CurrencyList = [];
        this.IsReceiveCompleteSection = false;
        this.IsReceiveComplete = false;
        // Cancel CS
        this.hasCancelAuth = false;
        this.IsCancel = false;
        this.cancelEntry = {
            ID: 0,
            Code: "",
            Data: [],
            EmployeeCode: "",
            Remarks: "",
        };
        this.hasSavePermission = true;
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.hasCancelAuth = AuthorizedUser.isItLogin(this.user) || AuthorizedUser.isCommercialManager(this.user);
        this.IsReceiveCompleteSection = false;
        this.IsReceiveComplete = false;
        this.IsCancel = false;
        this.getCurrencyList();
        this.getQuotationPending();
    }
    getCurrencyList() {
        this.billService.getCurrencyList()
            .subscribe(data => this.CurrencyList = (data), error => AlertMessage.setErrorMessage(error));
    }
    getQuotationPending() {
        AlertMessage.clear();
        this.selectedTabCode = "PQ";
        this.quotationPendingList = [];
        this.quotationRemarks = "";
        this.receiveStatus = 0;
        this.quotationService.getQuotationList(this.SourceType, this.receiveStatus)
            .subscribe(data => this.setQuotation(data), error => AlertMessage.setErrorMessage(error));
    }
    setQuotation(data) {
        if (this.receiveStatus == 0)
            this.quotationPendingList = data;
        else
            this.quotationReceivedList = data;
    }
    getQuotationReceived() {
        AlertMessage.clear();
        this.selectedTabCode = "RQ";
        this.quotationReceivedList = [];
        this.receiveStatus = 1;
        this.quotationService.getQuotationList(this.SourceType, this.receiveStatus)
            .subscribe(data => this.setQuotation(data), error => AlertMessage.setErrorMessage(error));
    }
    getQuotationSupplierDetails(item, ReceivedStatus) {
        AlertMessage.clear();
        this.IsReceiveCompleteSection = false;
        this.IsReceiveComplete = false;
        this.IsCancel = false;
        this.clearQuotationDetails();
        this.selectedRequisitionMaterial = null;
        this.selectedQuotation = item;
        this.receiveStatus = ReceivedStatus;
        this.quotationService.getQuotationImportReceiveDetails(this.selectedQuotation.QuotationCode, this.selectedQuotation.MaterialCode, this.receiveStatus)
            .subscribe(data => this.setQuotationDetails(data), error => AlertMessage.setErrorMessage(error));
    }
    setQuotationDetails(data) {
        this.QuotationSupplierDetails = data['SupplierDetails'];
        this.PurchaseHistory = data['PurchaseHistory'];
        for (let item of this.QuotationSupplierDetails) {
            if (Library.isNullOrEmpty(item.OfferedCurrencyID))
                item.OfferedCurrencyID = 2;
            var currency = this.CurrencyList.filter(c => c.ID == item.OfferedCurrencyID)[0];
            item['OfferedCurrencyID'] = currency.ID;
            item['CurrencyConversionRate'] = currency.CurrencyConversionRate;
            // item['Amount'] = Library.valueDouble(item['Qty']) * Library.valueDouble(item['']);		
            // item['AmountInBDT'] = Library.valueDouble(item['Amount']) * Library.valueDouble(currency[0].CurrencyConversionRate);
            if (Library.isNullOrEmpty(item.OfferedModeOfShipment))
                item.OfferedModeOfShipment = "Road";
            if (Library.isNullOrEmpty(item.OfferedFOBRate))
                item.OfferedFOBRate = Library.isNullOrEmpty(item.OfferedRate) ? 0 : item.OfferedRate;
            if (Library.isNullOrEmpty(item.OfferedCPTRate))
                item.OfferedCPTRate = Library.isNullOrEmpty(item.OfferedRate) ? 0 : item.OfferedRate;
        }
    }
    CalculateAmount(item) {
        if (Library.isNullOrEmpty(item.CurrencyID))
            item.CurrencyID = 2;
        if (Library.isNullOrEmpty(item.Qty))
            item.Qty = 0;
        if (Library.isNullOrEmpty(item.ReceivedPrice))
            item.ReceivedPrice = 0;
        var currency = this.CurrencyList.filter(c => c.ID == item.OfferedCurrencyID);
        item['OfferedCurrencyID'] = currency[0].ID;
        item['CurrencyConversionRate'] = currency[0].CurrencyConversionRate;
        // item['Amount'] = Library.valueDouble(item['Qty']) * Library.valueDouble(item['ReceivedPrice']);		
        // item['AmountInBDT'] = Library.valueDouble(item['Amount']) * Library.valueDouble(item['CurrencyConversionRate']);
    }
    ChangeCurrency(item) {
        var currency = this.CurrencyList.filter(c => c.ID == item.OfferedCurrencyID);
        item['OfferedCurrencyID'] = currency[0].ID;
        item['CurrencyConversionRate'] = currency[0].CurrencyConversionRate;
        // item['Amount'] = Library.valueDouble(item['Qty']) * Library.valueDouble(item['ReceivedPrice']);		
        // item['AmountInBDT'] = Library.valueDouble(item['Amount']) * Library.valueDouble(item['CurrencyConversionRate']);
    }
    CheckLowest(data, fieldname) {
        return Common.CheckMin(data, fieldname);
    }
    saveQuotationSupplierDetails() {
        AlertMessage.clear();
        this.hasSavePermission = true;
        if (Library.getLength(this.QuotationSupplierDetails) == 0)
            return;
        if (this.quotationRemarks == null)
            this.quotationRemarks = "Received";
        for (let item of this.QuotationSupplierDetails) {
            if (Library.isNullOrEmpty(item.ModeOfShipment))
                item.ModeOfShipment = "Road";
            if (Library.isNullOrEmpty(item.CurrencyID))
                item.CurrencyID = 1;
        }
        var log = [];
        var MaterialCode = this.selectedQuotation.MaterialCode;
        for (let quotation of this.QuotationSupplierDetails) {
            var item = {
                RequisitionCode: quotation.RequisitionCode,
                MaterialCode: MaterialCode,
                IndentorCode: quotation.IndentorCode,
                SupplierCode: quotation.SupplierCode,
                ManufacturerCode: quotation.ManufacturerCode,
                Quantity: quotation.OfferedQuantity,
                OfferedFOBRate: quotation.OfferedFOBRate,
                OfferedCPTRate: quotation.OfferedCPTRate,
                CurrencyID: quotation.OfferedCurrencyID,
                ModeOfShipment: quotation.OfferedModeOfShipment,
                CurrencyConversionRate: quotation.CurrencyConversionRate,
                PackagingInfo: quotation.PackagingInfo,
                Remarks: quotation.Remarks
            };
            log.push(item);
        }
        var data = Library.encode(log);
        this.hasSavePermission = false;
        this.quotationService.saveQuotationImportReceive(this.selectedQuotation.QuotationID, data, this.quotationRemarks, this.user['employeeid'], this.IsReceiveComplete)
            .subscribe(response => this.setSaveSuccess(), error => { this.hasSavePermission = true; ; AlertMessage.setErrorMessage(error); });
    }
    setSaveSuccess() {
        AlertMessage.setSuccessMessage("Successfully saved quotation");
        setTimeout(() => {
            AlertMessage.clear();
            this.hasSavePermission = true;
            this.clearQuotationDetails();
            if (this.IsReceiveComplete)
                this.selectedQuotation = null;
            this.receiveStatus == 0 ? this.getQuotationPending() : this.getQuotationReceived();
            if (!this.IsReceiveComplete)
                this.getQuotationSupplierDetails(this.selectedQuotation, this.receiveStatus);
            this.IsReceiveCompleteSection = false;
            this.IsReceiveComplete = false;
            this.IsCancel = false;
            // this.setReferenceModule('', this.selectedQuotation.QuotationCode);
        }, 1000);
    }
    clearQuotationDetails() {
        this.quotationReceivedDate = "";
        this.QuotationMaterials = [];
        this.quotationRemarks = "";
        this.selectedRequisitionMaterial = null;
        this.QuotationSupplierDetails = [];
    }
    setPrint() {
        this.showPrint = true;
        setTimeout("printReportById('tblQuotationDetails', 'Quotation Receive')", 100);
    }
    // Complete Receive
    openCompleteReceivePanel() {
        this.IsReceiveCompleteSection = false;
        this.IsReceiveComplete = false;
        this.IsCancel = false;
        AlertMessage.clear();
        this.IsReceiveCompleteSection = true;
        setTimeout("scrollAt('', 0)", 500);
    }
    // Cancel Quotation
    openCancelQuotationPanel() {
        this.IsReceiveCompleteSection = false;
        this.IsReceiveComplete = false;
        this.IsCancel = false;
        AlertMessage.clear();
        this.IsCancel = true;
        this.cancelEntry = {
            ID: 0,
            Code: this.selectedQuotation.QuotationCode,
            Data: [],
            EmployeeCode: this.user.employeeid,
            Remarks: "",
        };
        setTimeout("scrollAt('', 0)", 500);
    }
    cancelQuotation() {
        AlertMessage.clear();
        if (Library.isNullOrEmpty(this.cancelEntry.Remarks)) {
            AlertMessage.setCustomErrorMessage('Please provide reason to cancel.');
            return;
        }
        this.comparativeStudy.cancelQuotationImport(this.cancelEntry.Code, this.cancelEntry.EmployeeCode, this.cancelEntry.Remarks)
            .subscribe(response => this.setCancelSucces(), error => AlertMessage.setErrorMessage(error));
    }
    setCancelSucces() {
        AlertMessage.setSuccessMessage();
        setTimeout(() => {
            AlertMessage.clear();
            this.cancelEntry = {
                ID: 0,
                Code: "",
                Data: [],
                EmployeeCode: "",
                Remarks: "",
            };
            this.selectedQuotation = null;
            this.setReferenceModule('', this.selectedQuotation.QuotationCode);
        }, 1000);
    }
    // NEW DATA
    IsNewData(Date) {
        return Library.isNewData(Date);
    }
    sortData(Data, fieldName) {
        Data = Library.sortArray(Data, fieldName);
    }
    getMaterialSpecs(material) {
        return Common.getMaterialSpecs(material);
    }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
};
QuotationReceiveImport = __decorate([
    Component({
        selector: 'QuotationReceiveImport',
        templateUrl: 'QuotationReceiveImport.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, InventoryService, ComparativeStudyService, QuotationService, UserService, BillService])
], QuotationReceiveImport);
export { QuotationReceiveImport };
//# sourceMappingURL=QuotationReceiveImport.js.map