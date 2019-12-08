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
import { ProductionPlanningService } from "../../../services/productionPlanning.service";
import { ProductService } from '../../../services/product.service';
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let ProductionSchedule = class ProductionSchedule {
    constructor(authGuard, planningService, userService, productService) {
        this.authGuard = authGuard;
        this.planningService = planningService;
        this.userService = userService;
        this.productService = productService;
        this.hasEditAuth = false;
        this.ScheduleID = "";
        this.ScheduleCode = "";
        this.ScheduleMonth = "";
        this.ScheduleStartDate = "";
        this.ScheduleEndDate = "";
        this.ScheduleRemarks = "";
        this.productionScheduleDetails = [];
        this.isProductionScheduleList = false;
        this.productionScheduleList = [];
        this.isNewSchedule = false;
        this.currentYear = moment().format('YYYY');
        this.currentMonth = moment().format('MMMM');
        this.scheduleStartDate = moment().format('L');
        this.scheduleEndDate = moment().add(7, 'days').format('L');
        this.newScheduleRemarks = "";
        this.yearNumber = Array(4).fill(0).map((x, i) => i);
        this.years = [];
        this.selectedYear = "";
        this.monthNumber = Array(12).fill(0).map((x, i) => i);
        this.months = moment.monthsShort();
        this.monthNames = [];
        this.selectedMonth = "";
        this.selectedMonthNo = 0;
        this.PSRequiredBatchGeneral = 0;
        this.PSRequiredBatchCepha = 0;
        this.PSRequiredBatchALL = 0;
        this.PSRequiredBatch = 0;
        this.PSTotalBatchQualify = 0;
        this.PSTotalBatch = 0;
        this.PSTotalBatchCreated = 0;
        this.PSTotalBatchPending = 0;
        this.productMaterialDetails = [];
        this.isMaterialDetailsPanel = false;
        this.materialDetails = [];
        this.productTotalMonth1 = 0;
        this.productTotalMonth2 = 0;
        this.productTotalMonth3 = 0;
        this.productTotalMonth4 = 0;
        this.productTotalMonth5 = 0;
        this.productTotalMonth6 = 0;
        this.productbatchQtyMonth1 = 0;
        this.productbatchQtyMonth2 = 0;
        this.productbatchQtyMonth3 = 0;
        this.productbatchQtyMonth4 = 0;
        this.productbatchQtyMonth5 = 0;
        this.productbatchQtyMonth6 = 0;
        this.productMonthBatchTotal = 0;
        this.productMonthGrandTotal1 = 0;
        this.productMonthGrandTotal2 = 0;
        this.isNegativeMaterial = false;
        this.isNoRequisitionMaterial = false;
        this.isLessRequisitionMaterial = false;
        this.isNewRequisition = false;
        this.FilterSection = -1;
        this.FilterValue = "";
        this.todayDate = "";
        this.totalMonths = 0;
        this.twoMonthAgoMonthName = "";
        this.lastMonthName = "";
        this.isProductTab = true;
        this.isMaterialTab = false;
        this.materialTypes = [];
        this.materialCategories = [];
        this.shortageMaterials = [];
        this.AllShortageMaterials = [];
        this.searchByMaterialCode = "";
        this.showFilter = false;
        this.filterCategoryName = "";
        this.filterMaterialType = "";
        this.filterSourceType = 0;
        this.MonthNames = [];
        this.today = moment().format('L');
        this.productionLocation = "";
        this.productPriority = "";
        this.productPriorityList = [];
        this.MPSList = [];
        this.selectedMPS = "";
        this.selectedMPSID = "";
        this.isReportMonth = true;
        this.subReportName = "";
        this.ProfileMaterial = null;
        this.totalRequisitionQuantity = 0;
        this.totalBookingQuantity = 0;
        this.totalQuarantineQuantity = 0;
        this.totalAvailableQty = 0;
        this.TotalRequiredQuantity = 0;
        this.isBatchStatusBottomPanel = false;
        this.isInProgressBatchDetails = false;
        this.inProgressBatchDetails = [];
        this.isBatchCreatedDetails = false;
        this.BatchCreatedDetails = [];
        // Update Production Schedule
        this.selectedProductionSchedule = null;
        // Add Product
        this.isAddProductScreen = false;
        this.ProductList = [];
        this.searchProduct = "";
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        if (this.user['employeeid'] == 'LPL03654' || this.user['employeeid'] == 'LPL00243' || this.user['employeeid'] == 'LPL03791' || this.user['department'] == 'Information Technology')
            this.hasEditAuth = true;
        else
            this.hasEditAuth = false;
        var yearfirstdate = moment().startOf('year');
        for (var x = 1; x <= 12; x++)
            this.monthNames[x] = [
                moment(yearfirstdate).add(x - 1, 'months').format('MMM')
            ];
        for (var x = 0; x < 4; x++) {
            this.years[x] = moment().add(x, 'years').format('YYYY');
        }
        for (var x = 0; x < 6; x++)
            this.MonthNames[x] = moment().add(x, 'month').format();
        this.selectedYear = this.years[0];
        this.selectedMonth = moment().format('MMM');
        this.selectedMPS = "";
        this.loadProductionScheduleList();
        this.getProductionScheduleDetails(0);
    }
    getProductionScheduleList() {
        this.isProductionScheduleList = true;
        this.isNewSchedule = false;
        this.selectedProductionSchedule = null;
        this.planningService.getProductionScheduleList()
            .subscribe(data => this.setProductionScheduleList(data), error => AlertMessage.setErrorMessage(error));
    }
    setProductionScheduleList(data) {
        this.ScheduleCode = data[0]['ScheduleCode'];
        this.productionScheduleList = data;
    }
    loadProductionScheduleList() {
        this.planningService.getProductionScheduleList()
            .subscribe(data => this.saveProductionScheduleList(data), error => AlertMessage.setErrorMessage(error));
    }
    saveProductionScheduleList(data) {
        this.ScheduleCode = data[0]['ScheduleCode'];
        this.ScheduleID = data[0].ID;
        this.ScheduleMonth = this.monthNames[data[0].MonthNo] + ", " + data[0].YearNo;
        this.ScheduleStartDate = data[0].ScheduleStartDate;
        this.ScheduleEndDate = data[0].ScheduleEndDate;
        this.ScheduleRemarks = data[0].Remarks;
        var today = moment().format('MMM');
        if (today == this.monthNames[data[0].MonthNo])
            this.isReportMonth = true;
        else
            this.isReportMonth = false;
    }
    loadProductionScheduleDetails(schedule) {
        this.ScheduleID = schedule.ID;
        this.ScheduleCode = schedule.ScheduleCode;
        this.ScheduleMonth = this.monthNames[schedule.MonthNo] + ", " + schedule.YearNo;
        this.ScheduleStartDate = schedule.ScheduleStartDate;
        this.ScheduleEndDate = schedule.ScheduleEndDate;
        this.ScheduleRemarks = schedule.Remarks;
        var today = moment().format('MMM');
        if (today == this.monthNames[schedule.MonthNo])
            this.isReportMonth = true;
        else
            this.isReportMonth = false;
        this.getProductionScheduleDetails(this.ScheduleID);
    }
    getProductionScheduleDetails(scheduleid) {
        this.isProductionScheduleList = false;
        this.planningService.getProductionScheduleDetails(scheduleid)
            .subscribe(data => this.setProductionScheduleDetails(data), error => AlertMessage.setErrorMessage(error));
    }
    setProductionScheduleDetails(data) {
        this.productionScheduleDetails = data;
        this.PSRequiredBatch = 0;
        this.PSTotalBatchQualify = 0;
        this.PSTotalBatch = 0;
        this.PSTotalBatchCreated = 0;
        this.PSTotalBatchPending = 0;
        for (var x = 0; x < this.productionScheduleDetails.length; x++) {
            this.productionScheduleDetails[x].IsOpen = false;
            this.productionScheduleDetails[x]['TotalBatchPending'] = Library.valueInt(this.productionScheduleDetails[x]['TotalBatch']) - Library.valueInt(this.productionScheduleDetails[x]['TotalBatchCreated']);
            this.PSRequiredBatch += Library.valueInt(this.productionScheduleDetails[x]['RequiredBatch']);
            this.PSTotalBatchQualify += Library.valueInt(this.productionScheduleDetails[x]['TotalBatchQualify']);
            this.PSTotalBatch += Library.valueInt(this.productionScheduleDetails[x]['TotalBatch']);
            this.PSTotalBatchCreated += Library.valueInt(this.productionScheduleDetails[x]['TotalBatchCreated']);
            this.PSTotalBatchPending += Library.valueInt(this.productionScheduleDetails[x]['TotalBatchPending']);
        }
        this.tempproducts = JSON.parse(JSON.stringify(this.productionScheduleDetails));
        this.getTotalBatchForProductionLocation();
        this.getProductPriorityList();
    }
    getTotalBatchForProductionLocation() {
        this.PSRequiredBatchGeneral = 0;
        this.PSRequiredBatchCepha = 0;
        this.PSRequiredBatchALL = 0;
        for (var x = 0; x < this.productionScheduleDetails.length; x++) {
            if (this.productionScheduleDetails[x]['ProductionLocation'] == 'General')
                this.PSRequiredBatchGeneral += Library.valueInt(this.productionScheduleDetails[x]['TotalBatch']);
            else if (this.productionScheduleDetails[x]['ProductionLocation'] == 'Cepha')
                this.PSRequiredBatchCepha += Library.valueInt(this.productionScheduleDetails[x]['TotalBatch']);
        }
        this.PSRequiredBatchALL = Library.valueInt(this.PSRequiredBatchGeneral) + Library.valueInt(this.PSRequiredBatchCepha);
    }
    getTotalBatch(index) {
        if (this.productionScheduleDetails[index].TotalBatch > this.productionScheduleDetails[index].RequiredBatch) {
            this.productionScheduleDetails[index].TotalBatch = this.productionScheduleDetails[index].RequiredBatch;
        }
        this.PSTotalBatch = 0;
        for (var x = 0; x < this.productionScheduleDetails.length; x++) {
            this.PSTotalBatch += Library.valueInt(this.productionScheduleDetails[x]['TotalBatch']);
        }
        this.getTotalBatchForProductionLocation();
    }
    getProductPriorityList() {
        this.productService.getProductPriorityList()
            .subscribe(data => this.setProductPriorityList(data), error => AlertMessage.setErrorMessage(error));
    }
    setProductPriorityList(data) {
        this.productPriorityList = data;
        for (var x = 0; x < this.productPriorityList.length; x++) {
            this.productPriorityList[x]['totalProducts'] = 0;
        }
        for (var x = 0; x < this.productPriorityList.length; x++) {
            for (var y = 0; y < this.productionScheduleDetails.length; y++) {
                if (this.productPriorityList[x]['ProductPriorityCode'] == this.productionScheduleDetails[y]['ProductPriorityCode']) {
                    this.productPriorityList[x]['totalProducts'] += Library.valueInt(this.productionScheduleDetails[y]['TotalBatch']);
                }
            }
        }
    }
    copyReqBatch() {
        this.PSTotalBatch = 0;
        for (var x = 0; x < this.productionScheduleDetails.length; x++) {
            this.productionScheduleDetails[x].TotalBatch = this.productionScheduleDetails[x].RequiredBatch;
            this.PSTotalBatch += Library.valueInt(this.productionScheduleDetails[x]['TotalBatch']);
        }
        this.getTotalBatchForProductionLocation();
    }
    clear(param) {
        if (param == 'totalbatch') {
            this.PSTotalBatch = 0;
            for (var x = 0; x < this.productionScheduleDetails.length; x++) {
                this.productionScheduleDetails[x].TotalBatch = 0;
                this.PSTotalBatch += Library.valueInt(this.productionScheduleDetails[x]['TotalBatch']);
            }
        }
        else if (param == 'priority') {
            for (var x = 0; x < this.productionScheduleDetails.length; x++) {
                this.productionScheduleDetails[x].BatchPriority = '';
            }
        }
        this.getTotalBatchForProductionLocation();
    }
    saveTotalBatch() {
        var log = [];
        for (var x = 0; x < this.productionScheduleDetails.length; x++) {
            if (this.productionScheduleDetails[x].TotalBatch != "" && this.productionScheduleDetails[x].TotalBatch != null) {
                var item = {
                    ProductID: this.productionScheduleDetails[x].ProductID,
                    TotalBatch: this.productionScheduleDetails[x].TotalBatch,
                    BatchPriority: this.productionScheduleDetails[x].BatchPriority,
                    Remarks: this.productionScheduleDetails[x].Remarks
                };
                log.push(item);
            }
        }
        var data = Library.encode(log);
        this.planningService.saveProductScheduleTotalBatch(this.ScheduleID, data, this.user['employeeid'])
            .subscribe(response => this.saveProductScheduleTotalBatch(response), error => AlertMessage.setErrorMessage(error));
    }
    saveProductScheduleTotalBatch(response) {
        AlertMessage.setUpdateSuccess(response);
        setTimeout(() => {
            AlertMessage.clear();
            this.loadProductionScheduleList();
            this.getProductionScheduleDetails(0);
        }, 100);
    }
    NewSchedule() {
        this.isProductionScheduleList = false;
        var today = moment().format('L');
        var startofmonth = moment().startOf('month').format('L');
        var middleofmonth = moment().startOf('month').add(15, 'days').format('L');
        var endofmonth = moment().endOf('month').format('L');
        (today < middleofmonth) ? this.scheduleStartDate = startofmonth : this.scheduleStartDate = middleofmonth;
        (today < middleofmonth) ? this.scheduleEndDate = middleofmonth : this.scheduleEndDate = endofmonth;
        this.isNewSchedule = true;
        this.getMPSList();
        setTimeout("setJQueryDatePicker()", 100);
    }
    changeSelectedMonthYear() {
        this.selectedMonth = moment(this.scheduleStartDate).format('MMM');
        this.selectedYear = moment(this.scheduleStartDate).format('YYYY');
    }
    saveNewSchedule() {
        AlertMessage.clear();
        // this.scheduleStartDate = Library.getDatePart($('#datepicker').val(), 0);
        // this.scheduleEndDate = Library.getDatePart($('#datepicker2').val(), 0);
        // setTimeout("setJQueryDatePicker()", 100);
        for (var x = 0; x < this.months.length; x++) {
            if (this.selectedMonth == this.months[x])
                this.selectedMonthNo = x + 1;
        }
        if (Library.isNullOrEmpty(this.selectedMPSID)) {
            AlertMessage.Warning = "Please Select MPS";
            return;
        }
        else {
            this.planningService.saveProductionScheduleList(this.scheduleStartDate, this.scheduleEndDate, this.selectedMPSID, this.newScheduleRemarks, this.user['employeeid'])
                .subscribe(response => this.saveNewScheduleSuccess(response), error => AlertMessage.setErrorMessage(error));
        }
    }
    saveNewScheduleSuccess(response) {
        AlertMessage.setSuccessMessage(response);
        this.isNewSchedule = false;
        this.isProductionScheduleList = false;
        this.selectedMPS = "";
        this.selectedMPSID = "";
        setTimeout(() => {
            AlertMessage.clear();
            this.loadProductionScheduleList();
            this.getProductionScheduleDetails(0);
        }, 100);
    }
    sortProductionScheduleDetails(filedName) {
        this.productionScheduleDetails = Library.sortArray(this.productionScheduleDetails, filedName);
    }
    showProductWiseScheduleDetails(index) {
        this.productMaterialDetails = [];
        this.materialDetails = [];
        this.ProductName = this.productionScheduleDetails[index]['ProductName'];
        this.ProductID = this.productionScheduleDetails[index]['ProductID'];
        for (let i = 0; i < this.productionScheduleDetails.length; i++) {
            if (i == index)
                continue;
            else
                this.productionScheduleDetails[i].IsOpen = false;
        }
        this.productionScheduleDetails[index].IsOpen = !this.productionScheduleDetails[index].IsOpen;
        if (this.productionScheduleDetails[index].IsOpen) {
            this.planningService.getProductWiseScheduleDetails(this.productionScheduleDetails[index].ProductID)
                .subscribe(data => this.setProductWiseScheduleDetails(data), error => AlertMessage.setErrorMessage(error));
        }
    }
    setProductWiseScheduleDetails(data) {
        this.productMaterialDetails = data;
        for (var x = 0; x < this.productMaterialDetails.length; x++) {
            if (this.productMaterialDetails[x]['TotalBatchQualify'] == 99999)
                this.productMaterialDetails[x]['TotalBatchQualify'] = "";
            this.productMaterialDetails[x]['ActualQuantity'] = Library.valueDouble(this.productMaterialDetails[x]['FreeStockQuantity']) + Library.valueDouble(this.productMaterialDetails[x]['QuarantineQuantity']) - Library.valueDouble(this.productMaterialDetails[x]['BookingQuantity']);
        }
    }
    showMaterialDetails(item, index) {
        this.materialDetails = [];
        for (let i = 0; i < this.productMaterialDetails.length; i++) {
            if (i == index)
                continue;
            else
                this.productMaterialDetails[i].IsSelected = false;
        }
        this.productMaterialDetails[index].IsSelected = !this.productMaterialDetails[index].IsSelected;
        this.MaterialName = item.MaterialName;
        this.MaterialCode = item.MaterialCode;
        this.FreeStock = item.FreeStock;
        this.QuarantineQuantity = item.QuarantineQuantity;
        this.RequisitionQuantity = item.RequisitionQuantity;
        this.BookingQuantity = item.BookingQuantity;
        this.ActualFreeStock = Library.valueDouble(item.FreeStock) + Library.valueDouble(item.QuarantineQuantity) - Library.valueDouble(item.BookingQuantity);
        this.planningService.getMaterialShortageDetails(item.MaterialCode)
            .subscribe(data => this.setMaterialShortageDetails(data), error => AlertMessage.setErrorMessage(error));
    }
    setMaterialShortageDetails(data) {
        this.materialDetails = data;
        for (let x = 0; x < this.materialDetails.length; x++) {
            this.materialDetails[x]['Month1Total'] = 0.0;
            this.materialDetails[x]['Month2Total'] = 0.0;
            this.materialDetails[x]['Month3Total'] = 0.0;
            this.materialDetails[x]['Month4Total'] = 0.0;
            this.materialDetails[x]['Month5Total'] = 0.0;
            this.materialDetails[x]['Month6Total'] = 0.0;
            this.materialDetails[x]['batchTotal'] = 0;
            this.materialDetails[x]['productTotal'] = 0;
        }
        this.productMonthGrandTotal1 = 0;
        this.productMonthBatchTotal = 0;
        for (let x = 0; x < this.materialDetails.length; x++) {
            this.materialDetails[x].Month1Total = Library.valueDouble(Library.valueDouble(this.materialDetails[x].StandardQuantity) * Library.valueDouble(this.materialDetails[x].Month1BatchQuantity));
            this.materialDetails[x].Month2Total = Library.valueDouble(Library.valueDouble(this.materialDetails[x].StandardQuantity) * Library.valueDouble(this.materialDetails[x].Month2BatchQuantity));
            this.materialDetails[x].Month3Total = Library.valueDouble(Library.valueDouble(this.materialDetails[x].StandardQuantity) * Library.valueDouble(this.materialDetails[x].Month3BatchQuantity));
            this.materialDetails[x].Month4Total = Library.valueDouble(Library.valueDouble(this.materialDetails[x].StandardQuantity) * Library.valueDouble(this.materialDetails[x].Month4BatchQuantity));
            this.materialDetails[x].Month5Total = Library.valueDouble(Library.valueDouble(this.materialDetails[x].StandardQuantity) * Library.valueDouble(this.materialDetails[x].Month5BatchQuantity));
            this.materialDetails[x].Month6Total = Library.valueDouble(Library.valueDouble(this.materialDetails[x].StandardQuantity) * Library.valueDouble(this.materialDetails[x].Month6BatchQuantity));
            let tempproductTotal = this.materialDetails[x].Month1Total
                + this.materialDetails[x].Month2Total
                + this.materialDetails[x].Month3Total
                + this.materialDetails[x].Month4Total
                + this.materialDetails[x].Month5Total
                + this.materialDetails[x].Month6Total;
            this.materialDetails[x]['productTotal'] = tempproductTotal;
            this.productMonthGrandTotal1 += tempproductTotal;
            let tempbatchTotal = Library.valueInt(this.materialDetails[x].Month1BatchQuantity)
                + Library.valueInt(this.materialDetails[x].Month2BatchQuantity)
                + Library.valueInt(this.materialDetails[x].Month3BatchQuantity)
                + Library.valueInt(this.materialDetails[x].Month4BatchQuantity)
                + Library.valueInt(this.materialDetails[x].Month5BatchQuantity)
                + Library.valueInt(this.materialDetails[x].Month6BatchQuantity);
            this.materialDetails[x]['batchTotal'] = tempbatchTotal;
            this.productMonthBatchTotal += tempbatchTotal;
        }
        this.productTotalMonth1 = 0;
        this.productTotalMonth2 = 0;
        this.productTotalMonth3 = 0;
        this.productTotalMonth4 = 0;
        this.productTotalMonth5 = 0;
        this.productTotalMonth6 = 0;
        this.productbatchQtyMonth1 = 0;
        this.productbatchQtyMonth2 = 0;
        this.productbatchQtyMonth3 = 0;
        this.productbatchQtyMonth4 = 0;
        this.productbatchQtyMonth5 = 0;
        this.productbatchQtyMonth6 = 0;
        for (let x = 0; x < this.materialDetails.length; x++) {
            this.productTotalMonth1 += this.materialDetails[x].Month1BatchQuantity;
            this.productTotalMonth2 += this.materialDetails[x].Month2BatchQuantity;
            this.productTotalMonth3 += this.materialDetails[x].Month3BatchQuantity;
            this.productTotalMonth4 += this.materialDetails[x].Month4BatchQuantity;
            this.productTotalMonth5 += this.materialDetails[x].Month5BatchQuantity;
            this.productTotalMonth6 += this.materialDetails[x].Month6BatchQuantity;
            this.productbatchQtyMonth1 += this.materialDetails[x].Month1Total;
            this.productbatchQtyMonth2 += this.materialDetails[x].Month2Total;
            this.productbatchQtyMonth3 += this.materialDetails[x].Month3Total;
            this.productbatchQtyMonth4 += this.materialDetails[x].Month4Total;
            this.productbatchQtyMonth5 += this.materialDetails[x].Month5Total;
            this.productbatchQtyMonth6 += this.materialDetails[x].Month6Total;
        }
        this.productMonthGrandTotal2 = this.productbatchQtyMonth1
            + this.productbatchQtyMonth2
            + this.productbatchQtyMonth3
            + this.productbatchQtyMonth4
            + this.productbatchQtyMonth5
            + this.productbatchQtyMonth6;
    }
    getShortQuantity(BatchRequireQuantity, ActualQuantity) {
        return Math.abs(Library.valueDouble(BatchRequireQuantity) - Math.abs(Library.valueDouble(ActualQuantity)));
    }
    //// Production Location
    setProductionLocation(productionLocation) {
        if (this.productionLocation != productionLocation)
            this.productionLocation = productionLocation;
        else if (this.productionLocation == productionLocation)
            this.productionLocation = "";
        this.filterProducts();
    }
    //// Product Category 
    setProductPriority(productPriority) {
        if (this.productPriority != productPriority)
            this.productPriority = productPriority;
        else if (this.productPriority == productPriority)
            this.productPriority = "";
        this.filterProducts();
    }
    filterProducts() {
        this.productionScheduleDetails = JSON.parse(JSON.stringify(this.tempproducts));
        // location wise filter
        if (this.productionLocation != "") {
            if (this.productionLocation == 'General') {
                this.productionScheduleDetails = JSON.parse(JSON.stringify(this.productionScheduleDetails.filter(r => r.ProductionLocation == "General")));
            }
            else if (this.productionLocation == 'Cepha') {
                this.productionScheduleDetails = JSON.parse(JSON.stringify(this.productionScheduleDetails.filter(r => r.ProductionLocation == "Cepha")));
            }
            else if (this.productionLocation == 'New') {
                this.productionScheduleDetails = JSON.parse(JSON.stringify(this.productionScheduleDetails.filter(r => r.SalesUptoQty == null && r.LastMonthSalesQty == null && r.TwoMonthsAgoSalesQty == null)));
            }
        }
        // priority wise filter
        if (this.productPriority != "") {
            this.productionScheduleDetails = JSON.parse(JSON.stringify(this.productionScheduleDetails.filter(r => r.ProductPriorityCode == this.productPriority)));
        }
        this.PSRequiredBatch = 0;
        this.PSTotalBatchQualify = 0;
        this.PSTotalBatch = 0;
        this.PSTotalBatchCreated = 0;
        this.PSTotalBatchPending = 0;
        for (var x = 0; x < this.productionScheduleDetails.length; x++) {
            this.PSRequiredBatch += Library.valueInt(this.productionScheduleDetails[x]['RequiredBatch']);
            this.PSTotalBatchQualify += Library.valueInt(this.productionScheduleDetails[x]['TotalBatchQualify']);
            this.PSTotalBatch += Library.valueInt(this.productionScheduleDetails[x]['TotalBatch']);
            this.PSTotalBatchCreated += Library.valueInt(this.productionScheduleDetails[x]['TotalBatchCreated']);
            this.PSTotalBatchPending += Library.valueInt(this.productionScheduleDetails[x]['TotalBatchPending']);
        }
    }
    getMPSList() {
        this.planningService.getProductionPlanningSchedule()
            .subscribe(data => this.setMPSDetails(data), error => AlertMessage.setErrorMessage(error));
    }
    setMPSDetails(data) {
        this.MPSList = data;
        setTimeout("initJS()", 100);
    }
    setMPS(MPSID) {
        this.selectedMPSID = MPSID;
    }
    getMaterialProfile(item) {
        this.subReportName = "";
        this.ProfileMaterial = item;
        setTimeout(() => { this.subReportName = 'MaterialProfile'; }, 500);
    }
    getBookingQtyDetails(item) {
        this.ProfileMaterial = item;
        this.subReportName = "";
        setTimeout(() => { this.subReportName = 'BookingQtyDetails'; }, 500);
    }
    getQuarantineDetails(item) {
        this.ProfileMaterial = item;
        this.subReportName = "";
        setTimeout(() => { this.subReportName = 'QuarantineDetails'; }, 500);
    }
    // In progress/release batch details
    getProductBatchDetails(ProductID, ProductName, status) {
        this.isBatchStatusBottomPanel = true;
        this.isInProgressBatchDetails = false;
        this.ProductName = ProductName;
        this.productBatchs = null;
        // 0: in progress, 1: in release
        if (status == "inProgress") {
            this.productBatchsStatus = true;
            this.planningService.getBatchProgressDetails(ProductID, 0)
                .subscribe(response => this.productBatchs = response, error => AlertMessage.setErrorMessage(error));
        }
        else if (status == "inRelease") {
            this.productBatchsStatus = false;
            this.planningService.getBatchProgressDetails(ProductID, 1)
                .subscribe(response => this.productBatchs = response, error => AlertMessage.setErrorMessage(error));
        }
    }
    getInProgressBatchDetails(ProductID, ProductName) {
        this.isInProgressBatchDetails = true;
        this.isBatchStatusBottomPanel = false;
        this.ProductName = ProductName;
        this.planningService.getInProgressBatchDetails(ProductID, '0')
            .subscribe(data => this.inProgressBatchDetails = data, error => AlertMessage.setErrorMessage(error));
    }
    getPendingBatch(Item) {
        return Library.valueInt(Item['TotalBatch']) - Library.valueInt(Item['TotalBatchCreated']);
    }
    getBatchCreatedDetails(item) {
        this.ProductID = item.ProductID;
        this.ProductName = item.ProductName;
        this.isBatchCreatedDetails = true;
        this.BatchCreatedDetails = [];
        this.planningService.getBatchCreatedDetails(this.ScheduleCode, item.ProductCode)
            .subscribe(data => this.BatchCreatedDetails = data, error => AlertMessage.setErrorMessage(error));
    }
    // UPDATE PRODUCTION SCHEDULE
    editProductionSchedule(item) {
        AlertMessage.clear();
        this.selectedProductionSchedule = {
            'ID': item.ID,
            'MPSID': item.MPSID,
            'CreatedBy': item.CreatedBy,
            'CreatedOn': item.CreatedOn,
            'ScheduleCode': item.ScheduleCode,
            'ScheduleNo': item.ScheduleNo,
            'MonthNo': item.MonthNo,
            'YearNo': item.YearNo,
            'ScheduleStartDate': moment(item.ScheduleStartDate).format(Common.SQLDateFormat),
            'ScheduleEndDate': moment(item.ScheduleEndDate).format(Common.SQLDateFormat),
            'Remarks': item.Remarks,
        };
    }
    updateProductionSchedule() {
        AlertMessage.clear();
        console.log(this.selectedProductionSchedule);
        if (Library.isNullOrEmpty(this.selectedProductionSchedule.ScheduleCode)) {
            AlertMessage.setCustomErrorMessage('Schedule Code can not be empty');
            return;
        }
        if (Library.isNullOrEmpty(this.selectedProductionSchedule.ScheduleNo)) {
            AlertMessage.setCustomErrorMessage('Schedule No. can not be empty');
            return;
        }
        if (Library.isNullOrEmpty(this.selectedProductionSchedule.MonthNo)) {
            AlertMessage.setCustomErrorMessage('Month can not be empty');
            return;
        }
        if (Library.isNullOrEmpty(this.selectedProductionSchedule.YearNo)) {
            AlertMessage.setCustomErrorMessage('Year can not be empty');
            return;
        }
        this.planningService.updateProductionSchedule(this.selectedProductionSchedule, this.user.employeeid)
            .subscribe(response => { AlertMessage.setUpdateSuccess(); setTimeout(() => { AlertMessage.clear(); this.getProductionScheduleList(); }, 1000); }, error => AlertMessage.setErrorMessage(error));
    }
    // Add Product
    getProductList() {
        AlertMessage.clear();
        this.ProductList = [];
        this.productService.getProductList()
            .subscribe(data => this.setProductList(data), error => AlertMessage.setErrorMessage(error));
    }
    setProductList(data) {
        this.ProductList = data;
        this.ProductList.forEach(item => item['BatchNo'] = "");
    }
    saveAddedProducts() {
        AlertMessage.clear();
        var addedProducts = [];
        this.ProductList.forEach(item => {
            if (!Library.isNullOrZero(item['BatchNo'])) {
                addedProducts.push({
                    'ProductID': item['ProductID'],
                    'BatchNo': item['BatchNo'],
                });
            }
        });
        console.log(addedProducts, this.ScheduleID, this.ScheduleCode);
        var encodedData = Library.encode(addedProducts);
        this.planningService.saveAddedProducts(this.ScheduleID, encodedData, this.user.employeeid)
            .subscribe(response => { AlertMessage.setSuccessMessage(); setTimeout(() => { AlertMessage.clear(); this.getProductionScheduleDetails(this.ScheduleID); this.isAddProductScreen = false; }, 1000); }, error => AlertMessage.setErrorMessage(error));
    }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
};
ProductionSchedule = __decorate([
    Component({
        templateUrl: 'ProductionSchedule.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, ProductionPlanningService, UserService, ProductService])
], ProductionSchedule);
export { ProductionSchedule };
// End of MAIN CLASS
//# sourceMappingURL=ProductionSchedule.js.map