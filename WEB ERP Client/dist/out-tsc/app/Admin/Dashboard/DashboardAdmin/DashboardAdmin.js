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
import { FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
//Service
import { UserService } from '../../../services/user.service';
import { DashboardService } from '../../../services/dashboard.service';
import { MISService } from '../../../services/mis.service';
import { InventoryService } from "../../../services/inventory.service";
import { ProductionPlanningService } from "../../../services/productionPlanning.service";
import { SalesDashboardService } from '../../../services/SalesDashboard.service';
import { ComparativeStudyService } from "../../../services/comparativeStudy.service";
//Guard
import { AuthGuard } from '../../../authGuard.guard';
import { Departments } from '../../../classes/Departments.class';
let DashboardAdmin = class DashboardAdmin {
    constructor(fb, router, authGuard, userService, dashboardService, misService, inventoryService, comparativeStudy, planningService, salesDashboardService) {
        this.fb = fb;
        this.router = router;
        this.authGuard = authGuard;
        this.userService = userService;
        this.dashboardService = dashboardService;
        this.misService = misService;
        this.inventoryService = inventoryService;
        this.comparativeStudy = comparativeStudy;
        this.planningService = planningService;
        this.salesDashboardService = salesDashboardService;
        this.message = "";
        this.errors = "";
        this.isMDRightPanel = false;
        this.CSPendingForApproval = [];
        this.QuotationSuppliers = [];
        this.ApprovalCSSupplier = [];
        this.ApprovalRemarks = "";
        this.Remarks = "";
        this.isSupplierPanel = false;
        this.suppliers = [];
        this.isMaterialPanel = false;
        this.materialPurchaseHistory = [];
        this.departments = new Departments();
        this.topSellingBrands = [];
        this.chartValues = "";
        this.currMonth = "";
        this.prevMonth = "";
        this.currentMonth = "";
        this.PreviousMonth1 = "";
        this.PreviousMonth2 = "";
        this.brandWiseDetails = [];
        this.openedBrandName = [];
        this.index = -1;
        this.isBrandWiseDetails = false;
        this.brandWiseCurrentMonthSalestotal = 0;
        this.brandWisePreviousMonth1Salestotal = 0;
        this.brandWiseCurrentMonthGrowth = 0;
        this.brandWisePreviousMonth1Growth = 0;
        this.brandWisePreviousMonth2Salestotal = 0;
        this.CSTotalAmount = 0;
    }
    ngOnInit() {
        setTimeout("showLoader()", 100);
        this.message = this.errors = "";
        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
        this.currMonth = Library.getCurrentMonthName();
        this.prevMonth = Library.getPreviousMonthName();
        this.currentMonth = moment().subtract(0, 'months');
        this.PreviousMonth1 = moment().subtract(1, 'months');
        this.PreviousMonth2 = moment().subtract(2, 'months');
        if (this.user.department == this.departments.Information_Technology || this.user.department == this.departments.Admin) {
            this.loadTopSellingBrand(10);
        }
        else if (this.user.department == this.departments.PMD)
            this.router.navigate(['pmd/dashboard']);
        else if (this.user.department == this.departments.Sales)
            this.router.navigate(['sales/dashboard']);
        else if (this.user.department == this.departments.Commercial)
            this.router.navigate(['commercial/dashboard']);
        else if (this.user.department == this.departments.Distribution)
            this.router.navigate(['distribution/dashboard']);
        else if (this.user.department == this.departments.Human_Resource)
            this.router.navigate(['hr/dashboard']);
        else if (this.user.department == this.departments.Supply_Chain_Management)
            this.router.navigate(['commercial/dashboard']);
        else
            this.router.navigate(['hrms/addressbook']);
        this.getPendingCSForManagement();
        setTimeout("hideLoader()", 2000);
        setTimeout("initJS()", 100);
    }
    // ---------------------------------------------------------------------------------------------------------------------------------------------
    // class methods
    // Management
    getPendingCSForManagement() {
        this.comparativeStudy.getManagementCSlist(0)
            .subscribe(data => this.setManagementCSlist(data), error => AlertMessage.Error = error);
    }
    setManagementCSlist(data) {
        this.CSPendingForApproval = data;
        this.CSTotalAmount = 0;
        var totalAmount = 0;
        this.CSPendingForApproval.forEach(function (item) {
            var amount = Library.valueDouble(Library.valueDouble(item.Quantity) * Library.valueDouble(item.Price));
            item['Amount'] = amount;
            totalAmount += amount;
        });
        this.CSTotalAmount = totalAmount;
        setTimeout("initJS()", 100);
    }
    // Supplier && material Purchase History
    openSupplierPurchaseHistory(supplier) {
        this.suppliername = supplier.SupplierName;
        this.supplierHistory = [];
        this.isSupplierPanel = true;
        this.isMaterialPanel = false;
        this.inventoryService.getSupplierPurchaseHistory(supplier.SelectedSupplierID)
            .subscribe(data => this.supplierHistory = (data), error => AlertMessage.Error = error);
    }
    openMaterialPurchaseHistory(material) {
        this.MaterialName = material.MaterialName;
        this.isSupplierPanel = false;
        this.materialPurchaseHistory = [];
        this.isMaterialPanel = true;
        this.planningService.getMaterialPurchaseHistory(material.MaterialCode)
            .subscribe(data => this.materialPurchaseHistory = (data), error => AlertMessage.Error = error);
    }
    // End of Supplier && material Purchase History
    // New data
    IsNewData(ApprovedOn) {
        return Library.isNewData(ApprovedOn);
    }
    loadTopSellingBrand(TopNumber) {
        this.salesDashboardService.loadTopSellingBrand(TopNumber)
            .subscribe(data => this.setReport(data), error => AlertMessage.Error = error);
    }
    setReport(data) {
        this.topSellingBrands = Config.log(data);
        this.chartValues = "";
        for (var x = 0; x < this.topSellingBrands.length; x++) {
            this.chartValues += this.topSellingBrands[x]['BrandName'].replace(',', ' ') + "," + this.topSellingBrands[x]['CurrentMonthSales'] + "," + this.topSellingBrands[x]['LastMonthSales'] + ";";
            this.topSellingBrands[x]['IsSelected'] = false;
        }
        setTimeout("showTopProductsChart('Top 10 Selling Brands',950,500,70)", 200);
    }
    getBrandWiseSalesDetails(brand, index) {
        this.brandWiseDetails = [];
        this.brandWiseCurrentMonthSalestotal = 0;
        this.brandWisePreviousMonth1Salestotal = 0;
        this.brandWisePreviousMonth2Salestotal = 0;
        this.brandWiseCurrentMonthGrowth = 0;
        this.brandWisePreviousMonth1Growth = 0;
        for (let i = 0; i < this.topSellingBrands.length; i++) {
            if (i == index)
                continue;
            else
                this.topSellingBrands[i].IsSelected = false;
        }
        this.topSellingBrands[index].IsSelected = !this.topSellingBrands[index].IsSelected;
        this.openedBrandName = brand.BrandName;
        if (this.topSellingBrands[index].IsSelected) {
            this.isBrandWiseDetails = true;
            this.salesDashboardService.loadBrandZoneSales(brand.BrandId)
                .subscribe(data => this.setBrandWiseSalesDetails(data), error => AlertMessage.Error = error);
        }
        else
            this.isBrandWiseDetails = false;
    }
    setBrandWiseSalesDetails(data) {
        this.brandWiseCurrentMonthSalestotal = 0;
        this.brandWisePreviousMonth1Salestotal = 0;
        this.brandWisePreviousMonth2Salestotal = 0;
        this.brandWiseCurrentMonthGrowth = 0;
        this.brandWisePreviousMonth1Growth = 0;
        for (var x = 0; x < data.length; x++) {
            data[x]['CurrentMonthGrowth'] = Library.getGrowth(Library.valueDouble(data[x]['CurrentMonthSales']), Library.valueDouble(data[x]['PreviousMonth1Sales']));
            data[x]['PreviousMonth1Growth'] = Library.getGrowth(Library.valueDouble(data[x]['PreviousMonth1Sales']), Library.valueDouble(data[x]['PreviousMonth2Sales']));
        }
        for (var x = 0; x < data.length; x++) {
            this.brandWiseCurrentMonthSalestotal += Library.valueDouble(data[x]['CurrentMonthSales']);
            this.brandWisePreviousMonth1Salestotal += Library.valueDouble(data[x]['PreviousMonth1Sales']);
            this.brandWisePreviousMonth2Salestotal += Library.valueDouble(data[x]['PreviousMonth2Sales']);
        }
        this.brandWiseCurrentMonthGrowth = Library.getGrowth(Library.valueDouble(this.brandWiseCurrentMonthSalestotal), Library.valueDouble(this.brandWisePreviousMonth1Salestotal));
        this.brandWisePreviousMonth1Growth = Library.getGrowth(Library.valueDouble(this.brandWisePreviousMonth1Salestotal), Library.valueDouble(this.brandWisePreviousMonth2Salestotal));
        this.brandWiseDetails = data;
    }
    sortBrandWiseSalesDate(fieldName) {
        this.brandWiseDetails = Library.sortArray(this.brandWiseDetails, fieldName);
    }
    getSuppliersForApproval(item) {
        this.SelectedCSMaterial = item;
        this.comparativeStudy.getComparativeStudyMaterialSupplier(item.CSID, item.MaterialCode)
            .subscribe(data => this.ApprovalCSSupplier = data, error => AlertMessage.Error = error);
        this.comparativeStudy.getQuotationMaterialSupplier(item.RequisitionCode, item.MaterialCode)
            .subscribe(data => this.setQuotationSuppliers(data), error => AlertMessage.Error = error);
    }
    setQuotationSuppliers(data) {
        this.QuotationSuppliers = data;
        this.QuotationSuppliers[0]['IsSelected'] = true;
        setTimeout("initJS()", 100);
    }
    ApproveCS() {
        var log = [];
        this.CSPendingForApproval.forEach(function (item) {
            log.push({
                'MaterialCode': item.MaterialCode,
                'CSID': item.CSID
            });
        });
        var data = Library.encode(log);
        this.comparativeStudy.approveCSfromManagement(data, this.user['employeeid'], this.ApprovalRemarks)
            .subscribe(res => this.setApprovalSuccess(), err => this.errors = this.authGuard.setErrorMessage(err));
    }
    setApprovalSuccess() {
        this.message = "Successfully approved the CS";
        this.getPendingCSForManagement();
    }
};
DashboardAdmin = __decorate([
    Component({
        templateUrl: 'DashboardAdmin.html'
    }),
    __metadata("design:paramtypes", [FormBuilder, Router, AuthGuard, UserService, DashboardService,
        MISService, InventoryService, ComparativeStudyService, ProductionPlanningService, SalesDashboardService])
], DashboardAdmin);
export { DashboardAdmin };
// End of main class
//# sourceMappingURL=DashboardAdmin.js.map