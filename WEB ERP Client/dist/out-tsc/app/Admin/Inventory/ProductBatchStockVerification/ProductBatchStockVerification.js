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
//Service
import { UserService } from '../../../services/user.service';
import { MaterialService } from "../../../services/material.service";
import { ProductionPlanningService } from "../../../services/productionPlanning.service";
import { ProductService } from "../../../services/product.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let ProductBatchStockVerification = class ProductBatchStockVerification {
    constructor(authGuard, userService, productService, planningService, materialService) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.productService = productService;
        this.planningService = planningService;
        this.materialService = materialService;
        this.materialTypes = [];
        this.materialCategories = [];
        this.showFilter = false;
        this.materials = [];
        this.filterMaterials = [];
        this.materialDetails = [];
        this.materialName = "";
        this.searchByMaterialCode = "";
        this.subReportName = "";
        this.ProfileMaterial = null;
        this.productMonthBatchTotal = 0;
        this.productMonthGrandTotal1 = 0;
        this.Months = new Array(6);
        this.productTotalMonth = new Array(6);
        this.productbatchQtyMonth = new Array(6);
        this.filterCategoryName = "";
        this.filterMaterialType = "";
        this.filterSourceType = 0;
        this.productTotal = [];
        // ProductList
        this.ProductList = [];
        this.TAB = "";
        this.numbers = new Array(10);
        this.SelectedNumber = -1;
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        for (let n = 1; n <= 6; n++)
            this.Months[n - 1] = moment().add(n - 1, 'months').format('MMM YYYY');
        this.getMaterialTypes();
        this.getMaterialCategories();
        this.getProductList();
    }
    getProductList() {
        AlertMessage.clear();
        this.TAB = "Products";
        this.productService.getProductList()
            .subscribe(data => this.setProductList(data), error => AlertMessage.setErrorMessage(error));
    }
    setProductList(data) {
        this.ProductList = data;
        this.ProductList.forEach(function (product) { product['IsSelected'] = false; });
    }
    loadProductDetails(item, indx) {
        this.SelectedProduct = item;
        this.ProductList[indx].IsSelected = !this.ProductList[indx].IsSelected;
    }
    setNumber(number) {
        this.SelectedNumber = number;
    }
    getProductStockVerification() {
        AlertMessage.clear();
        this.TAB = "Materials";
        this.planningService.getProductStockVerification()
            .subscribe(data => this.setProductStockVerification(data), error => AlertMessage.setErrorMessage(error));
    }
    setProductStockVerification(data) {
        this.materials = data;
        this.materials.forEach(function (item) {
            item['ActualStock'] = Common.getActualFreeStock(item.FreeStock, item.QuarantineQuantity, item.BookingQuantity);
            item['ShortQuantity'] = Library.valueDouble(item['ActualStock']) - Library.valueDouble(item['OneBatchRequiredQuantity']);
        });
        this.filterMaterials = Common.jsonData(this.materials);
        setTimeout("initJS()", 100);
    }
    sortArray(filedName) {
        this.materials = Library.sortArray(this.materials, filedName);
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
    /////// material Details ///////////////////////////////////////////////////////////
    showMaterialDetails(item, indx, search) {
        AlertMessage.clear();
        this.materialDetails = [];
        this.SelectedMaterial = item;
        for (var x = 0; x < this.materials.length; x++) {
            this.materials[x]['IsSelected'] = false;
        }
        this.materials[indx]['IsSelected'] = true;
        this.SelectedMaterial['ActualFreeStock'] = Common.getActualFreeStock(this.SelectedMaterial.FreeStock, this.SelectedMaterial.QuarantineQuantity, this.SelectedMaterial.BookingQuantity);
        this.planningService.getMaterialShortageDetails(this.SelectedMaterial.MaterialCode)
            .subscribe(data => this.setMaterialShortageDetails(data), error => AlertMessage.setErrorMessage(error));
        if (search == 1)
            setTimeout("manualSearch('tblMaterialShortage','" + this.SelectedMaterial.MaterialCode + "')", 10);
    }
    setMaterialShortageDetails(data) {
        this.materialDetails = data;
        for (let x = 0; x < this.materialDetails.length; x++) {
            for (let n = 1; n <= 6; n++)
                this.materialDetails[x][this.getMonthNTotal(n)] = 0.0;
            this.materialDetails[x]['batchTotal'] = 0;
            this.materialDetails[x]['productTotal'] = 0;
        }
        this.productMonthGrandTotal1 = 0;
        this.productMonthBatchTotal = 0;
        for (let x = 0; x < this.materialDetails.length; x++) {
            for (let n = 1; n <= 6; n++)
                this.materialDetails[x][this.getMonthNTotal(n)] = Library.valueDouble(this.materialDetails[x].StandardQuantity) * Library.valueDouble(this.materialDetails[x][this.getMonthNBatchQuantity(n)]);
            let tempproductTotal = 0;
            for (let n = 1; n <= 6; n++)
                tempproductTotal += Library.valueDouble(this.materialDetails[x][this.getMonthNTotal(n)]);
            this.materialDetails[x]['productTotal'] = tempproductTotal;
            this.productMonthGrandTotal1 += tempproductTotal;
            let tempbatchTotal = 0;
            for (let n = 1; n <= 6; n++)
                tempbatchTotal += Library.valueDouble(this.materialDetails[x][this.getMonthNBatchQuantity(n)]);
            this.materialDetails[x]['batchTotal'] = tempbatchTotal;
            this.productMonthBatchTotal += tempbatchTotal;
        }
        for (let n = 1; n <= 6; n++) {
            this.productTotal[this.getproductTotalMonth(n)] = 0;
            this.productTotal[this.getproductbatchQtyMonth(n)] = 0;
        }
        for (let x = 0; x < this.materialDetails.length; x++) {
            for (let n = 1; n <= 6; n++) {
                this.productTotal[this.getproductTotalMonth(n)] += Library.valueDouble(this.materialDetails[x][this.getMonthNTotal(n)]);
                this.productTotal[this.getproductbatchQtyMonth(n)] += Library.valueDouble(this.materialDetails[x][this.getMonthNBatchQuantity(n)]);
            }
        }
    }
    getMaterialTypes() {
        this.materialService.getMaterialTypes()
            .subscribe(data => this.setMaterialTypes(data), error => AlertMessage.setErrorMessage(error));
    }
    setMaterialTypes(data) {
        this.materialTypes = data;
        for (let item of this.materialTypes) {
            item['IsSelected'] = false;
        }
    }
    getMaterialCategories() {
        this.materialService.getMaterialCategories()
            .subscribe(data => this.setMaterialCategories(data), error => AlertMessage.setErrorMessage(error));
    }
    setMaterialCategories(data) {
        this.materialCategories = data;
        for (let item of this.materialCategories) {
            item['IsSelected'] = false;
        }
    }
    showFilterPanel() {
        this.showFilter = !this.showFilter;
    }
    filterBySource(sourceType) {
        this.filterSourceType = sourceType;
    }
    setFilter(FilterSection, FilterValue) {
        this.materials = JSON.parse(JSON.stringify(this.filterMaterials));
        // Material Types
        if (FilterSection == 0)
            this.filterSourceType = Library.valueInt(FilterValue);
        if (this.filterSourceType > 0) {
            let sourceType = "";
            if (this.filterSourceType == 1)
                sourceType = "Local";
            else if (this.filterSourceType == 2)
                sourceType = "Import";
            else if (this.filterSourceType == 3)
                sourceType = "Local/Import";
            this.materials = this.materials.filter(r => r.SourceType == sourceType);
        }
        // Material Types
        if (FilterSection == 1)
            this.filterMaterialType = FilterValue;
        if (this.filterMaterialType != "") {
            this.materials = this.materials.filter(r => r.ProductTypeName == this.filterMaterialType);
        }
        // Category
        if (FilterSection == 2)
            this.filterCategoryName = FilterValue;
        if (this.filterCategoryName != "") {
            this.materials = this.materials.filter(r => r.CategoryName == this.filterCategoryName);
        }
    }
    clearSelection() {
        this.filterCategoryName = "";
        this.filterMaterialType = "";
        this.filterSourceType = 0;
        this.materials = JSON.parse(JSON.stringify(this.filterMaterials));
    }
    // Object Property Name for 6 Months
    getMonthNTotal(N) { return 'Month' + N.toString() + 'Total'; }
    getMonthNBatchQuantity(N) { return 'Month' + N.toString() + 'BatchQuantity'; }
    getproductTotalMonth(N) { return 'ProductMonth' + N.toString() + 'Total'; }
    getproductbatchQtyMonth(N) { return 'ProductMonth' + N.toString() + 'BatchQty'; }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
};
ProductBatchStockVerification = __decorate([
    Component({
        templateUrl: 'ProductBatchStockVerification.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, ProductService, ProductionPlanningService, MaterialService])
], ProductBatchStockVerification);
export { ProductBatchStockVerification };
//# sourceMappingURL=ProductBatchStockVerification.js.map