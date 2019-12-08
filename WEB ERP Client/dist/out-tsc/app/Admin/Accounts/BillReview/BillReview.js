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
import { AlertMessage } from "../../../library/AlertMessage";
import { Common } from "../../../library/common";
import { Config } from "../../../config";
//Service
import { UserService } from '../../../services/user.service';
import { BillService } from "../../../services/bill.service";
import { SupplierService } from "../../../services/supplier.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
import { AuthorizedUser } from "../../../library/AuthorizedUser";
let BillReview = class BillReview {
    constructor(authGuard, userService, billService, supplierService) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.billService = billService;
        this.supplierService = supplierService;
        this.printDate = moment().format('L');
        this.todayDate = moment().format('L');
        this.isIT = false;
        this.isAccounts = false;
        this.isAccountsManager = false;
        this.isCommercialManager = false;
        this.isManagingDirector = false;
        // accounts review -- taher vai
        this.accountReviewSelectedTab = 0;
        this.dateFrom = moment().startOf('month').format(Common.SQLDateFormat);
        this.dateTo = moment().format(Common.SQLDateFormat);
        this.currentMonth = '';
        this.ReportDateRangeType = '';
        this.selectedBillGroup = '';
        this.pendingForReviewBills = [];
        this.pendingForReviewBillsFilter = [];
        this.accountsReviewedBills = [];
        this.accountsReviewedBillsFilter = [];
        this.selectedPendingForReviewBill = null;
        this.serviceBills = 0;
        this.pendingForReviewBillDetails = [];
        this.pendingForReviewBillAmountDetails = [];
        this.selectedReviewedBill = null;
        this.reviewedBillDetails = [];
        this.LastFinancialAmount = 0;
        this.CurrentFinancialAmount = 0;
        this.TDSDetails = [];
        this.accountBill_TotalAmount = 0;
        this.accountBill_TDS = 0;
        this.accountBill_AdvanceVAT = 0;
        this.accountBill_OtherDeduction = 0;
        this.accountBill_NetPayable = 0;
        this.accountBill_Remarks = '';
        this.accountBill = {
            TotalAmount: 0,
            TDS: 0,
            AdvanceVAT: 0,
            OtherDeduction: 0,
            OtherAddition: 0,
            NetPayable: 0,
            Remarks: ""
        };
        // Journal Voucher
        this.selectedBillforJV = null;
        this.JournalVoucherDetails = [];
        this.isJVDetails = false;
        this.IsCreateJournalVoucher = false;
        // sub report
        this.ProfileSupplier = null;
        this.BillSuppliers = [];
        // Accounts Manager
        this.selectedTabCode = "PR";
        this.filterText = "";
        this.filterSupplierCode = "0";
        this.fromDateAM = moment().subtract(1, 'month').format(Common.SQLDateFormat);
        this.toDateAM = moment().format(Common.SQLDateFormat);
        this.PendingReviewBillsAM = [];
        this.PendingReviewBillsTempAM = [];
        this.accountVerificationSelectedTab = 0;
        this.accountsVerificationPendingBills = [];
        this.accountsVerificationPendingBillsTemp = [];
        this.accountsVerifiedBills = [];
        this.accountsVerifiedBillsTemp = [];
        this.selectedAccountApprovalBill = null;
        // management
        this.managementApprovalSelectedTab = 0;
        this.managementApprovalPendingBills = [];
        this.selectedBillForManagementApproval = [];
        this.managementApprovedBills = [];
        this.selectedSupplierCode = "0";
        // Request for correction
        this.isRequestForCorrection = false;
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
        AlertMessage.init();
        //this.loadJournalVoucher('JV60106190585');
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.currentMonth = moment().format('MMMM');
        this.ReportDateRangeType = 'threeMonths';
        this.selectedBillGroup = 'All';
        this.loadBillSupplier(1);
        this.isIT = AuthorizedUser.isItLogin(this.user);
        this.isAccountsManager = AuthorizedUser.isAccountsManager(this.user);
        this.isCommercialManager = AuthorizedUser.isCommercialManager(this.user);
        this.isManagingDirector = AuthorizedUser.isManagingDirector(this.user);
        // if(!this.isAccountsManager && !this.isManagingDirector && !this.isCommercialManager) this.getPendingForReviewBills();
        if (!this.isManagingDirector && !this.isCommercialManager)
            this.getPendingForReviewBills();
        else if (this.isAccountsManager)
            this.loadAccountsVerificationPendingBills();
        else if (this.isManagingDirector)
            this.loadManagementApprovalPendingBills();
        // else if(this.isCommercialManager) this.getCommercialVerificationPendingBills();
    }
    loadBillSupplier(IsPendingBill) {
        this.billService.getBillSuppliers(0)
            .subscribe(data => this.BillSuppliers = (data), error => AlertMessage.setErrorMessage(error));
    }
    getDatePickerValues(e, status) {
        if (status == 1)
            this.dateFrom = e;
        else if (status == 2)
            this.dateTo = e;
        if (Library.isNullOrEmpty(this.dateFrom) || Library.isNullOrEmpty(this.dateTo))
            return;
        if (status == 2) {
            if (!this.isAccountsManager && !this.isManagingDirector && !this.isCommercialManager) {
                if (this.accountReviewSelectedTab == 1)
                    this.getPendingForReviewBills();
                else if (this.accountReviewSelectedTab == 2)
                    this.getAccountsReviewedBills();
            }
        }
    }
    setBillReport(SupplierCode = '') {
        this.selectedSupplierCode = SupplierCode;
        this.getPendingForReviewBills();
    }
    getPendingForReviewBills() {
        this.accountReviewSelectedTab = 1;
        this.clear();
        this.billService.getReceivedBills(this.selectedSupplierCode, this.dateFrom, this.dateTo)
            .subscribe(data => this.setPendingForReviewBills(data), error => AlertMessage.setErrorMessage(error));
    }
    setPendingForReviewBills(data) {
        this.pendingForReviewBillsFilter = JSON.parse(JSON.stringify(data));
        Common.AgeCalculation(this.pendingForReviewBillsFilter, 'BillAge', 'BillDate');
        this.pendingForReviewBills = JSON.parse(JSON.stringify(this.pendingForReviewBillsFilter));
        this.setFilter();
    }
    calculateTotalPendingForReviewBills() {
        this.pendingForReviewBills['TotalBillAmount'] = 0;
        this.pendingForReviewBills['TotalDue'] = 0;
        this.pendingForReviewBills['TotalPaid'] = 0;
        for (let item of this.pendingForReviewBills) {
            this.pendingForReviewBills['TotalBillAmount'] += item['TotalBillAmount'];
            this.pendingForReviewBills['TotalDue'] += item['TotalDue'];
            this.pendingForReviewBills['TotalPaid'] += item['TotalPaid'];
        }
    }
    setReportBillGroupType(selection) {
        this.selectedBillGroup = selection;
        this.setFilter();
    }
    setFilter() {
        if (this.accountReviewSelectedTab == 1) {
            this.pendingForReviewBills = JSON.parse(JSON.stringify(this.pendingForReviewBillsFilter));
            if (this.selectedBillGroup != 'All')
                this.pendingForReviewBills = this.pendingForReviewBills.filter(r => r.BillGroup == this.selectedBillGroup);
            this.calculateTotalPendingForReviewBills();
        }
        else if (this.accountReviewSelectedTab == 2) {
            this.accountsReviewedBills = JSON.parse(JSON.stringify(this.accountsReviewedBillsFilter));
            if (this.selectedBillGroup != 'All')
                this.accountsReviewedBills = this.accountsReviewedBills.filter(r => r.BillGroup == this.selectedBillGroup);
        }
    }
    getAccountsReviewedBills() {
        this.accountReviewSelectedTab = 2;
        this.clear();
        this.billService.getApprovedBills(0)
            .subscribe(data => this.setAccountsApprovedBills(data), error => AlertMessage.setErrorMessage(error));
    }
    setAccountsApprovedBills(data) {
        this.accountsReviewedBillsFilter = JSON.parse(JSON.stringify(data));
        this.accountsReviewedBills = JSON.parse(JSON.stringify(this.accountsReviewedBillsFilter));
        this.setFilter();
    }
    rollBackAccountBills(item) {
        this.billService.rollbackAccountBills(item.BillCode)
            .subscribe(response => this.setDeleteSuccess(response), error => AlertMessage.setErrorMessage(error));
    }
    setDeleteSuccess(response) {
        AlertMessage.setDeleteSuccess(response);
        setTimeout(() => {
            AlertMessage.clear();
            this.getAccountsReviewedBills();
        }, 1500);
    }
    // Pending for review Bill Details
    getPendingForReviewBillDetails(item) {
        AlertMessage.clear();
        this.isRequestForCorrection = false;
        this.LastFinancialAmount = 0;
        this.CurrentFinancialAmount = 0;
        this.accountBill.TotalAmount = 0;
        this.accountBill.TDS = 0;
        this.accountBill.AdvanceVAT = 0;
        this.accountBill.OtherAddition = 0;
        this.accountBill.OtherDeduction = 0;
        this.accountBill.NetPayable = 0;
        this.accountBill.Remarks = '';
        this.accountBill.ChallanBillNo = '';
        this.accountBill.ChallanBillDate = '';
        this.selectedPendingForReviewBill = item;
        this.pendingForReviewBillAmountDetails = [];
        this.pendingForReviewBillDetails = [];
        this.serviceBills = 0;
        if (this.selectedPendingForReviewBill.BillGroup == 'Service')
            this.serviceBills = 1;
        this.loadPendingForReviewBillAmountDetails(this.selectedPendingForReviewBill.BillID);
        // this.getBillDetailsForReview(this.selectedPendingForReviewBill.BillID, this.serviceBills);
    }
    loadPendingForReviewBillAmountDetails(BillID) {
        this.billService.getInventoryBillAmountDetails(BillID)
            .subscribe(data => this.setPendingForReviewBillAmountDetails(data), error => AlertMessage.setErrorMessage(error));
    }
    setPendingForReviewBillAmountDetails(data) {
        this.pendingForReviewBillAmountDetails = data;
        if (Library.getLength(this.pendingForReviewBillAmountDetails) == 0) {
            this.pendingForReviewBillAmountDetails.push({
                'TotalBillAmount': 0,
                'AdvancePaid': 0,
                'CarryingCharge': 0,
                'LoadingCharge': 0,
                'OtherCharge': 0,
            });
        }
        this.getBillDetailsForReview(this.selectedPendingForReviewBill.BillID, this.serviceBills);
    }
    getBillDetailsForReview(BillID, BillGroup) {
        this.billService.getBillDetailsForReview(BillID, BillGroup)
            .subscribe(data => this.setPendingForReviewBillDetails(data), error => AlertMessage.setErrorMessage(error));
    }
    setPendingForReviewBillDetails(data) {
        this.TDSDetails = data['TDS'];
        this.pendingForReviewBillDetails = data['result'];
        this.LastFinancialAmount = data['LastFinancialAmount'];
        this.CurrentFinancialAmount = data['CurrentFinancialAmount'];
        if (this.selectedPendingForReviewBill.BillGroup == 'Service') {
            this.pendingForReviewBillDetails['totalDocumentValue'] = 0;
            this.pendingForReviewBillDetails['totalBillAmount'] = 0;
            this.pendingForReviewBillDetails['totalDiscountAmt'] = 0;
            this.pendingForReviewBillDetails['totalNetPayableAmount'] = 0;
            for (let item of this.pendingForReviewBillDetails) {
                this.pendingForReviewBillDetails['totalDocumentValue'] += Library.valueDouble(item['DocumentValue']);
                this.pendingForReviewBillDetails['totalBillAmount'] += Library.valueDouble(item['BillAmount']);
                this.pendingForReviewBillDetails['totalDiscountAmt'] += Library.valueDouble(item['DiscountAmt']);
                this.pendingForReviewBillDetails['totalNetPayableAmount'] += Library.valueDouble(item['NetPayableAmount']);
            }
            this.accountBill.TotalAmount = Library.valueInt(this.pendingForReviewBillDetails['totalNetPayableAmount']);
        }
        else {
            this.pendingForReviewBillDetails['totalBillAmount'] = 0;
            this.pendingForReviewBillDetails['totalVatAmt'] = 0;
            this.pendingForReviewBillDetails['totalAITAmt'] = 0;
            for (let item of this.pendingForReviewBillDetails) {
                this.pendingForReviewBillDetails['totalBillAmount'] += Library.valueDouble(item['BillAmount']);
                this.pendingForReviewBillDetails['totalVatAmt'] += Library.valueDouble(item['VatAmt']);
                this.pendingForReviewBillDetails['totalAITAmt'] += Library.valueDouble(item['AITAmt']);
            }
            this.accountBill.TotalAmount = Library.valueInt(this.pendingForReviewBillDetails['totalBillAmount']);
            this.accountBill.AdvanceVAT = Library.valueInt(this.pendingForReviewBillDetails['totalVatAmt']);
        }
        this.accountBill.TDS = Library.valueInt(Library.valueDouble(this.accountBill.TotalAmount) * (Library.valueDouble(this.TDSDetails[0]['TDSPercent']) / 100));
        this.calculateNetPayable();
        setTimeout(() => { console.log('before save', this.pendingForReviewBillAmountDetails); }, 500);
    }
    calculateNetPayable() {
        this.accountBill.TDS = Math.ceil(Library.valueDouble(this.pendingForReviewBillAmountDetails[0].TotalBillAmount) * (Library.valueDouble(this.TDSDetails[0]['TDSPercent']) / 100));
        console.log(this.accountBill.TDS);
        this.accountBill.NetPayable = Math.floor(Library.valueDouble(this.pendingForReviewBillAmountDetails[0].TotalBillAmount)
            - Library.valueDouble(this.pendingForReviewBillAmountDetails[0].AdvancePaid)
            + Library.valueDouble(this.pendingForReviewBillAmountDetails[0].CarryingCharge)
            + Library.valueDouble(this.pendingForReviewBillAmountDetails[0].LoadingCharge)
            + Library.valueDouble(this.pendingForReviewBillAmountDetails[0].OtherCharge)
            - Library.valueDouble(this.accountBill.TDS)
            + Library.valueDouble(this.accountBill.AdvanceVAT)
            - Library.valueDouble(this.accountBill.OtherDeduction)
            + Library.valueDouble(this.accountBill.OtherAddition));
    }
    calculateTDS(TDSPercent) {
        this.accountBill.TDS = Math.ceil(Library.valueDouble(this.accountBill.TotalAmount) * (Library.valueDouble(TDSPercent) / 100));
        this.calculateNetPayable();
    }
    saveBillPayable() {
        AlertMessage.clear();
        // this.billService.saveInventoryBillReview(this.selectedPendingForReviewBill.BillID, this.accountBill.TotalAmount, this.pendingForReviewBillAmountDetails[0].AdvancePaid, this.accountBill.TDS, this.accountBill.AdvanceVAT, this.accountBill.OtherAddition, this.accountBill.OtherDeduction, this.accountBill.NetPayable , this.accountBill.Remarks, this.accountBill.ChallanBillNo, this.accountBill.ChallanBillDate, this.user['employeeid'])
        this.billService.saveInventoryBillReview(this.selectedPendingForReviewBill.BillID, this.pendingForReviewBillAmountDetails[0].TotalBillAmount, this.pendingForReviewBillAmountDetails[0].AdvancePaid, this.accountBill.TDS, this.accountBill.AdvanceVAT, this.accountBill.OtherAddition, this.accountBill.OtherDeduction, this.accountBill.NetPayable, this.accountBill.Remarks, this.accountBill.ChallanBillNo, this.accountBill.ChallanBillDate, this.user['employeeid'])
            .subscribe(response => this.setSaveSuccess("Successfully saved supplier payable bill", 0), error => AlertMessage.setErrorMessage(error));
    }
    saveSupplierTDS() {
        AlertMessage.clear();
        this.supplierService.saveSupplierTDS(this.selectedPendingForReviewBill.SupplierID, this.TDSDetails[0]['BillGroupName'], this.TDSDetails[0]['TDSPercent'])
            .subscribe(response => this.setSaveSuccess("Successfully saved supplier TDS", 1), error => AlertMessage.setErrorMessage(error));
    }
    setSaveSuccess(message, status) {
        AlertMessage.setSuccessMessage(message);
        setTimeout(() => {
            AlertMessage.clear();
            // this.getPendingForReviewBillDetails(this.selectedPendingForReviewBill);
            if (status == 0) {
                this.getApprovedBillDetails(this.selectedPendingForReviewBill.BillID);
                this.pendingForReviewBillDetails = [];
            }
            else if (status == 1)
                this.getBillDetailsForReview(this.selectedPendingForReviewBill.BillID, this.serviceBills);
            // setTimeout(() => { console.log('after save', this.pendingForReviewBillAmountDetails); }, 500);
        }, 1000);
    }
    getApprovedBillDetails(billid) {
        this.selectedReviewedBill = null;
        this.billService.getReviewedBillDetails(billid)
            .subscribe(data => this.setApprovedBillDetails(data), error => AlertMessage.setErrorMessage(error));
    }
    setApprovedBillDetails(data) {
        this.selectedReviewedBill = (data);
    }
    // Journal Voucher
    createJournalVoucherPanel(billid) {
        this.IsCreateJournalVoucher = true;
        this.selectedBillforJV = billid;
        console.log(this.IsCreateJournalVoucher, this.selectedBillforJV);
    }
    createJournalVoucher() {
        AlertMessage.clear();
        if (Library.isNullOrEmpty(this.selectedBillforJV)) {
            this.IsCreateJournalVoucher = false;
            return;
        }
        this.billService.createJournalVoucher(this.selectedBillforJV, this.user.employeeid)
            .subscribe(response => this.loadJournalVoucher(response), error => AlertMessage.setErrorMessage(error));
    }
    loadJournalVoucher(voucherCode) {
        AlertMessage.clear();
        this.JournalVoucherDetails = [];
        this.isJVDetails = false;
        this.IsCreateJournalVoucher = false;
        console.log(voucherCode);
        if (Library.isNullOrEmpty(voucherCode)) {
            AlertMessage.Warning = "VoucherID is empty";
            return;
        }
        this.billService.getJournalVoucherReport(voucherCode)
            .subscribe(data => this.setJournalVoucher(data), error => AlertMessage.setErrorMessage(error));
    }
    setJournalVoucher(data) {
        AlertMessage.clear();
        this.JournalVoucherDetails = data;
        this.isJVDetails = true;
        setTimeout("calculateTableTotal('tblVoucherDetails')", 100);
        setTimeout("calculateTableTotal('tblGRNTransaction')", 100);
        setTimeout("calculateTableTotal('tblBILLTransaction')", 100);
        setTimeout("calculateTableTotal('tblVATTransaction')", 100);
        if (Library.getLength(this.JournalVoucherDetails['BillTransaction']) == 0)
            return;
        this.JournalVoucherDetails['VoucherMaster']['Amount'] = 0;
        this.JournalVoucherDetails['BillTransaction'].forEach(item => {
            this.JournalVoucherDetails['VoucherMaster']['Amount'] += Library.valueInt(item['Credit']);
        });
    }
    //////////////////////// ACCOUNTS MANAGER  /////////////////////
    getDatePickerValuesAM(e, status) {
        console.log(e);
        if (status == 1)
            this.fromDateAM = e;
        else if (status == 2)
            this.toDateAM = e;
        if (Library.isNullOrEmpty(this.fromDateAM) || Library.isNullOrEmpty(this.toDateAM))
            return;
        if (status == 2) {
            if (this.selectedTabCode == "PR")
                this.loadPendingForReviewBillsAM();
        }
    }
    setFilterSupplier(filterSupplierID) {
        this.filterSupplierCode = filterSupplierID;
        this.filterData();
    }
    setFilterText(filterText) {
        this.filterText = filterText;
        this.filterData();
    }
    filterData() {
        if (this.selectedTabCode == "PR") {
            this.PendingReviewBillsAM = JSON.parse(JSON.stringify(this.PendingReviewBillsTempAM));
            if (Library.isNullOrZero(this.filterText) && this.filterSupplierCode == '0')
                return;
            else if (Library.isNullOrZero(this.filterText) && this.filterSupplierCode != '0')
                this.PendingReviewBillsAM = this.PendingReviewBillsAM.filter(r => r.SupplierCode == this.filterSupplierCode);
            else if (!Library.isNullOrZero(this.filterText) && this.filterSupplierCode == '0')
                this.PendingReviewBillsAM = this.PendingReviewBillsAM.filter(r => r.BillGroup == this.filterText);
            else
                this.PendingReviewBillsAM = this.PendingReviewBillsAM.filter(r => ((r.BillGroup == this.filterText) && (r.SupplierID == this.filterSupplierCode)));
        }
        else if (this.selectedTabCode == "PV") {
            this.accountsVerificationPendingBills = JSON.parse(JSON.stringify(this.accountsVerificationPendingBillsTemp));
            if (Library.isNullOrZero(this.filterText) && this.filterSupplierCode == '0')
                return;
            else if (Library.isNullOrZero(this.filterText) && this.filterSupplierCode != '0')
                this.accountsVerificationPendingBills = this.accountsVerificationPendingBills.filter(r => r.SupplierCode == this.filterSupplierCode);
            else if (!Library.isNullOrZero(this.filterText) && this.filterSupplierCode == '0')
                this.accountsVerificationPendingBills = this.accountsVerificationPendingBills.filter(r => r.BillGroup == this.filterText);
            else
                this.accountsVerificationPendingBills = this.accountsVerificationPendingBills.filter(r => ((r.BillGroup == this.filterText) && (r.SupplierCode == this.filterSupplierCode)));
        }
        else if (this.selectedTabCode == "VB") {
            this.accountsVerifiedBills = JSON.parse(JSON.stringify(this.accountsVerifiedBillsTemp));
            if (Library.isNullOrZero(this.filterText) && this.filterSupplierCode == '0')
                return;
            else if (Library.isNullOrZero(this.filterText) && this.filterSupplierCode != '0')
                this.accountsVerifiedBills = this.accountsVerifiedBills.filter(r => r.SupplierCode == this.filterSupplierCode);
            else if (!Library.isNullOrZero(this.filterText) && this.filterSupplierCode == '0')
                this.accountsVerifiedBills = this.accountsVerifiedBills.filter(r => r.BillGroup == this.filterText);
            else
                this.accountsVerifiedBills = this.accountsVerifiedBills.filter(r => ((r.BillGroup == this.filterText) && (r.SupplierCode == this.filterSupplierCode)));
        }
    }
    loadPendingForReviewBillsAM() {
        AlertMessage.clear();
        this.PendingReviewBillsAM = [];
        this.billService.getReceivedBills(this.filterSupplierCode, this.fromDateAM, this.toDateAM)
            .subscribe(data => this.setPendingForReviewBillsAM(data), error => AlertMessage.setErrorMessage(error));
    }
    setPendingForReviewBillsAM(data) {
        this.PendingReviewBillsTempAM = JSON.parse(JSON.stringify(data));
        Common.AgeCalculation(this.PendingReviewBillsTempAM, 'BillAge', 'BillDate');
        this.PendingReviewBillsAM = JSON.parse(JSON.stringify(this.PendingReviewBillsTempAM));
        this.filterData();
    }
    loadAccountsVerificationPendingBills() {
        AlertMessage.clear();
        this.accountVerificationSelectedTab = 1;
        this.accountsVerificationPendingBills = [];
        this.selectedAccountApprovalBill = null;
        this.billService.getApprovedBills(0)
            .subscribe(data => this.setAccountsVerificationpendingBills(data), error => AlertMessage.setErrorMessage(error));
    }
    setAccountsVerificationpendingBills(data) {
        this.accountsVerificationPendingBills = JSON.parse(JSON.stringify(data));
        this.accountsVerificationPendingBillsTemp = JSON.parse(JSON.stringify(data));
        this.filterData();
    }
    loadAccountsVerifiedBills() {
        AlertMessage.clear();
        this.accountVerificationSelectedTab = 2;
        this.accountsVerifiedBills = [];
        this.selectedAccountApprovalBill = null;
        this.billService.getApprovedBills(1)
            .subscribe(data => this.setAccountsVerifiedBills(data), error => AlertMessage.setErrorMessage(error));
    }
    setAccountsVerifiedBills(data) {
        this.accountsVerifiedBills = JSON.parse(JSON.stringify(data));
        this.accountsVerifiedBillsTemp = JSON.parse(JSON.stringify(data));
        this.filterData();
    }
    getAccountVerificationPendingBillDetails(item) {
        AlertMessage.clear();
        this.isRequestForCorrection = false;
        this.selectedAccountApprovalBill = null;
        this.billService.getReviewedBillDetails(item.BillCode)
            .subscribe(data => this.selectedAccountApprovalBill = Config.log(data), error => AlertMessage.setErrorMessage(error));
    }
    VerifyAccountBill() {
        AlertMessage.clear();
        if (Library.isNullOrEmptyInput(this.selectedAccountApprovalBill)) {
            AlertMessage.Warning = "This bill can not be verified";
            return;
        }
        var IsSCMVerify = 1;
        this.billService.verifyAccountPendingBills(this.selectedAccountApprovalBill[0].BillID, this.user['employeeid'], IsSCMVerify)
            .subscribe(response => this.setVerificationSuccess(response), error => AlertMessage.setErrorMessage(error));
    }
    setVerificationSuccess(response) {
        AlertMessage.setApproveSuccess();
        setTimeout(() => {
            AlertMessage.clear();
            this.loadAccountsVerificationPendingBills();
            // this.loadJournalVoucher(response.VoucherID);
            this.setReferenceModule('', response.VoucherID);
        }, 1000);
    }
    rollbackVerifiedBill(item) {
        this.billService.rollBackBillVerify(item.BillCode, this.user.employeeid)
            .subscribe(response => this.setRollbackSuccess(), error => AlertMessage.setErrorMessage(error));
    }
    setRollbackSuccess() {
        AlertMessage.setDeleteSuccess("Rollback successful.");
        setTimeout(() => {
            AlertMessage.clear();
            this.loadAccountsVerifiedBills();
        }, 1000);
    }
    ///////////////////////////  Management  ////////////////////////////
    loadManagementApprovalPendingBills() {
        this.managementApprovalSelectedTab = 1;
        this.managementApprovalPendingBills = [];
        this.selectedBillForManagementApproval = null;
        this.billService.getApprovedBills(1)
            .subscribe(data => this.setManagementApprovalPendingBills(data), error => AlertMessage.setErrorMessage(error));
    }
    setManagementApprovalPendingBills(data) {
        this.managementApprovalPendingBills = data;
        for (let item of this.managementApprovalPendingBills) {
            item['Verify'] = false;
        }
    }
    selectAllManagementApprovalPendingBills() {
        for (let item of this.managementApprovalPendingBills) {
            item['Verify'] = !item['Verify'];
        }
    }
    ApproveAccountBills() {
        var BillIDs = "";
        for (let item of this.managementApprovalPendingBills) {
            if (item['Verify'])
                BillIDs += item['BillCode'] + ',';
        }
        this.billService.approveAccountPendingBills(BillIDs, this.user['employeeid'])
            .subscribe(response => this.setApprovalSuccess(), error => AlertMessage.setErrorMessage(error));
    }
    setApprovalSuccess() {
        AlertMessage.setApproveSuccess();
        setTimeout(() => {
            AlertMessage.clear();
            this.loadManagementApprovalPendingBills();
        }, 1000);
    }
    loadManagementApprovedBills() {
        this.managementApprovalSelectedTab = 2;
        this.managementApprovedBills = [];
        this.selectedBillForManagementApproval = null;
        this.billService.getApprovedBills(1)
            .subscribe(data => this.setManagementApprovedBills(data), error => AlertMessage.setErrorMessage(error));
    }
    setManagementApprovedBills(data) {
        this.managementApprovedBills = data;
    }
    // REQUEST for correction
    loadRequestForCorrectionPanel() {
        AlertMessage.clear();
        this.isRequestForCorrection = true;
        this.requestForCorrectionEntry = {
            ID: 0,
            Code: "",
            Data: [],
            EmployeeCode: "",
            Remarks: "",
        };
        if (this.selectedTabCode == 'PR') {
            if (!Library.isNullOrEmptyInput(this.selectedPendingForReviewBill.BillID))
                this.requestForCorrectionEntry.Code = this.selectedPendingForReviewBill.BillID;
            else if (!Library.isNullOrEmptyInput(this.selectedPendingForReviewBill.BillCode))
                this.requestForCorrectionEntry.Code = this.selectedPendingForReviewBill.BillCode;
        }
        else if (this.selectedTabCode == 'PV') {
            this.requestForCorrectionEntry.Code = this.selectedAccountApprovalBill[0].BillID;
        }
        setTimeout("scrollAt('', 0)", 500);
    }
    RequestForCorrection() {
        if (Library.isNullOrEmpty(this.requestForCorrectionEntry.Remarks)) {
            AlertMessage.Warning = "Please provide reason";
            return;
        }
        this.requestForCorrectionEntry.EmployeeCode = this.user.employeeid;
        this.billService.requestForCorrectionBill(this.requestForCorrectionEntry.Code, this.requestForCorrectionEntry.EmployeeCode, this.requestForCorrectionEntry.Remarks)
            .subscribe(response => this.setRequestForCorrectionSuccess(), error => AlertMessage.setErrorMessage(error));
    }
    setRequestForCorrectionSuccess() {
        AlertMessage.setSuccessMessage("Request Successful.");
        this.isRequestForCorrection = false;
        setTimeout(() => {
            AlertMessage.clear();
            this.requestForCorrectionEntry = {
                ID: 0,
                Code: "",
                Data: [],
                EmployeeCode: "",
                Remarks: "",
            };
            this.selectedPendingForReviewBill = null;
            this.selectedAccountApprovalBill = null;
            if (this.selectedTabCode == 'PR')
                this.loadPendingForReviewBillsAM();
            else if (this.selectedTabCode == 'PV')
                this.loadAccountsVerificationPendingBills();
        }, 500);
    }
    // sort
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
    clear() {
        this.pendingForReviewBillDetails = [];
        this.pendingForReviewBills = [];
        this.pendingForReviewBillsFilter = [];
        this.accountsReviewedBills = [];
        this.accountsReviewedBillsFilter = [];
    }
};
BillReview = __decorate([
    Component({
        templateUrl: 'BillReview.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, BillService, SupplierService])
], BillReview);
export { BillReview };
//# sourceMappingURL=BillReview.js.map