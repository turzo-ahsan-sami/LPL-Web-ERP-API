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
import { AuthorizedUser } from "../../../library/AuthorizedUser";
import { Common } from "../../../library/common";
//Service
import { UserService } from '../../../services/user.service';
import { BillService } from "../../../services/bill.service";
import { InventoryService } from "../../../services/inventory.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let AccountBillReceive = class AccountBillReceive {
    constructor(authGuard, billService, inventoryService, userService) {
        this.authGuard = authGuard;
        this.billService = billService;
        this.inventoryService = inventoryService;
        this.userService = userService;
        this.printDate = moment().format('L');
        this.todayDate = moment().format('L');
        this.dateFrom = moment().startOf('year').format(Common.SQLDateFormat);
        this.dateTo = moment().format(Common.SQLDateFormat);
        this.BillSuppliers = [];
        this.BillPendingSuppliers = [];
        this.BillPendingList = [];
        this.BillReceivedTodayList = [];
        this.BillReceivedList = [];
        this.BillAutoSettlesList = [];
        this.BillSettledList = [];
        this.SupplierPendingBills = [];
        this.pendingBillAmount = 0;
        this.advanceBillAmount = 0;
        this.totalBillAmount = 0;
        this.totalDueAmount = 0;
        this.totalPaidAmount = 0;
        this.selectedSupplierCode = "0";
        this.selectedTABCode = "PB";
        ///////////////////////////////////////////////////////////
        this.isPendingRightPanel = false;
        this.isReceivedTodayRightPanel = false;
        this.isReceivedRightPanel = false;
        this.PendingBillDetails = [];
        this.ReceivedBillDetails = [];
        this.AccountsRemarks = "";
        this.SettlementRemarks = "";
        this.BillPaidDetails = [];
        this.totalBillQty = 0;
        this.totalRate = 0;
        this.totalVatAmt = 0;
        this.totalAITAmt = 0;
        this.DocumentValue = 0;
        this.BillAmount = 0;
        this.NetPayableAmount = 0;
        this.BillGroup = "";
        this.BillDate = "";
        this.pendingBillAge = 0;
        this.reveivedBillAge = 0;
        this.reveivedTodayBillAge = 0;
        this.settledBillAge = 0;
        this.paymentType = 2; // 1 = Partial, 2 = Full
        this.paymentMethod = 1; // 1 = Cash, 2 = Cheque 
        this.paymentBillAmount = 0;
        this.paymentBankName = "";
        this.paymentBranchName = "";
        this.paymentChequeNo = "";
        this.paymentRemarks = "";
        this.totalDue = 0;
        this.dueBill = 0;
        this.toggleBtn = false;
        this.selectedMainTab = 0;
        this.selectedTab = 0;
        this.btnPayment = 1;
        this.isSupplyChainEmployee = false;
        this.supplyChainActive = "";
        this.isServiceBills = 0;
        this.hasPendingData = 0;
        this.hasReceivedData = 0;
        this.isSettledBill = false;
        this.isSettledPayment = false;
        this.ProfileSupplier = null;
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.isSupplyChainEmployee = AuthorizedUser.isSupplyChainEmployee(this.user) || false;
        this.clear();
        this.advanceBillAmount = 0;
        this.pendingBillAmount = 0;
        this.totalBillAmount = 0;
        this.totalDueAmount = 0;
        this.totalPaidAmount = 0;
        this.isPendingRightPanel = false;
        this.isReceivedTodayRightPanel = false;
        this.isReceivedRightPanel = false;
        this.loadBillPending();
        this.loadBillSupplier(0);
        this.loadBillSupplier(1);
        setTimeout("initJS()", 100);
    }
    getDatePickerValues(e, status) {
        if (status == 1)
            this.dateFrom = e;
        else if (status == 2)
            this.dateTo = e;
        if (Library.isNullOrEmpty(this.dateFrom) || Library.isNullOrEmpty(this.dateTo))
            return;
    }
    loadBillSupplier(IsPendingBill) {
        if (IsPendingBill == 1) {
            this.billService.getBillSuppliers(1)
                .subscribe(data => this.BillPendingSuppliers = (data), error => AlertMessage.setErrorMessage(error));
        }
        else {
            this.billService.getBillSuppliers(0)
                .subscribe(data => this.BillSuppliers = (data), error => AlertMessage.setErrorMessage(error));
        }
    }
    setBillReport(SupplierCode = '') {
        this.selectedSupplierCode = SupplierCode;
        if (this.selectedTABCode == 'PB')
            this.loadBillPending();
        else if (this.selectedTABCode == 'RT')
            this.loadBillReceivedToday();
        else if (this.selectedTABCode == 'BR')
            this.loadBillReceived();
        else if (this.selectedTABCode == 'ASB')
            this.loadAutoSettledBills();
        else if (this.selectedTABCode == 'SB')
            this.loadBillSettled();
        else
            this.loadBillPending();
    }
    loadBillPending() {
        this.selectedTABCode = "PB";
        this.BillPendingList = [];
        this.clear();
        this.isPendingRightPanel = this.isReceivedRightPanel = false;
        if (this.checkSupplierCode())
            return;
        this.billService.getPendingBillList(this.selectedSupplierCode)
            .subscribe(data => this.setBillPending(data), error => AlertMessage.setErrorMessage(error));
    }
    setBillPending(data) {
        this.BillPendingList = data;
        this.advanceBillAmount = Common.calculateTotal(this.BillPendingList, 'AdvancePaid');
        this.pendingBillAmount = Common.calculateTotal(this.BillPendingList, 'TotalBillAmount');
        Common.AgeCalculation(this.BillPendingList, 'BillAge', 'BillDate');
    }
    loadBillReceivedToday() {
        this.selectedTABCode = "RT";
        if (this.checkSupplierCode())
            return;
        this.isPendingRightPanel = this.isReceivedRightPanel = false;
        this.BillReceivedTodayList = [];
        this.todayDate = Library.getDatePart(moment().format('L'));
        this.billService.getReceivedBillList(this.selectedSupplierCode, this.todayDate, this.todayDate)
            .subscribe(data => this.setBillReceivedToday(data), error => AlertMessage.setErrorMessage(error));
    }
    setBillReceivedToday(data) {
        this.BillReceivedTodayList = data;
        this.totalBillAmount = Common.calculateTotal(this.BillReceivedTodayList, 'TotalBillAmount');
        this.totalDueAmount = Common.calculateTotal(this.BillReceivedTodayList, 'TotalDue');
        this.totalPaidAmount = Common.calculateTotal(this.BillReceivedTodayList, 'TotalPaid');
        Common.AgeCalculation(this.BillReceivedTodayList, 'BillAge', 'AccountsReceiveDate');
    }
    loadBillReceived() {
        this.selectedTABCode = "BR";
        this.isPendingRightPanel = this.isReceivedRightPanel = false;
        this.BillReceivedList = [];
        this.clear();
        if (this.checkSupplierCode())
            return;
        this.billService.getReceivedBillList(this.selectedSupplierCode, this.dateFrom, this.dateTo)
            .subscribe(data => this.setBillReceived(data), error => AlertMessage.setErrorMessage(error));
    }
    setBillReceived(data) {
        this.BillReceivedList = data.filter(q => (q.TotalDue != 0) || (q.TotalBillAmount != q.TotalPaid));
        this.totalBillAmount = Common.calculateTotal(this.BillReceivedList, 'TotalBillAmount');
        this.totalDueAmount = Common.calculateTotal(this.BillReceivedList, 'TotalDue');
        this.totalPaidAmount = Common.calculateTotal(this.BillReceivedList, 'TotalPaid');
        Common.AgeCalculation(this.BillReceivedList, 'BillAge', 'AccountsReceiveDate');
    }
    loadAutoSettledBills() {
        this.selectedTABCode = "ASB";
        if (this.checkSupplierCode())
            return;
        this.isPendingRightPanel = this.isReceivedRightPanel = false;
        this.BillAutoSettlesList = [];
        this.clear();
        this.billService.getReceivedBillList(this.selectedSupplierCode, this.dateFrom, this.dateTo)
            .subscribe(data => this.setAutoSettledBills(data), error => AlertMessage.setErrorMessage(error));
    }
    setAutoSettledBills(data) {
        this.BillAutoSettlesList = data.filter(q => (q.TotalDue == 0) || (q.TotalBillAmount == q.TotalPaid));
        this.totalBillAmount = Common.calculateTotal(this.BillAutoSettlesList, 'TotalBillAmount');
        this.totalDueAmount = Common.calculateTotal(this.BillAutoSettlesList, 'TotalDue');
        this.totalPaidAmount = Common.calculateTotal(this.BillAutoSettlesList, 'TotalPaid');
        Common.AgeCalculation(this.BillAutoSettlesList, 'BillAge', 'AccountsReceiveDate');
    }
    loadBillSettled() {
        this.selectedTABCode = "SB";
        if (this.checkSupplierCode())
            return;
        this.isPendingRightPanel = this.isReceivedRightPanel = false;
        this.BillSettledList = [];
        this.clear();
        this.billService.getSettledBillList(this.selectedSupplierCode, this.dateFrom, this.dateTo)
            .subscribe(data => this.setBillSettled(data), error => AlertMessage.setErrorMessage(error));
    }
    setBillSettled(data) {
        this.BillSettledList = data;
        this.totalBillAmount = Common.calculateTotal(this.BillSettledList, 'TotalBillAmount');
        this.totalDueAmount = Common.calculateTotal(this.BillSettledList, 'TotalDue');
        this.totalPaidAmount = Common.calculateTotal(this.BillSettledList, 'TotalPaid');
        Common.AgeCalculation(this.BillSettledList, 'BillAge', 'AccountsReceiveDate');
    }
    loadSupplierPendingBills() {
        this.SupplierPendingBills = [];
        this.clear();
        this.inventoryService.loadSupplierPendingBills(this.dateFrom, this.dateTo)
            .subscribe(data => this.setSupplierPendingBills(data), error => AlertMessage.setErrorMessage(error));
    }
    setSupplierPendingBills(data) {
        this.SupplierPendingBills = data;
        for (let item of this.SupplierPendingBills) {
            item.IsOpen = false;
            Common.AgeCalculation(item.BillDetails, 'BillAge', 'BillDate');
            item['totalamt'] = Common.calculateTotal(item.BillDetails, 'TotalBillAmount');
            item['totalpaid'] = Common.calculateTotal(item.BillDetails, 'TotalPaid');
            item['totaldue'] = Common.calculateTotal(item.BillDetails, 'TotalDue');
            this.SupplierPendingBills['TotalBillAmount'] = Common.calculateTotal(this.SupplierPendingBills, 'TotalBillAmount');
            this.SupplierPendingBills['TotalPaid'] = Common.calculateTotal(this.SupplierPendingBills, 'TotalPaid');
            this.SupplierPendingBills['TotalDue'] = Common.calculateTotal(this.SupplierPendingBills, 'TotalDue');
        }
    }
    setView() {
        for (let item of this.SupplierPendingBills) {
            item.IsOpen = !item.IsOpen;
        }
    }
    showBillDetails(index) {
        this.SupplierPendingBills[index].IsOpen = !this.SupplierPendingBills[index].IsOpen;
    }
    sortPendingBillList(fieldName) {
        this.BillPendingList = Library.sortArray(this.BillPendingList, fieldName);
    }
    sortReceivedTodayBillList(fieldName) {
        this.BillReceivedTodayList = Library.sortArray(this.BillReceivedTodayList, fieldName);
    }
    sortReceivedBillList(fieldName) {
        this.BillReceivedList = Library.sortArray(this.BillReceivedList, fieldName);
    }
    sortAutoSettledBillList(fieldName) {
        this.BillAutoSettlesList = Library.sortArray(this.BillAutoSettlesList, fieldName);
    }
    sortSettledBillList(fieldName) {
        this.BillSettledList = Library.sortArray(this.BillSettledList, fieldName);
    }
    sortSupplierPendingBillList(fieldName) {
        this.SupplierPendingBills = Library.sortArray(this.SupplierPendingBills, fieldName);
    }
    // ==============================================================================================
    clear() {
        this.BillPendingList = [];
        this.BillReceivedList = [];
        this.BillReceivedTodayList = [];
        this.BillSettledList = [];
        this.BillAutoSettlesList = [];
        this.SupplierPendingBills = [];
    }
    // ================================================================
    loadIssueDetails(billmaster, tabNo) {
        this.PendingBillDetails = [];
        this.ReceivedBillDetails = [];
        this.totalBillQty = 0;
        this.totalRate = 0;
        this.totalBillAmount = 0;
        this.totalVatAmt = 0;
        this.totalAITAmt = 0;
        this.DocumentValue = 0;
        this.BillAmount = 0;
        this.NetPayableAmount = 0;
        this.dueBill = 0;
        this.billID = billmaster.BillID;
        this.BillGroup = billmaster['BillGroup'];
        if (billmaster.BillGroup == "Service") {
            this.isServiceBills = 1;
        }
        else {
            this.isServiceBills = 0;
        }
        this.selectedTab = 0;
        this.toggleBtn = false;
        if (tabNo == 1) {
            this.isPendingRightPanel = true;
            this.isReceivedRightPanel = false;
            this.getPendingBillDetails();
        }
        else if (tabNo == 2) {
            this.isPendingRightPanel = false;
            this.isReceivedRightPanel = true;
            this.inventoryService.paymentType().subscribe(data => this.paymenttypes = data);
            this.inventoryService.getBanks().subscribe(data => this.banks = data);
            this.getReceivedBillDetails();
        }
    }
    getPendingBillDetails() {
        this.billService.getAccountBillDetails(this.billID, this.isServiceBills)
            .subscribe(data => this.setPendingBillDetails(data), error => AlertMessage.setErrorMessage(error));
    }
    setPendingBillDetails(data) {
        this.PendingBillDetails = data;
        if (this.isServiceBills == 0) {
            for (var x = 0; x < this.PendingBillDetails.length; x++) {
                this.totalBillQty += this.PendingBillDetails[x]['BillQty'];
                this.totalRate += this.PendingBillDetails[x]['Rate'];
                this.totalBillAmount += this.PendingBillDetails[x]['BillAmount'];
                this.totalVatAmt += this.PendingBillDetails[x]['VatAmt'];
                this.totalAITAmt += this.PendingBillDetails[x]['AITAmt'];
            }
        }
        else if (this.isServiceBills == 1) {
            for (var x = 0; x < this.PendingBillDetails.length; x++) {
                this.DocumentValue += this.PendingBillDetails[x]['DocumentValue'];
                this.totalBillAmount += this.PendingBillDetails[x]['BillAmount'];
                this.NetPayableAmount += this.PendingBillDetails[x]['NetPayableAmount'];
            }
        }
        this.paymentBillAmount = this.totalBillAmount;
    }
    getReceivedBillDetails() {
        this.billService.getAccountBillDetails(this.billID, this.isServiceBills)
            .subscribe(data => this.setReceivedBillDetails(data), error => AlertMessage.setErrorMessage(error));
    }
    setReceivedBillDetails(data) {
        this.ReceivedBillDetails = data;
        if (this.isServiceBills == 0) {
            for (var x = 0; x < this.ReceivedBillDetails.length; x++) {
                this.totalBillQty += this.ReceivedBillDetails[x]['BillQty'];
                this.totalRate += this.ReceivedBillDetails[x]['Rate'];
                this.totalBillAmount += this.ReceivedBillDetails[x]['BillAmount'];
                this.totalVatAmt += this.ReceivedBillDetails[x]['VatAmt'];
                this.totalAITAmt += this.ReceivedBillDetails[x]['AITAmt'];
            }
        }
        else if (this.isServiceBills == 1) {
            for (var x = 0; x < this.ReceivedBillDetails.length; x++) {
                this.DocumentValue += this.ReceivedBillDetails[x]['DocumentValue'];
                this.totalBillAmount += this.ReceivedBillDetails[x]['BillAmount'];
                this.NetPayableAmount += this.ReceivedBillDetails[x]['NetPayableAmount'];
            }
        }
        this.paymentBillAmount = this.totalBillAmount;
        this.dueBill = Library.valueDouble(this.totalBillAmount) - Library.valueDouble(this.totalPaidAmount);
    }
    receivePendingBills() {
        this.billService.receiveAccountBill(this.billID, this.user['employeeid'], this.AccountsRemarks)
            .subscribe(response => this.saveReceivedPendingBills(response), error => AlertMessage.setErrorMessage(error));
    }
    saveReceivedPendingBills(response) {
        AlertMessage.setSuccessMessage(response);
        this.AccountsRemarks = "";
        setTimeout(() => {
            AlertMessage.clear();
            this.loadBillReceivedToday();
        }, 2000);
    }
    settleBill() {
        this.billService.settleAccountBill(this.billID, this.user['employeeid'], this.SettlementRemarks)
            .subscribe(response => this.settleBillSuccess(response), error => AlertMessage.setErrorMessage(error));
    }
    settleBillSuccess(response) {
        AlertMessage.setSuccessMessage(response);
        setTimeout(() => {
            this.BillReceivedList.splice(this.BillReceivedList.findIndex(r => r.BillID == this.billID), 1);
            AlertMessage.clear();
            this.isReceivedRightPanel = false;
            //this.loadBillSettled(); 
        }, 200);
    }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
    IsNewData(ApprovedOn) {
        return Library.isNewData(ApprovedOn);
    }
    checkSupplierCode() {
        AlertMessage.clear();
        if (Library.isNullOrEmpty(this.selectedSupplierCode)) {
            AlertMessage.Warning = "Please select a supplier";
            return true;
        }
        else
            return false;
    }
};
AccountBillReceive = __decorate([
    Component({
        templateUrl: 'AccountBillReceive.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, BillService, InventoryService, UserService])
], AccountBillReceive);
export { AccountBillReceive };
//# sourceMappingURL=AccountBillReceive.js.map