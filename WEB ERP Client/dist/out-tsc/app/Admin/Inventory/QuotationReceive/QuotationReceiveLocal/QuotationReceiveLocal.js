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
//Guard
import { AuthGuard } from '../../../../authGuard.guard';
let QuotationReceiveLocal = class QuotationReceiveLocal {
    constructor(authGuard, inventoryService, comparativeStudy, userService) {
        this.authGuard = authGuard;
        this.inventoryService = inventoryService;
        this.comparativeStudy = comparativeStudy;
        this.userService = userService;
        this.SourceType = "local";
        this.dateFrom = "";
        this.isPending = true;
        this.selectedTabCode = "PQ";
        this.showPrint = false;
        this.receiveStatus = 0;
        this.selectedRequisitionMaterial = null;
        this.subReportName = "";
        this.ProfileMaterial = null;
        this.ProfileSupplier = null;
        this.isPrint = false;
        this.searchText = "";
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
        this.todayDate = Library.getTodayDate();
        $('#datepicker').val(moment().format('L'));
        $('#datepicker2').val(moment().format('L'));
        this.quotationReceivedDate = moment().format('L');
        this.dateFrom = Library.getDatePart($('#datepicker2').val(), 0);
        this.getQuotationPending('0');
    }
    getQuotationPending(receiveStatus) {
        this.isPending = true;
        this.selectedTabCode = "PQ";
        this.quotationPendingList = [];
        this.quotationPendingListFilter = [];
        this.quotationRemarks = "";
        this.inventoryService.getQuotationList(this.SourceType, receiveStatus)
            .subscribe(data => this.setQuotationPending(data), error => AlertMessage.setErrorMessage(error));
    }
    setQuotationPending(data) {
        this.quotationPendingList = JSON.parse(JSON.stringify(data));
        this.quotationPendingListFilter = JSON.parse(JSON.stringify(data));
        console.log(this.quotationPendingList);
        this.filterquotationPendingList();
    }
    getQuotationReceived() {
        this.isPending = false;
        this.selectedTabCode = "RQ";
        this.quotationReceivedList = [];
        this.quotationReceivedListFilter = [];
        this.QuotationDetails = [];
        this.inventoryService.getQuotationList(this.SourceType, 1)
            .subscribe(data => this.setQuotationReceived(data), error => AlertMessage.setErrorMessage(error));
    }
    setQuotationReceived(data) {
        this.quotationReceivedList = JSON.parse(JSON.stringify(data));
        this.quotationReceivedListFilter = JSON.parse(JSON.stringify(data));
        console.log(this.quotationReceivedList);
        this.filterquotationReceivedList();
    }
    setSearch(searchtext) {
        this.searchText = searchtext;
        if (this.selectedTabCode == "PQ")
            this.filterquotationPendingList();
        else if (this.selectedTabCode == "RQ")
            this.filterquotationReceivedList();
    }
    filterquotationPendingList() {
        this.quotationPendingList = JSON.parse(JSON.stringify(this.quotationPendingListFilter));
        if (this.searchText != '') {
            for (let item of this.quotationPendingList) {
                item.MaterialList = Common.SearchFilter(item.MaterialList, this.searchText);
            }
            this.quotationPendingList = this.quotationPendingList.filter(v => Library.getLength(v.MaterialList) > 0);
        }
    }
    filterquotationReceivedList() {
        this.quotationReceivedList = JSON.parse(JSON.stringify(this.quotationReceivedListFilter));
        if (this.searchText != '') {
            for (let item of this.quotationReceivedList) {
                item.MaterialList = Common.SearchFilter(item.MaterialList, this.searchText);
            }
            this.quotationReceivedList = this.quotationReceivedList.filter(v => Library.getLength(v.MaterialList) > 0);
        }
    }
    getQuotationDetails(item, ReceiveStatus) {
        AlertMessage.clear();
        this.IsCancel = false;
        this.selectedRequisitionMaterial = null;
        this.selectedQuotation = item;
        this.receiveStatus = ReceiveStatus;
        this.QuotationDetails = this.FilterQuotationDetails = [];
        this.comparativeStudy.getQuotationMaterialList(item.QuotationID)
            .subscribe(data => this.setQuotationMaterials(data, ReceiveStatus), error => AlertMessage.setErrorMessage(error));
    }
    setQuotationMaterials(data, ReceiveStatus) {
        this.QuotationMaterials = data;
        this.QuotationMaterials[0].IsSelected = true;
        this.selectedRequisitionMaterial = this.QuotationMaterials[0];
        this.inventoryService.getQuotationDetails(this.selectedQuotation.QuotationID, ReceiveStatus)
            .subscribe(data => this.setQuotationDetails(data), error => AlertMessage.setErrorMessage(error));
    }
    setQuotationDetails(data) {
        this.FilterQuotationDetails = JSON.parse(JSON.stringify(data));
        this.QuotationDetails = Library.setDataFilter(this.FilterQuotationDetails, "MaterialCode", this.QuotationMaterials[0].MaterialCode);
    }
    filterbyMaterial(material) {
        this.selectedRequisitionMaterial = material;
        this.QuotationDetails = [];
        for (var x = 0; x < this.QuotationMaterials.length; x++) {
            this.QuotationMaterials[x]['IsSelected'] = false;
        }
        material.IsSelected = true;
        this.QuotationDetails = Library.setDataFilter(this.FilterQuotationDetails, "MaterialCode", material['MaterialCode']);
    }
    saveQuotationDetails() {
        this.hasSavePermission = true;
        this.quotationReceivedDate = Library.getDatePart($('#datepicker').val(), 0);
        var log = [];
        for (var x = 0; x < this.QuotationDetails.length; x++) {
            var item = {
                RequisitionCode: this.QuotationDetails[x].RequisitionCode,
                MaterialCode: this.QuotationDetails[x].MaterialCode,
                SupplierCode: this.QuotationDetails[x].SupplierCode,
                ReceivedQty: this.QuotationDetails[x].Qty,
                ReceivedPrice: this.QuotationDetails[x].ReceivedPrice
            };
            log.push(item);
        }
        var data = Library.encode(log);
        if (this.quotationRemarks == null)
            this.quotationRemarks = "Received";
        this.hasSavePermission = false;
        this.inventoryService.saveQuotationDetails(this.selectedQuotation.QuotationID, data, this.quotationRemarks, this.quotationReceivedDate, this.user['employeeid'])
            .subscribe(response => this.setSaveSuccess(response), error => AlertMessage.setErrorMessage(error));
    }
    setSaveSuccess(response) {
        AlertMessage.setSuccessMessage(response);
        setTimeout(() => {
            AlertMessage.clear();
            this.hasSavePermission = true;
            this.getQuotationPending('0');
            this.getQuotationDetails(this.selectedQuotation, this.receiveStatus);
            // this.setReferenceModule('', this.selectedQuotation.QuotationCode);
        }, 1000);
    }
    setPrint() {
        this.showPrint = true;
        setTimeout("printReportById('tblQuotationDetails', 'Quotation Receive')", 100);
    }
    sortData(Data, fieldName) {
        Data = Library.sortArray(Data, fieldName);
    }
    deleteQuotation() {
        AlertMessage.clear();
        this.hasSavePermission = false;
        this.comparativeStudy.deleteQuotation(this.selectedQuotation['QuotationID'])
            .subscribe(response => this.setDeleteSuccess(response), error => AlertMessage.setErrorMessage(error));
    }
    setDeleteSuccess(response) {
        AlertMessage.setSuccessMessage(response);
        setTimeout(() => {
            AlertMessage.clear();
            this.hasSavePermission = true;
            this.QuotationDetails = [];
            this.getQuotationPending('0');
        }, 1000);
    }
    RollBackReceivedQuotation(item) {
        this.comparativeStudy.rollBackReceivedQuotation(item.QuotationReceiveID)
            .subscribe(response => this.setRollBackSuccess(response), error => AlertMessage.setErrorMessage(error));
    }
    setRollBackSuccess(response) {
        AlertMessage.setSuccessMessage(response);
        setTimeout(() => {
            AlertMessage.clear();
            this.quotationReceivedList = [];
            this.getQuotationReceived();
        }, 1000);
    }
    // Cancel Quotation
    openCancelQuotationPanel() {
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
        this.comparativeStudy.cancelQuotationLocal(this.cancelEntry.Code, this.cancelEntry.EmployeeCode, this.cancelEntry.Remarks)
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
            this.QuotationDetails = [];
            this.setReferenceModule('', this.selectedQuotation.QuotationCode);
        }, 1000);
    }
    getMaterialSpecs(material) {
        return Common.getMaterialSpecs(material);
    }
    // NEW DATA
    IsNewData(Date) {
        return Library.isNewData(Date);
    }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
};
QuotationReceiveLocal = __decorate([
    Component({
        selector: 'QuotationReceiveLocal',
        templateUrl: 'QuotationReceiveLocal.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, InventoryService, ComparativeStudyService, UserService])
], QuotationReceiveLocal);
export { QuotationReceiveLocal };
//# sourceMappingURL=QuotationReceiveLocal.js.map