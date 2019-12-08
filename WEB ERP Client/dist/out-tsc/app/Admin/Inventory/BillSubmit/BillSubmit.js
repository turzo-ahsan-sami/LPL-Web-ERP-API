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
import { BillService } from "../../../services/bill.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let BillSubmit = class BillSubmit {
    constructor(authGuard, userService, comparativeStudy, supplierService, billService) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.comparativeStudy = comparativeStudy;
        this.supplierService = supplierService;
        this.billService = billService;
        this.pendingForCloseSupplierList = [];
        this.selectedSupplier = null;
        this.selectedSupplierCode = "";
        this.SupplierPOList = [];
        this.POMaterials = [];
        this.selectedPO = null;
        this.selectedPOItemDetails = null;
        // Bill Submit Form
        this.accountBill = {
            BillDate: '',
            SupplierName: '',
            AdvancePaid: 0,
            SupplierBillNo: '',
            SupplierBillDate: '',
            Description: '',
            Remarks: '',
            CarryingCharge: 0,
            LoadingCharge: 0,
            OtherCharge: 0,
            isValidBillDate: true,
            isValidSupplierBillDate: true,
            Discount: 0
        };
        // Shared Components
        this.ProfileSupplier = null;
        this.subReportName = "";
        this.ProfileMaterial = null;
        this.TotalBillAmountWithoutVAT = 0;
        this.TotalBillAmountWithVAT = 0;
        this.TotalVATChallanAmount = 0;
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        $('#datepicker3').val(moment().format('L'));
        //$('#datepicker4').val( moment().format('L') );
        this.reset();
        this.getPurchaseOrderSuppliersForClose();
    }
    // SAVING BILL
    saveAccountBill() {
        AlertMessage.clear();
        // setting datepicker values
        this.accountBill.BillDate = Library.getDatePart($('#datepicker3').val(), 0);
        this.accountBill.SupplierBillDate = Library.getDatePart($('#datepicker4').val(), 0);
        // Validating Inputs
        if (!this.validateInputs())
            return;
        var BillDate = this.accountBill.BillDate;
        var SubmittedBy = this.user['employeeid'];
        var BillGroup = 'Production Material';
        var SupplierID = this.selectedSupplierCode;
        var SupplierBillNo = this.accountBill.SupplierBillNo;
        var SupplierBillDate = this.accountBill.SupplierBillDate;
        var BillDescription = this.accountBill.Description;
        var Remarks = this.accountBill.Remarks;
        var CarryingCharge = this.accountBill.CarryingCharge;
        var LoadingCharge = this.accountBill.LoadingCharge;
        var OtherCharge = this.accountBill.OtherCharge;
        var AdvancePaid = this.accountBill.AdvancePaid;
        var Discount = this.accountBill.Discount;
        var data = JSON.parse(JSON.stringify(this.POMaterials));
        var POID = this.selectedPO.POID;
        data.forEach(function (v) {
            v['POID'] = POID,
                v['VatAmt'] = v.ChallanAmount,
                v['ChallanID'] = v.ChallanNo,
                v['BillAmount'] = v.Amount,
                delete v.MaterialName,
                delete v.UOM,
                delete v.VersionNo,
                delete v.ChallanNo,
                delete v.Amount,
                delete v.VatChallanNo,
                delete v.VatChallanDate,
                delete v.ChallanAmount,
                delete v.VatChallanNo;
        });
        var encodeData = Library.encode(data);
        // Saving 
        this.billService.saveAccountBill(BillDate, SubmittedBy, BillGroup, SupplierID, SupplierBillNo, SupplierBillDate, BillDescription, Remarks, CarryingCharge, LoadingCharge, OtherCharge, AdvancePaid, Discount, encodeData)
            .subscribe(response => this.setSubmitSuccess(response), error => AlertMessage.setErrorMessage(error));
    }
    validateInputs() {
        var BillDate = this.accountBill.BillDate;
        var SupplierBillDate = this.accountBill.SupplierBillDate;
        var SupplierBillNo = this.accountBill.SupplierBillNo;
        var BillTotal = this.TotalBillAmountWithVAT;
        if (Library.isNullOrEmpty(SupplierBillNo)) {
            AlertMessage.setCustomErrorMessage("Supplier Bill No. can not be empty");
            return false;
        }
        if (Library.isNullOrEmpty(BillTotal.toString()) || BillTotal <= 0) {
            AlertMessage.setCustomErrorMessage("Invalid Total Bill Amount");
            return false;
        }
        if (Library.isNullOrEmpty(BillDate) || moment(BillDate).format('YYYY-MM-DD') > moment().format('YYYY-MM-DD')) {
            AlertMessage.setCustomErrorMessage("Invalid Bill Date");
            this.accountBill.isValidBillDate = false;
            return false;
        }
        if (Library.isNullOrEmpty(SupplierBillDate) || moment(SupplierBillDate).format('YYYY-MM-DD') > moment().format('YYYY-MM-DD')) {
            AlertMessage.setCustomErrorMessage("Invalid Supplier Bill Date");
            this.accountBill.isValidSupplierBillDate = false;
            return false;
        }
        return true;
    }
    setSubmitSuccess(Data) {
        console.log(Data);
        AlertMessage.ModuleName = Common.getModuleNameFromCode(Data);
        AlertMessage.RefCode = Data;
        AlertMessage.setSuccessMessage();
        setTimeout(() => {
            AlertMessage.clear();
            this.reset();
            this.SupplierPOList = [];
            this.POMaterials = [];
            this.getPurchaseOrderSuppliersForClose();
            this.selectedPO = null;
        }, 1000);
    }
    getPurchaseOrderSuppliersForClose() {
        this.comparativeStudy.getPurchaseOrderSuppliersForClose(1)
            .subscribe(data => this.setPurchaseOrderSuppliersForClose(data), error => AlertMessage.setErrorMessage(error));
    }
    setPurchaseOrderSuppliersForClose(data) {
        this.pendingForCloseSupplierList = data;
        if (!Library.isNullOrEmpty(this.selectedSupplierCode))
            this.getSupplierPOList(this.selectedSupplierCode);
    }
    getSupplierPOList(suppliercode) {
        this.SupplierPOList = [];
        this.POMaterials = [];
        this.selectedSupplierCode = suppliercode;
        this.selectedSupplier = this.pendingForCloseSupplierList.filter(p => p.SupplierCode == suppliercode)[0];
        if (this.selectedSupplierCode)
            this.getPurchaseOrdersForBillSubmit();
    }
    getPurchaseOrdersForBillSubmit() {
        this.SupplierPOList = [];
        this.comparativeStudy.getPurchaseOrdersForBillSubmit(this.selectedSupplierCode)
            .subscribe(data => this.setSupplierPOList(data), error => AlertMessage.setErrorMessage(error));
    }
    setSupplierPOList(data) {
        this.selectedPOItemDetails = null;
        this.selectedPO = null;
        this.SupplierPOList = data;
    }
    getPurchaseOrderMaterials(item) {
        this.POMaterials = [];
        this.selectedPO = item;
        this.comparativeStudy.getPurchaseOrderMaterials(item.POID)
            .subscribe(data => this.setPurchaseOrderMaterials(data), error => AlertMessage.setErrorMessage(error));
    }
    setPurchaseOrderMaterials(data) {
        for (let x = 0; x < data.length; x++) {
            data[x]['SLNo'] = x + 1;
        }
        this.POMaterials = data;
        this.calculateTotalBillAmount();
    }
    calculateTotalBillAmount() {
        this.TotalBillAmountWithoutVAT = 0;
        this.TotalBillAmountWithVAT = 0;
        this.TotalVATChallanAmount = 0;
        for (let item of this.POMaterials) {
            item['Amount'] = Library.valueDouble(item['Quantity']) * Library.valueDouble(item['Rate']);
            this.TotalBillAmountWithoutVAT += Library.valueDouble(item['Amount']);
        }
        this.calculateTotalVATChallanAmount();
        this.TotalBillAmountWithVAT = this.TotalBillAmountWithoutVAT + this.TotalVATChallanAmount - this.accountBill.Discount;
    }
    calculateTotalVATChallanAmount() {
        var data = JSON.parse(JSON.stringify(this.POMaterials));
        data = Common.removeDuplicates(data, 'VatChallanNo');
        this.TotalVATChallanAmount = Common.calculateTotal(data, 'ChallanAmount');
    }
    loadBillSubmitForm() {
        this.reset();
        setTimeout("setJQueryDatePicker()", 200);
        setTimeout("initJS()", 200);
        setTimeout(() => {
            $('#datepicker3').val(moment().format('L'));
            //$('#datepicker4').val( moment().format('L') ); 
        }, 500);
    }
    reset() {
        this.accountBill = {
            BillDate: Library.getDatePart($('#datepicker3').val(), 0),
            isValidBillDate: true,
            SupplierName: '',
            AdvancePaid: 0,
            SupplierBillNo: '',
            SupplierBillDate: '',
            isValidSupplierBillDate: true,
            Description: '',
            Remarks: '',
            CarryingCharge: 0,
            LoadingCharge: 0,
            OtherCharge: 0,
            Discount: 0
        };
        this.selectedPO = null;
    }
    clearPOSelection() {
        this.selectedPO = null;
        this.reset();
        this.POMaterials = [];
    }
    //version
    getVersionNo(VersionNo) {
        if (!Library.isNullOrEmpty(VersionNo))
            return " Version: " + VersionNo;
    }
    // SORT 	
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
BillSubmit = __decorate([
    Component({
        templateUrl: 'BillSubmit.html',
        styles: [
            '.requiredField { border: .5px solid var(--red); }'
        ]
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, ComparativeStudyService, SupplierService, BillService])
], BillSubmit);
export { BillSubmit };
//# sourceMappingURL=BillSubmit.js.map