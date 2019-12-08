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
import { MaterialService } from "../../../../services/material.service";
//Guard
import { AuthGuard } from '../../../../authGuard.guard';
let QuotationInvitationLocal = class QuotationInvitationLocal {
    constructor(authGuard, userService, supplierService, requisitionService, quotationService, materialService) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.supplierService = supplierService;
        this.requisitionService = requisitionService;
        this.quotationService = quotationService;
        this.materialService = materialService;
        this.SourceType = "local";
        this.selectedTabCode = "PR";
        //MaterialTypes: any[] = [];
        this.txtReportDate = "";
        this.LastReceiveDate = "";
        this.isAllSelected = false;
        this.selectAllSupplier = true;
        this.selectAllMaterial = true;
        this.requisitionPendingList = [];
        this.requisitionPendingListFilter = [];
        this.selectedQuotations = "";
        this.selectedSuppliers = "";
        this.MaterialCodes = "";
        this.hasSpecifications = true;
        this.indentorList = [];
        this.QuotationDetails = [];
        this.searchindentors = "";
        this.searchText = "";
        // Requisitions
        this.RequisitionSearchText = "";
        this.InventoryRequisitions = [];
        this.InventoryRequisitionsFilter = [];
        // Latest Requisitions
        this.latestRequistions = [];
        this.latestRequistionsFilter = [];
        // Canceled Requisitions
        this.canceledRequisitions = [];
        // date buttons
        this.currentMonth = "";
        this.lastMonth = "";
        this.secondLastMonth = "";
        this.selectedMonth = "";
        this.purchaseHistory = [];
        // Requisition Status
        this.RequisitionStatus = [];
        // Email check
        this.IsEmailSent = false;
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.LastReceiveDate = ""; // Library.getDatePart($('#datepicker').val(), 0);
        this.currentMonth = moment().format('MMM YYYY');
        this.lastMonth = moment().subtract(1, 'months').format('MMM YYYY');
        this.secondLastMonth = moment().subtract(2, 'months').format('MMM YYYY');
        this.getPendingRequisition();
        setTimeout("initJS()", 100);
    }
    setSearch(searchtext) {
        this.searchText = searchtext;
        this.FilterData();
    }
    FilterData() {
        if (this.selectedTabCode == 'PR') {
            this.requisitionPendingList = JSON.parse(JSON.stringify(this.requisitionPendingListFilter));
            if (this.searchText != '') {
                for (let item of this.requisitionPendingList) {
                    item.Materials = Common.SearchFilter(item.Materials, this.searchText);
                }
            }
            this.requisitionPendingList = this.requisitionPendingList.filter(v => Library.getLength(v.Materials) > 0);
        }
        else if (this.selectedTabCode == 'IQ') {
            this.quotationPendingList = JSON.parse(JSON.stringify(this.quotationPendingListFilter));
            if (this.searchText != '') {
                for (let item of this.quotationPendingList) {
                    item.MaterialList = Common.SearchFilter(item.MaterialList, this.searchText);
                }
            }
            this.quotationPendingList = this.quotationPendingList.filter(v => Library.getLength(v.MaterialList) > 0);
        }
        else if (this.selectedTabCode == 'LR') {
            this.latestRequistions = JSON.parse(JSON.stringify(this.latestRequistionsFilter));
            if (this.searchText != '') {
                this.latestRequistions = Common.SearchFilter(this.latestRequistions, this.searchText);
            }
        }
        else if (this.selectedTabCode == 'SR') {
            this.InventoryRequisitions = JSON.parse(JSON.stringify(this.InventoryRequisitionsFilter));
            if (this.searchText != '') {
                this.InventoryRequisitions = Common.SearchFilter(this.InventoryRequisitions, this.searchText);
            }
        }
        setTimeout("initJS()", 100);
    }
    getPendingRequisition() {
        this.selectedTabCode = "PR";
        this.txtReportDate = Library.getDatePart(moment().subtract(12, 'months').format('L'), 0);
        this.quotationService.getRequisitionPending('local', this.txtReportDate, 0)
            .subscribe(data => this.setPendingRequisition(data), error => AlertMessage.setErrorMessage(error));
    }
    setPendingRequisition(data) {
        this.requisitionPendingList = data;
        // this.requisitionPendingList = this.requisitionPendingList.filter(r=> r.Source == 'Local');
        Common.AgeCalculation(this.requisitionPendingList, 'ReqAge', 'ReqDate');
        this.requisitionPendingListFilter = JSON.parse(JSON.stringify(this.requisitionPendingList));
        this.FilterData();
    }
    sortPendingRequisition(filedName) {
        this.requisitionPendingList = Library.sortArray(this.requisitionPendingList, filedName);
    }
    clearSelection() {
        this.isAllSelected = !this.isAllSelected;
        for (var x = 0; x < this.requisitionPendingList.length; x++)
            this.requisitionPendingList[x]['IsSelected'] = this.isAllSelected;
        for (var x = 0; x < this.requisitionPendingList.length; x++) {
            if (this.requisitionPendingList[x].IsSelected && this.selectedQuotations.indexOf(this.requisitionPendingList[x]['RequisitionID']) == -1)
                this.selectedQuotations += this.requisitionPendingList[x]['RequisitionID'] + ",";
            else
                this.selectedQuotations = this.selectedQuotations.replace(this.requisitionPendingList[x]['RequisitionID'] + ",", "");
        }
        if (this.selectedQuotations.length > 0)
            this.getRequisitionMaterialList();
        else
            this.closePanel();
    }
    setSelected(index) {
        this.IsEmailSent = false;
        this.hasSpecifications = true;
        this.selectAllSupplier = true;
        this.selectAllMaterial = true;
        this.requisitionPendingList[index].IsSelected = !this.requisitionPendingList[index].IsSelected;
        if (this.requisitionPendingList[index].IsSelected && this.selectedQuotations.indexOf(this.requisitionPendingList[index]['RequisitionID']) == -1)
            this.selectedQuotations += this.requisitionPendingList[index]['RequisitionID'] + ",";
        else
            this.selectedQuotations = this.selectedQuotations.replace(this.requisitionPendingList[index]['RequisitionID'] + ",", "");
        if (this.selectedQuotations.length > 0)
            this.getRequisitionMaterialList();
        else
            this.closePanel();
    }
    getRequisitionMaterialList() {
        this.quotationService.getRequisitionMaterialList(this.selectedQuotations)
            .subscribe(data => this.setRequisitonMaterialList(data), error => AlertMessage.setErrorMessage(error));
    }
    setRequisitonMaterialList(data) {
        this.requisitionMaterials = data['materials'];
        this.supplierList = data['supplierList'];
        for (var x = 0; x < this.supplierList.length; x++) {
            this.supplierList[x].IsSelected = this.selectAllSupplier;
            if (this.supplierList[x].Email == null)
                this.supplierList[x]['noEmail'] = true;
            else
                this.supplierList[x]['noEmail'] = false;
        }
        for (var x = 0; x < this.requisitionMaterials.length; x++) {
            this.requisitionMaterials[x].IsSelected = this.selectAllMaterial;
        }
        // check hasSpecifications
        for (let item of this.requisitionMaterials) {
            if (item['ShortSpec'] == null || item['ShortSpec'] == '') {
                this.hasSpecifications = false;
                break;
            }
        }
        this.materialService.getMaterialProfile(data['materials'][0]['MaterialCode'])
            .subscribe(data => this.purchaseHistory = data['purchaseHistory'], error => AlertMessage.Error = error);
        setTimeout(() => {
            $('#datepicker').val(moment().format('L'));
        }, 100);
        setTimeout("setJQueryDatePicker()", 100);
    }
    closePanel() {
        this.LastReceiveDate = "";
        this.requisitionMaterials = null;
        this.invitationDetails = null;
        this.selectedQuotations = "";
        this.isAllSelected = false;
        for (var x = 0; x < this.requisitionPendingList.length; x++)
            this.requisitionPendingList[x]['IsSelected'] = this.isAllSelected;
    }
    setAllSupplier() {
        this.selectAllSupplier = !this.selectAllSupplier;
        for (var x = 0; x < this.supplierList.length; x++) {
            this.supplierList[x].IsSelected = this.selectAllSupplier;
        }
    }
    setSupplierSelected(index) {
        if (this.supplierList[index].IsSelected == false)
            this.supplierList[index].IsSelected = true;
        else
            this.supplierList[index].IsSelected = false;
    }
    setAllMaterial() {
        this.selectAllMaterial = !this.selectAllMaterial;
        for (var x = 0; x < this.requisitionMaterials.length; x++) {
            this.requisitionMaterials[x].IsSelected = this.selectAllMaterial;
        }
    }
    setMaterialSelected(index) {
        if (this.requisitionMaterials[index].IsSelected == false)
            this.requisitionMaterials[index].IsSelected = true;
        else
            this.requisitionMaterials[index].IsSelected = false;
    }
    getQuotationPendingList(receiveStatus) {
        this.selectedTabCode = "IQ";
        this.txtReportDate = Library.getDatePart($('#datepicker2').val(), 0);
        this.quotationService.getQuotationList(this.SourceType, receiveStatus)
            .subscribe(data => this.setQuotationPendingList(data), error => AlertMessage.setErrorMessage(error));
    }
    setQuotationPendingList(data) {
        this.quotationPendingList = data;
        this.quotationPendingListFilter = JSON.parse(JSON.stringify(this.quotationPendingList));
        this.FilterData();
    }
    sendQuotationInvitationEmail() {
        this.LastReceiveDate = Library.getDatePart($('#datepicker').val(), 0);
        if (Library.isNullOrEmpty(this.LastReceiveDate)) {
            AlertMessage.Warning = "Send failed. Last receive date is required";
            return;
        }
        this.selectedSuppliers = "";
        this.selectedQuotations = "";
        for (var x = 0; x < this.supplierList.length; x++) {
            if (this.supplierList[x].IsSelected == true)
                this.selectedSuppliers += this.supplierList[x].SupplierID + ",";
        }
        if (this.selectedSuppliers.length == 0) {
            AlertMessage.Warning = "Please select a supplier.";
            return;
        }
        for (var x = 0; x < this.requisitionMaterials.length; x++) {
            if (this.requisitionMaterials[x].IsSelected == true) {
                this.selectedQuotations += this.requisitionMaterials[x].RequisitionID + ',' + this.requisitionMaterials[x].MaterialCode + ',' + this.requisitionMaterials[x].Qty + ';';
            }
        }
        AlertMessage.setSuccessMessage("Sending email. Please wait ...");
        this.IsEmailSent = true;
        setTimeout("showProgress()", 100);
        this.quotationService.sendQuotationInvitationEmail(this.user['employeeid'], this.selectedQuotations, this.selectedSuppliers, this.LastReceiveDate)
            .subscribe(response => this.setSentReport(response), error => { this.IsEmailSent = false; AlertMessage.setErrorMessage(error); });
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
    getQuotationDetails(item, ReceiveStatus) {
        this.selectedQuotation = item;
        this.QuotationDetails = this.FilterQuotationDetails = [];
        this.quotationService.getQuotationMaterialList(item.QuotationID)
            .subscribe(data => this.QuotationMaterials = (data), error => AlertMessage.setErrorMessage(error));
        this.quotationService.getQuotationDetails(this.selectedQuotation.QuotationID, ReceiveStatus)
            .subscribe(data => this.setQuotationDetails(data), error => AlertMessage.setErrorMessage(error));
    }
    setQuotationDetails(data) {
        this.FilterQuotationDetails = JSON.parse(JSON.stringify(data));
        this.QuotationDetails = Library.setDataFilter(this.FilterQuotationDetails, "MaterialCode", this.QuotationMaterials[0].MaterialCode);
    }
    filterbyMaterial(material) {
        this.QuotationDetails = [];
        this.QuotationDetails = Library.setDataFilter(this.FilterQuotationDetails, "MaterialCode", material['MaterialCode']);
    }
    setQISReport(data) {
        this.invitationDetails = data;
        var supplier = "";
        for (var x = 0; x < this.invitationDetails.length; x++) {
            if (this.invitationDetails[x]['SupplierName'] != supplier) {
                supplier = this.invitationDetails[x]['SupplierName'];
            }
            else {
                this.invitationDetails[x]['QuotationCode'] = '';
                this.invitationDetails[x]['SupplierName'] = '';
            }
            this.invitationDetails[x]['ReceivedQty'] = '';
            this.invitationDetails[x]['ReceivedPrice'] = '';
        }
        setTimeout("initJS()", 100);
    }
    deleteQuotation(QuotationID) {
        this.quotationService.deleteQuotation(QuotationID)
            .subscribe(response => this.setDeleteSuccess(response), error => AlertMessage.setErrorMessage(error));
    }
    setDeleteSuccess(response) {
        AlertMessage.setErrorMessage(response);
        this.selectedQuotation = [];
        this.QuotationDetails = [];
        this.getQuotationPendingList('0');
    }
    getIndentorList() {
        this.supplierService.getIndentorList()
            .subscribe(data => this.setIndentorList(data), error => AlertMessage.setErrorMessage(error));
    }
    setIndentorList(data) {
        this.indentorList = data;
        for (let item of this.indentorList) {
            item['IsSelected'] = false;
        }
    }
    addSupplierListIndentor(selectedIndentor) {
        selectedIndentor['IsSelected'] = !selectedIndentor['IsSelected'];
        var item = JSON.parse(JSON.stringify(selectedIndentor));
        if (selectedIndentor['IsSelected'])
            this.supplierList.push(item);
        else {
            for (let x = 0; x < this.supplierList.length; x++) {
                if (this.supplierList[x]['SupplierID'] == selectedIndentor['SupplierID'])
                    this.supplierList.splice(x, 1);
            }
        }
    }
    getVersionNo(VersionNo) {
        if (!Library.isNullOrEmpty(VersionNo))
            return "| Version: " + VersionNo;
    }
    // Requisitions By Search
    getInventoryRequisitionsbySearch() {
        this.selectedTabCode = "SR";
        this.RequisitionSearchText = this.lastMonth;
        this.loadInventoryRequisitionsbySearch();
    }
    loadInventoryRequisitionsbySearch() {
        this.selectedTabCode = "SR";
        this.InventoryRequisitions = [];
        this.requisitionService.loadInventoryRequisitionsbySearch(this.RequisitionSearchText)
            .subscribe(data => this.setInventoryRequisitions(data), error => AlertMessage.setErrorMessage(error));
    }
    setInventoryRequisitions(data) {
        this.InventoryRequisitions = data;
        this.InventoryRequisitionsFilter = JSON.parse(JSON.stringify(this.InventoryRequisitions));
    }
    setSearchByDate(selectedMonth) {
        this.RequisitionSearchText = selectedMonth;
        this.loadInventoryRequisitionsbySearch();
    }
    // Latest Requisitions 
    getRequisitionQuantitySummary() {
        this.selectedTabCode = "LR";
        this.InventoryRequisitions = [];
        this.requisitionService.getPPICRequisitionPending()
            .subscribe(data => this.setlatestRequisitions(data), error => AlertMessage.setErrorMessage(error));
    }
    setlatestRequisitions(data) {
        this.latestRequistions = data;
        this.latestRequistionsFilter = JSON.parse(JSON.stringify(this.latestRequistions));
        this.FilterData();
    }
    // Canceled Requisition
    getRequisitionCanceled() {
        AlertMessage.clear();
        this.selectedTabCode = "CR";
        this.requisitionService.getRequisitionCanceled()
            .subscribe(data => this.canceledRequisitions = (data), error => AlertMessage.setErrorMessage(error));
    }
    // Requisition Status
    getRequisitionStatus() {
        AlertMessage.clear();
        this.selectedTabCode = "RS";
        this.RequisitionStatus = [];
        this.quotationService.getRequisitionStatus()
            .subscribe(data => this.RequisitionStatus = (data), error => AlertMessage.setErrorMessage(error));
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
    // NEW DATA
    IsNewData(Date) {
        return Library.isNewData(Date);
    }
    sortData(Data, fieldName) {
        Data = Library.sortArray(Data, fieldName);
    }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
    getMaterialSpecs(material) {
        return Common.getMaterialSpecs(material);
    }
};
QuotationInvitationLocal = __decorate([
    Component({
        selector: 'QuotationInvitationLocal',
        templateUrl: 'QuotationInvitationLocal.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, SupplierService, RequisitionService, QuotationService, MaterialService])
], QuotationInvitationLocal);
export { QuotationInvitationLocal };
// End of Main Class
//# sourceMappingURL=QuotationInvitationLocal.js.map