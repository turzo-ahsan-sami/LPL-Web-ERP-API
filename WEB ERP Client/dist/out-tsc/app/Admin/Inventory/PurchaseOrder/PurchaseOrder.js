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
//Service
import { UserService } from '../../../services/user.service';
import { ComparativeStudyService } from "../../../services/comparativeStudy.service";
import { SupplierService } from "../../../services/supplier.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
import { AuthorizedUser } from '../../../library/AuthorizedUser';
let PurchaseOrder = class PurchaseOrder {
    constructor(authGuard, userService, comparativeStudy, supplierService) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.comparativeStudy = comparativeStudy;
        this.supplierService = supplierService;
        this.PrintDate = "";
        this.selectedTab = 0;
        this.isCreatingNewPO = false;
        // New Purchase Order
        this.SuppliersForPO = [];
        this.NewPurchaseOrder = [];
        this.selectedSupplierforPO = null;
        this.selectedMaterialforPO = null;
        this.PO_Supplier = null;
        this.PO_VAT = 15.00;
        this.PO_Discount = 0.00;
        this.PO_Subject = "Purchase Order for ";
        this.PO_DeliveryDate = moment().add(7, 'days').format('L');
        this.PO_ModeOfPayment = "Cheque";
        this.PO_CountryOfOrigin = "Bangladesh";
        this.PO_TermsConditions = "";
        this.PO_Remarks = "";
        // Purchased Orders
        this.dateFrom = "";
        this.dateTo = "";
        this.currentMonth = moment().format('MMMM');
        this.ReportDateRangeType = 'currentMonth';
        this.PurchasedOrderList = [];
        this.selectedPurchasedOrderItem = null;
        this.POSupplierDetails = [];
        this.PurchasedOrderDetails = [];
        // Closed Purchase Orders
        this.selectedSupplierPOMaterialList = null;
        this.PurchasedOrdersForClosing = [];
        this.SupplierPOList = [];
        this.selectedPurchasedOrdersForClosing = null;
        this.closingPurchaseOrderItemDetails = [];
        // Shared Components
        this.ProfileSupplier = null;
        this.subReportName = "";
        this.ProfileMaterial = null;
        // Forcefully Close
        this.isForcefullyClosePO = false;
        this.forcefullyCloseEntry = {
            ID: 0,
            Code: "",
            Data: [],
            EmployeeCode: "",
            Remarks: "",
        };
        this.isCommercialManager = false;
        // Closed PO
        this.ClosedPurchasedOrders = [];
        this.selectedSupplierCode = "";
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.isCommercialManager = AuthorizedUser.isCommercialManager(this.user) || AuthorizedUser.isItLogin(this.user);
        this.clear();
        this.getSuppliersForPO();
    }
    getDatePickerValues(e, status) {
        (status == 1) ? this.dateFrom = e : this.dateTo = e;
        if (Library.isNullOrEmpty(this.dateFrom) || Library.isNullOrEmpty(this.dateTo))
            return;
        this.loadReportByDate();
    }
    clear() {
        this.SuppliersForPO = [];
        this.PurchasedOrderList = [];
        this.NewPurchaseOrder = [];
        this.selectedSupplierforPO = null;
        this.selectedMaterialforPO = null;
        this.PO_Supplier = null;
        this.PurchasedOrderList = [];
        this.selectedPurchasedOrderItem = null;
        this.POSupplierDetails = [];
        this.PurchasedOrderDetails = [];
        this.SupplierPOList = [];
        this.isForcefullyClosePO = false;
    }
    // ---------------------------- New Purchase Order ---------------------- //
    getSuppliersForPO() {
        this.selectedTab = 1;
        this.clear();
        this.clearNewPO();
        this.comparativeStudy.getPurchaseOrder()
            .subscribe(data => this.setPurchaseOrder(data), error => AlertMessage.setErrorMessage(error));
    }
    setPurchaseOrder(data) {
        if (Library.getLength(data) == 0) {
            setTimeout("hideLoader()", 100);
            return;
        }
        this.SuppliersForPO = data;
        for (let item of this.SuppliersForPO) {
            item.IsOpen = true;
            for (let material of item.SupplierMaterials) {
                material.DaysLeft = Common.DaysFromDate(material.DeliveryDate, false);
            }
        }
    }
    getVersionNo(VersionNo) {
        if (!Library.isNullOrEmpty(VersionNo))
            return " Version: " + VersionNo;
    }
    // NEW PURCHASE ORDER
    loadNewPurchaseOrder(supplier, material) {
        AlertMessage.clear();
        this.isForcefullyClosePO = false;
        this.selectedSupplierforPO = supplier;
        if (this.PO_Supplier == null)
            this.PO_Supplier = this.selectedSupplierforPO;
        if (supplier.SupplierCode != this.PO_Supplier.SupplierCode) {
            AlertMessage.Warning = "Please select material for " + this.PO_Supplier.SupplierName;
            return;
        }
        this.selectedMaterialforPO = material;
        this.getInventoryTermsConditions();
    }
    // Terms and conditions
    getInventoryTermsConditions() {
        this.comparativeStudy.getInventoryTermsConditions()
            .subscribe(data => this.setInventoryTermsConditions(data), error => AlertMessage.setErrorMessage(error));
    }
    setInventoryTermsConditions(data) {
        if (Library.getLength(data) == 0) {
            setTimeout("hideLoader()", 100);
            return;
        }
        this.PO_TermsConditions = (data);
        console.log(this.PO_TermsConditions);
    }
    clearNewPO() {
        this.NewPurchaseOrder = [];
        this.PO_Supplier = null;
        for (let supplier of this.SuppliersForPO) {
            for (let material of supplier.SupplierMaterials) {
                material.IsSelected = false;
            }
        }
    }
    addToPO() {
        this.getInventoryTermsConditions();
        this.PO_VAT = 15.00;
        this.PO_Discount = 0.00;
        this.PO_Subject = "Purchase Order for ";
        this.PO_DeliveryDate = moment().add(7, 'days').format('L');
        this.PO_ModeOfPayment = "Cheque";
        this.PO_CountryOfOrigin = "Bangladesh";
        //this.PO_TermsConditions = "";
        this.PO_Remarks = "";
        this.selectedMaterialforPO.IsSelected = true;
        setTimeout("setJQueryDatePicker()", 1500);
        var POItems = JSON.parse(JSON.stringify(this.selectedMaterialforPO));
        var NewPOLength = Library.getLength(this.NewPurchaseOrder);
        if (NewPOLength == 0)
            this.NewPurchaseOrder.push(POItems);
        else {
            this.NewPurchaseOrder = this.NewPurchaseOrder.filter(r => r.MaterialCode != POItems.MaterialCode);
            this.NewPurchaseOrder.push(POItems);
        }
        this.calculatePO_TotalAmount();
        this.generatePO_Subject(POItems);
        setTimeout("scrollFromCurrent('',200)", 500);
    }
    calculatePO_TotalAmount() {
        this.NewPurchaseOrder['TotalAmount'] = 0;
        this.NewPurchaseOrder['VatAmount'] = 0;
        this.NewPurchaseOrder['GrandTotal'] = 0;
        for (let item of this.NewPurchaseOrder) {
            item['Amount'] = Library.valueDouble(item['Price']) * Library.valueDouble(item['RemainingQuantity']);
            this.NewPurchaseOrder['TotalAmount'] += item['Amount'];
        }
        this.NewPurchaseOrder['VatAmount'] = ((Library.valueDouble(this.PO_VAT) * Library.valueDouble(this.NewPurchaseOrder['TotalAmount'])) / 100);
        this.NewPurchaseOrder['DiscountAmount'] = Library.valueDouble(this.PO_Discount);
        this.calculateNewPurchaseOrderGrandTotal();
    }
    calculateNewPurchaseOrderGrandTotal() {
        this.NewPurchaseOrder['GrandTotal'] = Library.valueDouble(this.NewPurchaseOrder['TotalAmount']) + Library.valueDouble(this.NewPurchaseOrder['VatAmount']) - Library.valueDouble(this.NewPurchaseOrder['DiscountAmount']);
    }
    generatePO_Subject(POItems) {
        this.PO_Subject = "Purchase Order for ";
        var subject = POItems.MaterialName;
        subject = subject.split(" ");
        for (var x = 0; x < subject.length; x++) {
            if (subject[1].toLowerCase() == 'for') {
                this.PO_Subject += subject[0];
                break;
            }
            else if (subject[x][0] >= 'A' && subject[x][0] <= 'Z' && x < 3) {
                this.PO_Subject += subject[x] + " ";
            }
        }
    }
    deletePO(index) {
        for (let supplier of this.SuppliersForPO) {
            for (let material of supplier.SupplierMaterials) {
                if (material.MaterialCode == this.NewPurchaseOrder[index].MaterialCode)
                    material.IsSelected = false;
            }
        }
        this.NewPurchaseOrder.splice(index, 1);
        this.NewPurchaseOrder['TotalAmount'] = 0;
        for (let item of this.NewPurchaseOrder) {
            this.NewPurchaseOrder['TotalAmount'] += item['Amount'];
        }
    }
    createNewPurchaseOrder() {
        AlertMessage.clear();
        this.isForcefullyClosePO = false;
        var NewPOLength = Library.getLength(this.NewPurchaseOrder);
        this.PO_DeliveryDate = Library.getDatePart($('#datepicker').val(), 0);
        if (Library.isNullOrEmpty(this.PO_DeliveryDate)) {
            AlertMessage.Warning = "Please select a delivery date";
            return;
        }
        if (NewPOLength == 0) {
            AlertMessage.Warning = 'No Material Selected for PO';
            return;
        }
        if (this.PO_VAT.toString() == '')
            this.PO_VAT = 0;
        if (this.PO_Discount.toString() == '')
            this.PO_Discount = 0;
        var newOrder = [];
        this.NewPurchaseOrder.forEach(function (item) {
            newOrder.push({
                InternalApprovalCode: item.InternalApprovalCode,
                MaterialCode: item.MaterialCode,
                Quantity: item.RemainingQuantity,
                Price: item.Price,
                RequisitionCode: item.RequisitionCode,
                VersionNo: item.VersionNo,
                UOM: item.UOM,
            });
        });
        console.log(newOrder);
        var data = Library.encode(newOrder);
        this.isCreatingNewPO = true;
        this.comparativeStudy.createNewPurchaseOrder(this.PO_Supplier.SupplierCode, data, this.PO_Subject, this.PO_DeliveryDate, this.PO_ModeOfPayment, this.PO_CountryOfOrigin, this.PO_VAT, this.PO_Discount, this.PO_TermsConditions, this.PO_Remarks, this.user['employeeid'])
            .subscribe(response => this.setPOSuccess(response), error => AlertMessage.setErrorMessage(error));
    }
    setPOSuccess(response) {
        AlertMessage.setSuccessMessage("Successfully created purchase order");
        this.isCreatingNewPO = false;
        setTimeout(() => {
            AlertMessage.clear();
            this.PO_Remarks = "";
            this.getSuppliersForPO();
            this.setReferenceModule('', response);
        }, 1000);
    }
    stringToDouble(status) {
        if (status == 'Quantity')
            this.selectedMaterialforPO.Quantity = Library.valueDouble(this.selectedMaterialforPO.Quantity);
    }
    loadReportByDate() {
        if (this.selectedTab == 2)
            this.loadPurchasedOrders();
        else if (this.selectedTab == 3)
            this.loadPurchasedOrdersForClosing();
        else if (this.selectedTab == 4)
            this.getClosedPurchasedOrders();
    }
    // ------------ Purchased Orders  ----------------------- //
    getPurchasedOrders() {
        AlertMessage.clear();
        this.selectedSupplierPOMaterialList = null;
        this.selectedTab = 2;
        this.clear();
        setTimeout(() => {
            this.loadPurchasedOrders();
        }, 500);
    }
    loadPurchasedOrders() {
        AlertMessage.clear();
        this.isForcefullyClosePO = false;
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
        this.isForcefullyClosePO = false;
        this.selectedSupplierPOMaterialList = null;
        if (Library.isNullOrEmpty(suppliercode))
            return;
        let data = JSON.parse(JSON.stringify(this.PurchasedOrderList));
        this.selectedSupplierPOMaterialList = data.filter(p => p.SupplierCode == suppliercode);
    }
    loadPurchasedOrderDetails(item) {
        AlertMessage.clear();
        this.isForcefullyClosePO = false;
        this.selectedPurchasedOrderItem = null;
        this.POSupplierDetails = [];
        this.PurchasedOrderDetails = [];
        this.selectedPurchasedOrderItem = item;
        var match = /\d{1,2}[)]/g;
        var replace = '\n$&';
        this.selectedPurchasedOrderItem.TermsConditions = this.selectedPurchasedOrderItem.TermsConditions.replace(match, replace).toString();
        this.getPOSupplierDetails();
        this.getPurchasedOrderDetails();
    }
    getPOSupplierDetails() {
        this.supplierService.getSupplierDetails(this.selectedPurchasedOrderItem.SupplierCode)
            .subscribe(data => this.setPOSupplierDetails(data), error => AlertMessage.setErrorMessage(error));
    }
    setPOSupplierDetails(data) {
        this.POSupplierDetails = (data);
    }
    getPurchasedOrderDetails() {
        this.comparativeStudy.getPurchasedOrderDetails(this.selectedPurchasedOrderItem.POID)
            .subscribe(data => this.setPurchasedOrderDetails(data), error => AlertMessage.setErrorMessage(error));
    }
    setPurchasedOrderDetails(data) {
        if (Library.getLength(data) == 0) {
            setTimeout("hideLoader()", 100);
            return;
        }
        this.PurchasedOrderDetails = data;
        this.PurchasedOrderDetails['TotalAmount'] = Common.calculateTotal(this.PurchasedOrderDetails, 'TotalValue');
        this.PurchasedOrderDetails['TotalVAT'] = Common.calculateTotal(this.PurchasedOrderDetails, 'Vat');
        this.PurchasedOrderDetails['TotalDiscount'] = Common.calculateTotal(this.PurchasedOrderDetails, 'Discount');
        this.PurchasedOrderDetails['InWords'] = Common.PriceInWords(this.selectedPurchasedOrderItem.POAmount);
    }
    deletePurchaseOrder(POID) {
        this.comparativeStudy.deletePurchaseOrder(POID)
            .subscribe(res => this.setDeleteSuccess(), error => AlertMessage.setErrorMessage(error));
    }
    setDeleteSuccess() {
        AlertMessage.setDeleteSuccess("Successfully deleted the purchase order");
        setTimeout(() => {
            AlertMessage.clear();
            this.selectedPurchasedOrderItem = null;
            this.getPurchasedOrders();
        }, 1000);
    }
    // closed purchased orders
    getPurchasedOrdersForClosing() {
        AlertMessage.clear();
        this.isForcefullyClosePO = false;
        this.selectedSupplierPOMaterialList = null;
        this.selectedTab = 3;
        this.clear();
        setTimeout(() => {
            this.loadPurchasedOrdersForClosing();
        }, 500);
    }
    loadPurchasedOrdersForClosing() {
        this.comparativeStudy.getPurchaseOrderSuppliersForClose()
            .subscribe(data => this.setPurchaseOrderSuppliersForClose(data), error => AlertMessage.setErrorMessage(error));
    }
    setPurchaseOrderSuppliersForClose(data) {
        this.PurchasedOrdersForClosing = data;
        this.PurchasedOrdersForClosing['TotalPOAmount'] = 0;
        for (let item of this.PurchasedOrdersForClosing) {
            item.IsOpen = false;
            this.PurchasedOrdersForClosing['TotalPOAmount'] += item['TotalPOAmount'];
        }
    }
    loadSupplierPOList(suppliercode) {
        AlertMessage.clear();
        this.isForcefullyClosePO = false;
        this.selectedSupplierCode = suppliercode;
        this.selectedSupplierPOMaterialList = null;
        this.SupplierPOList = [];
        if (Library.isNullOrEmpty(suppliercode))
            return;
        let data = JSON.parse(JSON.stringify(this.PurchasedOrdersForClosing));
        this.selectedSupplierPOMaterialList = data.filter(p => p.SupplierCode == suppliercode);
        this.getSupplierPOList(suppliercode);
    }
    // loadSupplierPOList(supplier: any, indx: number){
    // 	this.selectedPurchasedOrdersForClosing = null;
    // 	for(let item of this.PurchasedOrdersForClosing) {
    // 		if(item['SupplierCode'] == supplier['SupplierCode']) item['IsOpen'] = !item['IsOpen'];
    // 		else item['IsOpen'] = false;
    // 	}
    // 	if(this.PurchasedOrdersForClosing[indx]['IsOpen']) this.getSupplierPOList(supplier.SupplierCode);
    // }
    getSupplierPOList(suppliercode) {
        this.comparativeStudy.getPurchaseOrderForCloseList(suppliercode)
            .subscribe(data => this.setSupplierPOList(data), error => AlertMessage.setErrorMessage(error));
    }
    setSupplierPOList(data) {
        this.SupplierPOList = data;
        console.log(data);
    }
    loadPurchasedOrdersForClosingDetails(item) {
        AlertMessage.clear();
        this.isForcefullyClosePO = false;
        this.selectedPurchasedOrdersForClosing = item;
        this.selectedPurchasedOrdersForClosing['TotalGRNQuantity'] = 0;
        this.selectedPurchasedOrdersForClosing['TotalQCQuantity'] = 0;
        for (let item of this.selectedPurchasedOrdersForClosing.GRNDetails) {
            this.selectedPurchasedOrdersForClosing['TotalGRNQuantity'] += Library.valueDouble(item['GRNQuantity']);
            this.selectedPurchasedOrdersForClosing['TotalQCQuantity'] += Library.valueDouble(item['QCPassedQty']);
        }
    }
    closePurchaseOrder() {
        this.comparativeStudy.closePurchaseOrder(this.selectedPurchasedOrdersForClosing.POID, this.user.employeeid)
            .subscribe(response => this.setCloseSuccess(), error => AlertMessage.setErrorMessage(error));
    }
    setCloseSuccess() {
        AlertMessage.setSuccessMessage("Close Successful!");
        setTimeout(() => {
            AlertMessage.clear();
            this.selectedPurchasedOrdersForClosing = null;
            this.getPurchasedOrdersForClosing();
        }, 1500);
    }
    // FORCEFULLY CLOSE PO
    forcefullyClosePOPanel() {
        AlertMessage.clear();
        this.isForcefullyClosePO = true;
        this.forcefullyCloseEntry = {
            ID: 0,
            Code: this.selectedPurchasedOrdersForClosing.POID,
            Data: [],
            EmployeeCode: this.user.employeeid,
            Remarks: "",
        };
        setTimeout("scrollAt('', 0)", 500);
    }
    forceClosePurchaseOrder() {
        if (Library.isNullOrEmpty(this.forcefullyCloseEntry.Remarks)) {
            AlertMessage.Warning = "Please provide reason";
            return;
        }
        this.comparativeStudy.forceClosePurchaseOrder(this.forcefullyCloseEntry.Code, this.forcefullyCloseEntry.EmployeeCode, this.forcefullyCloseEntry.Remarks)
            .subscribe(response => this.setForcefullycloseSuccess(), error => AlertMessage.setErrorMessage(error));
    }
    setForcefullycloseSuccess() {
        AlertMessage.setSuccessMessage("Request Successful.");
        this.isForcefullyClosePO = false;
        setTimeout(() => {
            AlertMessage.clear();
            this.forcefullyCloseEntry = {
                ID: 0,
                Code: "",
                Data: [],
                EmployeeCode: "",
                Remarks: "",
            };
            this.selectedPurchasedOrdersForClosing = null;
            // this.getPurchasedOrdersForClosing();
            this.loadSupplierPOList(this.selectedSupplierCode);
        }, 500);
    }
    // CLOSED Purchased Orders
    getClosedPurchasedOrders() {
        AlertMessage.clear();
        this.selectedTab = 4;
        var suppliercode = '0';
        if (Library.isNullOrEmpty(this.dateFrom) || Library.isNullOrEmpty(this.dateTo))
            return;
        this.comparativeStudy.getClosedPurchasedOrders(suppliercode, this.dateFrom, this.dateTo)
            .subscribe(data => this.setClosedPurchasedOrders(data), error => AlertMessage.setErrorMessage(error));
    }
    setClosedPurchasedOrders(data) {
        this.ClosedPurchasedOrders = data;
    }
    getMaterialSpecs(material) {
        return Common.getMaterialSpecs(material);
    }
    // SORT 
    sortPurchasedOrders(filedName) {
        this.PurchasedOrderList = Library.sortArray(this.PurchasedOrderList, filedName);
    }
    sortData(Data, filedName) {
        Data = Library.sortArray(Data, filedName);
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
PurchaseOrder = __decorate([
    Component({
        templateUrl: 'PurchaseOrder.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, ComparativeStudyService, SupplierService])
], PurchaseOrder);
export { PurchaseOrder };
// NED OF MAIN CLASS
//# sourceMappingURL=PurchaseOrder.js.map