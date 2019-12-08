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
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Library } from "../../../library/library";
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";
import { AuthorizedUser } from "../../../library/AuthorizedUser";
//Service
import { UserService } from '../../../services/user.service';
import { ProductService } from '../../../services/product.service';
import { ProductionPlanningService } from "../../../services/productionPlanning.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let ProductionPlanning = class ProductionPlanning {
    constructor(fb, authGuard, planningService, userService, router, productService) {
        this.fb = fb;
        this.authGuard = authGuard;
        this.planningService = planningService;
        this.userService = userService;
        this.router = router;
        this.productService = productService;
        this.products = [];
        this.hasFullPrivilege = false;
        this.totalBatchInProgress = 0;
        this.totalBatchRequired = 0;
        this.totalBatchReleased = 0;
        this.totalBatchCreation = 0;
        this.minDataWarningDays = 15;
        this.twoMonthAgoMonthName = "";
        this.lastMonthName = "";
        this.nextMonthName = "";
        this.Month1Name = "";
        this.Month2Name = "";
        this.Month3Name = "";
        this.Month4Name = "";
        this.Month5Name = "";
        this.Month6Name = "";
        this.ProductName = "";
        this.ForecastDetails = "";
        this.isForecastEntry = false;
        this.ProductionPlanningProducts = [];
        this.productionLocation = "";
        this.PSRequiredBatchGeneral = 0;
        this.PSRequiredBatchCepha = 0;
        this.PSRequiredBatchALL = 0;
        this.NewProductTotalBatch = 0;
        this.productPriority = "";
        this.productPriorityList = [];
        // Shortage Calculation
        this.shortageMaterial = [];
        this.showMaterialDetailsDetails = false;
        // Schedule Creation
        this.scheduleList = [];
        this.schedulePerMonth = 1;
        this.totalScheduleMonth = 6;
        this.showScheduleCreation = false;
        this.scheduleReport = [];
        this.isMPS = false;
        this.MPSList = [];
        this.yearNumber = Array(4).fill(0).map((x, i) => i);
        this.Years = [];
        this.monthNumber = Array(12).fill(0).map((x, i) => i);
        this.Months = moment.monthsShort();
        this.selectedYear = "";
        this.selectedMonth = "";
        this.month = 1;
        // Batch Stock
        this.selectedBatchStockProduct = null;
        this.stockStatus = "";
        this.productBatchDetails = [];
        this.productQuantityDetails = [];
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.hasFullPrivilege = (AuthorizedUser.isHeadOffice(this.user) || AuthorizedUser.isPPICManager(this.user) || this.user['employeeid'] == "LPL03791");
        // console.log('Privileged', this.hasFullPrivilege, this.user);
        this.twoMonthAgoMonthName = moment().subtract(2, 'months').format('MMM,YY');
        this.lastMonthName = moment().subtract(1, 'months').format('MMM,YY');
        this.nextMonthName = moment().add(1, 'months').format('MMM,YY');
        this.Month1Name = moment().add(0, 'months').format('MMM YYYY');
        this.Month2Name = moment().add(1, 'months').format('MMM YYYY');
        this.Month3Name = moment().add(2, 'months').format('MMM YYYY');
        this.Month4Name = moment().add(3, 'months').format('MMM YYYY');
        this.Month5Name = moment().add(4, 'months').format('MMM YYYY');
        this.Month6Name = moment().add(5, 'months').format('MMM YYYY');
        this.getProductionPlanning();
        var m = new Date().getMonth() + 1;
        var month = m.toString();
        if (m < 10)
            month = "0" + m.toString();
        this.reportForm = this.fb.group({
            'year': [new Date().getFullYear(), Validators.required],
            'month': [month, Validators.required],
        });
        for (var x = 0; x < 4; x++) {
            this.Years[x] = moment().add(x, 'years').format('YYYY');
        }
        this.selectedYear = this.Years[0];
        var thismonth = moment().format('MMM');
        var today = moment().format('DD');
        for (var x = 0; x < this.Months.length; x++) {
            if (this.Months[x] == thismonth) {
                if (today > 22) {
                    this.selectedMonth = this.Months[x + 1];
                    this.month = x + 2;
                }
                else {
                    this.selectedMonth = this.Months[x];
                    this.month = x + 1;
                }
            }
        }
    }
    loadReport() {
        this.getProductionPlanning();
    }
    getProductionPlanning() {
        this.planningService.getProductionPlanning()
            .subscribe(data => this.setProductReport(data), error => AlertMessage.setErrorMessage(error));
        this.getBatchScheduleMonthlyQuantity();
    }
    setProductReport(data) {
        console.log(data);
        this.products = data['report'];
        this.tempproducts = data['report'];
        console.log(this.products);
        this.totalBatchInProgress = this.totalBatchRequired = this.totalBatchCreation = this.totalBatchReleased = 0;
        for (var x = 0; x < this.products.length; x++) {
            this.totalBatchInProgress += Library.valueInt(this.products[x].TotalBatchInProgress);
            this.totalBatchRequired += Library.valueInt(this.products[x].NoOfBatchRequired);
            this.totalBatchCreation += Library.valueInt(this.products[x].BatchCreationQuantity);
            this.totalBatchReleased += Library.valueInt(this.products[x].TotalBatchInRelease);
        }
        this.PSRequiredBatchGeneral = 0;
        this.PSRequiredBatchCepha = 0;
        this.PSRequiredBatchALL = 0;
        this.NewProductTotalBatch = 0;
        for (var x = 0; x < this.products.length; x++) {
            if (this.products[x]['ProductionLocation'] == 'General')
                this.PSRequiredBatchGeneral += Library.valueInt(this.products[x]['BatchMonth1Quantity']);
            else if (this.products[x]['ProductionLocation'] == 'Cepha')
                this.PSRequiredBatchCepha += Library.valueInt(this.products[x]['BatchMonth1Quantity']);
            if (this.products[x]['SalesUptoQty'] == null && this.products[x]['TwoMonthsAgoSalesQty'] == null && this.products[x]['LastMonthSalesQty'] == null)
                this.NewProductTotalBatch += Library.valueInt(this.products[x]['BatchMonth1Quantity']);
        }
        this.PSRequiredBatchALL = Library.valueInt(this.PSRequiredBatchGeneral) + Library.valueInt(this.PSRequiredBatchCepha);
        this.tempproducts = JSON.parse(JSON.stringify(this.products));
        this.getProductPriorityList();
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
            for (var y = 0; y < this.products.length; y++) {
                if (this.productPriorityList[x]['ProductPriorityCode'] == this.products[y]['ProductPriorityCode']) {
                    this.productPriorityList[x]['totalProducts'] += Library.valueInt(this.products[y]['BatchMonth1Quantity']);
                }
            }
        }
    }
    getProductFreeStocks(product) {
        this.productSample = null;
        this.productBatchs = null;
        this.productMaterials = null;
        this.productFreeStocks = null;
        this.selectedProduct = product;
        this.planningService.getProductFreeStocks(this.selectedProduct['PID'])
            .subscribe(data => this.setData(data), error => AlertMessage.setErrorMessage(error));
    }
    getProductSampleDetails(index, ProductID, MonthNo) {
        this.productSample = null;
        this.productBatchs = null;
        this.productMaterials = null;
        this.productFreeStocks = null;
        var yearno = this.reportForm.value['year'];
        var monthno = Library.getCurrentMonthNumber() + MonthNo;
        this.ProductName = this.products[index].ProductName;
        this.ForecastDetails = "Year: " + yearno + ", Month: " + Library.getFullMonthName(Number(monthno));
        this.planningService.getProductSampleDetails(ProductID, yearno, monthno)
            .subscribe(data => this.productSample = data, error => AlertMessage.setErrorMessage(error));
    }
    setData(data) {
        this.productFreeStocks = data;
        this.productFreeStocksTransitQuantityTotal = 0;
        this.productFreeStocksClosingQuantityTotal = 0;
        this.productFreeStocksQuantityTotal = 0;
        for (var x = 0; x < this.productFreeStocks.length; x++) {
            this.productFreeStocksTransitQuantityTotal += this.productFreeStocks[x].TransitQuantity;
            this.productFreeStocksClosingQuantityTotal += this.productFreeStocks[x].ClosingQuantity;
        }
        this.productFreeStocksQuantityTotal = this.productFreeStocksTransitQuantityTotal + this.productFreeStocksClosingQuantityTotal;
    }
    updateBatchRequiredOutput(index) {
        this.products[index]['NoOfBatchRequiredOutput'] = this.products[index]['NoOfBatchRequired'] * this.products[index]['BatchUnitQuantity'];
        this.shortageMaterial = [];
    }
    getProductBatchDetails(ProductID, ProductName, status) {
        this.ProductName = ProductName;
        this.productSample = null;
        this.productBatchs = null;
        this.productMaterials = null;
        this.productFreeStocks = null;
        // 0: in progress, 1: in release
        if (status == "inProgress") {
            this.productBatchsStatus = true;
            this.planningService.getBatchProgressDetails(ProductID, 0)
                .subscribe(response => this.productBatchs = response, error => AlertMessage.setErrorMessage(error));
        }
        else if (status == "inRelease") {
            this.productBatchsStatus = false;
            this.planningService.getBatchProgressDetails(ProductID, 1)
                .subscribe(response => this.getproductBatchs(response), error => AlertMessage.setErrorMessage(error));
        }
    }
    getproductBatchs(response) {
        this.productBatchs = response;
    }
    showMaterialReport(index) {
        this.products[index].IsOpen = !this.products[index].IsOpen;
    }
    setForecastEntry() {
        this.isForecastEntry = true;
        this.planningService.getFourMonthForecastProduct()
            .subscribe(response => this.setForecastFourMonthEntry(response), error => AlertMessage.setErrorMessage(error));
    }
    setForecastFourMonthEntry(data) {
        this.forecastForMonth = data;
    }
    closeForecastEntry() {
        this.isForecastEntry = false;
    }
    // Monthly	Batch Creation ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    monthlyBatchCreation(product) {
        this.scheduleReport = null;
        this.selectedProduct = product;
        this.showScheduleCreation = true;
        $('#datePicker').val(Library.getMonthFirstDate());
        this.getPPICBatchScheduleList();
    }
    getPPICBatchScheduleList() {
        this.planningService.getPPICBatchScheduleList(this.selectedProduct['ProductID'])
            .subscribe(response => this.setPPICSchedule(response), error => AlertMessage.setErrorMessage(error));
    }
    setPPICSchedule(data) {
        this.scheduleReport = data;
        var datePart = "";
        try {
            if (this.scheduleReport != null) {
                var perMonthNo = 0;
                datePart = this.scheduleReport[0]['ScheduleStartDate'].toString().substr(0, 7);
                for (var x = 0; x < this.scheduleReport.length; x++) {
                    if (this.scheduleReport[x]['ScheduleStartDate'].toString().substr(0, 7) == datePart) {
                        perMonthNo++;
                    }
                    else
                        break;
                }
                this.schedulePerMonth = perMonthNo;
            }
        }
        catch (_a) {
        }
        this.createScheduleList();
    }
    createScheduleList() {
        var totalItem = this.schedulePerMonth * this.totalScheduleMonth;
        var ScheduleStartDate = Library.getMonthFirstDate();
        this.scheduleList = [];
        var monthTile = "";
        var ScheduleSN = 0, monthCount = 0, ScheduleRequired = 0;
        var ForecastQuantity = 0;
        var reportDate = new Date();
        for (var x = 0; x < totalItem; x++) {
            ForecastQuantity = ScheduleRequired = 0;
            if ((x % this.schedulePerMonth) == 0) {
                ScheduleSN = 1;
                monthCount++;
                if (monthCount == 1)
                    ForecastQuantity = Library.valueInt(this.selectedProduct['ForecastCurrentMonthCommercialQty']) + Library.valueInt(this.selectedProduct['ForecastCurrentMonthSampleQty']);
                else {
                    ForecastQuantity = Library.valueInt(this.selectedProduct['ForecastMonth' + (monthCount - 1) + 'CommercialQty']) + Library.valueInt(this.selectedProduct['ForecastMonth' + (monthCount - 1) + 'SampleQty']);
                    ScheduleStartDate = Library.makeDate(ScheduleStartDate, 0, 1);
                }
                ScheduleRequired = Math.floor(ForecastQuantity / Library.valueInt(this.selectedProduct['BatchUnitQuantity']));
                monthTile = Library.getMonthName(ScheduleStartDate, 0);
                if (x > 0)
                    reportDate.setMonth(reportDate.getMonth() + 1);
            }
            else {
                monthTile = "";
                ScheduleSN++;
            }
            var quantity = 0;
            if (this.scheduleReport != null && this.scheduleReport.length > 0) {
                var sq = this.scheduleReport.filter(b => b.ScheduleYear == reportDate.getFullYear() && b.ScheduleMonth == (reportDate.getMonth() + 1));
                if (sq != null && sq.length > 0)
                    quantity = sq[0].ScheduleQuantity;
            }
            var item = {
                "MonthTitle": monthTile,
                "ForeCastQuantity": ForecastQuantity,
                "ScheduleRequired": ScheduleRequired,
                "ScheduleSN": ScheduleSN,
                "ScheduleStartDate": moment(ScheduleStartDate).format(Common.SQLDateFormat),
                "ScheduleQuantity": quantity
            };
            this.scheduleList.push(item);
        }
    }
    saveSchedule() {
        var log = [];
        for (var n = 0; n < this.scheduleList.length; n++) {
            var item = {
                ScheduleStartDate: moment(this.scheduleList[n].ScheduleStartDate).format(Common.SQLDateFormat),
                ScheduleQuantity: Library.getValue(this.scheduleList[n].ScheduleQuantity)
            };
            log.push(item);
        }
        var data = Library.encode(log);
        this.planningService.savePPICSchedule(data, this.selectedProduct['ProductID'], this.user['employeeid'])
            .subscribe(response => this.setPPICSaveSuccess(response), error => AlertMessage.setErrorMessage(error));
    }
    setPPICSaveSuccess(response) {
        AlertMessage.setSuccessMessage("Save successfully");
        setTimeout(() => { AlertMessage.clear(); this.getPPICBatchScheduleList(); }, 1000);
        this.getPPICBatchScheduleList();
    }
    // ***************** //
    closePanel(panelID) {
        if (panelID == "productSample")
            this.productSample = null;
        else if (panelID == "productBatchs")
            this.productBatchs = null;
    }
    getInProgressBatchDetails(ProductID, ProductName) {
        this.ProductName = ProductName;
        this.planningService.getInProgressBatchDetails(ProductID, '0')
            .subscribe(response => this.setProgressBatchDetails(response), error => AlertMessage.setErrorMessage(error));
    }
    setProgressBatchDetails(data) {
        this.inProgressBatchDetails = data;
        setTimeout("calculateTableTotal('tblInProgressBooking')", 100);
    }
    getBatchScheduleMonthlyQuantity() {
        this.planningService.getPPICBatchScheduleMonthlyQuantity()
            .subscribe(data => this.batchMonthly = data, error => AlertMessage.setErrorMessage(error));
    }
    // MASTER PRODUCTION SCHEDULE
    openMPS() {
        this.isMPS = !this.isMPS;
        if (this.isMPS) {
            this.planningService.getProductionPlanningSchedule()
                .subscribe(data => this.setMPSDetails(data), error => AlertMessage.setErrorMessage(error));
        }
    }
    setMPSDetails(data) {
        this.MPSList = data;
    }
    createProductionSchedule() {
        try {
            AlertMessage.Message = "Creating Master Production Schedule. Please wait for 3 minutes to complete the operation.";
            setTimeout("showLoader()", 100);
            let rows = this.products.length;
            this.ProductionPlanningProducts = [];
            for (let x = 0; x < rows; x++) {
                let item = {
                    "ProductID": this.products[x]['ProductID'],
                    "BatchUnitQuantity": this.products[x]['BatchUnitQuantity'],
                    "DayCoverForecast": this.products[x]['DayCoverForecast'],
                    "DayCoverSale": this.products[x]['DayCoverSale'],
                    "ForecastCurrentMonthCommercialQty": this.products[x]['ForecastCurrentMonthCommercialQty'],
                    "ForecastCurrentMonthSampleQty": this.products[x]['ForecastCurrentMonthSampleQty'],
                    "ForecastMonth1CommercialQty": this.products[x]['ForecastMonth1CommercialQty'],
                    "ForecastMonth1SampleQty": this.products[x]['ForecastMonth1SampleQty'],
                    "ForecastMonth2CommercialQty": this.products[x]['ForecastMonth2CommercialQty'],
                    "ForecastMonth2SampleQty": this.products[x]['ForecastMonth2SampleQty'],
                    "ForecastMonth3SampleQty": this.products[x]['ForecastMonth3SampleQty'],
                    "ForecastMonth3CommercialQty": this.products[x]['ForecastMonth3CommercialQty'],
                    "LastMonthSalesQty": this.products[x]['LastMonthSalesQty'],
                    "NoOfBatchRequired": this.products[x]['NoOfBatchRequired'],
                    "NoOfBatchRequiredOutput": this.products[x]['NoOfBatchRequiredOutput'],
                    "SalesUptoQty": this.products[x]['SalesUptoQty'],
                    "TotalBatchInProgress": this.products[x]['TotalBatchInProgress'],
                    "TotalBatchOutputInProgress": this.products[x]['TotalBatchOutputInProgress'],
                    "TotalFreeStock": this.products[x]['TotalFreeStock'],
                    "TotalInProgress": this.products[x]['TotalInProgress'],
                    "TotalQuantityDayCoverForecast": this.products[x]['TotalQuantityDayCoverForecast'],
                    "TotalQuantityDayCoverSale": this.products[x]['TotalQuantityDayCoverSale'],
                    "TwoMonthsAgoSalesQty": this.products[x]['TwoMonthsAgoSalesQty'],
                };
                this.ProductionPlanningProducts.push(item);
            }
            // console.log(this.ProductionPlanningProducts);
            var data = Library.encode(this.ProductionPlanningProducts);
            // console.log(data);
            this.planningService.saveMasterPlanningSchedule(data, this.user['userid'], this.selectedYear, this.month)
                .subscribe(response => this.getMaterialStock(), error => AlertMessage.setErrorMessage(error));
        }
        catch (e) {
            console.log(e.message);
        }
    }
    createMRP() {
        this.getMaterialStock();
    }
    getMaterialStock() {
        AlertMessage.Message = "Please wait...";
        this.planningService.getProductMaterialStock("0")
            .subscribe(data => this.calculateMaterialShortage(data), error => AlertMessage.setErrorMessage(error));
    }
    calculateMaterialShortage(MaterialData) {
        this.MaterialData = MaterialData;
        // console.log(MaterialData);
        if (this.products == null || this.products.length == 0) {
            console.log("Product is null");
            return;
        }
        var materials = this.MaterialData['Materials'];
        var materialStock = this.MaterialData['MaterialStock'];
        // this.AllProductMaterials = null;
        // console.log(this.products);
        // console.log(materialStock.filter(d=> d.MaterialCode == "PP-AS-001" ));
        var actualFreeStock = 0, batchRequiredQuantity = 0, shortageQuantity = 0, bookingQuantity = 0, quarantineQuantity = 0;
        var Month1Stock = 0, Month2Stock = 0, Month3Stock = 0, Month4Stock = 0, Month5Stock = 0, Month6Stock = 0;
        var Month1BatchRequired = 0, Month2BatchRequired = 0, Month3BatchRequired = 0, Month4BatchRequired = 0, Month5BatchRequired = 0, Month6BatchRequired = 0;
        var materialCode = "";
        this.shortageMaterial = [];
        for (var x = 0; x < materials.length; x++) {
            actualFreeStock = 0, batchRequiredQuantity = 0, shortageQuantity = 0, quarantineQuantity = 0, bookingQuantity = 0;
            Month1BatchRequired = Month2BatchRequired = Month3BatchRequired = Month4BatchRequired = Month5BatchRequired = Month6BatchRequired = 0;
            Month1Stock = Month2Stock = Month3Stock = Month4Stock = Month5Stock = Month6Stock = 0;
            materialCode = materials[x]['MaterialCode'];
            var mat = materialStock.filter(d => d.MaterialCode == materialCode);
            actualFreeStock = mat[0]['ActualFreeStock'];
            quarantineQuantity = mat[0]['QuarantineQty'];
            bookingQuantity = mat[0]['BookingQty'];
            // console.log(mat);
            //if(materialCode=="PP-AS-001") console.log(actualFreeStock);
            for (var n = 0; n < mat.length; n++) {
                var p = this.products.filter(p => p.PID == mat[n]['ProductCode']);
                if (p[0] != null) {
                    Month1BatchRequired += Library.valueDouble(p[0]['BatchMonth1Quantity']) * Library.valueDouble(mat[n]['STDQuantity']);
                    Month2BatchRequired += Library.valueDouble(p[0]['BatchMonth2Quantity']) * Library.valueDouble(mat[n]['STDQuantity']);
                    Month3BatchRequired += Library.valueDouble(p[0]['BatchMonth3Quantity']) * Library.valueDouble(mat[n]['STDQuantity']);
                    Month4BatchRequired += Library.valueDouble(p[0]['BatchMonth4Quantity']) * Library.valueDouble(mat[n]['STDQuantity']);
                    Month5BatchRequired += Library.valueDouble(p[0]['BatchMonth5Quantity']) * Library.valueDouble(mat[n]['STDQuantity']);
                    Month6BatchRequired += Library.valueDouble(p[0]['BatchMonth6Quantity']) * Library.valueDouble(mat[n]['STDQuantity']);
                }
                // console.log(p[0]['NoOfBatchRequired']);
            }
            // console.log(batchRequiredQuantity);
            // console.log(actualFreeStock - batchRequiredQuantity);
            Month1Stock = actualFreeStock - Month1BatchRequired;
            Month2Stock = Month1Stock - Month2BatchRequired;
            Month3Stock = Month2Stock - Month3BatchRequired;
            Month4Stock = Month3Stock - Month4BatchRequired;
            Month5Stock = Month4Stock - Month5BatchRequired;
            Month6Stock = Month5Stock - Month6BatchRequired;
            materials[x]['FreeStock'] = actualFreeStock;
            materials[x]['Month1Stock'] = Month1Stock;
            materials[x]['Month2Stock'] = Month2Stock;
            materials[x]['Month3Stock'] = Month3Stock;
            materials[x]['Month4Stock'] = Month4Stock;
            materials[x]['Month5Stock'] = Month5Stock;
            materials[x]['Month6Stock'] = Month6Stock;
            var item = this.shortageMaterial.filter(m => m.MaterialCode == materialCode);
            if (item == null || item.length == 0) {
                var newItem = {
                    "MaterialCode": materialCode,
                    "CurrentFreeStock": actualFreeStock,
                    "BookingQuantity": bookingQuantity,
                    "QuarantineQuantity": quarantineQuantity,
                    "Month1Stock": Month1Stock,
                    "Month2Stock": Month2Stock,
                    "Month3Stock": Month3Stock,
                    "Month4Stock": Month4Stock,
                    "Month5Stock": Month5Stock,
                    "Month6Stock": Month6Stock
                };
                this.shortageMaterial.push(newItem);
                //if(materialCode=="PP-AS-001") console.log(newItem);
            }
        }
        //console.log(materials.filter(p=> p.ProductCode == "P-00011" && p.MaterialCode == 'RME0008'));
        // console.log(this.shortageMaterial);
        var data = Library.encode(this.shortageMaterial);
        this.planningService.saveShortageReport(data, this.user['employeeid'])
            .subscribe(response => this.setMPSSuccess(response), error => AlertMessage.setErrorMessage(error));
    }
    setMPSSuccess(data) {
        AlertMessage.Message = "Successfully created Master Production Schedule";
        setTimeout("hideLoader()", 100);
    }
    // ============================================================== MPS ======================================================================================== //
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
        this.products = JSON.parse(JSON.stringify(this.tempproducts));
        // location wise filter
        if (this.productionLocation != "") {
            if (this.productionLocation == 'General') {
                this.products = JSON.parse(JSON.stringify(this.products.filter(r => r.ProductionLocation == "General")));
            }
            else if (this.productionLocation == 'Cepha') {
                this.products = JSON.parse(JSON.stringify(this.products.filter(r => r.ProductionLocation == "Cepha")));
            }
            else if (this.productionLocation == 'New') {
                this.products = JSON.parse(JSON.stringify(this.products.filter(r => r.SalesUptoQty == null && r.LastMonthSalesQty == null && r.TwoMonthsAgoSalesQty == null)));
            }
        }
        // priority wise filter
        if (this.productPriority != "") {
            this.products = JSON.parse(JSON.stringify(this.products.filter(r => r.ProductPriorityCode == this.productPriority)));
        }
        setTimeout("initJS()", 100);
    }
    sortArray(filedName) {
        this.products = Library.sortArray(this.products, filedName);
    }
    setMonth() {
        for (var x = 0; x < this.Months.length; x++) {
            if (this.Months[x] == this.selectedMonth) {
                this.month = x + 1;
            }
        }
    }
    getBatchStockDetails(item, status) {
        this.selectedBatchStockProduct = null;
        this.stockStatus = "";
        this.productBatchDetails = [];
        this.productQuantityDetails = [];
        this.selectedBatchStockProduct = item;
        this.stockStatus = status;
        if (this.stockStatus == 'Progress') {
            this.planningService.getBatchProgressDetails(this.selectedBatchStockProduct.ProductID, 0)
                .subscribe(data => this.productBatchDetails = (data), error => AlertMessage.setErrorMessage(error));
            this.planningService.getInProgressBatchDetails(this.selectedBatchStockProduct.ProductID, '0')
                .subscribe(data => this.productQuantityDetails = (data), error => AlertMessage.setErrorMessage(error));
        }
        else if (this.stockStatus == 'Release') {
            this.planningService.getBatchProgressDetails(this.selectedBatchStockProduct.ProductID, 1)
                .subscribe(data => this.productBatchDetails = (data), error => AlertMessage.setErrorMessage(error));
        }
    }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
};
ProductionPlanning = __decorate([
    Component({
        templateUrl: 'productionPlanning.html'
    }),
    __metadata("design:paramtypes", [FormBuilder, AuthGuard, ProductionPlanningService, UserService, Router, ProductService])
], ProductionPlanning);
export { ProductionPlanning };
//# sourceMappingURL=productionPlanning.js.map