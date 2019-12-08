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
import { ProductionPlanningService } from "../../../services/productionPlanning.service";
import { InventoryService } from "../../../services/inventory.service";
import { ProductService } from "../../../services/product.service";
import { MaterialService } from "../../../services/material.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
let MaterialShortageReport = class MaterialShortageReport {
    constructor(authGuard, userService, productService, planningService, inventoryService, materialService) {
        this.authGuard = authGuard;
        this.userService = userService;
        this.productService = productService;
        this.planningService = planningService;
        this.inventoryService = inventoryService;
        this.materialService = materialService;
        this.MonthName = 1;
        this.isTab1Active = "active";
        this.isTab2Active = "";
        this.materialTypes = [];
        this.materialCategories = [];
        this.productPriority = "";
        this.productPriorityList = [];
        this.shortageMaterials = [];
        this.materialProducts = [];
        this.AllShortageMaterials = [];
        this.FilteredShortageMaterials = [];
        this.monthlyNegativeMaterials = [];
        this.materialTypeName = "";
        this.materialCategoryName = "";
        this.materialName = "";
        this.searchByMaterialCode = "";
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
        this.showProductReport = false;
        this.showFilter = false;
        this.filterCategoryName = "";
        this.filterMaterialType = "";
        this.filterSourceType = 0;
        this.compareIndex = 0;
        this.subReportName = "";
        this.ProfileMaterial = null;
        this.IntermediateMaterialDetails = [];
    }
    ngOnInit() {
        AlertMessage.init();
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.month0 = moment().subtract(1, 'months').format('L');
        this.month1 = moment().format('L');
        this.month2 = moment().add(1, 'months').format('L');
        this.month3 = moment().add(2, 'months').format('L');
        this.month4 = moment().add(3, 'months').format('L');
        this.month5 = moment().add(4, 'months').format('L');
        this.month6 = moment().add(5, 'months').format('L');
        this.getShortageMaterials();
    }
    ///////////////////////////////////////////////////////////////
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
    /////////////////////////////////////////////////////////////////
    clear() {
        this.shortageMaterials = [];
        this.AllShortageMaterials = [];
        this.FilteredShortageMaterials = [];
        this.monthlyNegativeMaterials = [];
        this.materialTypeName = "";
        this.materialCategoryName = "";
        this.materialName = "";
    }
    getShortageMaterials() {
        AlertMessage.clear();
        this.clear();
        this.inventoryService.getMaterialShortage()
            .subscribe(data => this.setShortageMaterials((data)), error => AlertMessage.setErrorMessage(error));
    }
    setShortageMaterials(data) {
        this.AllShortageMaterials = data;
        for (let item of this.AllShortageMaterials) {
            item['materialMonthTotal'] = 0;
        }
        Common.AgeCalculation(this.AllShortageMaterials, 'Age', 'RequisitionDate');
        for (let x = 0; x < this.AllShortageMaterials.length; x++) {
            let temp = Math.abs(Library.valueDouble(this.AllShortageMaterials[x].Month1Stock))
                + Math.abs(Library.valueDouble(this.AllShortageMaterials[x].Month2Stock))
                + Math.abs(Library.valueDouble(this.AllShortageMaterials[x].Month3Stock))
                + Math.abs(Library.valueDouble(this.AllShortageMaterials[x].Month4Stock))
                + Math.abs(Library.valueDouble(this.AllShortageMaterials[x].Month5Stock))
                + Math.abs(Library.valueDouble(this.AllShortageMaterials[x].Month6Stock));
            this.AllShortageMaterials[x]['materialMonthTotal'] += temp;
            this.AllShortageMaterials[x]['month1NegativeReq'] = Library.valueDouble(this.AllShortageMaterials[x].RequisitionQuantity) - Math.abs(Library.valueDouble(this.AllShortageMaterials[x].Month1Stock));
            this.AllShortageMaterials[x]['month2NegativeReq'] = Library.valueDouble(this.AllShortageMaterials[x].RequisitionQuantity) - Math.abs(Library.valueDouble(this.AllShortageMaterials[x].Month2Stock));
            this.AllShortageMaterials[x]['month3NegativeReq'] = Library.valueDouble(this.AllShortageMaterials[x].RequisitionQuantity) - Math.abs(Library.valueDouble(this.AllShortageMaterials[x].Month3Stock));
            this.AllShortageMaterials[x]['month4NegativeReq'] = Library.valueDouble(this.AllShortageMaterials[x].RequisitionQuantity) - Math.abs(Library.valueDouble(this.AllShortageMaterials[x].Month4Stock));
            this.AllShortageMaterials[x]['month5NegativeReq'] = Library.valueDouble(this.AllShortageMaterials[x].RequisitionQuantity) - Math.abs(Library.valueDouble(this.AllShortageMaterials[x].Month5Stock));
            this.AllShortageMaterials[x]['month6NegativeReq'] = Library.valueDouble(this.AllShortageMaterials[x].RequisitionQuantity) - Math.abs(Library.valueDouble(this.AllShortageMaterials[x].Month6Stock));
        }
        this.shortageMaterials = JSON.parse(JSON.stringify(this.AllShortageMaterials));
    }
    // product priorities
    getProductPriorityList() {
        AlertMessage.clear();
        this.productService.getProductPriorityList()
            .subscribe(data => this.setProductPriorityList(data), error => AlertMessage.setErrorMessage(error));
    }
    setProductPriorityList(data) {
        this.productPriorityList = data;
    }
    setProductPriority(productPriority) {
        if (this.productPriority != productPriority)
            this.productPriority = productPriority;
        else if (this.productPriority == productPriority)
            this.productPriority = "";
        this.shortageMaterials = Common.filterData(this.AllShortageMaterials, 'ProductPriorityCode', this.productPriority);
    }
    ///////////// Negative Summary Tab ///////////////////////////
    loadNegativeSummary(month) {
        this.isTab1Active = "";
        this.isTab2Active = "active";
        this.FilteredShortageMaterials = JSON.parse(JSON.stringify(this.AllShortageMaterials));
        this.monthlyNegativeMaterials = JSON.parse(JSON.stringify(this.AllShortageMaterials));
        if (month == 1) {
            this.MonthName = 1;
            this.monthlyNegativeMaterials = JSON.parse(JSON.stringify(this.FilteredShortageMaterials.filter(r => r.Month1Stock < 0)));
        }
        else if (month == 2) {
            this.MonthName = 2;
            this.monthlyNegativeMaterials = JSON.parse(JSON.stringify(this.FilteredShortageMaterials.filter(r => r.Month2Stock < 0)));
        }
        else if (month == 3) {
            this.MonthName = 3;
            this.monthlyNegativeMaterials = JSON.parse(JSON.stringify(this.FilteredShortageMaterials.filter(r => r.Month3Stock < 0)));
        }
        else if (month == 4) {
            this.MonthName = 4;
            this.monthlyNegativeMaterials = JSON.parse(JSON.stringify(this.FilteredShortageMaterials.filter(r => r.Month4Stock < 0)));
        }
        else if (month == 5) {
            this.MonthName = 5;
            this.monthlyNegativeMaterials = JSON.parse(JSON.stringify(this.FilteredShortageMaterials.filter(r => r.Month5Stock < 0)));
        }
        else if (month == 6) {
            this.MonthName = 6;
            this.monthlyNegativeMaterials = JSON.parse(JSON.stringify(this.FilteredShortageMaterials.filter(r => r.Month6Stock < 0)));
        }
        this.sortMaterial(month);
    }
    ///////// Actual Free Stock ////////////////////
    getActualFreeStock(item) {
        var actualFreeStock = Library.valueDouble(item.FreeStock) + Library.valueDouble(item.QuarantineQuantity) - Library.valueDouble(item.BookingQuantity);
        return actualFreeStock;
    }
    /////// material Details ///////////////////////////////////////////////////////////
    showMaterialDetails(item, indx, num, search) {
        this.materialDetails = [];
        for (var x = 0; x < this.monthlyNegativeMaterials.length; x++) {
            this.monthlyNegativeMaterials[x]['IsSelected'] = false;
        }
        for (var x = 0; x < this.shortageMaterials.length; x++) {
            this.shortageMaterials[x]['IsSelected'] = false;
        }
        if (num == 1) {
            this.monthlyNegativeMaterials[indx]['IsSelected'] = true;
        }
        else if (num == 2) {
            this.shortageMaterials[indx]['IsSelected'] = true;
        }
        this.isMaterialDetailsPanel = true;
        this.MaterialName = item.MaterialName;
        this.searchByMaterialCode = this.MaterialCode = item.MaterialCode;
        this.FreeStock = item.FreeStock;
        this.QuarantineQuantity = item.QuarantineQuantity;
        this.RequisitionQuantity = item.RequisitionQuantity;
        this.BookingQuantity = item.BookingQuantity;
        this.ActualFreeStock = Library.valueDouble(item.FreeStock) + Library.valueDouble(item.QuarantineQuantity) - Library.valueDouble(item.BookingQuantity);
        this.planningService.getMaterialShortageDetails(item.MaterialCode)
            .subscribe(data => this.setMaterialShortageDetails(data), error => AlertMessage.setErrorMessage(error));
        if (search == 1)
            setTimeout("manualSearch('tblMaterialShortage','" + item.MaterialCode + "')", 10);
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
    showFilterPanel() {
        if (this.showFilter)
            this.showFilter = false;
        else
            this.showFilter = true;
        if (this.materialTypes.length == 0) {
            this.getMaterialTypes();
            this.getMaterialCategories();
            this.getProductPriorityList();
        }
    }
    getIntermediateMaterialDetails(item) {
        this.SelectedMaterial = item;
        this.planningService.getIntermediateMaterialDetails(this.SelectedMaterial.MaterialCode)
            .subscribe(data => this.IntermediateMaterialDetails = (data), error => AlertMessage.setErrorMessage(error));
    }
    getMaterialProfile(item) {
        this.subReportName = "";
        this.ProfileMaterial = item;
        setTimeout(() => { this.subReportName = 'MaterialProfile'; }, 500);
    }
    getReqQtyDetails(item) {
        this.subReportName = "";
        this.ProfileMaterial = item;
        setTimeout(() => { this.subReportName = 'ReqQtyDetails'; }, 500);
    }
    getBookingQtyDetails(item) {
        this.subReportName = "";
        this.ProfileMaterial = item;
        setTimeout(() => { this.subReportName = 'BookingQtyDetails'; }, 500);
    }
    getQuarantineDetails(item) {
        this.subReportName = "";
        this.ProfileMaterial = item;
        setTimeout(() => { this.subReportName = 'QuarantineDetails'; }, 500);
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
    filterBySource(sourceType) {
        this.filterSourceType = sourceType;
    }
    setFilter(FilterSection, FilterValue) {
        this.shortageMaterials = this.AllShortageMaterials;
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
            this.shortageMaterials = JSON.parse(JSON.stringify(this.shortageMaterials.filter(r => r.SourceType === sourceType)));
        }
        // Material Types
        if (FilterSection == 1)
            this.filterMaterialType = FilterValue;
        if (this.filterMaterialType != "") {
            this.shortageMaterials = JSON.parse(JSON.stringify(this.shortageMaterials.filter(r => r.MaterialType === this.filterMaterialType)));
        }
        // Category
        if (FilterSection == 2)
            this.filterCategoryName = FilterValue;
        if (this.filterCategoryName != "") {
            this.shortageMaterials = JSON.parse(JSON.stringify(this.shortageMaterials.filter(r => r.MaterialCategory === this.filterCategoryName)));
        }
    }
    clearSelection() {
        this.filterCategoryName = "";
        this.filterMaterialType = "";
        this.filterSourceType = 0;
        this.shortageMaterials = this.AllShortageMaterials;
    }
    sortMaterial(filedName) {
        if (this.shortageMaterials == null || this.shortageMaterials == [])
            this.shortageMaterials = this.AllShortageMaterials;
        this.shortageMaterials = Library.sortArray(this.shortageMaterials, filedName);
    }
    sortArray(filedName) {
        this.shortageMaterials = Library.sortArray(this.shortageMaterials, filedName);
    }
    isLeadTimeSafeQuantity(item) {
        if (item.LeadTime < 30) {
        }
        else if (item.LeadTime < 60) {
        }
        else if (item.LeadTime < 90) {
        }
        else if (item.LeadTime < 150) {
        }
        return true;
    }
    // Shared Component
    setReferenceModule(ModuleName = '', RefCode) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
};
MaterialShortageReport = __decorate([
    Component({
        templateUrl: 'MaterialShortageReport.html'
    }),
    __metadata("design:paramtypes", [AuthGuard, UserService, ProductService, ProductionPlanningService, InventoryService, MaterialService])
], MaterialShortageReport);
export { MaterialShortageReport };
// End of MAIN CLASS
//# sourceMappingURL=MaterialShortageReport.js.map