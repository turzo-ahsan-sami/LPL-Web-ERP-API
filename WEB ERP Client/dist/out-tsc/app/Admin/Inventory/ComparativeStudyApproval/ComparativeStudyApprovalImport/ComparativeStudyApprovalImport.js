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
// library
import { Library } from "../../../../library/library";
import { AlertMessage } from "../../../../library/AlertMessage";
import { Common } from "../../../../library/common";
import { AuthorizedUser } from "../../../../library/AuthorizedUser";
// Service
import { UserService } from "../../../../services/user.service";
import { InventoryService } from "../../../../services/inventory.service";
import { ProductionPlanningService } from "../../../../services/productionPlanning.service";
import { ComparativeStudyService } from "../../../../services/comparativeStudy.service";
import { MaterialService } from "../../../../services/material.service";
import { BillService } from "../../../../services/bill.service";
// Guard
import { AuthGuard } from "../../../../authGuard.guard";
// Class
import { DepartmentCode } from "../../../../classes/Quotation.class";
let ComparativeStudyApprovalImport = class ComparativeStudyApprovalImport {
    constructor(authGuard, userService, inventoryService, materialService, planningService, comparativeStudy, billService) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.inventoryService = inventoryService;
        this.materialService = materialService;
        this.planningService = planningService;
        this.comparativeStudy = comparativeStudy;
        this.billService = billService;
        this.SourceType = "import";
        this.CSWaitingforReview = [];
        this.CSWaitingforApproval = [];
        this.CSWaitingforVerification = [];
        this.CSWaitingforManagementApproval = [];
        this.IsIT = false;
        this.IsCommercialManager = false;
        this.IsAccountsManager = false;
        this.IsMarketingGM = false;
        this.IsManagingDirector = false;
        // CS Report
        this.selectedCSCode = "";
        this.selectedCSID = 0;
        this.selectedCSIDs = "";
        this.CurrencyList = [];
        this.CSDetailsLocal = null;
        this.CSDetails = [];
        this.MaterialDetails = [];
        this.ReviewRemarks = "";
        // Request for correction
        this.requestForCorrectionEntry = {
            ID: 0,
            Code: "",
            Data: [],
            EmployeeCode: "",
            Remarks: "",
        };
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        // Commercial Manager
        if (this.IsCommercialManager = AuthorizedUser.isCommercialManager(this.user))
            this.getCSWaitingforReview();
        // Accounts Manager
        if (this.IsAccountsManager = AuthorizedUser.isAccountsManager(this.user))
            this.getCSWaitingforApproval();
        // GM Markteting
        if (this.IsMarketingGM = AuthorizedUser.isMarketingGeneralManager(this.user))
            this.getCSWaitingforVerification();
        // Managing Director
        if (this.IsManagingDirector = AuthorizedUser.isManagingDirector(this.user))
            this.getCSWaitingforManagementApproval();
    }
    // Review
    getCSWaitingforReview() {
        AlertMessage.init();
        this.ReviewRemarks = "";
        this.CSWaitingforReview = [];
        this.comparativeStudy.getCSImportWaitingforApproval(DepartmentCode.Commercial)
            .subscribe(data => this.setCSWaitingforReview(data), error => AlertMessage.setErrorMessage(error));
    }
    setCSWaitingforReview(data) {
        this.CSWaitingforReview = data;
        for (let item of this.CSWaitingforReview) {
            item['IsSelected'] = false;
        }
    }
    // Approval
    getCSWaitingforApproval() {
        AlertMessage.init();
        this.CSWaitingforApproval = [];
        this.comparativeStudy.getCSImportWaitingforApproval(DepartmentCode.Accounts)
            .subscribe(data => this.setCSWaitingforApproval(data), error => AlertMessage.setErrorMessage(error));
    }
    setCSWaitingforApproval(data) {
        this.CSWaitingforApproval = data;
        for (let item of this.CSWaitingforApproval) {
            item['IsSelected'] = false;
            item['Remarks'] = "";
        }
    }
    saveAccountApprovedCSImport() {
        AlertMessage.clear();
        var data = [];
        for (let item of this.CSWaitingforApproval) {
            if (item['IsSelected']) {
                var csitem = {
                    CSID: item.ID,
                    MaterialCode: item.MaterialCode,
                    RequisitionCode: item.RequisitionCode,
                    Remarks: item.Remarks,
                };
                data.push(csitem);
            }
        }
        if (Library.getLength(data) == 0) {
            AlertMessage.Warning = "Please select CS for approval";
            return;
        }
        var encodedData = Library.encode(data);
        this.comparativeStudy.saveAccountApprovedCSImport(encodedData, this.user.employeeid)
            .subscribe(response => this.setSaveSuccess(), error => AlertMessage.setErrorMessage(error));
    }
    // Verification
    getCSWaitingforVerification() {
        AlertMessage.init();
        this.CSWaitingforVerification = [];
        this.comparativeStudy.getCSImportWaitingforApproval(DepartmentCode.Marketing)
            .subscribe(data => this.setCSWaitingforVerification(data), error => AlertMessage.setErrorMessage(error));
    }
    setCSWaitingforVerification(data) {
        this.CSWaitingforVerification = data;
        for (let item of this.CSWaitingforVerification) {
            item['IsSelected'] = false;
            item['Remarks'] = "";
        }
    }
    saveMarketingVerifiedCSImport() {
        AlertMessage.clear();
        var data = [];
        for (let item of this.CSWaitingforVerification) {
            if (item['IsSelected']) {
                var csitem = {
                    CSID: item.ID,
                    MaterialCode: item.MaterialCode,
                    RequisitionCode: item.RequisitionCode,
                    Remarks: item.Remarks,
                };
                data.push(csitem);
            }
        }
        if (Library.getLength(data) == 0) {
            AlertMessage.Warning = "Please select CS for approval";
            return;
        }
        var encodedData = Library.encode(data);
        this.comparativeStudy.saveMarketingVerifiedCSImport(encodedData, this.user.employeeid)
            .subscribe(response => this.setSaveSuccess(), error => AlertMessage.setErrorMessage(error));
    }
    // Management Approval
    getCSWaitingforManagementApproval() {
        AlertMessage.init();
        this.CSWaitingforVerification = [];
        this.comparativeStudy.getCSImportWaitingforApproval(DepartmentCode.Management)
            .subscribe(data => this.setCSWaitingforManagementApproval(data), error => AlertMessage.setErrorMessage(error));
    }
    setCSWaitingforManagementApproval(data) {
        this.CSWaitingforManagementApproval = data;
        for (let item of this.CSWaitingforManagementApproval) {
            item['IsSelected'] = false;
            item['Remarks'] = "";
        }
    }
    saveManagementApprovalCSImport() {
        AlertMessage.clear();
        var data = [];
        for (let item of this.CSWaitingforManagementApproval) {
            if (item['IsSelected']) {
                var csitem = {
                    CSID: item.ID,
                    MaterialCode: item.MaterialCode,
                    RequisitionCode: item.RequisitionCode,
                    Remarks: item.Remarks,
                };
                data.push(csitem);
            }
        }
        if (Library.getLength(data) == 0) {
            AlertMessage.Warning = "Please select CS for approval";
            return;
        }
        var encodedData = Library.encode(data);
        this.comparativeStudy.saveManagementApprovalCSImport(encodedData, this.user.employeeid)
            .subscribe(response => this.setSaveSuccess(), error => AlertMessage.setErrorMessage(error));
    }
    IsSelected(Data, index) {
        Data[index].IsSelected = !Data[index].IsSelected;
    }
    SelectAll(Data) {
        Data.forEach(item => item['IsSelected'] = !item['IsSelected']);
    }
    // CS REPORT 
    loadCSReport(CSCode, ID) {
        this.selectedCSCode = CSCode;
        this.selectedCSID = ID;
        this.ReviewRemarks = "";
        this.getCurrencyList();
        this.getImportCSReport();
    }
    getImportCSReport() {
        this.CSDetails = [];
        this.MaterialDetails = [];
        this.comparativeStudy.getComparativeStudyImportReport(this.selectedCSCode)
            .subscribe(data => this.setImportCSReport(data), error => AlertMessage.setErrorMessage(error));
    }
    setImportCSReport(data) {
        this.CSDetails = data['CS'];
        this.MaterialDetails = data['Materials'];
        // set currency name
        for (let material of this.MaterialDetails) {
            for (let quotation of material.QuotationDetails) {
                var currency = this.CurrencyList.filter(c => c.ID == quotation.OfferedCurrencyID);
                quotation['OfferedCurrencyName'] = currency[0]['CurrencyName'];
            }
        }
        this.calculateTotalAmount();
    }
    calculateTotalAmount() {
        this.CSDetails[0]['CSAmount'] = 0;
        for (let material of this.MaterialDetails) {
            material['TotalAmountInBDT'] = 0;
            for (let quotation of material.QuotationDetails) {
                if (quotation.IndentorName == material.IndentorName) {
                    quotation['OfferedAmount'] = Library.valueDouble(material['Quantity']) * Library.valueDouble(material['Rate']);
                    quotation['AmountInBDT'] = Library.valueDouble(quotation['OfferedAmount']) * Library.valueDouble(material['CurrencyConversionRate']);
                    material['TotalAmountInBDT'] += Library.valueDouble(quotation['AmountInBDT']);
                }
            }
            this.CSDetails[0]['CSAmount'] += Library.valueDouble(material['TotalAmountInBDT']);
        }
    }
    // REVIEW
    saveCSImportReview() {
        AlertMessage.clear();
        for (let material of this.MaterialDetails) {
            for (let quotation of material.QuotationDetails) {
                if (quotation.IndentorName == material.IndentorName) {
                    if (Library.isNullOrEmpty(material['Rate']) || material['Rate'] == 0) {
                        AlertMessage.Warning = "Invalid Rate";
                        return;
                    }
                }
            }
        }
        this.comparativeStudy.saveReviewedCSImport(this.selectedCSID, this.user.employeeid, this.ReviewRemarks)
            .subscribe(response => this.setSaveSuccess(), error => AlertMessage.setErrorMessage(error));
    }
    setSaveSuccess() {
        AlertMessage.setSuccessMessage("Successfully Saved");
        setTimeout(() => {
            AlertMessage.clear();
            this.selectedCSCode = "";
            this.selectedCSIDs = "";
            this.ReviewRemarks = "";
            if (this.IsCommercialManager = AuthorizedUser.isCommercialManager(this.user))
                this.getCSWaitingforReview();
            if (this.IsAccountsManager = AuthorizedUser.isAccountsManager(this.user))
                this.getCSWaitingforApproval();
            if (this.IsMarketingGM = AuthorizedUser.isMarketingGeneralManager(this.user))
                this.getCSWaitingforVerification();
            if (this.IsManagingDirector = AuthorizedUser.isManagingDirector(this.user))
                this.getCSWaitingforManagementApproval();
        }, 1000);
    }
    loadRequestForCorrectionPanel() {
        AlertMessage.clear();
        this.requestForCorrectionEntry = {
            ID: 0,
            Code: "",
            Data: [],
            EmployeeCode: "",
            Remarks: "",
        };
        this.CSWaitingforApproval.forEach(item => {
            if (item['IsSelected'])
                this.requestForCorrectionEntry.Code += item['ID'] + ";";
        });
        if (Library.isNullOrEmpty(this.requestForCorrectionEntry.Code))
            AlertMessage.Warning = "Please select CS to request for correction";
    }
    RequestForCorrection() {
        if (Library.isNullOrEmpty(this.requestForCorrectionEntry.Remarks)) {
            AlertMessage.Warning = "Please provide reason";
            return;
        }
        this.requestForCorrectionEntry.EmployeeCode = this.user.employeeid;
        this.comparativeStudy.requestForCorrectionLocal(this.requestForCorrectionEntry.Code, this.requestForCorrectionEntry.EmployeeCode, this.requestForCorrectionEntry.Remarks)
            .subscribe(response => this.setRequestForCorrectionSuccess(), error => AlertMessage.setErrorMessage(error));
    }
    setRequestForCorrectionSuccess() {
        AlertMessage.setSuccessMessage("Request Successful.");
        setTimeout(() => {
            AlertMessage.clear();
            this.requestForCorrectionEntry = {
                ID: 0,
                Code: "",
                Data: [],
                EmployeeCode: "",
                Remarks: "",
            };
            this.getCSWaitingforApproval();
        }, 500);
    }
    // Currency List
    getCurrencyList() {
        this.billService.getCurrencyList()
            .subscribe(data => this.CurrencyList = (data), error => AlertMessage.setErrorMessage(error));
    }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
};
ComparativeStudyApprovalImport = __decorate([
    Component({
        selector: 'ComparativeStudyApprovalImport',
        templateUrl: 'ComparativeStudyApprovalImport.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, InventoryService, MaterialService, ProductionPlanningService, ComparativeStudyService, BillService])
], ComparativeStudyApprovalImport);
export { ComparativeStudyApprovalImport };
//# sourceMappingURL=ComparativeStudyApprovalImport.js.map