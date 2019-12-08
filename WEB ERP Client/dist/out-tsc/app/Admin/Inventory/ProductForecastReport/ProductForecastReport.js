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
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let ProductForecastReport = class ProductForecastReport {
    constructor(authGuard, planningService, userService) {
        this.authGuard = authGuard;
        this.planningService = planningService;
        this.userService = userService;
        this.totalMonths = 18;
        this.MonthNames = [];
        this.months = [];
        this.fromMonth = '';
        this.toMonth = '';
        this.fromMonthNo = 0;
        this.toMonthNo = 0;
        this.selectedProduct = null;
        this.totalCommQty = 0;
        this.totalSampleQuantity = [0, 0, 0];
        this.productionLocation = 'All';
        this.totalGeneral = 0;
        this.totalCepha = 0;
        this.totalAll = 0;
        this.ReportDateRangeType = '';
        this.isShowInPrint = false;
        this.today = moment().format('L');
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.MonthNames[0] = moment().subtract(2, 'months').format('MMM YY');
        this.MonthNames[1] = moment().subtract(1, 'months').format('L');
        for (var x = 0; x < 18; x++) {
            if (x == 0)
                this.MonthNames[x] = moment().subtract(2, 'months').format('MMM YY');
            else if (x == 1)
                this.MonthNames[x] = moment().subtract(1, 'months').format('MMM YY');
            else if (x == 2)
                this.MonthNames[x] = moment().format('MMM YY');
            else
                this.MonthNames[x] = moment().add(x - 2, 'months').format('MMM YY');
            if (x == 0)
                this.months[x] = false;
            else if (x == 1)
                this.months[x] = false;
            else
                this.months[x] = true;
        }
        this.fromMonth = this.MonthNames[2];
        this.toMonth = this.MonthNames[17];
        this.fromMonthNo = 2;
        this.toMonthNo = 17;
        this.getForecastEntry();
    }
    getForecastEntry() {
        AlertMessage.clear();
        this.planningService.getSixMonthForecastProduct()
            .subscribe(data => this.setForecastSixMonthEntry(data), error => AlertMessage.setErrorMessage(error));
    }
    setForecastSixMonthEntry(data) {
        this.selectedProduct = null;
        for (var x = 0; x < 18; x++) {
            if (x == 0)
                this.months[x] = false;
            else if (x == 1)
                this.months[x] = false;
            else
                this.months[x] = true;
        }
        this.AllForecastEntry = JSON.parse(JSON.stringify(data));
        Common.setGroupRow(this.AllForecastEntry, 'BrandName');
        this.forecastForMonth = JSON.parse(JSON.stringify(this.AllForecastEntry));
        this.totalGeneral = 0;
        this.totalCepha = 0;
        this.totalAll = 0;
        for (var x = 0; x < this.forecastForMonth.length; x++) {
            if (this.forecastForMonth[x]['ProductLocation'] == 'General')
                this.totalGeneral += 1;
            else if (this.forecastForMonth[x]['ProductLocation'] == 'Cepha')
                this.totalCepha += 1;
        }
        this.totalAll = Library.valueInt(this.totalGeneral) + Library.valueInt(this.totalCepha);
        this.calculateTotal();
        this.setReportDateRangeType('sixMonths');
    }
    loadTab(n) {
        if (n == 1)
            this.isShowInPrint = false;
        else if (n == 2)
            this.isShowInPrint = true;
    }
    setProductionLocation(productionLocation) {
        this.productionLocation = productionLocation;
        if (productionLocation == 'All') {
            this.forecastForMonth = JSON.parse(JSON.stringify(this.AllForecastEntry));
        }
        else {
            this.forecastForMonth = JSON.parse(JSON.stringify(this.AllForecastEntry.filter(r => r.ProductLocation == this.productionLocation)));
        }
        this.calculateTotal();
    }
    calculateTotal() {
        //this.forecastForMonth = JSON.parse(JSON.stringify(this.AllForecastEntry));		
        for (var x = 0; x < this.forecastForMonth.length; x++) {
            this.forecastForMonth[x].totalCommQty = 0;
            this.forecastForMonth[x].totalSampleQty = 0;
        }
        for (var x = 0; x < this.forecastForMonth.length; x++) {
            for (var y = 1; y <= 18; y++) {
                if (this.forecastForMonth[x][this.CommercialQuantity(y)] != null) {
                    this.forecastForMonth[x].totalCommQty += Library.valueInt(this.forecastForMonth[x][this.CommercialQuantity(y)]);
                }
                if (this.forecastForMonth[x][this.SampleDetails(y)] != null) {
                    for (var z = 0; z < 3; z++) {
                        if (this.forecastForMonth[x][this.SampleDetails(y)][z].Quantity != null) {
                            this.forecastForMonth[x].totalSampleQty += Library.valueInt(this.forecastForMonth[x][this.SampleDetails(y)][z].Quantity);
                        }
                    }
                }
            }
        }
    }
    FromMonth(num) {
        this.fromMonth = this.MonthNames[num];
        this.fromMonthNo = num;
        if (this.fromMonthNo > this.toMonthNo)
            this.toMonthNo = this.fromMonthNo + 1;
        this.setMonth();
    }
    ToMonth(num) {
        this.toMonth = this.MonthNames[num];
        this.toMonthNo = num;
        if (this.toMonthNo < this.fromMonthNo)
            this.fromMonthNo = this.toMonthNo - 1;
        this.setMonth();
    }
    setReportDateRangeType(selection) {
        this.ReportDateRangeType = selection;
        if (this.ReportDateRangeType == 'eighteenMonths') {
            this.fromMonthNo = 0;
            this.toMonthNo = 17;
        }
        else if (this.ReportDateRangeType == 'twelveMonths') {
            this.fromMonthNo = 2;
            this.toMonthNo = 13;
        }
        else if (this.ReportDateRangeType == 'sixMonths') {
            this.fromMonthNo = 2;
            this.toMonthNo = 7;
        }
        else if (this.ReportDateRangeType == 'threeMonths') {
            this.fromMonthNo = 2;
            this.toMonthNo = 4;
        }
        else if (this.ReportDateRangeType == 'currentMonth') {
            this.fromMonthNo = 2;
            this.toMonthNo = 2;
        }
        this.fromMonth = this.MonthNames[this.fromMonthNo];
        this.toMonth = this.MonthNames[this.toMonthNo];
        this.setMonth();
    }
    setMonth() {
        for (var x = 0; x < 18; x++)
            this.months[x] = false;
        for (var x = 0; x < this.forecastForMonth.length; x++) {
            this.forecastForMonth[x].totalCommQty = 0;
            this.forecastForMonth[x].totalSampleQty = 0;
        }
        for (var k = 0; k < 18; k++) {
            for (var l = this.fromMonthNo; l < 18; l++) {
                if (k == l && k <= this.toMonthNo) {
                    this.months[k] = true;
                    this.getTotal(k);
                }
            }
        }
    }
    ////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
    SampleDetails(x) {
        return 'SampleDetails' + x.toString();
    }
    CommercialQuantity(n) {
        return ("CommercialQuantity" + n.toString());
    }
    getTotal(n) {
        var num = n + 1;
        for (var x = 0; x < this.forecastForMonth.length; x++) {
            if (this.forecastForMonth[x][this.CommercialQuantity(num)] != null) {
                this.forecastForMonth[x].totalCommQty += Library.valueInt(this.forecastForMonth[x][this.CommercialQuantity(num)]);
            }
            if (this.forecastForMonth[x][this.SampleDetails(num)] != null) {
                for (var y = 0; y < 3; y++) {
                    if (this.forecastForMonth[x][this.SampleDetails(num)][y].Quantity != null) {
                        this.forecastForMonth[x].totalSampleQty += Library.valueInt(this.forecastForMonth[x][this.SampleDetails(num)][y].Quantity);
                    }
                }
            }
        }
    }
    ////  Update Product Forecast
    showProducts(product) {
        this.selectedProduct = product;
        this.calculateTotalofSelectedProduct();
    }
    calculateTotalofSelectedProduct() {
        this.totalCommQty = 0;
        this.totalSampleQuantity = [0, 0, 0];
        for (var x = 3; x <= 18; x++) {
            if (this.selectedProduct['CommercialQuantity' + x.toString()] != null)
                this.totalCommQty += Library.valueInt(this.selectedProduct['CommercialQuantity' + x.toString()]);
            if (this.selectedProduct['SampleDetails' + x.toString()] != null) {
                if (this.selectedProduct['SampleDetails' + x.toString()][0].Quantity != null)
                    this.totalSampleQuantity[0] += Library.valueInt(this.selectedProduct['SampleDetails' + x.toString()][0].Quantity);
                if (this.selectedProduct['SampleDetails' + x.toString()][1].Quantity != null)
                    this.totalSampleQuantity[1] += Library.valueInt(this.selectedProduct['SampleDetails' + x.toString()][1].Quantity);
                if (this.selectedProduct['SampleDetails' + x.toString()][2].Quantity != null)
                    this.totalSampleQuantity[2] += Library.valueInt(this.selectedProduct['SampleDetails' + x.toString()][2].Quantity);
            }
        }
    }
    updateProductDetails() {
        var updateValues = [];
        for (var x = 3; x <= 18; x++) {
            var commQty = "";
            var sampQty = "";
            if (this.selectedProduct[this.CommercialQuantity(x)] != null) {
                commQty += this.selectedProduct[this.CommercialQuantity(x)];
            }
            if (this.selectedProduct[this.SampleDetails(x)] != null) {
                for (var y = 0; y < this.selectedProduct[this.SampleDetails(x)].length; y++) {
                    if (this.selectedProduct[this.SampleDetails(x)][y].Quantity != null)
                        sampQty += this.selectedProduct[this.SampleDetails(x)][y].SampleID + "," + this.selectedProduct[this.SampleDetails(x)][y].Quantity + ';';
                }
            }
            var item = {
                Month: this.MonthNames[x - 1],
                CommercialQuantity: commQty,
                SampleQuantity: sampQty
            };
            updateValues.push(item);
        }
        console.log(updateValues);
        this.data = Library.encode(updateValues);
        this.postProductQuantityDetails();
    }
    closeProductDetails() {
        this.selectedProduct.IsOpen = false;
    }
    postProductQuantityDetails() {
        this.planningService.updateProductForecast(this.selectedProduct['ID'], this.data, this.user['employeeid'])
            .subscribe(response => this.setSaveSuccess(response), error => AlertMessage.setErrorMessage(error));
    }
    setSaveSuccess(response) {
        AlertMessage.setSuccessMessage(response);
        setTimeout(() => {
            AlertMessage.clear();
            this.selectedProduct = null;
            this.getForecastEntry();
        }, 1000);
    }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
};
ProductForecastReport = __decorate([
    Component({
        templateUrl: 'ProductForecastReport.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, ProductionPlanningService, UserService])
], ProductForecastReport);
export { ProductForecastReport };
//# sourceMappingURL=ProductForecastReport.js.map