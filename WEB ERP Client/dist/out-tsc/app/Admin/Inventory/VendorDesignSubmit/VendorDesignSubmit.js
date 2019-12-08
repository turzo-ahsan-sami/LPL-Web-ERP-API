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
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
import { Common } from "../../../library/common";
//Service
import { UserService } from '../../../services/user.service';
import { SupplierService } from "../../../services/supplier.service";
import { InventoryService } from "../../../services/inventory.service";
import { ComparativeStudyService } from "../../../services/comparativeStudy.service";
import { MaterialService } from "../../../services/material.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
import { AuthorizedUser } from '../../../library/AuthorizedUser';
let VendorDesignSubmit = class VendorDesignSubmit {
    constructor(authGuard, userService, supplierService, inventoryService, materialService, comparativeStudy) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.supplierService = supplierService;
        this.inventoryService = inventoryService;
        this.materialService = materialService;
        this.comparativeStudy = comparativeStudy;
        this.printDate = moment().format('L');
        this.todayDate = moment().format('L');
        this.waitingDesigns = [];
        this.waitingDesignsFilter = [];
        this.submittedDesigns = [];
        this.submittedDesignsFilter = [];
        this.selectedVendor = null;
        this.submissionRemarks = "";
        this.submissionMessage = "";
        this.messageDate = moment().add(1, 'day').format('L');
        this.isSendEmail = true;
        this.ProfileSupplier = null;
        this.subReportName = "";
        this.ProfileMaterial = null;
        this.searchText = "";
        this.hasSendAuth = false;
        this.selectedItemforStatusReport = null;
        this.statusReportRemarks = "";
        this.norificationmessage = "";
        this.selectedDepartment = "";
        this.departmentEmployees = [];
        this.selectedEmployee = null;
        this.selectedTabCode = "";
        // Purchased Orders
        this.dateFrom = "";
        this.dateTo = "";
        this.currentMonth = moment().format('MMMM');
        this.ReportDateRangeType = 'currentMonth';
        this.PurchasedOrderList = [];
        this.selectedPurchasedOrderItem = null;
        this.POSupplierDetails = [];
        this.PurchasedOrderDetails = [];
        this.selectedSupplierPOMaterialList = null;
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.hasSendAuth = false || AuthorizedUser.isCreativeDepartment(this.user) || AuthorizedUser.isItLogin(this.user);
        this.loadWaitingDesigns();
    }
    // waiting to submit designs
    loadWaitingDesigns() {
        this.clearData();
        this.getWaitingDesigns(0);
    }
    getWaitingDesigns(submitStatus) {
        this.selectedTabCode = 'WS';
        this.supplierService.getVendorDesignSubmitList(submitStatus)
            .subscribe(data => this.setWaitingDesigns(data), error => AlertMessage.setErrorMessage(error));
    }
    setWaitingDesigns(data) {
        this.waitingDesigns = data;
        // this.waitingDesigns = Library.sortArray(this.waitingDesigns, 'SupplierCode');
        this.waitingDesignsFilter = JSON.parse(JSON.stringify(this.waitingDesigns));
        // Common.setGroupRow(this.waitingDesigns, 'SupplierName');
    }
    // submitted designs
    loadSubmittedDesigns() {
        this.clearData();
        this.getSubmittedDesigns(1);
    }
    getSubmittedDesigns(submitStatus) {
        this.selectedTabCode = 'SD';
        this.supplierService.getVendorDesignSubmitList(submitStatus)
            .subscribe(data => this.setSubmittedDesigns(data), error => AlertMessage.setErrorMessage(error));
    }
    setSubmittedDesigns(data) {
        this.submittedDesigns = data;
        // this.submittedDesigns = Library.sortArray(this.submittedDesigns, 'SupplierCode');
        this.submittedDesignsFilter = JSON.parse(JSON.stringify(this.submittedDesigns));
        // Common.setGroupRow(this.submittedDesigns, 'SupplierName');
    }
    // submit	
    selectVendorDesignForSubmission(item) {
        AlertMessage.clear();
        this.selectedVendor = null;
        this.submissionRemarks = "";
        this.isSendEmail = true;
        this.submissionMessage = "Please be informed that you have been selected for the work from Labaid Pharmaceuticals Ltd. Item given below.\nPlease collect the design from creative department by " + this.messageDate + "\n\nContact Person:\nAmirul Islam (Sr. Executive) Cell No: 01766663467\nAmir Sohel Utpol (Executive) Cell No: 01766663466";
        // this.submissionMessage = "Please be informed that you have been selected for the work from Labaid Pharmaceuticals Ltd. Item given below. <br/> Please collect the design from creative department by " + this.messageDate+" <br/><br/>Contact Person:<br/>Amirul Islam (Sr. Executive) Cell No: 01766663467<br/>Amir Sohel Utpol (Executive) Cell No: 01766663466";
        setTimeout(() => {
            this.selectedVendor = item;
        }, 100);
    }
    sendEmail() {
        this.isSendEmail = !this.isSendEmail;
    }
    sendVendorDesign() {
        var SendEmail = 0;
        if (this.isSendEmail)
            SendEmail = 1;
        var match = /\n/g;
        var replace = '<br/>';
        var message = this.submissionMessage.replace(match, replace).toString();
        this.supplierService.submitVendorDesigns(this.selectedVendor.RequisitionCode, this.selectedVendor.SupplierCode, this.selectedVendor.MaterialCode, this.submissionRemarks, message, SendEmail, this.user.employeeid)
            .subscribe(response => this.setSubmissionSuccess(), error => AlertMessage.setErrorMessage(error));
    }
    setSubmissionSuccess() {
        AlertMessage.setSuccessMessage();
        setTimeout(() => {
            AlertMessage.Message = "";
            this.loadWaitingDesigns();
        }, 2000);
    }
    // clear
    clearData() {
        AlertMessage.init();
        this.searchText = '';
        this.selectedVendor = null;
        this.submissionRemarks = "";
        this.submissionMessage = "Please be informed that you have been selected for the work from Labaid Pharmaceuticals Ltd. Item given below. <br/> Please collect the design from creative department by " + this.messageDate + " <br/><br/>Contact Person:<br/>Amirul Islam (Sr. Executive) Cell No: 01766663467<br/>Amir Sohel Utpol (Executive) Cell No: 01766663466";
    }
    // search
    setSearch(searchtext) {
        this.searchText = searchtext;
        if (this.selectedTabCode == 'WS') {
            this.waitingDesigns = JSON.parse(JSON.stringify(this.waitingDesignsFilter));
            if (this.searchText != '') {
                this.waitingDesigns = Common.SearchFilter(this.waitingDesigns, this.searchText);
            }
            // Common.setGroupRow(this.waitingDesigns, 'SupplierName');
        }
        else if (this.selectedTabCode == 'SD') {
            this.submittedDesigns = JSON.parse(JSON.stringify(this.submittedDesignsFilter));
            if (this.searchText != '') {
                this.submittedDesigns = Common.SearchFilter(this.submittedDesigns, this.searchText);
            }
            // Common.setGroupRow(this.submittedDesigns, 'SupplierName');
        }
    }
    // New Status Report
    addNewStatusReport(item) {
        this.departmentEmployees = [];
        this.selectedDepartment = "";
        this.selectedEmployee = null;
        this.selectedItemforStatusReport = item;
    }
    loadDepartmentEmployees(selectedDepartment) {
        this.selectedDepartment = selectedDepartment;
        this.userService.searchEmployee(this.selectedDepartment)
            .subscribe(data => this.departmentEmployees = (data), error => AlertMessage.setErrorMessage(error));
    }
    selectEmployee(item) {
        this.selectedEmployee = item;
    }
    // ------------ Purchased Orders  ----------------------- //
    getDatePickerValues(e, status) {
        (status == 1) ? this.dateFrom = e : this.dateTo = e;
    }
    getPurchasedOrders() {
        AlertMessage.clear();
        this.selectedSupplierPOMaterialList = null;
        this.selectedTabCode = 'PO';
        if (Library.isNullOrEmpty(this.dateFrom) || Library.isNullOrEmpty(this.dateTo))
            return;
        this.comparativeStudy.getPurchasedOrderList(this.dateFrom, this.dateTo)
            .subscribe(data => this.setPurchasedOrders(data), error => AlertMessage.setErrorMessage(error));
    }
    setPurchasedOrders(data) {
        if (Library.getLength(data) == 0) {
            setTimeout("hideLoader()", 100);
            return;
        }
        this.PurchasedOrderList = data;
        this.PurchasedOrderList['TotalPOAmount'] = 0;
        for (let item of this.PurchasedOrderList) {
            item.IsOpen = false;
            this.PurchasedOrderList['TotalPOAmount'] += item['TotalPOAmount'];
        }
    }
    getSupplierPOMaterials(suppliercode) {
        AlertMessage.clear();
        this.selectedSupplierPOMaterialList = null;
        if (Library.isNullOrEmpty(suppliercode))
            return;
        let data = JSON.parse(JSON.stringify(this.PurchasedOrderList));
        this.selectedSupplierPOMaterialList = data.filter(p => p.SupplierCode == suppliercode);
    }
    // Get Version
    getVersionNo(VersionNo) { if (!Library.isNullOrEmpty(VersionNo))
        return " Version: " + VersionNo; }
    // New Data
    IsNewData(ApprovedOn) { return Library.isNewData(ApprovedOn); }
    // Sort Data
    sortData(Data, fieldName) { Data = Library.sortArray(Data, fieldName); }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) { Common.setReferenceModule(ModuleName, RefCode); }
};
VendorDesignSubmit = __decorate([
    Component({
        templateUrl: 'VendorDesignSubmit.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, SupplierService, InventoryService, MaterialService, ComparativeStudyService])
], VendorDesignSubmit);
export { VendorDesignSubmit };
//# sourceMappingURL=VendorDesignSubmit.js.map