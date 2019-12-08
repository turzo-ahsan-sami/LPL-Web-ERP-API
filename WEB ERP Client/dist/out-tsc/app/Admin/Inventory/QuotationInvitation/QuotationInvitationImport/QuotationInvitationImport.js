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
import { Common } from "../../../../library/common";
//Service
import { UserService } from '../../../../services/user.service';
import { SupplierService } from "../../../../services/supplier.service";
import { RequisitionService } from "../../../../services/requisition.service";
import { QuotationService } from "../../../../services/quotation.service";
//Guard
import { AuthGuard } from '../../../../authGuard.guard';
// Classes
import { ConstantParameters } from "../../../../classes/ConstantParameters.class";
let QuotationInvitationImport = class QuotationInvitationImport {
    constructor(authGuard, userService, requisitionService, quotationService, supplierService) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.requisitionService = requisitionService;
        this.quotationService = quotationService;
        this.supplierService = supplierService;
        this.SourceType = "import";
        this.receiveStatus = 0;
        this.selectedTabCode = "PR";
        // Pending Requisitions
        this.txtReportDate = "";
        this.LastReceiveDate = "";
        this.requisitionPendingList = [];
        this.requisitionPendingListFilter = [];
        this.isAllReqSelected = false;
        this.selectAllSupplier = true;
        this.selectAllMaterial = true;
        this.selectedQuotations = "";
        this.selectedSuppliers = "";
        this.MaterialCodes = "";
        this.hasSpecifications = true;
        this.FOB = false;
        this.CPT = false;
        this.indentorList = [];
        this.searchindentors = "";
        // Invited Quotations
        this.invitedQuotations = [];
        this.invitedQuotationsFilter = [];
        this.TermsAndCondition = ConstantParameters.QuotationInvitation_TermsAndConditions;
        this.MandatoryCheckList = ConstantParameters.QuotationInvitation_MandatoryItems;
        // Requisition Status
        this.RequisitionStatus = [];
        // Email check
        this.IsEmailSent = false;
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.getPendingRequisition();
    }
    getPendingRequisition() {
        this.selectedTabCode = "PR";
        this.txtReportDate = Library.getDatePart(moment().subtract(12, 'months').format('L'), 0);
        this.quotationService.getRequisitionPending(this.SourceType, this.txtReportDate, 0)
            .subscribe(data => this.setPendingRequisition(data), error => AlertMessage.setErrorMessage(error));
    }
    setPendingRequisition(data) {
        this.requisitionPendingList = JSON.parse(JSON.stringify(data));
        Common.AgeCalculation(this.requisitionPendingList, 'ReqAge', 'ReqDate');
        this.requisitionPendingListFilter = JSON.parse(JSON.stringify(this.requisitionPendingList));
    }
    // Select Requisitions
    selectAllRequisitions() {
        this.isAllReqSelected = !this.isAllReqSelected;
        for (let item of this.requisitionPendingList)
            item['IsSelected'] = this.isAllReqSelected;
        for (let item of this.requisitionPendingList) {
            if (item['IsSelected'] && this.selectedQuotations.indexOf(item['RequisitionID']) == -1)
                this.selectedQuotations += item['RequisitionID'] + ",";
            else
                this.selectedQuotations = this.selectedQuotations.replace(item['RequisitionID'] + ",", "");
        }
        if (this.selectedQuotations.length > 0)
            this.getRequisitionMaterialList();
        else
            this.closePanel();
    }
    setSelected(item) {
        this.IsEmailSent = false;
        this.hasSpecifications = true;
        this.selectAllSupplier = true;
        this.selectAllMaterial = true;
        item['IsSelected'] = !item['IsSelected'];
        if (item['IsSelected'] && this.selectedQuotations.indexOf(item['RequisitionID']) == -1)
            this.selectedQuotations += item['RequisitionID'] + ",";
        else
            this.selectedQuotations = this.selectedQuotations.replace(item['RequisitionID'] + ",", "");
        if (this.selectedQuotations.length > 0)
            this.getRequisitionMaterialList();
        else
            this.closePanel();
    }
    getRequisitionMaterialList() {
        this.requisitionService.getRequisitionImportMaterialList(this.selectedQuotations)
            .subscribe(data => this.setRequisitonMaterialList(data), error => AlertMessage.setErrorMessage(error));
    }
    setRequisitonMaterialList(data) {
        this.requisitionMaterials = data['materials'];
        this.supplierList = data['supplierImport'];
        this.selectAllSupplier = true;
        for (let item of this.supplierList) {
            item.IsSelected = this.selectAllSupplier;
        }
        this.selectAllMaterial = true;
        for (let item of this.requisitionMaterials) {
            item.IsSelected = this.selectAllMaterial;
            // check hasSpecifications
            if (item['ShortSpec'] == null || item['ShortSpec'] == '') {
                this.hasSpecifications = false;
                break;
            }
            if (Library.isNullOrEmpty(item.ModeOfShipment))
                item.ModeOfShipment = "Road";
        }
        setTimeout(() => {
            $('#datepicker').val(moment().format('L'));
        }, 100);
    }
    closePanel() {
        this.LastReceiveDate = "";
        this.requisitionMaterials = null;
        this.invitationDetails = null;
        this.selectedQuotations = "";
        this.isAllReqSelected = false;
        this.FOB = false;
        this.CPT = false;
        for (let item of this.requisitionPendingList)
            item['IsSelected'] = this.isAllReqSelected;
    }
    setAllSupplier() {
        this.selectAllSupplier = !this.selectAllSupplier;
        for (let item of this.supplierList) {
            item.IsSelected = this.selectAllSupplier;
        }
    }
    setSupplierSelected(index) {
        this.supplierList[index].IsSelected = !this.supplierList[index].IsSelected;
    }
    setAllMaterial() {
        this.selectAllMaterial = !this.selectAllMaterial;
        for (let item of this.requisitionMaterials) {
            item.IsSelected = this.selectAllMaterial;
        }
    }
    setMaterialSelected(index) {
        this.requisitionMaterials[index].IsSelected = !this.requisitionMaterials[index].IsSelected;
    }
    // Send Email
    sendQuotationInvitationEmail() {
        this.LastReceiveDate = Library.getDatePart($('#datepicker').val(), 0);
        if (Library.isNullOrEmpty(this.LastReceiveDate)) {
            AlertMessage.Warning = "Send failed. Last receive date is required";
            return;
        }
        this.selectedSuppliers = "";
        this.selectedQuotations = "";
        for (let item of this.supplierList) {
            if (item['IsSelected'])
                this.selectedSuppliers += item.IndentorID + ",";
        }
        if (Library.isNullOrEmpty(this.selectedSuppliers)) {
            AlertMessage.Warning = "Please select a supplier.";
            return;
        }
        for (let item of this.requisitionMaterials) {
            this.selectedQuotations += item.RequisitionID + ',' + item.MaterialCode + ',' + item.Qty + ',' + item.ModeOfShipment + ';';
        }
        var match = /([\n])/g;
        var replace = '<br/>';
        var MandatoryCheckList = this.MandatoryCheckList.replace(match, replace).toString();
        AlertMessage.setSuccessMessage("Sending email. Please wait ...");
        this.IsEmailSent = true;
        setTimeout("showProgress()", 100);
        console.log(this.requisitionMaterials, this.selectedQuotations);
        console.log(this.CPT, this.FOB);
        this.quotationService.sendQuotationInvitationEmailImport(this.user['employeeid'], this.selectedQuotations, this.selectedSuppliers, this.LastReceiveDate, this.TermsAndCondition, MandatoryCheckList, this.FOB, this.CPT)
            .subscribe(data => this.setSentReport(data), error => { AlertMessage.setErrorMessage(error), this.IsEmailSent = false; });
    }
    setSentReport(data) {
        AlertMessage.setSuccessMessage("Successfully sent quotation invitation");
        setTimeout(() => {
            AlertMessage.clear();
            this.closePanel();
            this.getPendingRequisition();
            this.IsEmailSent = false;
        }, 2000);
    }
    // INVITED QUOTATIONS
    getInvitedQuotations() {
        AlertMessage.clear();
        this.selectedTabCode = "IQ";
        this.invitedQuotations = [];
        this.receiveStatus = 0;
        this.quotationService.getQuotationList(this.SourceType, this.receiveStatus)
            .subscribe(data => this.setInvitedQuotations(data), error => AlertMessage.setErrorMessage(error));
    }
    setInvitedQuotations(data) {
        this.invitedQuotations = data;
        this.invitedQuotationsFilter = data;
        console.log(data);
    }
    // Requisition Status
    getRequisitionStatus() {
        AlertMessage.clear();
        this.selectedTabCode = "RS";
        this.RequisitionStatus = [];
        this.quotationService.getRequisitionStatus()
            .subscribe(data => this.RequisitionStatus = (data), error => AlertMessage.setErrorMessage(error));
    }
    // check Null
    checkNullorEmpty(value) {
        if (Library.isNullOrEmpty(value))
            return true;
        return false;
    }
    getSource(source) {
        if (Library.isNullOrEmpty(source))
            return '';
        else if (source == 'Local')
            return 'L';
        else if (source == 'Import')
            return 'I';
        else if (source == 'Local/Import')
            return 'L/I';
    }
    // Version
    getVersionNo(VersionNo) {
        if (!Library.isNullOrEmpty(VersionNo))
            return "| Version: " + VersionNo;
    }
    // Sort
    sortData(Data, fieldName) {
        Data = Library.sortArray(Data, fieldName);
    }
    // NEW DATA
    IsNewData(Date) {
        return Library.isNewData(Date);
    }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
    splitRequisition(item) {
        var newitem = {
            MaterialCode: item.MaterialCode,
            MaterialName: item.MaterialName,
            UOM: item.UOM,
            Qty: item.Qty,
            ModeOfShipment: item.ModeOfShipment,
            DeliveryDate: item.DeliveryDate,
            RequisitionID: item.RequisitionID + '_NEW',
            MaterialGrade: item.MaterialGrade,
            SplitRequisition: true
        };
        this.requisitionMaterials.filter(i => i.MaterialCode == item.MaterialCode)[0].SplitRequisition = true;
        this.requisitionMaterials.push(newitem);
    }
    getMaterialSpecs(material) {
        return Common.getMaterialSpecs(material);
    }
    changeFOB(index) {
        if (index == 0) {
            if (this.FOB)
                this.FOB = false;
            else
                this.FOB = true;
        }
        else {
            if (this.CPT)
                this.CPT = false;
            else
                this.CPT = true;
        }
    }
};
QuotationInvitationImport = __decorate([
    Component({
        selector: 'QuotationInvitationImport',
        templateUrl: 'QuotationInvitationImport.html',
        styles: [` 	
		.textWrap { word-wrap: break-word;; }	
	`]
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, RequisitionService, QuotationService, SupplierService])
], QuotationInvitationImport);
export { QuotationInvitationImport };
//# sourceMappingURL=QuotationInvitationImport.js.map