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
import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";
//Service
import { UserService } from '../../../services/user.service';
import { LCService } from "../../../services/lc.service";
import { BillService } from "../../../services/bill.service";
import { SupplierService } from "../../../services/supplier.service";
import { ProformaService } from "../../../services/proforma.service";
import { InventoryService } from "../../../services/inventory.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
import { CountryList } from "../../../classes/CountryList.class";
let LetterOfCredit = class LetterOfCredit {
    constructor(authGuard, lcService, billService, supplierService, inventoryService, proformaService, userService) {
        this.authGuard = authGuard;
        this.lcService = lcService;
        this.billService = billService;
        this.supplierService = supplierService;
        this.inventoryService = inventoryService;
        this.proformaService = proformaService;
        this.userService = userService;
        this.tabCode = "";
        this.CurrencyList = [];
        this.BankList = [];
        this.BankOfSellerList = [];
        this.IndentorList = [];
        this.SupplierList = [];
        this.LCValue = 0;
        // PRE LC
        this.PIReceivedMaterials = [];
        this.selectedPICode = "";
        this.selectedMaterials = [];
        this.PreLCForm = {};
        // POST LC
        this.PostLCMaterials = [];
        this.selectedLCCode = "";
        this.BankApprovalStatus = {
            pending: 0,
            approved: 1
        };
        this.SelectedLC = null;
        this.PostLCForm = {};
        this.CountryList = new CountryList();
        // PRINT Variables
        this.isLCTTLetter = false;
        this.LCType = 'LC';
        this.bankDetails = {
            'designation': "The Deputy Managing Director",
            'BankName': "Mercantile Bank Ltd.",
            'Branch': "Main Branch",
            'Address': "Dhaka",
        };
        this.printDate = moment().format('MMM DD, YYYY');
        this.subjectLC = "Request for opening of L/C for USD 76,000.00 for import of Raw materials for Pharmaceuticals Industry from India.";
        this.subjectFTT = "FTT of fund amounting USD 2,195.00.";
        this.letterContent = "We intend to opening of L/C through your Bank on the following terms and conditions.";
        this.addressOfSupplier = "Maxim Pharmaceuticals Pvt. Ltd. Plot No. 11-12, Kumar Industrial Estate. Gate: 1251-1261, Off Alandi Market Road.";
        this.addressOfApplicant = "Labaid Pharmaceuticals Ltd. 15, Genda, Savar, Dhaka.";
        this.letterContent2 = "We authorized you to purchase required FC for USD 76,000.00 from bangladesh Bank/other Bank on arrival of the documents.";
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.getCurrencyList();
        this.getBankList();
        this.getBankOfSupplierList();
        this.getSupplierList();
        // Pre LC
        this.getPreLCMaterials('0');
    }
    // PRE LC	
    getPreLCMaterials(PICode) {
        AlertMessage.init();
        this.tabCode = 'pre';
        this.PIReceivedMaterials = [];
        this.selectedPICode = PICode;
        this.lcService.getProformaInvoiceReceivedMaterials(this.selectedPICode)
            .subscribe(data => this.setPIReceivedMaterials(data), error => AlertMessage.setErrorMessage(error));
    }
    setPIReceivedMaterials(data) {
        this.PIReceivedMaterials = data;
        this.PIReceivedMaterials.map(material => material['IsSelected'] = material['isDisabled'] = false);
    }
    getPIReceivedMaterialDetails(item) {
        AlertMessage.clear();
        item['IsSelected'] = !item['IsSelected'];
        item['TotalAmount'] = (Library.valueDouble(item['Quantity']) * Library.valueDouble(item['Rate']));
        item['AmountInBDT'] = (Library.valueDouble(item['Quantity']) * Library.valueDouble(item['Rate'])) * Library.valueDouble(item['CurrencyConversionRate']);
        if (item['IsSelected'])
            this.PIReceivedMaterials.map(material => material['isDisabled'] = material['IndentorName'] == item['IndentorName'] ? false : true);
        var flag = false;
        for (let material of this.PIReceivedMaterials) {
            if (material['IsSelected']) {
                flag = true;
                break;
            }
        }
        if (!flag) {
            this.PIReceivedMaterials.map(material => material['isDisabled'] = false);
            this.selectedMaterials = [];
            return;
        }
        this.selectedMaterials.push(item);
        this.selectedMaterials['TotalAmount'] = Library.getTotalValue(this.selectedMaterials, "TotalAmount");
        this.selectedMaterials['AmountInBDT'] = Library.getTotalValue(this.selectedMaterials, "AmountInBDT");
        this.generateNewPreLCForm();
    }
    // Save Pre LC
    generateNewPreLCForm() {
        this.PreLCForm = {
            CurrencyID: this.selectedMaterials[0]['ID'],
            CurrencyName: this.selectedMaterials[0]['CurrencyName'],
            CurrencyConversionRate: this.selectedMaterials[0]['CurrencyConversionRate'],
            SupplierID: '',
            SupplierName: '',
            BankID: '',
            BankName: '',
            LCValue: this.selectedMaterials['TotalAmount'],
            AdvisoryBankID: '',
            IndentorID: '',
            IndentNo: '',
            InsuranceNumber: '',
            InsuranceDate: moment().format(Common.SQLDateFormat),
            InsuranceValue: 0,
            LCType: 'LC',
            CountryOfOrigin: '',
            InsuranceCoverNote: '',
            IRCNumber: '',
            LCAFormNo: '',
            Margin: '',
            LCDate: moment().format(Common.SQLDateFormat),
            CreditFacility: '',
            Remarks: '',
        };
    }
    saveNewLC() {
        AlertMessage.clear();
        this.LCType = this.PreLCForm.LCType;
        var data = Library.encode(this.selectedMaterials);
        console.log(this.selectedMaterials, this.PreLCForm);
        if (Library.isNullOrEmpty(data))
            return;
        //this.isLCTTLetter = true; return;
        this.lcService.savePreLetterOfCredit(this.PreLCForm, data, this.user.employeeid)
            .subscribe(response => {
            AlertMessage.setSuccessMessage();
            setTimeout(() => {
                AlertMessage.clear();
                this.selectedMaterials = [];
                this.getPreLCMaterials('0');
                this.isLCTTLetter = true;
            }, 1000);
        }, error => AlertMessage.setErrorMessage(error));
    }
    // POST LC
    getLetterOfCreditList(lccode) {
        AlertMessage.init();
        this.tabCode = 'post';
        this.selectedPICode = null;
        this.PostLCMaterials = [];
        this.selectedLCCode = lccode;
        this.lcService.getLetterOfCreditList(this.selectedLCCode, this.BankApprovalStatus.pending)
            .subscribe(data => this.setLetterOfCreditList(data), error => AlertMessage.setErrorMessage(error));
    }
    setLetterOfCreditList(data) {
        this.PostLCMaterials = data;
    }
    getPostLCDetails(item) {
        AlertMessage.clear();
        this.selectedMaterials = [];
        this.SelectedLC = null;
        this.lcService.getLetterOfCredit(item.LCCode)
            .subscribe(data => this.setPostLCDetails(data), error => AlertMessage.setErrorMessage(error));
    }
    setPostLCDetails(data) {
        this.SelectedLC = data['LC'];
        this.selectedMaterials = data['LCDetails'];
        for (let item of this.selectedMaterials) {
            item['CurrencyConversionRate'] = this.CurrencyList.filter(r => r.CurrencyName == item.CurrencyName)[0]['CurrencyConversionRate'];
            item['TotalAmount'] = (Library.valueDouble(item['Quantity']) * Library.valueDouble(item['Rate']));
            item['AmountInBDT'] = (Library.valueDouble(item['Quantity']) * Library.valueDouble(item['Rate'])) * Library.valueDouble(item['CurrencyConversionRate']);
        }
        this.selectedMaterials['TotalAmount'] = Library.getTotalValue(this.selectedMaterials, "TotalAmount");
        this.selectedMaterials['AmountInBDT'] = Library.getTotalValue(this.selectedMaterials, "AmountInBDT");
        this.generateNewPostLCForm();
    }
    generateNewPostLCForm() {
        this.PostLCForm = {
            LCID: this.SelectedLC.ID,
            LCNumber: this.SelectedLC.LCNumber,
            LCCode: this.SelectedLC.LCCode,
            LCDate: moment(this.SelectedLC.LCDate).format(Common.SQLDateFormat),
            LastShipmentDate: moment(this.SelectedLC.LastShipmentDate).format(Common.SQLDateFormat),
            ExpireDate: moment(this.SelectedLC.ExpireDate).format(Common.SQLDateFormat),
            CurrencyConversionRate: this.SelectedLC.CurrencyConversionRate,
            BankID: this.SelectedLC.BankID,
            AdvisoryBankID: '',
            InsuranceDate: moment(this.SelectedLC.InsuranceDate).format(Common.SQLDateFormat),
            InsuranceNumber: this.SelectedLC.InsuranceNumber,
            InsuranceValue: this.SelectedLC.InsuranceValue,
            LCType: this.SelectedLC.LCType,
            Remarks: this.SelectedLC.Remarks,
            LCValue: this.selectedMaterials['TotalAmount'],
            CountryOfOrigin: "",
            InsuranceCoverNote: this.SelectedLC.InsuranceCoverNote,
            IRCNumber: this.SelectedLC.IRCNumber,
            LCAFormNo: this.SelectedLC.LCAFormNo,
            Margin: this.SelectedLC.Margin,
            CreditFacility: this.SelectedLC.CreditFacility
        };
    }
    savePostLC() {
        AlertMessage.clear();
        var data = '';
        this.LCType = this.PostLCForm.LCType;
        //this.isLCTTLetter = true; return;
        this.lcService.savePostLetterOfCredit(this.PostLCForm, data, this.user.employeeid)
            .subscribe(data => {
            AlertMessage.setSuccessMessage();
            setTimeout(() => {
                AlertMessage.clear();
                this.selectedMaterials = [];
                this.getPreLCMaterials('0');
                this.isLCTTLetter = true;
            }, 1000);
        }, error => AlertMessage.setErrorMessage(error));
    }
    // Close PRe LC Form
    closePreLCForm() { this.selectedMaterials = []; this.PIReceivedMaterials.map(material => material['IsSelected'] = material['isDisabled'] = false); }
    // Currency List
    getCurrencyList() { this.billService.getCurrencyList().subscribe(data => this.CurrencyList = data); }
    // Bank List
    getBankList() { this.inventoryService.getBanks().subscribe(data => this.BankList = Config.log(data)); }
    // Bank of Supplier List
    getBankOfSupplierList() { this.proformaService.getBankOfSupplierList().subscribe(data => this.BankOfSellerList = Config.log(data), error => AlertMessage.setErrorMessage(error)); }
    // Indentor List
    getSupplierList() { this.supplierService.getIndentorList().subscribe(data => this.SupplierList = Config.log(data)); }
    // Sort 
    sortData(Data, fieldName) { Data = Library.sortArray(Data, fieldName); }
    // New data
    IsNewData(ApprovedOn) { return Library.isNewData(ApprovedOn); }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) { Common.setReferenceModule(ModuleName, RefCode); }
};
LetterOfCredit = __decorate([
    Component({
        templateUrl: 'LetterOfCredit.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, LCService, BillService, SupplierService, InventoryService, ProformaService, UserService])
], LetterOfCredit);
export { LetterOfCredit };
//# sourceMappingURL=LetterOfCredit.js.map