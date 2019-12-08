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
import { LCService } from "../../../services/lc.service";
import { ProductService } from "../../../services/product.service";
import { SupplierService } from "../../../services/supplier.service";
import { ProformaService } from "../../../services/proforma.service";
import { InventoryService } from "../../../services/inventory.service";
import { ProductionPlanningService } from "../../../services/productionPlanning.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let MaterialWorksheet = class MaterialWorksheet {
    constructor(authGuard, lcService, productService, supplierService, inventoryService, proformaService, userService, planningService) {
        this.authGuard = authGuard;
        this.lcService = lcService;
        this.productService = productService;
        this.supplierService = supplierService;
        this.inventoryService = inventoryService;
        this.proformaService = proformaService;
        this.userService = userService;
        this.planningService = planningService;
        this.productPriority = "";
        this.productPriorityList = [];
        this.worksheetMaterials = [];
        this.selectedMaterial = null;
        this.materialWorksheetProduct = [];
        this.Month3 = "";
        this.Month2 = "";
        this.Month1 = "";
        this.Last3Month = "";
        this.totalStandardQuantity = 0;
        this.isFailedToQualifyOneBatch = false;
        // Batch Stock - Progress / Release
        this.selectedBatchStockProduct = null;
        this.stockStatus = "";
        this.productBatchDetails = [];
        this.productQuantityDetails = [];
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.Month3 = moment().startOf('month').subtract(3, 'months').format('L');
        this.Month2 = moment().startOf('month').subtract(2, 'months').format('L');
        this.Month1 = moment().startOf('month').subtract(1, 'months').format('L');
        this.Last3Month = moment().startOf('month').subtract(3, 'months').format('L') + " - " + moment().startOf('month').subtract(1, 'months').format('L');
        this.currentMonth = moment().startOf('month').format('L');
        this.nextMonth = moment().startOf('month').add(1, 'months').format('L');
        this.secondNextMonth = moment().startOf('month').add(2, 'months').format('L');
        this.getInventoryMaterialWorksheet();
    }
    getInventoryMaterialWorksheet() {
        AlertMessage.clear();
        this.worksheetMaterials = [];
        this.materialWorksheetProduct = [];
        this.selectedMaterial = null;
        this.inventoryService.getInventoryMaterialWorksheet()
            .subscribe(data => this.setInventoryMaterialWorksheet(data), error => AlertMessage.setErrorMessage(error));
    }
    setInventoryMaterialWorksheet(data) {
        data.forEach(item => {
            item['ActualFreeStock'] = Library.valueDouble(item.FreeStock) + Library.valueDouble(item.QuarantineQuantity) - Library.valueDouble(item.BookingQuantity);
            item['BatchQualify'] = Math.floor(Library.valueDouble(item['ActualFreeStock']) / Library.valueDouble(item['OneBatchRequiredQuantity']));
            item['IsSelected'] = false;
            // if(Library.isNullOrEmpty(item['FurtherQuantity'])) item['FurtherQuantity'] = 0;
            item['materialWorksheetProduct'] = [];
            item['totalStandardQuantity'] = 0;
            item['totalBatchNo'] = 0;
            item['totalRequiredQuantity'] = 0;
            item['AvailableQuantity'] = 0;
            item['TotalBatchQualified'] = 0;
        });
        this.worksheetMaterials = JSON.parse(JSON.stringify(data));
    }
    getBatchRequired(BatchSize, TargetSales) {
        return Math.ceil(Library.valueDouble(TargetSales) / Library.valueDouble(BatchSize));
    }
    getMaterialWorksheetProduct(item) {
        item['IsSelected'] = !item['IsSelected'];
        if (!item['IsSelected'])
            return;
        this.inventoryService.getMaterialWorksheetProduct(item.MaterialCode)
            .subscribe(data => this.setProductList(item, data), error => AlertMessage.setErrorMessage(error));
    }
    setProductList(item, data) {
        item['materialWorksheetProduct'] = data;
        item['totalStandardQuantity'] = 0;
        this.totalStandardQuantity = Library.getTotalValue(data, 'StandardQuantity');
        let ActualFreeStock = Library.valueDouble(item['ActualFreeStock']) + Library.valueDouble(item['FurtherQuantity']);
        let MaxBatchNumber = Math.floor(ActualFreeStock / this.totalStandardQuantity);
        var DistributedMonth = 3;
        this.isFailedToQualifyOneBatch = false;
        if (ActualFreeStock < this.totalStandardQuantity)
            this.isFailedToQualifyOneBatch = true;
        // console.log(MaxBatchNumber);
        item['materialWorksheetProduct'].forEach(product => {
            item['totalStandardQuantity'] += Library.valueDouble(product['StandardQuantity']);
            product['Batch1'] = MaxBatchNumber;
            product['Month1BatchRequired'] = this.getBatchRequired(product['BatchSize'], product['ForecastMonth1']);
            product['Month2BatchRequired'] = this.getBatchRequired(product['BatchSize'], product['ForecastMonth2']);
            product['Month3BatchRequired'] = this.getBatchRequired(product['BatchSize'], product['ForecastMonth3']);
            // Checking for 3 month
            DistributedMonth = 3;
            var DistributedBatchQuantity = Math.floor(MaxBatchNumber / DistributedMonth);
            if (DistributedBatchQuantity <= Library.valueDouble(product['Month1BatchRequired']))
                DistributedBatchQuantity = 0;
            // Checking for 2 month
            if (DistributedBatchQuantity == 0) {
                DistributedMonth = 2;
                DistributedBatchQuantity = Math.floor(MaxBatchNumber / DistributedMonth);
                if (DistributedBatchQuantity <= Library.valueDouble(product['Month1BatchRequired']))
                    DistributedBatchQuantity = 0;
            }
            // Checking for 1 month
            if (DistributedBatchQuantity == 0) {
                DistributedMonth = 1;
                DistributedBatchQuantity = Math.floor(MaxBatchNumber / DistributedMonth);
                if (DistributedBatchQuantity <= Library.valueDouble(product['Month1BatchRequired']))
                    DistributedBatchQuantity = 0;
            }
            // console.log(DistributedBatchQuantity, this.isFailedToQualifyOneBatch);
            if (DistributedBatchQuantity > 0) {
                if (Library.valueDouble(product['Month1BatchRequired']) < DistributedBatchQuantity)
                    product['Batch1'] = product['Month1BatchRequired'];
                else
                    product['Batch1'] = DistributedBatchQuantity;
                if (Library.valueDouble(product['Month2BatchRequired']) < DistributedBatchQuantity)
                    product['Batch2'] = product['Month2BatchRequired'];
                else
                    product['Batch2'] = DistributedBatchQuantity;
                if (Library.valueDouble(product['Month3BatchRequired']) < DistributedBatchQuantity)
                    product['Batch3'] = product['Month3BatchRequired'];
                else
                    product['Batch3'] = DistributedBatchQuantity;
            }
            else if (MaxBatchNumber > 0) {
                product['Batch1'] = MaxBatchNumber;
                product['Batch2'] = MaxBatchNumber;
                product['Batch3'] = MaxBatchNumber;
            }
            product['RequiredQuantity'] = Library.valueDouble(product['StandardQuantity']) * (Library.valueDouble(product['Batch1']) + Library.valueDouble(product['Batch2']) + Library.valueDouble(product['Batch3']));
        });
        this.calculateTotal(item);
    }
    batchInput(item, event, batchMonth) {
        if (batchMonth == 1)
            item['materialWorksheetProduct'].forEach(product => { product['Batch1'] = Library.valueDouble(event.target.value); });
        if (batchMonth == 2)
            item['materialWorksheetProduct'].forEach(product => { product['Batch2'] = Library.valueDouble(event.target.value); });
        if (batchMonth == 3)
            item['materialWorksheetProduct'].forEach(product => { product['Batch3'] = Library.valueDouble(event.target.value); });
        this.calculateTotal(item);
    }
    calculateTotal(item) {
        item['totalBatch1'] = 0;
        item['totalBatch2'] = 0;
        item['totalBatch3'] = 0;
        item['totalRequiredQuantity'] = 0;
        item['materialWorksheetProduct'].forEach(product => {
            item['totalBatch1'] += Library.valueDouble(product['Batch1']);
            item['totalBatch2'] += Library.valueDouble(product['Batch2']);
            item['totalBatch3'] += Library.valueDouble(product['Batch3']);
            product['BatchTotal'] = Library.valueDouble(product['Batch1']) + Library.valueDouble(product['Batch2']) + Library.valueDouble(product['Batch3']);
            product['IndvQualified'] = Math.floor(Library.valueDouble(item['ActualFreeStock']) / Library.valueDouble(product['StandardQuantity']));
            product['RequiredQuantity'] = Library.valueDouble(product['StandardQuantity']) * (Library.valueDouble(product['Batch1']) + Library.valueDouble(product['Batch2']) + Library.valueDouble(product['Batch3']));
            product['OutputBatchQty'] = Library.valueDouble(product['BatchTotal']) * Library.valueDouble(product['BatchSize']);
            product['DayCoverSale'] = Library.valueDouble(product['OutputBatchQty']) / (Library.valueDouble(product['Month1Quantity']) / 28);
            // Day Cover Sale = Output Batch Quantity / ( LastMonthSales / 28 );
            item['totalRequiredQuantity'] += Library.valueDouble(product['RequiredQuantity']);
        });
        item['BatchTotal'] = Library.valueDouble(item['totalBatch1']) + Library.valueDouble(item['totalBatch2']) + Library.valueDouble(item['totalBatch3']);
        item['TotalBatchQualified'] = Math.floor(Library.valueDouble(item['ActualFreeStock']) / Library.valueDouble(item['totalStandardQuantity']));
        item['AvailableQuantity'] = Library.valueDouble(item['ActualFreeStock']) + Library.valueDouble(item['FurtherQuantity']) - Library.valueDouble(item['totalRequiredQuantity']);
    }
    getBatchStockDetails(product, status) {
        this.selectedBatchStockProduct = null;
        this.stockStatus = "";
        this.productBatchDetails = [];
        this.productQuantityDetails = [];
        this.selectedBatchStockProduct = product;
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
    getShortForm(SourceType) {
        SourceType = SourceType.toLowerCase();
        if (SourceType == "local")
            return "L";
        else if (SourceType == "import")
            return "I";
        else
            return "L/I";
    }
    sortArray(Data, fieldName) { Data = Library.sortArray(Data, fieldName); }
    printReport(id) { setTimeout("printReportById('" + id + "', 'Material Worksheet')", 500); }
    exportReport(id) { setTimeout("tableToExcelByID('" + id + "', 'Material Worksheet')", 500); }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
};
MaterialWorksheet = __decorate([
    Component({
        templateUrl: 'MaterialWorksheet.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, LCService, ProductService, SupplierService, InventoryService, ProformaService, UserService, ProductionPlanningService])
], MaterialWorksheet);
export { MaterialWorksheet };
// End of MAIN CLASS
//# sourceMappingURL=MaterialWorksheet.js.map