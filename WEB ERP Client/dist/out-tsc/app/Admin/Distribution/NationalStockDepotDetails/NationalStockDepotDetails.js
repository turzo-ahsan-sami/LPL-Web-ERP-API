var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Component } from "@angular/core";
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
import { Common } from "../../../library/common";
//Service
import { UserService } from "../../../services/user.service";
import { DepotService } from "../../../services/depot.service";
import { ProductService } from '../../../services/product.service';
import { ProductionPlanningService } from '../../../services/productionPlanning.service';
//Guard
import { AuthGuard } from "../../../authGuard.guard";
let NationalStockDepotDetails = class NationalStockDepotDetails {
    constructor(userService, productService, depotService, authGuard, productionPlanningService) {
        this.userService = userService;
        this.productService = productService;
        this.depotService = depotService;
        this.authGuard = authGuard;
        this.productionPlanningService = productionPlanningService;
        this.fromDate = moment().startOf('month').format(Common.SQLDateFormat);
        this.toDate = moment().format(Common.SQLDateFormat);
        this.Last3Month = moment().subtract(3, 'months').format('MMM,YY') + " - " + moment().endOf('month').subtract(1, 'months').format('MMM,YY');
        this.currentMonthUpto = moment().startOf('month').format('D MMM,YY') + " - " + moment().format('D MMM,YY');
        this.LastMonth = moment().subtract(1, 'months').format('MMM, YY');
        this.ProductList = [];
        this.ProductListFilter = [];
        this.AllDepotSalesProduct = [];
        this.productPriorityList = [];
        this.productPriority = "";
        this.selectedProduct = null;
        this.stockStatus = "";
        this.productBatchDetails = [];
        this.productQuantityDetails = [];
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.Last3Month = moment().subtract(3, 'months').format('MMM,YY') + " - " + moment().endOf('month').subtract(1, 'months').format('MMM,YY');
        this.currentMonthUpto = moment().startOf('month').format('DD MMM,YY') + " - " + moment().format('DD MMM,YY');
        this.LastMonth = moment().subtract(1, 'months').format('MMM, YY');
        this.getProductPriorityList();
        this.getProductList();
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
    }
    getProductList() {
        this.depotService.getDepoSalesProductReport()
            .subscribe(data => this.setProductList(data), error => AlertMessage.setErrorMessage(error));
    }
    setProductList(data) {
        this.ProductList = data;
        for (let item of this.ProductList) {
            item['IsSelected'] = false;
            item['AllDepotSalesProduct'] = [];
        }
        this.ProductListFilter = JSON.parse(JSON.stringify(this.ProductList));
        for (var x = 0; x < this.productPriorityList.length; x++) {
            for (let item of this.ProductList) {
                if (this.productPriorityList[x]['ProductPriorityCode'] == item['ProductPriorityCode'])
                    this.productPriorityList[x]['totalProducts'] += 1;
            }
        }
    }
    getProductSalesAllDepo(item, index) {
        item.IsSelected = !item.IsSelected;
        if (!item.IsSelected)
            return;
        this.depotService.getProductSalesAllDepo(item.ProductCode)
            .subscribe(data => this.setProductSalesAllDepo(index, data), error => AlertMessage.setErrorMessage(error));
    }
    setProductSalesAllDepo(index, data) {
        this.ProductList[index]['totalLast3MonthsAVGSalesQuantity'] = 0;
        this.ProductList[index]['totalLastMonthSalesQuantity'] = 0;
        this.ProductList[index]['totalUpto'] = 0;
        this.ProductList[index]['totalStock'] = 0;
        this.ProductList[index]['transitStock'] = 0;
        this.ProductList[index]['AllDepoStock'] = 0;
        this.ProductList[index]['totalDayCoverSales'] = 0;
        this.ProductList[index]['AllDepotSalesProduct'] = [];
        for (let sale of data) {
            this.ProductList[index]['AllDepotSalesProduct'].push({
                'LocationCode': sale.LocationCode,
                'LocationName': sale.LocationName,
                'Last3MonthsAVGSalesQuantity': sale.Last3MonthsAVGSalesQuantity,
                'LastMonthSalesQuantity': sale.LastMonthSalesQuantity,
                'SalesQuantityUpto': sale.SalesQuantityUpto,
                'Stock': sale.Stock,
                'TransitStock': sale.TransitStock,
                'TotalStock': sale.TotalStock,
                'DayCoverSales': sale.DayCoverSales,
            });
            this.ProductList[index]['totalLast3MonthsAVGSalesQuantity'] += Library.valueInt(sale.Last3MonthsAVGSalesQuantity);
            this.ProductList[index]['totalLastMonthSalesQuantity'] += Library.valueInt(sale.LastMonthSalesQuantity);
            this.ProductList[index]['totalUpto'] += Library.valueInt(sale.SalesQuantityUpto);
            this.ProductList[index]['totalStock'] += Library.valueInt(sale.Stock);
            this.ProductList[index]['transitStock'] += Library.valueInt(sale.TransitStock);
            this.ProductList[index]['AllDepoStock'] += Library.valueInt(sale.Stock) + Library.valueInt(sale.TransitStock);
            this.ProductList[index]['totalDayCoverSales'] += Library.valueInt(sale.DayCoverSales);
        }
        setTimeout("scrollToDiv2('divAllDepotSalesProduct" + index + "',100)", 100);
    }
    printData(i) {
        setTimeout("printReportById('divAllDepotSalesProduct" + i + "','All Depot Sales Product')", 500);
    }
    sortData(Data, fieldName) {
        if (Library.getLength(Data) == 0)
            return;
        Data = Library.sortArray(Data, fieldName);
    }
    //// Product Category 
    setProductPriority(productPriority) {
        this.productPriority = productPriority;
        this.filterProducts();
    }
    filterProducts() {
        this.ProductList = JSON.parse(JSON.stringify(this.ProductListFilter));
        if (Library.isNullOrEmpty(this.productPriority))
            return;
        this.ProductList = this.ProductList.filter(item => item.ProductPriorityCode == this.productPriority);
    }
    getBatchStockDetails(item, status) {
        this.selectedProduct = null;
        this.stockStatus = "";
        this.productBatchDetails = [];
        this.productQuantityDetails = [];
        this.selectedProduct = item;
        this.stockStatus = status;
        if (this.stockStatus == 'Progress') {
            this.productionPlanningService.getBatchProgressDetails(this.selectedProduct.ProductID, 0)
                .subscribe(data => this.productBatchDetails = (data), error => AlertMessage.setErrorMessage(error));
            this.productionPlanningService.getInProgressBatchDetails(this.selectedProduct.ProductID, '0')
                .subscribe(data => this.productQuantityDetails = (data), error => AlertMessage.setErrorMessage(error));
        }
        else if (this.stockStatus == 'Release') {
            this.productionPlanningService.getBatchProgressDetails(this.selectedProduct.ProductID, 1)
                .subscribe(data => this.productBatchDetails = (data), error => AlertMessage.setErrorMessage(error));
        }
    }
    // Shared Component
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
};
NationalStockDepotDetails = __decorate([
    Component({
        templateUrl: 'NationalStockDepotDetails.html'
    }),
    __metadata("design:paramtypes", [UserService, ProductService, DepotService, AuthGuard, ProductionPlanningService])
], NationalStockDepotDetails);
export { NationalStockDepotDetails };
// end of main class
//# sourceMappingURL=NationalStockDepotDetails.js.map