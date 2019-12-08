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
import { Config } from "../../../../config";
import { AuthorizedUser } from "../../../../library/AuthorizedUser";
// Class
import { DepartmentCode } from "../../../../classes/Quotation.class";
import { CSReviewedStatus } from "../../../../classes/Quotation.class";
//Service
import { UserService } from "../../../../services/user.service";
import { ComparativeStudyService } from "../../../../services/comparativeStudy.service";
import { BillService } from "../../../../services/bill.service";
import { ProformaService } from "../../../../services/proforma.service";
import { InventoryService } from "../../../../services/inventory.service";
import { MISService } from "../../../../services/mis.service";
//Guard
import { AuthGuard } from "../../../../authGuard.guard";
import { QuotationService } from '../../../../services/quotation.service';
import { CountryList } from "../../../../classes/CountryList.class";
let ComparativeStudyImport = class ComparativeStudyImport {
    constructor(authGuard, userService, quotationService, comparativeStudy, billService, proformaService, inventoryService, misService) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.quotationService = quotationService;
        this.comparativeStudy = comparativeStudy;
        this.billService = billService;
        this.proformaService = proformaService;
        this.inventoryService = inventoryService;
        this.misService = misService;
        this.selectedTabCode = "";
        this.SourceType = "import";
        this.tabCode = "NCS";
        // QUOTATIONS FOR NEW CS
        this.Quotations = [];
        this.isAllSelected = false;
        this.IsCSReviewedTab = false;
        this.selectedQuotationIDs = "";
        this.changeRate = false;
        this.Materials = [];
        this.QuotationMaterials = [];
        this.QuotationSupplierDetails = [];
        this.PurchaseHistory = [];
        this.CSWaitingforReview = [];
        this.MaterialCSDetails = [];
        this.CSSelectedSuppliers = [];
        this.MaterialRemarks = "";
        this.CSDetailsRemarks = "";
        this.MaterialPurchaseHistory = [];
        this.SelectedQuotation = [];
        this.SelectedMaterial = [];
        this.SelectedSupplier = [];
        this.NewComparativeStudy = [];
        this.tempNewComparativeStudy = [];
        this.TotalQuantityPrice = 0;
        this.showMore = true;
        this.CSReviewed = [];
        this.isTagHistory = false;
        this.TagHistory = [];
        this.NewInternalApprovalMaterials = [];
        this.ApprovalCSSupplier = [];
        this.CurrencyList = [];
        // CS Waiting for review details
        this.selectedCSforReview = null;
        this.CSWaitingReviewDetails = [];
        this.CSReviewRemarks = "";
        this.CSDetails = [];
        // CS Status Report
        this.CSStatusReport = [];
        this.tempdata = [];
        this.csStatus = "";
        // Invited PI/Indent
        this.InternalApprovalIndentorList = [];
        this.InternalApprovalIndentorMaterials = [];
        this.SelectedIndentorCode = "";
        this.SelectedIAIndentorMaterial = null;
        this.proformaReceiveStatus = {
            pending: 0,
            received: 1
        };
        this.BankOfSellerList = [];
        this.NewBankOfSellerEntry = {
            'IsNewBank': false,
            'BankName': "",
            'ShortName': "",
            'SwiftCode': "",
            'Branch': "",
            'Address': "",
            'Country': "",
            'Email': "",
            'Website': "",
            'Remarks': "",
        };
        // PI Pending
        this.WaitingPIList = [];
        this.PIMaterialList = [];
        this.SelectedPI = {
            BankOfSeller: "",
            Beneficiary: "",
            ManufacturerName: "",
            SupplierName: "",
            PICode: "",
            PINumber: "",
            ReviseNumber: "",
            RevisedDate: "",
            OriginOfGoods: "",
            PackingInfo: "",
            TransShipment: "",
            PartShipment: "",
            ShelfLife: "",
            DocumentsForExporter: "",
            Payment: "",
            Delivery: "",
            PortOfShipment: "",
            HSCodeNo: "",
            DeliveryTerm: "",
            PIDate: "",
            Confirmation: "",
        };
        this.PICreditTermList = [];
        // PI Received
        this.ReceivedPIList = [];
        this.CountryList = new CountryList();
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
        this.canCreate = true;
    }
    ngOnInit() {
        AlertMessage.init();
        this.canCreate = true;
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.hasCancelAuth = AuthorizedUser.isItLogin(this.user) || AuthorizedUser.isCommercialManager(this.user);
        this.getCurrencyList();
        this.getQuotations();
        $('#datepicker').val(moment().format('L'));
    }
    getCurrencyList() {
        this.billService.getCurrencyList()
            .subscribe(data => this.CurrencyList = (data), error => AlertMessage.setErrorMessage(error));
    }
    getQuotations() {
        this.Quotations = [];
        this.MaterialCSDetails = [];
        this.quotationService.getQuotationList(this.SourceType, 1)
            .subscribe(data => this.setQuotation(data), error => AlertMessage.setErrorMessage(error));
    }
    setQuotation(data) {
        this.Quotations = (data);
    }
    // SAVE NEW COMPARATIVE STUDY
    addMaterialToCS() {
        AlertMessage.clear();
        // this.NewComparativeStudy = [];
        // this.tempNewComparativeStudy = [];
        var flag = 0;
        for (let item of this.QuotationSupplierDetails) {
            for (let currency of this.CurrencyList) {
                if (item.CurrencyName == currency.CurrencyName)
                    item['OfferedCurrencyID'] = currency.ID;
            }
            if (Library.isNullOrEmpty(item.ModeOfShipment))
                item.ModeOfShipment = "Road";
            if (Library.isNullOrEmpty(item.OfferedCurrencyID))
                item.OfferedCurrencyID = 1;
            if (Library.isNullOrEmpty(item.OfferedFOBRate))
                item['OfferedFOBRate'] = Library.isNullOrEmpty(item.OfferedRate) ? 0 : item.OfferedRate;
            if (Library.isNullOrEmpty(item.OfferedCPTRate))
                item['OfferedCPTRate'] = Library.isNullOrEmpty(item.OfferedRate) ? 0 : item.OfferedRate;
            if (Library.isNullOrEmpty(item.OfferedDeliveryMode))
                item['OfferedDeliveryMode'] = item['OfferedFOBRate'] > item['OfferedCPTRate'] ? 'FOB' : 'CPT';
        }
        for (var x = 0; x < this.QuotationSupplierDetails.length; x++) {
            if (this.QuotationSupplierDetails[x].IsIndentorSelected) {
                if (Library.isNullOrEmpty(this.QuotationSupplierDetails[x].OfferedDeliveryMode)) {
                    AlertMessage.Warning = ('Please Select Delivery Mode');
                    return;
                }
                if (this.QuotationSupplierDetails[x].OfferedDeliveryMode == 'FOB' && this.QuotationSupplierDetails[x].OfferedFOBRate == 0) {
                    AlertMessage.Warning = ('Please Input FOB Rate');
                    return;
                }
                if (this.QuotationSupplierDetails[x].OfferedDeliveryMode == 'CPT' && this.QuotationSupplierDetails[x].OfferedCPTRate == 0) {
                    AlertMessage.Warning = ('Please Input CPT Rate');
                    return;
                }
                flag = 1;
                // removing the previous selected supplier
                // for(var y=0; y<this.tempNewComparativeStudy.length; y++)
                // {
                // 	if(this.QuotationSupplierDetails[x].IndentorCode == this.tempNewComparativeStudy[y].IndentorCode && this.QuotationSupplierDetails[x].MaterialCode == this.tempNewComparativeStudy[y].MaterialCode)
                // 	{
                // 		this.tempNewComparativeStudy.splice(y, 1);
                // 	}
                // }
                var Currency = this.CurrencyList.filter(c => c.ID == this.QuotationSupplierDetails[x].OfferedCurrencyID)[0];
                // removing already existing items
                if (Library.getLength(this.tempNewComparativeStudy) > 0) {
                    this.tempNewComparativeStudy = this.tempNewComparativeStudy.filter(r => r.MaterialCode != this.SelectedMaterial.MaterialCode);
                }
                // adding new supplier for material
                this.tempNewComparativeStudy.push({
                    MaterialCode: this.SelectedMaterial.MaterialCode,
                    MaterialName: this.SelectedMaterial.MaterialName,
                    IndentorCode: this.QuotationSupplierDetails[x].IndentorCode,
                    IndentorName: this.QuotationSupplierDetails[x].IndentorName,
                    ModeOfShipment: this.QuotationSupplierDetails[x].OfferedModeOfShipment,
                    OfferedDeliveryMode: this.QuotationSupplierDetails[x].OfferedDeliveryMode,
                    OfferedCurrencyID: this.QuotationSupplierDetails[x].OfferedCurrencyID,
                    CurrencyName: Currency.CurrencyName,
                    CurrencyConversionRate: Currency.CurrencyConversionRate,
                    Quantity: this.QuotationSupplierDetails[x].OfferedQuantity,
                    OfferedFOBRate: this.QuotationSupplierDetails[x].OfferedFOBRate,
                    OfferedCPTRate: this.QuotationSupplierDetails[x].OfferedCPTRate,
                    RequisitionCode: this.QuotationSupplierDetails[x].RequisitionCode,
                    Total: Library.valueDouble(this.QuotationSupplierDetails[x].ReceivedQuantity) * Library.valueDouble(this.QuotationSupplierDetails[x].ReceivedPrice),
                    MaterialRemarks: this.MaterialRemarks
                });
            }
        }
        this.SelectedMaterial['InCS'] = true;
        if (flag == 0) {
            AlertMessage.Warning = ('Please Select a Supplier');
            return;
        }
        this.NewComparativeStudy = JSON.parse(JSON.stringify(this.tempNewComparativeStudy));
        setTimeout("scrollFromCurrent('',300)", 100);
    }
    saveComparativeStudy() {
        AlertMessage.clear();
        this.canCreate = true;
        var log = [];
        var deliveryMode = "";
        var rate = 0.0;
        for (var x = 0; x < this.NewComparativeStudy.length; x++) {
            deliveryMode = this.NewComparativeStudy[x]['OfferedDeliveryMode'];
            rate = 0.0;
            if (deliveryMode == "FOB")
                rate = this.NewComparativeStudy[x]['OfferedFOBRate'];
            else
                rate = this.NewComparativeStudy[x]['OfferedCPTRate'];
            var item = {
                MaterialCode: this.NewComparativeStudy[x]['MaterialCode'],
                IndentorCode: this.NewComparativeStudy[x]['IndentorCode'],
                Quantity: this.NewComparativeStudy[x]['Quantity'],
                Rate: rate,
                ModeOfShipment: this.NewComparativeStudy[x]['ModeOfShipment'],
                DeliveryMode: deliveryMode,
                CurrencyID: this.NewComparativeStudy[x]['OfferedCurrencyID'],
                CurrencyConversionRate: this.NewComparativeStudy[x]['CurrencyConversionRate'],
                RequisitionCode: this.NewComparativeStudy[x]['RequisitionCode'],
                Remarks: this.NewComparativeStudy[x]['MaterialRemarks']
            };
            log.push(item);
        }
        // Validation for new CS
        if (log == null || log.length == 0) {
            AlertMessage.Warning = "Please finalize a material to create new comparative study";
            setTimeout("scrollFromCurrent('',200)", 100);
            return;
        }
        var data = Library.encode(log);
        this.canCreate = false;
        this.comparativeStudy.createComparativeStudyImport(data, this.user['employeeid'], this.CSDetailsRemarks)
            .subscribe(response => this.setCSDetailsSaveSuccess(), error => { AlertMessage.setErrorMessage(error); this.canCreate = true; });
    }
    setCSDetailsSaveSuccess() {
        AlertMessage.setSuccessMessage();
        setTimeout(() => {
            AlertMessage.clear();
            this.canCreate = true;
            this.clearQuotationSelection();
            this.getQuotations();
        }, 2000);
    }
    // MATERIAL SUPPLIER
    getSelectedMaterialSupplier(item) {
        this.QuotationSupplierDetails = [];
        this.MaterialPurchaseHistory = [];
        this.SelectedMaterial = null;
        for (let quotation of this.QuotationMaterials) {
            if (quotation != item)
                quotation['IsSelected'] = false;
        }
        item['IsSelected'] = true;
        this.SelectedMaterial = item;
        if (Library.isNullOrEmpty(this.SelectedMaterial))
            return;
        // if (item.CSMaterialCode != null) {
        // 	AlertMessage.setErrorMessage("Already created CS using this material ( " + item.MaterialCode + " : " + item.MaterialName + ")");
        // 	return;
        // }
        this.quotationService.getQuotationImportReceiveDetails(this.SelectedMaterial.QuotationCode, this.SelectedMaterial.MaterialCode, 1)
            .subscribe(data => this.setQuotationDetails(data), error => AlertMessage.setErrorMessage(error));
    }
    setQuotationDetails(data) {
        this.QuotationSupplierDetails = data['SupplierDetails'];
        this.PurchaseHistory = data['PurchaseHistory'];
        for (let item of this.QuotationSupplierDetails) {
            item['IsLowestRate'] = false;
            item['OfferedDeliveryMode'] = "";
            if (Library.isNullOrEmpty(item.OfferedModeOfShipment))
                item.OfferedModeOfShipment = "Road";
            if (Library.isNullOrEmpty(item.OfferedFOBRate))
                item['OfferedFOBRate'] = Library.isNullOrEmpty(item.OfferedRate) ? 0 : item.OfferedRate;
            if (Library.isNullOrEmpty(item.OfferedCPTRate))
                item['OfferedCPTRate'] = Library.isNullOrEmpty(item.OfferedRate) ? 0 : item.OfferedRate;
            if (Library.isNullOrEmpty(item.OfferedCurrencyID))
                item.OfferedCurrencyID = 2;
            var currency = this.CurrencyList.filter(c => c.ID == item.OfferedCurrencyID);
            item['CurrencyConversionRate'] = currency[0].CurrencyConversionRate;
            if (Library.isNullOrEmpty(item.OfferedDeliveryMode))
                item['OfferedDeliveryMode'] = item['OfferedFOBRate'] > item['OfferedCPTRate'] ? 'FOB' : 'CPT';
        }
        this.CalculateAmount();
    }
    CalculateAmount() {
        for (let item of this.QuotationSupplierDetails) {
            item['FOBAmount'] = Library.valueDouble(item['OfferedQuantity']) * Library.valueDouble(item['OfferedFOBRate']);
            item['FOBAmountInBDT'] = Library.valueDouble(item['FOBAmount']) * Library.valueDouble(item['CurrencyConversionRate']);
            item['CPTmount'] = Library.valueDouble(item['OfferedQuantity']) * Library.valueDouble(item['OfferedCPTRate']);
            item['CPTAmountInBDT'] = Library.valueDouble(item['CPTmount']) * Library.valueDouble(item['CurrencyConversionRate']);
        }
        var LowestFOBRate = this.CheckLowest(this.QuotationSupplierDetails, 'FOBAmountInBDT');
        var LowestCPTRate = this.CheckLowest(this.QuotationSupplierDetails, 'CPTAmountInBDT');
        for (let item of this.QuotationSupplierDetails) {
            item['IsLowestRate'] = false;
            item['IsIndentorSelected'] = false;
            if (item.OfferedDeliveryMode == 'FOB' && item.FOBAmountInBDT == LowestFOBRate) {
                item['IsLowestRate'] = true;
                item['IsIndentorSelected'] = true;
            }
            else if (item.OfferedDeliveryMode == 'CPT' && item.CPTAmountInBDT == LowestCPTRate) {
                item['IsLowestRate'] = true;
                item['IsIndentorSelected'] = true;
            }
        }
    }
    clearQuotationSelection() {
        for (let item of this.Quotations)
            item['IsSelected'] = false;
        this.QuotationMaterials = [];
        this.tempNewComparativeStudy = [];
        this.QuotationSupplierDetails = [];
        this.NewComparativeStudy = [];
        this.MaterialPurchaseHistory = [];
    }
    selectQuotations(SelectedItem, index) {
        AlertMessage.clear();
        this.canCreate = true;
        this.clearQuotationSelection();
        this.QuotationSupplierDetails = [];
        this.MaterialCSDetails = [];
        this.SelectedQuotation = SelectedItem;
        for (let item of this.Quotations) {
            item['IsSelected'] = false;
        }
        this.Quotations[index]['IsSelected'] = true;
        this.getSelectedQuotationMaterials();
    }
    getSelectedQuotationMaterials() {
        this.Materials = [];
        this.selectedQuotationIDs = "";
        // Selected quotation ids
        for (let item of this.Quotations) {
            if (item['IsSelected'])
                this.selectedQuotationIDs += item['QuotationID'] + ",";
        }
        if (Library.isNullOrEmpty(this.selectedQuotationIDs))
            return;
        this.comparativeStudy.getQuotationImportMaterialsForCS(this.selectedQuotationIDs)
            .subscribe(data => this.setQuotationMaterials(data), error => AlertMessage.setErrorMessage(error));
    }
    setQuotationMaterials(data) {
        this.QuotationMaterials = (data);
        if (Library.getLength(this.QuotationMaterials) == 0)
            return;
        for (let quotation of this.QuotationMaterials) {
            quotation['IsSelected'] = false;
            quotation['InCS'] = false;
        }
        this.QuotationMaterials[0]['IsSelected'] = true;
        this.getSelectedMaterialSupplier(this.QuotationMaterials[0]);
    }
    removeFromCS(indx, status) {
        if (status == 0) {
            this.QuotationMaterials.forEach(item => { if (item['MaterialCode'] == this.tempNewComparativeStudy[indx]['MaterialCode'])
                item['InCS'] = false; });
            this.tempNewComparativeStudy.splice(indx, 1);
        }
        else if (status == 1) {
            this.tempNewComparativeStudy = [];
            this.QuotationMaterials.forEach(item => item['InCS'] = false);
        }
        this.NewComparativeStudy = JSON.parse(JSON.stringify(this.tempNewComparativeStudy));
        this.SelectedMaterial['IsAddedToCS'] = false;
    }
    // Pending CS Item LIST
    getPendingCS() {
        this.IsCSReviewedTab = false;
        this.CSSelectedSuppliers = this.QuotationMaterials = [];
        this.comparativeStudy.getCSImportWaitingforApproval(DepartmentCode.Commercial)
            .subscribe(data => this.setPendingCS(data), error => AlertMessage.setErrorMessage(error));
        // this.comparativeStudy.getComparativeStudyImportReport("CS-I-1903033")
        // .subscribe(
        // 	data => Config.log(data),
        // 	error => AlertMessage.setErrorMessage(error)
        // );
    }
    setPendingCS(data) {
        this.CSWaitingforReview = data;
    }
    deletePendingCS(selectedCS) {
        this.comparativeStudy.deletePendingCS(selectedCS)
            .subscribe(response => this.setDeleteMessage(), error => AlertMessage.setErrorMessage(error));
    }
    setDeleteMessage() {
        AlertMessage.setSuccessMessage();
        setTimeout(() => {
            AlertMessage.clear();
            this.getPendingCS();
        }, 2000);
    }
    // Reviewed CS Item LIST
    getReviewedCS() {
        this.IsCSReviewedTab = true;
        this.SelectedSupplier = [];
        this.CSSelectedSuppliers = [];
        this.comparativeStudy.getComparativeStudyList(CSReviewedStatus.Received)
            .subscribe(data => this.setReviewedCS(data), error => AlertMessage.setErrorMessage(error));
    }
    setReviewedCS(data) {
        this.CSReviewed = data;
    }
    loadPendingCSDetails(selectedCS) {
        this.selectedCS = selectedCS;
        this.MaterialCSDetails = [];
        this.QuotationSupplierDetails = [];
        this.SelectedSupplier = [];
        this.comparativeStudy.loadMaterialCSDetails(this.selectedCS)
            .subscribe(data => this.setCSDetails(data), error => AlertMessage.setErrorMessage(error));
    }
    setCSDetails(data) {
        this.MaterialCSDetails = data;
        this.MaterialCSDetails[0]['IsSelected'] = true;
        this.getSelectedMaterialSupplier(this.MaterialCSDetails[0]);
        this.getComparativeStudyMaterialSupplier(this.MaterialCSDetails[0]);
    }
    deleteMaterialCS(selectedMaterialCS) {
        this.comparativeStudy.deleteMaterialCS(this.selectedCS.ID, selectedMaterialCS)
            .subscribe(response => this.setdeleteMaterialMessage(), error => AlertMessage.setErrorMessage(error));
    }
    setdeleteMaterialMessage() {
        AlertMessage.setSuccessMessage();
        setTimeout(() => {
            AlertMessage.clear();
            this.loadPendingCSDetails(this.selectedCS);
        }, 2000);
    }
    setSelected(item) {
        item['IsSelected'] = !item['IsSelected'];
    }
    ChangeCurrency(item) {
        var currency = this.CurrencyList.filter(c => c.ID == item.OfferedCurrencyID);
        item['OfferedCurrencyID'] = currency[0].ID;
        item['CurrencyConversionRate'] = currency[0].CurrencyConversionRate;
        this.CalculateAmount();
    }
    selectIndentor(item) {
        if (item['IsIndentorSelected'])
            item['IsIndentorSelected'] = false;
        else
            item['IsIndentorSelected'] = true;
    }
    setMaterialPurchaseHistory(data) {
        this.MaterialPurchaseHistory = data;
    }
    CheckLowest(data, fieldname) {
        return Common.CheckMin(data, fieldname);
    }
    // CS SELECTED SUPPLIER
    getComparativeStudyMaterialSupplier(item) {
        this.CSSelectedSuppliers = [];
        this.SelectedMaterial = item;
        this.comparativeStudy.getComparativeStudyMaterialSupplier(this.selectedCS.ID, this.SelectedMaterial.MaterialCode)
            .subscribe(data => this.setComparativeStudyMaterialSupplier(data), error => AlertMessage.setErrorMessage(error));
    }
    setComparativeStudyMaterialSupplier(data) {
        this.CSSelectedSuppliers = (data);
    }
    deleteQuotationSupplierDetails(SelectedSupplier) {
        this.comparativeStudy.deleteSelectedSuppliersFromCS(this.selectedCS.ID, this.SelectedMaterial.MaterialCode, SelectedSupplier.SupplierCode).subscribe(res => AlertMessage.setSuccessMessage("Successfully deleted"), error => AlertMessage.setErrorMessage(error));
        setTimeout(() => {
            AlertMessage.clear();
            this.getComparativeStudyMaterialSupplier(this.SelectedMaterial);
            this.getSelectedMaterialSupplier(this.SelectedMaterial);
        }, 3000);
    }
    // CS Waiting For Review Details
    loadCSWaitingReviewReport(csitem) {
        this.selectedCSforReview = Config.log(csitem);
        this.CSWaitingReviewDetails = [];
        this.comparativeStudy.getComparativeStudyImportReport(this.selectedCSforReview.CSCode)
            .subscribe(data => this.setCSWaitingReviewReport(data), error => AlertMessage.setErrorMessage(error));
    }
    setCSWaitingReviewReport(data) {
        this.CSDetails = data['CS'];
        this.CSWaitingReviewDetails = data['Materials'];
        for (let material of this.CSWaitingReviewDetails) {
            for (let item of material.QuotationDetails) {
                item['IsSelected'] = false;
                if (material['IndentorCode'] == item['IndentorCode']) {
                    item['IsSelected'] = true;
                    item['OfferedDeliveryMode'] = material['DeliveryMode'];
                    (material['DeliveryMode'] == 'FOB') ? (item['OfferedFOBRate'] = material['Rate']) : (item['OfferedCPTRate'] = material['Rate']);
                    if (Library.isNullOrEmpty(item.OfferedCurrencyID))
                        item.OfferedCurrencyID = 2;
                    var currency = this.CurrencyList.filter(c => c.ID == item.OfferedCurrencyID)[0];
                    item['OfferedCurrencyName'] = currency.CurrencyName;
                    item['CurrencyConversionRate'] = currency.CurrencyConversionRate;
                }
            }
        }
        this.calculateCSReviewAmount();
    }
    selectCSWaitingReview(selectedItem) {
        for (let material of this.CSWaitingReviewDetails) {
            for (let item of material.QuotationDetails) {
                item['IsSelected'] = false;
                if (selectedItem == item) {
                    item['IsSelected'] = true;
                    if (Library.isNullOrEmpty(item.OfferedCurrencyID))
                        item.OfferedCurrencyID = 2;
                    var currency = this.CurrencyList.filter(c => c.ID == item.OfferedCurrencyID);
                    item['OfferedCurrencyName'] = currency[0].CurrencyName;
                    item['CurrencyConversionRate'] = currency[0].CurrencyConversionRate;
                    if (Library.isNullOrEmpty(item.OfferedModeOfShipment))
                        item.OfferedModeOfShipment = 'Road';
                    if (Library.isNullOrEmpty(item.OfferedDeliveryMode))
                        item.OfferedDeliveryMode = 'CPT';
                    if (Library.isNullOrEmpty(item.OfferedQuantity))
                        item.OfferedQuantity = 0;
                }
            }
        }
    }
    calculateCSReviewAmount() {
        for (let material of this.CSWaitingReviewDetails) {
            for (let item of material.QuotationDetails) {
                if (Library.isNullOrEmpty(item.OfferedCurrencyID))
                    item.OfferedCurrencyID = 2;
                var currency = this.CurrencyList.filter(c => c.ID == item.OfferedCurrencyID);
                item['OfferedCurrencyName'] = currency[0].CurrencyName;
                item['CurrencyConversionRate'] = currency[0].CurrencyConversionRate;
                item['FOBAmountInBDT'] = Library.valueDouble(item.OfferedQuantity) * Library.valueDouble(item.OfferedFOBRate) * Library.valueDouble(item['CurrencyConversionRate']);
                item['CPTAmountInBDT'] = Library.valueDouble(item.OfferedQuantity) * Library.valueDouble(item.OfferedCPTRate) * Library.valueDouble(item['CurrencyConversionRate']);
            }
        }
    }
    ChangeCSReviewCurrency(item) {
        var currency = this.CurrencyList.filter(c => c.ID == item.OfferedCurrencyID);
        item['OfferedCurrencyID'] = currency[0].ID;
        item['CurrencyConversionRate'] = currency[0].CurrencyConversionRate;
        this.calculateCSReviewAmount();
    }
    saveReviewCSDetails() {
        var SelectedCSItem = [];
        for (let material of this.CSWaitingReviewDetails) {
            for (let item of material.QuotationDetails) {
                if (item.IsSelected) {
                    if (Library.isNullOrEmpty(item.OfferedQuantity) || item.OfferedQuantity == 0) {
                        AlertMessage.Error = "Invalid Quantity";
                        return;
                    }
                    var csitem = {
                        Selected: item['IsSelected'],
                        CSID: this.selectedCSforReview.ID,
                        RequisitionCode: material['RequisitionCode'],
                        MaterialCode: material['MaterialCode'],
                        IndentorCode: item['IndentorCode'],
                        SupplierCode: item['SupplierCode'],
                        ManufacturerCode: item['ManufacturerCode'],
                        Quantity: item['OfferedQuantity'],
                        Rate: item['OfferedDeliveryMode'] == 'FOB' ? item['OfferedFOBRate'] : item['OfferedCPTRate'],
                        ModeOfShipment: item['OfferedModeOfShipment'],
                        DeliveryMode: item['OfferedDeliveryMode'],
                        CurrencyID: item['OfferedCurrencyID'],
                        CurrencyConversionRate: item['CurrencyConversionRate'],
                        PackagingInfo: item['PackagingInfo'],
                        Remarks: item['Remarks'],
                    };
                    SelectedCSItem.push(csitem);
                }
            }
        }
        console.log(SelectedCSItem);
        var encodedData = Library.encode(SelectedCSItem);
        if (Library.isNullOrEmpty(encodedData))
            return;
        this.comparativeStudy.saveReviewCSDetailsImport(encodedData, this.CSReviewRemarks, this.user.employeeid)
            .subscribe(response => {
            AlertMessage.setSuccessMessage();
            setTimeout(() => {
                AlertMessage.init();
                this.CSReviewRemarks = "";
                this.CSWaitingReviewDetails = [];
                this.getPendingCS();
            }, 1000);
        }, error => AlertMessage.setErrorMessage(error));
    }
    // CSStatusReport
    getCSStatusReport() {
        AlertMessage.clear();
        this.csStatus = "";
        this.CSStatusReport = [];
        this.tempdata = [];
        this.comparativeStudy.getCSImportWaitingforApproval(DepartmentCode.All)
            .subscribe(data => this.setCSStatusReport(data), error => AlertMessage.setErrorMessage(error));
    }
    setCSStatusReport(data) {
        data.forEach(item => {
            if (Library.isNullOrEmpty(item.IsPOComplete))
                item.IsPOComplete = false;
            if (Library.isNullOrEmpty(item.IsGRNComplete))
                item.IsGRNComplete = false;
            if (Library.isNullOrZero(item.POQuantity))
                item.POQuantity = 0;
        });
        this.CSStatusReport = JSON.parse(JSON.stringify(data));
        this.tempdata = JSON.parse(JSON.stringify(data));
    }
    filterCSStatusReport(status) {
        AlertMessage.clear();
        this.csStatus = status;
        this.CSStatusReport = JSON.parse(JSON.stringify(this.tempdata));
        if (Library.isNullOrEmpty(this.csStatus))
            return;
        if (this.csStatus == 'PO') {
            this.CSStatusReport = this.CSStatusReport.filter(item => item.IsPOComplete == true && item.IsGRNComplete == false);
        }
        else if (this.csStatus == 'GRN') {
            this.CSStatusReport = this.CSStatusReport.filter(item => item.IsGRNComplete == true);
        }
        else if (this.csStatus == 'Partial') {
            this.CSStatusReport = this.CSStatusReport.filter(item => Library.valueDouble(item.POQuantity) > 0 && item.IsGRNComplete == false && item.IsPOComplete == false);
        }
        else if (this.csStatus == 'Pending') {
            this.CSStatusReport = this.CSStatusReport.filter(item => (Library.isNullOrZero(item.POQuantity) && Library.isNullOrZero(item.LCQuantity)));
        }
    }
    // Invited PI
    getInternalApprovalIndentor() {
        this.InternalApprovalIndentorList = [];
        this.InternalApprovalIndentorMaterials = [];
        this.SelectedIndentorCode = "";
        this.SelectedIAIndentorMaterial = null;
        this.comparativeStudy.getInternalApprovalIndentor()
            .subscribe(data => this.setInternalApprovalIndentor(data), error => AlertMessage.setErrorMessage(error));
    }
    setInternalApprovalIndentor(data) {
        this.InternalApprovalIndentorList = data;
        //this.getInternalApprovalIndentorMaterials(this.InternalApprovalIndentorList[0].IndentorCode);
    }
    getInternalApprovalIndentorMaterials(IndentorCode) {
        this.InternalApprovalIndentorMaterials = [];
        this.SelectedIndentorCode = "";
        this.SelectedIAIndentorMaterial = null;
        if (Library.isNullOrEmpty(IndentorCode))
            return;
        this.SelectedIndentorCode = IndentorCode;
        this.comparativeStudy.getInternalApprovalIndentorMaterials(this.SelectedIndentorCode)
            .subscribe(data => this.setInternalApprovalIndentorMaterials(data), error => AlertMessage.setErrorMessage(error));
    }
    setInternalApprovalIndentorMaterials(data) {
        this.InternalApprovalIndentorMaterials = data;
    }
    getProformaInvoiceDetails(item) {
        this.SelectedIAIndentorMaterial = item;
    }
    saveProformaInvoiceInvitation() {
        AlertMessage.clear();
        this.canCreate = true;
        if (Library.isNullOrEmpty(this.SelectedIAIndentorMaterial))
            return;
        this.canCreate = false;
        this.proformaService.saveProformaInvoiceInvitation(this.SelectedIAIndentorMaterial.CSID, this.SelectedIAIndentorMaterial.MaterialCode, this.SelectedIAIndentorMaterial.RequisitionCode, this.user.employeeid)
            .subscribe(response => this.setSaveSuccess(), error => { this.canCreate = true; AlertMessage.setErrorMessage(error); });
    }
    setSaveSuccess() {
        AlertMessage.setInviteSuccess();
        setTimeout(() => {
            AlertMessage.clear();
            this.canCreate = true;
            this.getInternalApprovalIndentor();
        }, 1000);
    }
    // Waiting PI
    getProformaInvitations() {
        AlertMessage.clear();
        this.WaitingPIList = [];
        this.SelectedPI = null;
        this.proformaService.getProformaInvitations(this.proformaReceiveStatus.pending)
            .subscribe(data => this.WaitingPIList = (data), error => AlertMessage.setErrorMessage(error));
    }
    // Received PI
    getReceivedPI() {
        AlertMessage.clear();
        this.ReceivedPIList = [];
        this.proformaService.getProformaInvitations(this.proformaReceiveStatus.received)
            .subscribe(data => this.ReceivedPIList = (data), error => AlertMessage.setErrorMessage(error));
    }
    loadProformaInvoiceEntryForm(item) {
        AlertMessage.clear();
        this.SelectedPI = {
            BankOfSeller: item.BankOfSeller,
            Beneficiary: item.Beneficiary,
            ManufacturerName: item.ManufacturerName,
            SupplierName: item.SupplierName,
            PICode: item.PICode,
            PINumber: "",
            ReviseNumber: "",
            RevisedDate: moment().format(Common.SQLDateFormat),
            OriginOfGoods: "",
            PackingInfo: "",
            TransShipment: "",
            PartShipment: "",
            ShelfLife: "",
            DocumentsForExporter: "",
            Payment: "",
            Delivery: "",
            PortOfShipment: "",
            HSCodeNo: "",
            DeliveryTerm: "",
            PIDate: moment().format(Common.SQLDateFormat),
            Confirmation: "",
        };
        this.PIMaterialList = this.WaitingPIList.filter(r => r.PICode == item.PICode);
        for (let item of this.PIMaterialList) {
            if (Library.isNullOrEmpty(item.CurrencyID))
                item.CurrencyID = 2;
            var currency = this.CurrencyList.filter(c => c.ID == item.CurrencyID)[0];
            item['CurrencyID'] = currency.ID;
            item['CurrencyConversionRate'] = currency.CurrencyConversionRate;
            item['TotalAmount'] = Library.valueDouble(item.Quantity) * Library.valueDouble(item.Rate);
            item['TotalAmountInBDT'] = Library.valueDouble(item.TotalAmount) * Library.valueDouble(item.CurrencyConversionRate);
        }
        this.getProformaInvoiceCreditTermList();
    }
    getProformaInvoiceCreditTermList() {
        AlertMessage.clear();
        this.proformaService.getProformaInvoiceCreditTermList()
            .subscribe(data => { this.PICreditTermList = Config.log(data); this.getBankOfSupplierList(); }, error => AlertMessage.setErrorMessage(error));
    }
    ChangePIReceiveCurrency(item) {
        var currency = this.CurrencyList.filter(c => c.ID == item.CurrencyID);
        item['CurrencyID'] = currency[0].ID;
        item['CurrencyConversionRate'] = currency[0].CurrencyConversionRate;
        item['TotalAmount'] = Library.valueDouble(item.Quantity) * Library.valueDouble(item.Rate);
        item['TotalAmountInBDT'] = Library.valueDouble(item.TotalAmount) * Library.valueDouble(item.CurrencyConversionRate);
    }
    // Save PI Entry
    savePIEntry() {
        if (Library.isNullOrEmpty(this.SelectedPI.PINumber)) {
            AlertMessage.Warning = 'PI Number can not be empty';
            return;
        }
        if (Library.isNullOrEmpty(this.SelectedPI.ReviseNumber)) {
            AlertMessage.Warning = 'Revise Number can not be empty';
            return;
        }
        if (Library.isNullOrEmpty(this.SelectedPI.RevisedDate)) {
            AlertMessage.Warning = 'Revised Date can not be empty';
            return;
        }
        if (Library.isNullOrEmpty(this.SelectedPI.OriginOfGoods)) {
            AlertMessage.Warning = 'Origin Of Goods can not be empty';
            return;
        }
        if (Library.isNullOrEmpty(this.SelectedPI.PackingInfo)) {
            AlertMessage.Warning = 'Packing Info can not be empty';
            return;
        }
        if (Library.isNullOrEmpty(this.SelectedPI.TransShipment)) {
            AlertMessage.Warning = 'Trans Shipment can not be empty';
            return;
        }
        if (Library.isNullOrEmpty(this.SelectedPI.PartShipment)) {
            AlertMessage.Warning = 'Part Shipment can not be empty';
            return;
        }
        if (Library.isNullOrEmpty(this.SelectedPI.ShelfLife)) {
            AlertMessage.Warning = 'Shelf Life can not be empty';
            return;
        }
        if (Library.isNullOrEmpty(this.SelectedPI.DocumentsForExporter)) {
            AlertMessage.Warning = 'Documents For Exporter can not be empty';
            return;
        }
        if (Library.isNullOrEmpty(this.SelectedPI.Payment)) {
            AlertMessage.Warning = 'Payment can not be empty';
            return;
        }
        if (Library.isNullOrEmpty(this.SelectedPI.Delivery)) {
            AlertMessage.Warning = 'Delivery can not be empty';
            return;
        }
        var data = [];
        for (let item of this.PIMaterialList) {
            if (Library.isNullOrEmpty(item['HSCode'])) {
                AlertMessage.Warning = 'HS Code can not be empty';
                return;
            }
            if (Library.isNullOrEmpty(item['CurrencyID'])) {
                AlertMessage.Warning = 'Currency can not be empty';
                return;
            }
            if (Library.isNullOrEmpty(item['ModeOfShipment'])) {
                AlertMessage.Warning = 'Mode Of Shipment can not be empty';
                return;
            }
            if (Library.isNullOrEmpty(item['Quantity'])) {
                AlertMessage.Warning = 'Quantity can not be empty';
                return;
            }
            if (Library.isNullOrEmpty(item['Rate'])) {
                AlertMessage.Warning = 'Rate can not be empty';
                return;
            }
            data.push({
                CSID: item['CSID'],
                RequisitionCode: item['RequisitionCode'],
                MaterialCode: item['MaterialCode'],
                HSCode: item['HSCode'],
                CurrencyID: item['CurrencyID'],
                ModeOfShipment: item['ModeOfShipment'],
                Quantity: item['Quantity'],
                Rate: item['Rate']
            });
        }
        var encodedData = Library.encode(data);
        console.log(data);
        console.log(this.SelectedPI);
        this.proformaService.saveProformaInvoiceEntry(this.SelectedPI, encodedData, this.user.employeeid)
            .subscribe(response => { AlertMessage.setSuccessMessage(); setTimeout(() => { AlertMessage.clear(); this.SelectedPI = null; this.PIMaterialList = []; this.getProformaInvitations(); }, 1000); }, error => AlertMessage.setErrorMessage(error));
    }
    getBankOfSupplierList() { this.proformaService.getBankOfSupplierList().subscribe(data => this.BankOfSellerList = Config.log(data), error => AlertMessage.setErrorMessage(error)); }
    // New bank Of Seller entry
    generateNewBankOfSellerEntryForm() {
        AlertMessage.clear();
        this.NewBankOfSellerEntry = {
            'IsNewBank': true,
            'BankName': "",
            'ShortName': "",
            'SwiftCode': "",
            'Branch': "",
            'Address': "",
            'Country': "",
            'Email': "",
            'Website': "",
            'Remarks': "",
            'CreatedByID': this.user.employeeid,
        };
    }
    saveBankOfSupplier() {
        AlertMessage.clear();
        if (Library.isNullOrEmpty(this.NewBankOfSellerEntry.ShortName)) {
            AlertMessage.setCustomErrorMessage("Bank Short Name can not be empty");
            return;
        }
        if (Library.isNullOrEmpty(this.NewBankOfSellerEntry.SwiftCode)) {
            AlertMessage.setCustomErrorMessage("Swift Code can not be empty");
            return;
        }
        if (Library.isNullOrEmpty(this.NewBankOfSellerEntry.Branch)) {
            AlertMessage.setCustomErrorMessage("Brnach can not be empty");
            return;
        }
        if (Library.isNullOrEmpty(this.NewBankOfSellerEntry.BankName)) {
            AlertMessage.setCustomErrorMessage("Bank Name can not be empty");
            return;
        }
        if (Library.isNullOrEmpty(this.NewBankOfSellerEntry.Address)) {
            AlertMessage.setCustomErrorMessage("Address can not be empty");
            return;
        }
        if (Library.isNullOrEmpty(this.NewBankOfSellerEntry.Country)) {
            AlertMessage.setCustomErrorMessage("Country can not be empty");
            return;
        }
        if (Library.isNullOrEmpty(this.NewBankOfSellerEntry.Email)) {
            AlertMessage.setCustomErrorMessage("Email can not be empty");
            return;
        }
        this.proformaService.saveBankOfSupplier(this.NewBankOfSellerEntry)
            .subscribe(response => {
            AlertMessage.setSuccessMessage('Successfully Saved');
            setTimeout(() => { AlertMessage.clear(); this.NewBankOfSellerEntry.IsNewBank = false; this.getBankOfSupplierList(); }, 1000);
        }, error => AlertMessage.setErrorMessage(error));
    }
    // CANCEL CS
    openCancelCSPanel() {
        AlertMessage.clear();
        this.cancelCSentry = { ID: this.CSDetails[0].ID, Code: this.CSDetails[0].CSCode, Data: [], EmployeeCode: this.user.employeeid, Remarks: "" };
        setTimeout("scrollAt('', 0)", 500);
    }
    cancelCS() {
        AlertMessage.clear();
        if (Library.isNullOrEmpty(this.cancelCSentry.Remarks)) {
            AlertMessage.setCustomErrorMessage('Please provide reason to cancel.');
            return;
        }
        this.comparativeStudy.cancelComparativeStudyImport(this.cancelCSentry.ID, this.cancelCSentry.EmployeeCode, this.cancelCSentry.Remarks)
            .subscribe(response => this.setCancelSucces(), error => AlertMessage.setErrorMessage(error));
    }
    setCancelSucces() {
        AlertMessage.setSuccessMessage();
        setTimeout(() => {
            AlertMessage.clear();
            this.cancelCSentry = { ID: 0, Code: "", Data: [], EmployeeCode: "", Remarks: "" };
            this.tabCode = 'WCS';
            this.getPendingCS();
            this.setReferenceModule('', this.CSDetails[0].CSCode);
        }, 1000);
    }
    // Others
    IsNewData(ApprovedOn) {
        return Library.isNewData(ApprovedOn);
    }
    sortData(Data, fieldName) {
        Data = Library.sortArray(Data, fieldName);
    }
    loadLatestSearches() {
        this.isTagHistory = true;
        this.TagHistory = JSON.parse(localStorage.getItem('TagHistory')) || [];
        Array.prototype.reverse.call(this.TagHistory);
        this.TagHistory = Common.removeDuplicates(this.TagHistory, 'KeyValue');
        var ColumnValue = "";
        var dataLength = Library.getLength(this.TagHistory);
        for (var x = 0; x < dataLength; x++)
            this.TagHistory[x]['GroupName'] != ColumnValue ? ColumnValue = this.TagHistory[x]['GroupName'] : this.TagHistory[x]['GroupName'] = "";
    }
    getMaterialSpecs(material) {
        return Common.getMaterialSpecs(material);
    }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
    setEditRate() {
        if (this.changeRate)
            this.changeRate = false;
        else
            this.changeRate = true;
    }
};
ComparativeStudyImport = __decorate([
    Component({
        selector: 'ComparativeStudyImport',
        templateUrl: 'ComparativeStudyImport.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, QuotationService, ComparativeStudyService, BillService, ProformaService, InventoryService, MISService])
], ComparativeStudyImport);
export { ComparativeStudyImport };
//# sourceMappingURL=ComparativeStudyImport.js.map