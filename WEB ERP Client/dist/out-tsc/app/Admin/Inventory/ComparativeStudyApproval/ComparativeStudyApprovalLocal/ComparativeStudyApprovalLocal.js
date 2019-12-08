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
import { Router } from '@angular/router';
// library
import { Library } from "../../../../library/library";
import { AlertMessage } from "../../../../library/AlertMessage";
import { Common } from "../../../../library/common";
import { AuthorizedUser } from "../../../../library/AuthorizedUser";
// Service
import { UserService } from '../../../../services/user.service';
import { InventoryService } from "../../../../services/inventory.service";
import { ProductionPlanningService } from "../../../../services/productionPlanning.service";
import { ComparativeStudyService } from "../../../../services/comparativeStudy.service";
import { SharedComponentServiceService } from "../../../../services/sharedComponentService.service";
import { MaterialService } from "../../../../services/material.service";
// Guard
import { AuthGuard } from '../../../../authGuard.guard';
// Class
import { DepartmentCode } from "../../../../classes/Quotation.class";
import { CSReviewedStatus } from "../../../../classes/Quotation.class";
let ComparativeStudyApprovalLocal = class ComparativeStudyApprovalLocal {
    constructor(authGuard, router, userService, sharedService, inventoryService, materialService, planningService, comparativeStudy) {
        this.authGuard = authGuard;
        this.router = router;
        this.userService = userService;
        this.sharedService = sharedService;
        this.inventoryService = inventoryService;
        this.materialService = materialService;
        this.planningService = planningService;
        this.comparativeStudy = comparativeStudy;
        this.message = "";
        this.errors = "";
        this.SourceType = "local";
        this.IsIT = false;
        this.IsCommercialManager = false;
        this.IsAccountsManager = false;
        this.IsMarketingGM = false;
        this.IsManagingDirector = false;
        this.Quotations = [];
        this.isAllSelected = false;
        this.isReviewedCS = false;
        this.isCSForManagementApproval = false;
        this.selectedQuotationIDs = "";
        this.Materials = [];
        this.QuotationMaterials = [];
        this.CSPending = [];
        this.CSStatusReport = [];
        this.MaterialCSDetails = [];
        this.CSSelectedSupplier = [];
        this.QuotationSuppliers = [];
        this.MaterialRemarks = "";
        this.CSDetailsRemarks = "";
        this.MaterialPurchaseHistory = [];
        this.SelectedQuotation = [];
        this.SelectedMaterial = [];
        this.SelectedSupplier = null;
        this.NewComparativeStudy = [];
        this.tempNewComparativeStudy = [];
        this.TotalQuantityPrice = 0;
        this.CommercialManagerRemarks = "";
        this.AccountsManagerRemarks = "";
        this.ManagingDirectorRemarks = "";
        this.ApprovalRemarks = "";
        this.AccountsPendingCS = [];
        this.AccountsApprovedCS = [];
        this.ManagementPendingCS = [];
        this.ManagementApprovedCS = [];
        this.TotalAmount = 0;
        this.QuotationSupplierDetails = [];
        this.ApprovalCSSupplier = [];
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
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        // Commercial Manager
        if (this.IsCommercialManager = AuthorizedUser.isCommercialManager(this.user))
            this.getCommercialCSlist(CSReviewedStatus.Pending);
        // Accounts Manager
        else if (this.IsAccountsManager = AuthorizedUser.isAccountsManager(this.user))
            this.getAccountsCSlist();
        // GM Markteting
        else if (this.IsMarketingGM = AuthorizedUser.isMarketingGeneralManager(this.user))
            this.getMarketingGMCS();
        // Managing Director
        else if (this.IsManagingDirector = AuthorizedUser.isManagingDirector(this.user))
            this.getManagementCSlist();
        setTimeout("initJS()", 100);
    }
    // Commercial Manager
    getCommercialCSlist(ApproveStatus) {
        // this.comparativeStudy.getComparativeStudyList(ApproveStatus)
        // .subscribe(
        // 	data => this.setPendingCS(data),
        // 	error => AlertMessage.Error = error
        // );
        this.comparativeStudy.getCSLocalWaitingforApproval(DepartmentCode.Commercial)
            .subscribe(data => this.setPendingCS(data), error => AlertMessage.setErrorMessage(error));
    }
    setPendingCS(data) {
        this.CSPending = data;
    }
    getCSStatusReport() {
        this.comparativeStudy.getComparativeStudyList(CSReviewedStatus.Received)
            .subscribe(data => this.setCSStatusReport(data), error => AlertMessage.Error = error);
    }
    setCSStatusReport(data) {
        this.CSStatusReport = data;
    }
    deletePendingCS(selectedCS) {
        this.comparativeStudy.deletePendingCS(selectedCS).subscribe(data => AlertMessage.setSuccessMessage("Successfully Removed"), error => AlertMessage.Error = error);
        setTimeout(() => {
            this.getCommercialCSlist(CSReviewedStatus.Pending);
        }, 2000);
    }
    // Accounts
    getAccountsCSlist() {
        this.comparativeStudy.getCSLocalWaitingforApproval(DepartmentCode.Accounts)
            .subscribe(data => this.setPendingCS(data), error => AlertMessage.setErrorMessage(error));
    }
    // GM Marketing
    getMarketingGMCS() {
        AlertMessage.clear();
        this.comparativeStudy.getCSLocalWaitingforApproval(DepartmentCode.Marketing)
            .subscribe(data => this.setPendingCS(data), error => AlertMessage.setErrorMessage(error));
    }
    // Management
    getManagementCSlist() {
        AlertMessage.clear();
        this.comparativeStudy.getCSLocalWaitingforApproval(DepartmentCode.Management)
            .subscribe(data => this.setPendingCS(data), error => AlertMessage.setErrorMessage(error));
    }
    setSelectedCS(indx) {
        this.CSPending[indx]['IsSelected'] = !this.CSPending[indx]['IsSelected'];
    }
    setSelected(item) {
        item['IsSelected'] = !item['IsSelected'];
    }
    ApproveCS() {
        AlertMessage.clear();
        var log = [];
        this.CSPending.forEach(function (item) {
            if (item.IsSelected) {
                log.push({
                    'MaterialCode': item.MaterialCode,
                    'RequisitionCode': item.RequisitionCode,
                    'SupplierCode': item.SupplierCode,
                    'CSID': item.ID
                });
            }
        });
        var data = Library.encode(log);
        if (Library.isNullOrEmpty(data))
            return;
        if (this.IsAccountsManager) {
            this.comparativeStudy.approveCSfromAccounts(data, this.user['employeeid'], this.ApprovalRemarks)
                .subscribe(response => this.setAccountsApproval(), error => AlertMessage.Error = error);
        }
        else if (this.IsMarketingGM) {
            this.comparativeStudy.approveCSfromMarketingGM(data, this.user['employeeid'], this.ApprovalRemarks)
                .subscribe(response => this.setMarketingApproval(), error => AlertMessage.Error = error);
        }
        else if (this.IsManagingDirector) {
            this.comparativeStudy.approveCSfromManagement(data, this.user['employeeid'], this.ApprovalRemarks)
                .subscribe(response => this.setManagementApproval(), error => AlertMessage.Error = error);
        }
    }
    setAccountsApproval() {
        AlertMessage.setApproveSuccess();
        this.getAccountsCSlist();
    }
    setMarketingApproval() {
        AlertMessage.setApproveSuccess();
        this.getMarketingGMCS();
    }
    setManagementApproval() {
        AlertMessage.setApproveSuccess();
        this.getManagementCSlist();
    }
    // roll back
    RollBack(item) {
        // console.log(this.IsCommercialManager, this.IsAccountsManager, this.IsMarketingGM, this.IsManagingDirector);
        var department = "";
        if (this.IsCommercialManager)
            department = 'SCM';
        else if (this.IsAccountsManager)
            department = 'ACCOUNTS';
        else if (this.IsMarketingGM)
            department = 'MARKETING';
        else if (this.IsManagingDirector)
            department = 'MANAGEMENT';
        this.comparativeStudy.CSRollBackReview(item.ID, department)
            .subscribe(res => this.rollbackSuccess(), error => AlertMessage.Error = error);
    }
    rollbackSuccess() {
        AlertMessage.setSuccessMessage('Rollback Successful');
        setTimeout(() => {
            AlertMessage.clear();
            this.getCSStatusReport();
        }, 1000);
    }
    ///////////////////////////////////////////////////////////////
    // CS Details
    loadPendingCSDetails(selectedCS) {
        this.selectedCS = selectedCS;
        this.MaterialCSDetails = [];
        this.CSSelectedSupplier = [];
        this.QuotationSuppliers = [];
        this.comparativeStudy.loadMaterialCSDetails(this.selectedCS).subscribe(data => this.setCSDetails(data), error => AlertMessage.Error = error);
    }
    setCSDetails(data) {
        this.MaterialCSDetails = data;
        this.MaterialCSDetails[0].IsSelected = true;
        this.getComparativeStudyMaterialSupplier(data[0]);
        this.getSelectedMaterialSupplier(data[0]);
    }
    deleteMaterialCS(selectedMaterialCS) {
        this.comparativeStudy.deleteMaterialCS(this.selectedCS.ID, selectedMaterialCS).subscribe(data => AlertMessage.setSuccessMessage("Successfully Removed"), error => AlertMessage.Error = error);
        setTimeout(() => {
            this.loadPendingCSDetails(this.selectedCS);
        }, 2000);
    }
    getComparativeStudyMaterialSupplier(item) {
        this.CSSelectedSupplier = [];
        this.SelectedMaterial = item;
        this.CommercialManagerRemarks = "";
        for (var x = 0; x < this.MaterialCSDetails.length; x++)
            this.MaterialCSDetails[x].IsSelected = false;
        item.IsSelected = true;
        this.comparativeStudy.getComparativeStudyMaterialSupplier(this.selectedCS.ID, this.SelectedMaterial.MaterialCode)
            .subscribe(data => this.setComparativeStudyMaterialSupplier(data), error => AlertMessage.Error = error);
    }
    setComparativeStudyMaterialSupplier(data) {
        this.CSSelectedSupplier = (data);
    }
    deleteCSSupplierMaterialDetails(SelectedSupplier) {
        this.comparativeStudy.deleteSelectedSuppliersFromCS(this.selectedCS.ID, this.SelectedMaterial.MaterialCode, SelectedSupplier.SupplierCode).subscribe(res => AlertMessage.setSuccessMessage("Successfully Deleted"), error => AlertMessage.Error = error);
        setTimeout(() => {
            this.getComparativeStudyMaterialSupplier(this.SelectedMaterial);
            this.getSelectedMaterialSupplier(this.SelectedMaterial);
        }, 2000);
    }
    updateCSDetails() {
        var MaterialCode = this.SelectedMaterial.MaterialCode;
        var log = [];
        this.QuotationSuppliers.forEach(function (item) {
            if (item.IsSelected) {
                log.push({
                    SupplierCode: item.SupplierCode,
                    Quantity: item.ReceivedQuantity,
                    Price: item.ReceivedPrice,
                    RequisitionCode: item.RequisitionCode,
                    MaterialCode: MaterialCode
                });
            }
        });
        var data = Library.encode(log);
        this.comparativeStudy.updateCSDetails(data, this.user['employeeid'], this.selectedCS.ID)
            .subscribe(response => AlertMessage.setSuccessMessage("Updated Successfully"), error => AlertMessage.Error = error);
        setTimeout(() => {
            this.getComparativeStudyMaterialSupplier(this.SelectedMaterial);
            this.getSelectedMaterialSupplier(this.SelectedMaterial);
        }, 2000);
    }
    approveCSDetails() {
        this.comparativeStudy.approvePendingCS(this.user['employeeid'], this.selectedCS.ID, this.CommercialManagerRemarks)
            .subscribe(res => AlertMessage.setApproveSuccess(), error => AlertMessage.Error = error);
        setTimeout(() => {
            this.MaterialCSDetails = [];
            this.getCommercialCSlist(CSReviewedStatus.Pending);
        }, 2000);
    }
    getSelectedMaterialSupplier(item) {
        this.QuotationSuppliers = [];
        this.SelectedMaterial = item;
        this.CommercialManagerRemarks = "";
        for (var x = 0; x < this.QuotationMaterials.length; x++)
            this.QuotationMaterials[x].IsSelected = false;
        if (item.CSMaterialCode != null) {
            AlertMessage.Error = "Already created CS using this material ( " + item.MaterialCode + " : " + item.MaterialName + ")";
            return;
        }
        this.comparativeStudy.getQuotationMaterialSupplier(this.SelectedMaterial.RequisitionCode, this.SelectedMaterial.MaterialCode)
            .subscribe(data => this.setQuotationSuppliers(data), error => AlertMessage.Error = error);
        this.materialService.getMaterialPurchaseHistory(this.SelectedMaterial.MaterialCode)
            .subscribe(data => this.setMaterialPurchaseHistory(data), error => AlertMessage.Error = error);
    }
    setQuotationSuppliers(data) {
        this.QuotationSuppliers = data;
        this.QuotationSuppliers[0]['IsSelected'] = true;
        setTimeout("initJS()", 100);
    }
    setMaterialPurchaseHistory(data) {
        this.MaterialPurchaseHistory = data;
        setTimeout("initJS()", 100);
    }
    addToCS() {
        var flag = 0;
        for (var x = 0; x < this.QuotationSuppliers.length; x++) {
            if (this.QuotationSuppliers[x].IsSelected) {
                flag = 1;
                // removing the previous selected supplier
                for (var y = 0; y < this.tempNewComparativeStudy.length; y++) {
                    if (this.QuotationSuppliers[x].SupplierCode == this.tempNewComparativeStudy[y].SupplierCode && this.QuotationSuppliers[x].MaterialCode == this.NewComparativeStudy[y].MaterialCode) {
                        this.tempNewComparativeStudy.splice(y, 1);
                    }
                }
                // adding new supplier for material
                this.tempNewComparativeStudy.push({
                    MaterialCode: this.SelectedMaterial.MaterialCode,
                    MaterialName: this.SelectedMaterial.MaterialName,
                    SupplierCode: this.QuotationSuppliers[x].SupplierCode,
                    SupplierName: this.QuotationSuppliers[x].SupplierName,
                    Quantity: this.QuotationSuppliers[x].ReceivedQuantity,
                    Price: this.QuotationSuppliers[x].ReceivedPrice,
                    RequisitionCode: this.QuotationSuppliers[x].RequisitionCode,
                    Total: Library.valueDouble(this.QuotationSuppliers[x].ReceivedQuantity) * Library.valueDouble(this.QuotationSuppliers[x].ReceivedPrice),
                    MaterialRemarks: this.MaterialRemarks
                });
            }
        }
        this.SelectedMaterial['IsAddedToCS'] = true;
        this.NewComparativeStudy = JSON.parse(JSON.stringify(this.tempNewComparativeStudy));
        if (flag == 0)
            AlertMessage.Warning = 'Please Select a Supplier';
        this.groupNewCS();
    }
    removeFromCS(indx, status) {
        if (status == 0)
            this.tempNewComparativeStudy.splice(indx, 1);
        else if (status == 1)
            this.tempNewComparativeStudy = [];
        this.NewComparativeStudy = JSON.parse(JSON.stringify(this.tempNewComparativeStudy));
        this.SelectedMaterial['IsAddedToCS'] = false;
        this.groupNewCS();
    }
    groupNewCS() {
        Common.FindCommonElement(this.QuotationMaterials, this.NewComparativeStudy, 'MaterialCode');
        this.TotalQuantityPrice = Common.setGroupRowReturnTotal(this.NewComparativeStudy, "MaterialName", "Total");
    }
    IsNewData(LatestDate) {
        return Library.isNewData(LatestDate);
    }
    getSuppliersForApproval(item) {
        this.CSselectedMaterial = item;
        this.materialService.getMaterialPurchaseHistory(this.CSselectedMaterial.MaterialCode)
            .subscribe(data => this.setMaterialPurchaseHistory(data), error => AlertMessage.setErrorMessage(error));
        this.comparativeStudy.getComparativeStudyMaterialSupplier(this.CSselectedMaterial.ID, this.CSselectedMaterial.MaterialCode)
            .subscribe(data => this.ApprovalCSSupplier = (data), error => AlertMessage.setErrorMessage(error));
        this.comparativeStudy.getQuotationMaterialSupplier(this.CSselectedMaterial.RequisitionCode, this.CSselectedMaterial.MaterialCode)
            .subscribe(data => this.setQuotationSuppliers(data), error => AlertMessage.setErrorMessage(error));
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
        this.CSPending.forEach(item => {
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
            this.getAccountsCSlist();
        }, 500);
    }
    clearSelection() {
        this.isAllSelected = !this.isAllSelected;
        for (var x = 0; x < this.CSPending.length; x++)
            this.CSPending[x]['IsSelected'] = this.isAllSelected;
    }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
    //version
    getVersionNo(VersionNo) {
        if (!Library.isNullOrEmpty(VersionNo))
            return " Version: " + VersionNo;
    }
};
ComparativeStudyApprovalLocal = __decorate([
    Component({
        selector: 'ComparativeStudyApprovalLocal',
        templateUrl: 'ComparativeStudyApprovalLocal.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, Router, UserService, SharedComponentServiceService, InventoryService, MaterialService, ProductionPlanningService, ComparativeStudyService])
], ComparativeStudyApprovalLocal);
export { ComparativeStudyApprovalLocal };
//# sourceMappingURL=ComparativeStudyApprovalLocal.js.map