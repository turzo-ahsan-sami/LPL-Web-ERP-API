var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Component, Input } from '@angular/core';
import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
import { Common } from "../../../library/common";
import { AuthorizedUser } from "../../../library/AuthorizedUser";
//Service
import { UserService } from '../../../services/user.service';
import { SharedComponentServiceService } from "../../../services/sharedComponentService.service";
import { InventoryService } from "../../../services/inventory.service";
import { ComparativeStudyService } from "../../../services/comparativeStudy.service";
import { MaterialService } from "../../../services/material.service";
import { BillService } from "../../../services/bill.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let CSReport = class CSReport {
    constructor(authGuard, userService, sharedService, inventoryService, materialService, comparativeStudy, billService) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.sharedService = sharedService;
        this.inventoryService = inventoryService;
        this.materialService = materialService;
        this.comparativeStudy = comparativeStudy;
        this.billService = billService;
        this.IsDeleteButton = false;
        this.SourceType = "";
        this.ReportTitle = "Comparative Study Report (Local)";
        this.CurrencyList = [];
        this.CSDetailsLocal = null;
        this.CSDetails = [];
        this.MaterialDetails = [];
        this.purchaseHistory = [];
        this.LCDetails = [];
        this.GRNDetails = [];
        this.PODetails = [];
        this.CommercialManagerID = "LPL00100";
        this.AccountsManagerID = "LPL02843";
        this.MarketingGMID = "LPL02833";
        this.ManagingDirectorID = "LPL02913";
        // CREATE PO
        this.isCreatePO = false;
        this.POMaterial = null;
        this.SuppliersForPO = [];
        this.NewPurchaseOrder = [];
        this.PO_Supplier = null;
        this.PO_VAT = 15.00;
        this.PO_Discount = 0.00;
        this.PO_Subject = "Purchase Order for ";
        this.PO_DeliveryDate = moment().add(7, 'days').format('L');
        this.PO_ModeOfPayment = "Cheque";
        this.PO_CountryOfOrigin = "Bangladesh";
        this.PO_TermsConditions = "";
        this.PO_Remarks = "";
        this.isCreatingNewPO = false;
        this.totalLCQuantity = 0;
        this.totalPOQuantity = 0;
        this.totalGRNQuantity = 0;
        // Cancel CS
        this.hasCancelAuth = false;
        this.IsCancelCS = false;
        this.ReasonToCancel = "";
        this.cancelCSentry = {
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
        this.hasCancelAuth = AuthorizedUser.isItLogin(this.user) || AuthorizedUser.isCommercialManager(this.user);
        this.SourceType = "local";
        if (this.CSCode.indexOf('CS-I-') > -1)
            this.SourceType = "import";
        if (this.SourceType == 'local') {
            this.ReportTitle = "Comparative Study Report (Local)";
            this.getLocalCSReport();
        }
        if (this.SourceType == 'import') {
            this.ReportTitle = "Comparative Study Report (Import)";
            this.getCurrencyList();
            this.getImportCSReport();
        }
    }
    getLocalCSReport() {
        this.CSDetailsLocal = null;
        this.MaterialDetails = [];
        this.sharedService.getCSReport(this.CSCode)
            .subscribe(data => this.setLocalCSReport(data), error => AlertMessage.setErrorMessage(error));
    }
    setLocalCSReport(data) {
        this.CSDetailsLocal = data['CS'];
        this.MaterialDetails = data['Materials'];
        this.PODetails = data['PODetails'];
        this.GRNDetails = data['GRNDetails'];
        this.totalGRNQuantity = Common.calculateTotal(this.GRNDetails, 'Quantity');
        this.totalPOQuantity = Common.calculateTotal(this.PODetails, 'Quantity');
        this.calculateTotalAmount();
    }
    getVersionNo(VersionNo) {
        if (!Library.isNullOrEmpty(VersionNo))
            return "| Version: " + VersionNo;
    }
    // IMPORT
    getImportCSReport() {
        this.CSDetails = [];
        this.MaterialDetails = [];
        this.comparativeStudy.getComparativeStudyImportReport(this.CSCode)
            .subscribe(data => this.setImportCSReport(data), error => AlertMessage.setErrorMessage(error));
    }
    setImportCSReport(data) {
        this.CSDetails = data['CS'];
        this.MaterialDetails = data['Materials'];
        this.LCDetails = data['LCDetails'];
        this.GRNDetails = data['GRNDetails'];
        this.totalLCQuantity = Common.calculateTotal(this.LCDetails, 'Quantity');
        this.totalGRNQuantity = Common.calculateTotal(this.GRNDetails, 'Quantity');
        // set currency name
        for (let material of this.MaterialDetails) {
            for (let quotation of material.QuotationDetails) {
                if (Library.isNullOrEmpty(quotation.OfferedCurrencyID))
                    quotation.OfferedCurrencyID = 2;
                var currency = this.CurrencyList.filter(c => c.ID == quotation.OfferedCurrencyID);
                quotation['OfferedCurrencyName'] = currency[0]['CurrencyName'];
            }
        }
        this.calculateTotalAmount();
    }
    calculateTotalAmount() {
        if (this.SourceType == "local") {
            this.CSDetailsLocal['CSAmount'] = 0;
            for (let material of this.MaterialDetails) {
                material['TotalOfferedAmountInBDT'] = 0;
                for (let quotation of material.QuotationDetails) {
                    if (quotation.SupplierCode == material.SupplierCode) {
                        quotation['OfferedAmountInBDT'] = Library.valueDouble(material['Quantity']) * Library.valueDouble(material['Rate']);
                        material['TotalOfferedAmountInBDT'] += Library.valueDouble(quotation['OfferedAmountInBDT']);
                    }
                }
                this.CSDetailsLocal['CSAmount'] += Library.valueDouble(material['TotalOfferedAmountInBDT']);
            }
        }
        else if (this.SourceType == "import") {
            this.CSDetails[0]['CSAmount'] = 0;
            for (let material of this.MaterialDetails) {
                material['TotalAmountInBDT'] = 0;
                for (let quotation of material.QuotationDetails) {
                    if (quotation.IndentorCode == material.IndentorCode && quotation.SupplierCode == material.SupplierCode && quotation.ManufacturerCode == material.ManufaturerCode) {
                        quotation['OfferedAmount'] = Library.valueDouble(material['Quantity']) * Library.valueDouble(material['Rate']);
                        quotation['AmountInBDT'] = Library.valueDouble(quotation['OfferedAmount']) * Library.valueDouble(material['CurrencyConversionRate']);
                        material['TotalAmountInBDT'] += Library.valueDouble(quotation['AmountInBDT']);
                    }
                }
                this.CSDetails[0]['CSAmount'] += Library.valueDouble(material['TotalAmountInBDT']);
            }
        }
        this.getMaterialProfile();
    }
    // Material Purchase History
    getMaterialProfile() {
        this.materialService.getMaterialProfile(this.MaterialDetails[0]['MaterialCode'])
            .subscribe(data => this.setProfileDetails(data), error => AlertMessage.Error = error);
    }
    setProfileDetails(data) {
        this.purchaseHistory = data['purchaseHistory'];
    }
    getCurrencyList() {
        this.billService.getCurrencyList()
            .subscribe(data => this.CurrencyList = (data), error => AlertMessage.setErrorMessage(error));
    }
    // CREATE NEW PO
    createPO() {
        AlertMessage.clear();
        this.isCreatePO = true;
        this.POMaterial = Config.log(this.MaterialDetails[0]);
        this.getInventoryTermsConditions();
    }
    // Terms and conditions
    getInventoryTermsConditions() {
        this.comparativeStudy.getInventoryTermsConditions()
            .subscribe(data => { this.PO_TermsConditions = (data); this.addToPO(); }, error => AlertMessage.setErrorMessage(error));
    }
    addToPO() {
        this.PO_VAT = 15.00;
        this.PO_Discount = 0.00;
        this.PO_Subject = "Purchase Order for ";
        this.PO_DeliveryDate = moment().add(7, 'days').format('L');
        this.PO_ModeOfPayment = "Cheque";
        this.PO_CountryOfOrigin = "Bangladesh";
        this.PO_Remarks = "";
        var POItems = JSON.parse(JSON.stringify(this.POMaterial));
        var NewPOLength = Library.getLength(this.NewPurchaseOrder);
        if (NewPOLength == 0)
            this.NewPurchaseOrder.push(POItems);
        else {
            this.NewPurchaseOrder = this.NewPurchaseOrder.filter(r => r.MaterialCode != POItems.MaterialCode);
            this.NewPurchaseOrder.push(POItems);
        }
        this.calculatePO_TotalAmount();
        this.generatePO_Subject(POItems);
    }
    calculatePO_TotalAmount() {
        this.NewPurchaseOrder['TotalAmount'] = 0;
        this.NewPurchaseOrder['VatAmount'] = 0;
        this.NewPurchaseOrder['GrandTotal'] = 0;
        for (let item of this.NewPurchaseOrder) {
            item['Amount'] = Library.valueDouble(item['Rate']) * Library.valueDouble(item['Quantity']);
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
                Quantity: item.Quantity,
                Rate: item.Rate,
                RequisitionCode: item.RequisitionCode,
                MaterialGrade: item.MaterialGrade,
                UOM: item.UOM,
            });
        });
        console.log(newOrder);
        var Data = Library.encode(newOrder);
        this.isCreatingNewPO = true;
        this.comparativeStudy.createNewPurchaseOrderImport(this.PO_Subject, this.POMaterial.IndentorCode, this.POMaterial.SupplierCode, this.POMaterial.ManufaturerCode, this.PO_DeliveryDate, this.PO_ModeOfPayment, this.PO_TermsConditions, this.PO_CountryOfOrigin, this.PO_VAT, this.PO_Discount, this.user['employeeid'], Data)
            .subscribe(response => {
            AlertMessage.setSuccessMessage("Successfully created purchase order");
            this.isCreatingNewPO = false;
            setTimeout(() => { AlertMessage.clear(); this.PO_Remarks = ""; this.isCreatePO = false; }, 1000);
        }, error => AlertMessage.setErrorMessage(error));
    }
    openCancelCSPanel() {
        AlertMessage.clear();
        this.cancelCSentry = {
            ID: 0,
            Code: "",
            Data: [],
            EmployeeCode: this.user.employeeid,
            Remarks: "",
        };
        if (this.SourceType == 'local') {
            this.cancelCSentry.ID = this.CSDetailsLocal['ID'];
            this.cancelCSentry.Code = this.CSDetailsLocal['CSCode'];
        }
        else if (this.SourceType == 'import') {
            this.cancelCSentry.ID = this.CSDetails[0]['ID'];
            this.cancelCSentry.Code = this.CSDetails[0]['CSCode'];
        }
        setTimeout("scrollAt('', 0)", 500);
    }
    cancelCS() {
        AlertMessage.clear();
        if (Library.isNullOrEmpty(this.cancelCSentry.Remarks)) {
            AlertMessage.setCustomErrorMessage('Please provide reason to cancel.');
            return;
        }
        if (this.SourceType == 'local') {
            this.comparativeStudy.cancelComparativeStudyLocal(this.cancelCSentry.ID, this.cancelCSentry.EmployeeCode, this.cancelCSentry.Remarks)
                .subscribe(response => this.setCancelSucces(), error => AlertMessage.setErrorMessage(error));
        }
        else if (this.SourceType == 'import') {
            this.comparativeStudy.cancelComparativeStudyImport(this.cancelCSentry.ID, this.cancelCSentry.EmployeeCode, this.cancelCSentry.Remarks)
                .subscribe(response => this.setCancelSucces(), error => AlertMessage.setErrorMessage(error));
        }
    }
    setCancelSucces() {
        AlertMessage.setSuccessMessage();
        setTimeout(() => {
            AlertMessage.clear();
            this.cancelCSentry = {
                ID: 0,
                Code: "",
                Data: [],
                EmployeeCode: "",
                Remarks: "",
            };
            this.setReferenceModule('', this.CSCode);
        }, 1000);
    }
    /// Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
    closePanel() {
        AlertMessage.ClosePanelCode = "CS";
    }
};
__decorate([
    Input(),
    __metadata("design:type", String)
], CSReport.prototype, "CSCode", void 0);
__decorate([
    Input(),
    __metadata("design:type", Boolean)
], CSReport.prototype, "IsDeleteButton", void 0);
CSReport = __decorate([
    Component({
        selector: 'CSReport',
        templateUrl: 'CSReport.html',
        styles: [`
		table thead th{
			color: #495057;
			background-color: #ffffff;
			border-color: #dee2e6;; 
		}
	`]
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, SharedComponentServiceService, InventoryService, MaterialService, ComparativeStudyService, BillService])
], CSReport);
export { CSReport };
//# sourceMappingURL=CSReport.js.map