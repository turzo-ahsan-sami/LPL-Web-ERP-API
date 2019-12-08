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
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";
//Service
import { UserService } from '../../../services/user.service';
import { InventoryService } from "../../../services/inventory.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let RequisitionPOSummary = class RequisitionPOSummary {
    constructor(authGuard, inventoryService, userService) {
        this.authGuard = authGuard;
        this.inventoryService = inventoryService;
        this.userService = userService;
        this.allPOItems = [];
        this.POItems = [];
        this.filteredPOItems = [];
        this.materialCode = [];
        this.materialName = [];
        this.productType = [];
        this.reqID = [];
        this.supplierName = [];
        this.POStatus = [];
        this.GRNStatus = [];
        this.DeliveryStatus = [];
        this.selectedMaterialCode = "";
        this.selectedMaterialName = "";
        this.selectedProductType = "";
        this.selectedRequisitionID = "";
        this.selectedSupplierName = "";
        this.selectedPOStatus = "";
        this.selectedGRNStatus = "";
        this.selectedDeliveryStatus = "";
        this.PO_Status = 0;
        this.GRN_Status = 0;
        this.Delivery_Status = 0;
        this.dateType = "";
        this.showFilter = false;
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.showFilter = true;
        this.clear();
        this.setDatePicker();
        this.getReqPOSummary();
        setTimeout("hideLoader()", 500);
        setTimeout("initJS()", 500);
    }
    //--------------------------------------------------------------------------------------
    clear() {
        this.allPOItems = [];
        this.POItems = [];
        this.filteredPOItems = [];
        this.materialCode = [];
        this.materialName = [];
        this.productType = [];
        this.reqID = [];
        this.supplierName = [];
        this.POStatus = [];
        this.GRNStatus = [];
        this.DeliveryStatus = [];
        this.selectedMaterialCode = "";
        this.selectedMaterialName = "";
        this.selectedProductType = "";
        this.selectedRequisitionID = "";
        this.selectedSupplierName = "";
        this.selectedPOStatus = "";
        this.selectedGRNStatus = "";
        this.selectedDeliveryStatus = "";
        this.dateType = "";
        this.PO_Status = 0;
        this.GRN_Status = 0;
        this.Delivery_Status = 0;
    }
    setDatePicker() {
        setTimeout(() => {
            $('#datepicker').val(moment().subtract(30, 'days').format('L'));
            $('#datepicker2').val(moment().format('L'));
            this.dateFrom = Library.getDatePart($('#datepicker').val(), 0);
            this.dateTo = Library.getDatePart($('#datepicker2').val(), 0);
        }, 500);
    }
    ShowFilter() {
        this.showFilter = !this.showFilter;
        this.setDatePicker();
    }
    getReqPOSummary() {
        AlertMessage.clear();
        this.inventoryService.getReqPOSummary()
            .subscribe(data => this.setReqPOSummary(data), error => AlertMessage.setErrorMessage(error));
    }
    setReqPOSummary(data) {
        this.POItems = JSON.parse(JSON.stringify(data));
        this.allPOItems = JSON.parse(JSON.stringify(data));
        this.filteredPOItems = JSON.parse(JSON.stringify(data));
        for (var x = 0; x < data.length; x++) {
            this.materialCode.push({ 'MaterialCode': data[x]['MaterialCode'] });
        }
        this.materialCode = this.removeDuplicates(this.materialCode, 'MaterialCode');
        for (var x = 0; x < data.length; x++) {
            this.materialName.push({ 'MaterialName': data[x]['MaterialName'] });
        }
        this.materialName = this.removeDuplicates(this.materialName, 'MaterialName');
        for (var x = 0; x < data.length; x++) {
            this.productType.push({ 'ProductTypeName': data[x]['ProductTypeName'] });
        }
        this.productType = this.removeDuplicates(this.productType, 'ProductTypeName');
        for (var x = 0; x < data.length; x++) {
            this.reqID.push({ 'RequisitionID': data[x]['RequisitionID'] });
        }
        this.reqID = this.removeDuplicates(this.reqID, 'RequisitionID');
        for (var x = 0; x < data.length; x++) {
            this.supplierName.push({ 'SupplierName': data[x]['SupplierName'] });
        }
        this.supplierName = this.removeDuplicates(this.supplierName, 'SupplierName');
        for (var x = 0; x < this.supplierName.length; x++) {
            if (this.supplierName[x].SupplierName == null)
                this.supplierName.splice(x, 1);
        }
        for (var x = 0; x < data.length; x++) {
            this.POStatus.push({ 'POStatus': data[x]['POStatus'] });
        }
        this.POStatus = this.removeDuplicates(this.POStatus, 'POStatus');
        for (var x = 0; x < data.length; x++) {
            this.GRNStatus.push({ 'GRNStatus': data[x]['GRNStatus'] });
        }
        this.GRNStatus = this.removeDuplicates(this.GRNStatus, 'GRNStatus');
        for (var x = 0; x < data.length; x++) {
            this.DeliveryStatus.push({ 'DeliveryStatus': data[x]['DeliveryStatus'] });
        }
        this.DeliveryStatus = this.removeDuplicates(this.DeliveryStatus, 'DeliveryStatus');
    }
    filterByPOStatus(num) {
        this.PO_Status = num;
        if (num == 0)
            this.selectedPOStatus = "";
        if (num == 1)
            this.selectedPOStatus = "Full Completed";
        if (num == 2)
            this.selectedPOStatus = "Partial Completed";
        if (num == 3)
            this.selectedPOStatus = "Pending";
        this.loadReport();
    }
    filterByGRNStatus(num) {
        this.GRN_Status = num;
        if (num == 0)
            this.selectedGRNStatus = "";
        if (num == 1)
            this.selectedGRNStatus = "Passed";
        if (num == 2)
            this.selectedGRNStatus = "Pending For QC";
        if (num == 3)
            this.selectedGRNStatus = "Partially Passed";
        this.loadReport();
    }
    filterByDeliveryStatus(num) {
        this.Delivery_Status = num;
        if (num == 0)
            this.selectedDeliveryStatus = "";
        if (num == 1)
            this.selectedDeliveryStatus = "Full Delivered";
        if (num == 2)
            this.selectedDeliveryStatus = "Partial Delivered";
        if (num == 3)
            this.selectedDeliveryStatus = "Not Delivered";
        this.loadReport();
    }
    loadByDate(dateType) {
        this.dateType = dateType;
        //this.loadReport();
    }
    loadReport() {
        AlertMessage.clear();
        this.filteredPOItems = [];
        this.filteredPOItems = JSON.parse(JSON.stringify(this.allPOItems));
        this.dateFrom = Library.getDatePart($('#datepicker').val(), 0);
        this.dateTo = Library.getDatePart($('#datepicker2').val(), 0);
        if (this.dateType == 'ReqDate')
            this.filteredPOItems = JSON.parse(JSON.stringify(this.filteredPOItems.filter(r => ((r.ReqDate >= this.dateFrom) && (r.ReqDate <= this.dateTo)))));
        if (this.dateType == 'PODate')
            this.filteredPOItems = JSON.parse(JSON.stringify(this.filteredPOItems.filter(r => ((r.PODate >= this.dateFrom) && (r.PODate <= this.dateTo)))));
        if (this.dateType == 'GRNDate')
            this.filteredPOItems = JSON.parse(JSON.stringify(this.filteredPOItems.filter(r => ((r.GRNDate >= this.dateFrom) && (r.GRNDate <= this.dateTo)))));
        if (this.selectedMaterialCode)
            this.filteredPOItems = JSON.parse(JSON.stringify(this.filteredPOItems.filter(r => (r.MaterialCode == this.selectedMaterialCode))));
        if (this.selectedMaterialName)
            this.filteredPOItems = JSON.parse(JSON.stringify(this.filteredPOItems.filter(r => (r.MaterialName == this.selectedMaterialName))));
        if (this.selectedProductType)
            this.filteredPOItems = JSON.parse(JSON.stringify(this.filteredPOItems.filter(r => (r.ProductTypeName == this.selectedProductType))));
        if (this.selectedRequisitionID)
            this.filteredPOItems = JSON.parse(JSON.stringify(this.filteredPOItems.filter(r => (r.RequisitionID == this.selectedRequisitionID))));
        if (this.selectedSupplierName)
            this.filteredPOItems = JSON.parse(JSON.stringify(this.filteredPOItems.filter(r => (r.SupplierName == this.selectedSupplierName))));
        if (this.selectedPOStatus)
            this.filteredPOItems = JSON.parse(JSON.stringify(this.filteredPOItems.filter(r => (r.POStatus == this.selectedPOStatus))));
        if (this.selectedGRNStatus)
            this.filteredPOItems = JSON.parse(JSON.stringify(this.filteredPOItems.filter(r => (r.GRNStatus == this.selectedGRNStatus))));
        if (this.selectedDeliveryStatus)
            this.filteredPOItems = JSON.parse(JSON.stringify(this.filteredPOItems.filter(r => (r.DeliveryStatus == this.selectedDeliveryStatus))));
        this.POItems = JSON.parse(JSON.stringify(this.filteredPOItems));
    }
    resetReport() {
        this.setDatePicker();
        this.clear();
        this.POItems = [];
        this.POItems = JSON.parse(JSON.stringify(this.allPOItems));
    }
    IsNewData(GRNDate) {
        return Library.isNewData(GRNDate);
    }
    removeDuplicates(myArr, prop) {
        return myArr.filter((obj, pos, arr) => {
            return arr.map(mapObj => mapObj[prop]).indexOf(obj[prop]) === pos;
        });
    }
    removeNull(myArr, prop) {
        for (var x = 0; x < myArr.length; x++) {
            if (myArr[x].prop == null)
                myArr.splice(x, 1);
        }
    }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
};
RequisitionPOSummary = __decorate([
    Component({
        templateUrl: 'RequisitionPOSummary.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, InventoryService, UserService])
], RequisitionPOSummary);
export { RequisitionPOSummary };
//# sourceMappingURL=RequisitionPOSummary.js.map