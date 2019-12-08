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
import { Common } from "../../../library/common";
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
import { AuthorizedUser } from "../../../library/AuthorizedUser";
//Service
import { UserService } from '../../../services/user.service';
import { ComparativeStudyService } from "../../../services/comparativeStudy.service";
import { InventoryService } from "../../../services/inventory.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let RequisitionFollowUp = class RequisitionFollowUp {
    constructor(authGuard, userService, comparativeStudy, inventoryService) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.comparativeStudy = comparativeStudy;
        this.inventoryService = inventoryService;
        this.txtReportDate = "";
        this.requisitionFollowupList = [];
        this.requisitionFollowupListFilter = [];
        this.showRequisitionPendingList = false;
        this.requisitionPendingList = [];
        this.searchText = "";
        this.selectedItemtoAdd = null;
        this.isSCMEmployee = false;
        this.isFactoryEmployee = false;
        this.existingRequisitions = 0;
        this.newRequisitions = 0;
        this.quotationinvited = 0;
        this.inrequisition = 0;
        this.csdone = 0;
        this.lcdone = 0;
        this.grndone = 0;
        this.materialSource = '';
        this.materialType = '';
        // shared component
        this.subReportName = "";
        this.ProfileMaterial = null;
        this.ProfileSupplier = null;
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        if (AuthorizedUser.isSupplyChainEmployee(this.user))
            this.isSCMEmployee = true;
        else
            this.isFactoryEmployee = true;
        this.getRequisitionPendingList();
        this.loadRequisitionFollowupList();
    }
    // Save Requisition Followup
    SaveRequisitionFollowup() {
        var data = JSON.parse(JSON.stringify(this.requisitionFollowupList.filter(r => r.IsServerData == false)));
        data.forEach(function (v) {
            delete v.IsServerData,
                delete v.MaterialName,
                delete v.VersionNo,
                delete v.Quantity,
                delete v.Source,
                delete v.RequisitionDate,
                delete v.DeliveryDate;
            delete v.RequiredFor;
        });
        var encodeData = Library.encode(data);
        this.inventoryService.SaveRequisitionFollowup(encodeData, this.user['employeename'])
            .subscribe(response => this.setSuccessMessage(), error => AlertMessage.setErrorMessage(error));
    }
    // Update Requisition Followup
    UpdateRequisitionFollowup() {
        var data = JSON.parse(JSON.stringify(this.requisitionFollowupList));
        data.forEach(function (v) {
            delete v.IsServerData,
                delete v.MaterialName,
                delete v.VersionNo,
                delete v.Quantity,
                delete v.Source,
                delete v.RequisitionDate,
                delete v.DeliveryDate;
            delete v.RequiredFor;
        });
        var encodeData = Library.encode(data);
        this.inventoryService.UpdateRequisitionFollowup(encodeData, this.user['employeename'])
            .subscribe(response => this.setSuccessMessage(), error => AlertMessage.setErrorMessage(error));
    }
    // save urgent requisition follow up
    SaveUrgentRequisitionFollowup(item) {
        item.IsUrgent = !item.IsUrgent;
        var data = JSON.parse(JSON.stringify(item));
        delete data.IsServerData;
        delete data.MaterialName;
        delete data.VersionNo;
        delete data.Quantity;
        delete data.Source;
        delete data.RequisitionDate;
        delete data.DeliveryDate;
        delete data.RequiredFor;
        var encodeData = Library.encode([data]);
        this.inventoryService.SaveRequisitionFollowup(encodeData, this.user['employeename'])
            .subscribe(response => this.setSuccessMessage(), error => AlertMessage.setErrorMessage(error));
    }
    // close  requisition follow up
    CloseRequisitionFollowup(item) {
        var data = JSON.parse(JSON.stringify(item));
        data['IsClosed'] = true;
        delete data.IsServerData;
        delete data.MaterialName;
        delete data.VersionNo;
        delete data.Quantity;
        delete data.Source;
        delete data.RequisitionDate;
        delete data.DeliveryDate;
        delete data.RequiredFor;
        var encodeData = Library.encode([data]);
        this.inventoryService.UpdateRequisitionFollowup(encodeData, this.user['employeename'])
            .subscribe(response => this.setSuccessMessage(), error => AlertMessage.setErrorMessage(error));
    }
    setSuccessMessage() {
        AlertMessage.setSuccessMessage();
        setTimeout(() => {
            AlertMessage.init();
            this.requisitionFollowupList = [];
            this.loadRequisitionFollowupList();
        }, 1000);
    }
    loadRequisitionFollowupList() {
        $('#datepicker').val(moment().format('L'));
        this.getRequisitionFollowupList();
    }
    getRequisitionFollowupList() {
        this.inventoryService.getRequisitionFollowupList()
            .subscribe(data => this.setRequisitionFollowupList(data), error => AlertMessage.setErrorMessage(error));
    }
    setRequisitionFollowupList(data) {
        data.forEach(function (v) {
            v['IsServerData'] = true;
            v['RequisitionAge'] = Common.daysDifference(v['RequisitionDate']);
            Library.isNullOrEmpty(v['EntryDate']) ? v['EntryDate'] = "" : v['EntryDate'] = moment(v['EntryDate']).format(Common.SQLDateFormat);
            Library.isNullOrEmpty(v['DeliveryDate']) ? v['DeliveryDate'] = "" : v['DeliveryDate'] = moment(v['DeliveryDate']).format(Common.SQLDateFormat);
            Library.isNullOrEmpty(v['TentativeAvailableDate']) ? v['TentativeAvailableDate'] = "" : v['TentativeAvailableDate'] = moment(v['TentativeAvailableDate']).format(Common.SQLDateFormat);
            Library.isNullOrEmpty(v['ActualAvailableDate']) ? v['ActualAvailableDate'] = "" : v['ActualAvailableDate'] = moment(v['ActualAvailableDate']).format(Common.SQLDateFormat);
            // v['DeliveryDate'] = moment(v['DeliveryDate']).format(Common.SQLDateFormat);
            // v['TentativeAvailableDate'] = moment(v['TentativeAvailableDate']).format(Common.SQLDateFormat);
            // v['ActualAvailableDate'] = moment(v['ActualAvailableDate']).format(Common.SQLDateFormat);
        });
        this.existingRequisitions = data.length;
        this.newRequisitions = 0;
        this.requisitionFollowupList = data;
        this.requisitionFollowupListFilter = JSON.parse(JSON.stringify(this.requisitionFollowupList));
        this.calculatePurchaseStatus();
        setTimeout("initJS()", 100);
    }
    calculatePurchaseStatus() {
        this.quotationinvited = 0;
        this.inrequisition = 0;
        this.csdone = 0;
        this.lcdone = 0;
        this.grndone = 0;
        for (let v of this.requisitionFollowupList) {
            if (v.PurchaseStatus == 'Quotation Invited')
                this.quotationinvited += 1;
            if (v.PurchaseStatus == 'In Requisition')
                this.inrequisition += 1;
            if (v.PurchaseStatus == 'CS Done')
                this.csdone += 1;
            if (v.PurchaseStatus == 'LC Done')
                this.lcdone += 1;
            if (v.PurchaseStatus == 'GRN Done')
                this.grndone += 1;
        }
    }
    getRequisitionPendingList() {
        this.txtReportDate = Library.getDatePart(moment().subtract(3, 'months').format('L'), 0);
        this.inventoryService.getRequisitionPending("0", this.txtReportDate, 1)
            .subscribe(data => this.setRequisitionPendingList(data), error => AlertMessage.setErrorMessage(error));
    }
    setRequisitionPendingList(data) {
        this.requisitionPendingList = data;
        setTimeout("initJS()", 100);
    }
    addRequisitionToFollowuplist(item) {
        this.selectedItemtoAdd = item;
        // getPurchaseOrderByRequisitionCode
        var POSummary;
        this.comparativeStudy.getPurchaseOrderByRequisitionCode(item.RequisitionID, item.Materials[0].MaterialCode)
            .subscribe(data => POSummary = data, error => AlertMessage.clear());
        setTimeout(() => {
            for (var x = 0; x < this.requisitionFollowupList.length; x++) {
                if (this.requisitionFollowupList[x].MaterialCode == item.Materials[0].MaterialCode)
                    this.requisitionFollowupList.splice(x, 1);
            }
            this.requisitionFollowupList.unshift({
                IsServerData: false,
                EntryDate: moment().format('L'),
                MaterialCode: item.Materials[0].MaterialCode,
                MaterialName: item.Materials[0].MaterialName,
                VersionNo: item.Materials[0].VersionNo,
                Quantity: item.Materials[0].Qty,
                RequisitionCode: item.RequisitionID,
                POID: POSummary ? POSummary.POID : '',
                Source: item.Source,
                RequisitionDate: moment(item.ReqDate).format('L'),
                DeliveryDate: item.Materials[0].DeliveryDate,
                CreatedBy: this.user['employeename'],
                RemarksFromFactory: '',
                TentativeAvailableDate: POSummary ? POSummary.PODate : '',
                RemarksFromSCM: '',
                SupplierName: POSummary ? POSummary.SupplierName : '',
                ActualAvailableDate: '',
                ClosedBy: ''
            });
            this.showRequisitionPendingList = false;
            this.newRequisitions = 0;
            for (let v of this.requisitionFollowupList) {
                if (v.IsServerData == false)
                    this.newRequisitions += 1;
            }
            this.calculatePurchaseStatus();
            this.requisitionFollowupListFilter = JSON.parse(JSON.stringify(this.requisitionFollowupList));
        }, 200);
        setTimeout("initJS()", 100);
        setTimeout("setJQueryDatePicker()", 100);
    }
    removeRequisitionFromFollowuplist(indx) {
        this.requisitionFollowupList.splice(indx, 1);
        this.newRequisitions = 0;
        for (let v of this.requisitionFollowupList) {
            if (v.IsServerData == false)
                this.newRequisitions += 1;
        }
    }
    setSource(selection) {
        this.materialSource = selection;
        this.FilterRequisitionFollowupList();
    }
    setSearch(selection) {
        this.materialType = selection;
        this.FilterRequisitionFollowupList();
    }
    FilterRequisitionFollowupList() {
        this.requisitionFollowupList = JSON.parse(JSON.stringify(this.requisitionFollowupListFilter));
        if (this.materialSource != '')
            this.requisitionFollowupList = this.requisitionFollowupList.filter(r => r.Source == this.materialSource);
        if (this.materialType != '')
            this.requisitionFollowupList = Common.SearchFilter(this.requisitionFollowupList, this.materialType);
        this.calculatePurchaseStatus();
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
};
RequisitionFollowUp = __decorate([
    Component({
        templateUrl: 'RequisitionFollowUp.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, ComparativeStudyService, InventoryService])
], RequisitionFollowUp);
export { RequisitionFollowUp };
//# sourceMappingURL=RequisitionFollowUp.js.map