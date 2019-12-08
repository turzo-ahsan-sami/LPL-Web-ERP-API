var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { AppComponent } from './app.component';
import { NgSelectModule } from '@ng-select/ng-select';
// Layouts
import { PublicLayout } from "./layouts/public.layout";
import { AdminLayout } from "./layouts/admin.layout";
// Components
// public
import { Login } from "./public/login/login";
import { NavbarPublic } from "./public/navbar/navbar";
import { Sidebar } from "./Admin/Sidebar/sidebar";
import { Navbar } from "./Admin/Navbar/navbar";
// IT
import { DatabaseServerMonitor } from "./Admin/IT/DatabaseServerMonitor/DatabaseServerMonitor";
import { UserNotification } from "./Admin/IT/UserNotification/UserNotification";
import { EmailScheduler } from "./Admin/IT/emailScheduler/emailScheduler";
import { EmployeeInformation } from "./Admin/IT/employeeInformation/employeeInformation";
import { UserPrivilege } from "./Admin/IT/userPrivilege/userPrivilege";
import { Menu } from "./Admin/IT/menu/menu";
import { UserDetails } from "./Admin/User/userDetails/userDetails";
import { MISAgent } from "./Admin/IT/MISAgent/MISAgent";
import { DatabaseBackupMonitor } from "./Admin/IT/DatabaseBackupMonitor/DatabaseBackupMonitor";
// CONTROLS
import { DateRangeControl } from "./Admin/Controls/DateRangeControl/DateRangeControl";
import { DataFormat } from "./Admin/Controls/DataFormat/DataFormat";
import { InlineMessage } from "./Admin/Controls/InlineMessage/InlineMessage";
// 404
import { NoPageFound } from "./404/NoPageFound/NoPageFound";
import { NoDataFound } from "./404/NoDataFound/NoDataFound";
import { Alert } from "./404/Alert/Alert";
import { AccessDenied } from "./404/AccessDenied/AccessDenied";
// Dashboard
import { Dashboard } from "./Admin/Dashboard/dashboard";
import { DashboardIT } from "./Admin/Dashboard/dashboardIT/dashboardIT";
import { DashboardSales } from "./Admin/Dashboard/DashboardSales/DashboardSales";
/// SALES
import { SalesDueReport } from "./Admin/Sales/salesDueReport/salesDueReport";
import { DailySalesAnalysis } from "./Admin/Sales/DailySalesAnalysis/DailySalesAnalysis";
import { DailySalesAnalysisDetails } from "./Admin/Sales/DailySalesAnalysis/DailySalesAnalysisDetails/DailySalesAnalysisDetails";
import { ChemistCreditSummary } from "./Admin/Sales/ChemistCreditSummary/ChemistCreditSummary";
import { AllProductSalesComparison } from "./Admin/Sales/AllProductSalesComparison/AllProductSalesComparison";
import { MonthlySalesComparison } from "./Admin/Sales/MonthlySalesComparison/MonthlySalesComparison";
import { MonthlySalesComparisonSubReport } from "./Admin/Sales/MonthlySalesComparison/monthlySalesComparisonSubReport/monthlySalesComparisonSubReport";
import { ProductWiseWeeklySalesQuantity } from "./Admin/Sales/ProductWiseWeeklySalesQuantity/ProductWiseWeeklySalesQuantity";
import { ProductWiseMonthlySalesQuantity } from "./Admin/Sales/ProductWiseMonthlySalesQuantity/ProductWiseMonthlySalesQuantity";
import { ProductWiseMonthlySalesValue } from "./Admin/Sales/ProductWiseMonthlySalesValue/ProductWiseMonthlySalesValue";
import { ProductWiseWeeklySalesValue } from "./Admin/Sales/ProductWiseWeeklySalesValue/ProductWiseWeeklySalesValue";
import { TopBrandWiseZonalPerformance } from "./Admin/Sales/TopBrandWiseZonalPerformance/TopBrandWiseZonalPerformance";
import { SalesCustomReport } from "./Admin/Sales/SalesCustomReport/SalesCustomReport";
import { ProductWiseSalesTarget } from "./Admin/Sales/ProductWiseSalesTarget/ProductWiseSalesTarget";
import { BrandWiseSalesComparison } from "./Admin/Sales/BrandWiseSalesComparison/BrandWiseSalesComparison";
import { AchievementWiseMPOSales } from "./Admin/Sales/AchievementWiseMPOSales/AchievementWiseMPOSales";
import { MPOPerformanceEvaluation } from "./Admin/Sales/MPOPerformanceEvaluation/MPOPerformanceEvaluation";
import { ProductSalesAnalysis } from "./Admin/Sales/ProductSalesAnalysis/ProductSalesAnalysis";
import { EmployeeWiseSales } from "./Admin/Sales/EmployeeWiseSales/EmployeeWiseSales";
import { ProductSalesDetails } from "./Admin/Sales/ProductEmployeeWiseSales/ProductSalesDetails/ProductSalesDetails";
import { ProductEmployeeWiseSales } from "./Admin/Sales/ProductEmployeeWiseSales/ProductEmployeeWiseSales";
import { BrandWiseSalesDetails } from "./Admin/Sales/brandWiseSales/BrandWiseSalesDetails/BrandWiseSalesDetails";
import { BrandWiseSales } from "./Admin/Sales/brandWiseSales/brandWiseSales";
import { DepotTransitAllocationDetails } from "./Admin/Sales/depotTransitStatus/depotTransitAllocationDetails/depotTransitAllocationDetails";
import { DepotTransitTerritoryStatus } from "./Admin/Sales/depotTransitStatus/depotTransitTerritoryStatus/depotTransitTerritoryStatus";
import { DepotTransitStatus } from "./Admin/Sales/depotTransitStatus/depotTransitStatus";
import { EmployeeAchievementWiseSalesAnalysis } from "./Admin/Sales/employeeAchievementWiseSalesAnalysis/employeeAchievementWiseSalesAnalysis";
import { ProductMarketMonitoring } from "./Admin/Sales/productMarketMonitoring/productMarketMonitoring";
import { BrandWiseSalesAnalysis } from "./Admin/Sales/brandWiseSalesAnalysis/brandWiseSalesAnalysis";
import { RegionWiseSales } from "./Admin/Sales/regionWiseSales/regionWiseSales";
import { NationalStockDepotDetails } from "./Admin/Sales/NationalStockDepotDetails/NationalStockDepotDetails";
import { DoctorTerritoryMapping } from "./Admin/Sales/DoctorTerritoryMapping/DoctorTerritoryMapping";
import { TerritoryMarketMapping } from "./Admin/Sales/TerritoryMarketMapping/TerritoryMarketMapping";
import { ConferenceProposalForm } from "./Admin/Sales/ConferenceProposalForm/ConferenceProposalForm";
import { FourPPrescriptionAnalysis } from "./Admin/Sales/FourPPrescriptionAnalysis/FourPPrescriptionAnalysis";
import { GenericWiseShare } from "./Admin/Sales/FourPPrescriptionAnalysis/GenericWiseShare/GenericWiseShare";
import { GenericCompanyShare } from "./Admin/Sales/FourPPrescriptionAnalysis/GenericCompanyShare/GenericCompanyShare";
import { DoctorWiseShare } from "./Admin/Sales/FourPPrescriptionAnalysis/DoctorWiseShare/DoctorWiseShare";
// Distribution
import { DailyDepotCashbook } from "./Admin/Distribution/DailyDepotCashbook/DailyDepotCashbook";
import { DepotWiseMonthlySalesReport } from "./Admin/Distribution/DepotWiseMonthlySalesReport/DepotWiseMonthlySalesReport";
import { DailyDepotSalesClosing } from "./Admin/Distribution/dailyDepotSalesClosing/dailyDepotSalesClosing";
// HRMS
import { SubLocationView } from "./Admin/HRMS/OrganizationalChart/SubLocationView/SubLocationView";
import { EmployeeSignatures } from "./Admin/HRMS/EmployeeSignatures/EmployeeSignatures";
import { OrganizationalChart } from "./Admin/HRMS/OrganizationalChart/OrganizationalChart";
import { Addressbook } from "./Admin/HRMS/addressbook/addressbook";
import { ManualAttendanceEntry } from "./Admin/HRMS/manualAttendanceEntry/manualAttendanceEntry";
//Routing
import { Routing } from './app.route';
//Guard
import { AuthGuard } from './authGuard.guard';
// PIPES 
import { ArraySortPipe } from "./pipes/arraySortPipe.pipe";
import { TableHtmlPipe } from "./pipes/tableHtml.pipe";
import { RemoveZeroPipe } from "./pipes/RemoveZero.pipe";
import { ShortNamePipe } from "./pipes/shortName.pipe";
import { LeoxTimePipe } from "./pipes/LeoxTime.pipe";
import { Leox_CurrencyPipe } from "./pipes/currency.pipe";
import { ChangeStatusPipe } from "./pipes/changeStatus.pipe";
import { PercentCheckPipe } from "./pipes/percentCheck.pipe";
import { AchievementStatusPipe } from "./pipes/achievementStatus.pipe";
import { RemoveZeroOrNullPipe } from "./pipes/removeZeroOrNull.pipe";
import { ValueInShort } from "./pipes/ValueInShort.pipe";
import { FilterPipe } from "./pipes/Filter.pipe";
import { DaysFromDatePipe } from "./pipes/DaysFromDate.pipe";
import { LimitTextPipe } from "./pipes/limitText.pipe";
import { Format_Percentage } from "./pipes/formatPercentage.pipe";
// Services
import { SalesSearchService } from "./services/salesSearch.service";
import { SalesDashboardService } from "./services/SalesDashboard.service";
import { SalesAnalysisService } from "./services/salesAnalysis.service";
import { SalesReportService } from "./services/salesReport.service";
import { SalesOrderService } from "./services/salesOrder.service";
import { MenuService } from "./services/menu.service";
import { UserService } from "./services/user.service";
import { SalesService } from "./services/Sales.service";
import { MISService } from "./services/mis.service";
import { MasterService } from "./services/masterService";
import { HRMSService } from "./services/hrms.service";
import { ProductService } from "./services/product.service";
import { ProductionPlanningService } from "./services/productionPlanning.service";
import { DepotService } from "./services/depot.service";
import { AttendanceService } from "./services/attendance.service";
import { BrandService } from './services/brand.service';
import { SalesMarketService } from './services/salesMarket.service';
import { FourPService } from './services/fourP.service';
import { DailySalesStatus } from './Admin/SharedComponents/DailySalesStatus/DailySalesStatus';
// Directives
import { AutoFocusDirective } from './directives/auto-focus.directive';
let AppModule = class AppModule {
};
AppModule = __decorate([
    NgModule({
        declarations: [
            // Layout
            AppComponent, AdminLayout, PublicLayout, Login, Navbar, Dashboard, Sidebar, Menu,
            NavbarPublic, UserNotification,
            // 404
            NoPageFound, Alert, AccessDenied, NoDataFound, DateRangeControl, DataFormat, InlineMessage,
            // IT
            UserDetails, UserPrivilege, EmployeeInformation, DatabaseServerMonitor,
            MISAgent, DatabaseBackupMonitor,
            // HRMS
            SubLocationView, EmployeeSignatures, OrganizationalChart, Addressbook, ManualAttendanceEntry,
            // Dashboard
            DashboardIT, DashboardSales, DailySalesStatus,
            // Sales
            RegionWiseSales, BrandWiseSalesAnalysis, EmployeeAchievementWiseSalesAnalysis, BrandWiseSales, BrandWiseSalesDetails, ProductEmployeeWiseSales,
            ChemistCreditSummary, SalesCustomReport, DailySalesAnalysis, DailySalesAnalysisDetails, EmployeeWiseSales, AllProductSalesComparison,
            TopBrandWiseZonalPerformance, ProductWiseSalesTarget, ProductSalesAnalysis, ProductWiseMonthlySalesQuantity, ProductWiseMonthlySalesValue,
            ProductWiseWeeklySalesValue, BrandWiseSalesComparison, AchievementWiseMPOSales, MPOPerformanceEvaluation, MonthlySalesComparison,
            ProductWiseWeeklySalesQuantity, MonthlySalesComparisonSubReport, ConferenceProposalForm,
            ProductSalesDetails, ProductMarketMonitoring, DoctorTerritoryMapping, TerritoryMarketMapping,
            FourPPrescriptionAnalysis, GenericWiseShare, DoctorWiseShare, GenericCompanyShare,
            // Distribution
            DepotTransitStatus, DepotTransitTerritoryStatus, DepotTransitAllocationDetails, SalesDueReport, DailyDepotCashbook,
            DepotWiseMonthlySalesReport, NationalStockDepotDetails, DailyDepotSalesClosing,
            // Pipes
            TableHtmlPipe, Leox_CurrencyPipe, LeoxTimePipe, ShortNamePipe, RemoveZeroPipe, ValueInShort, RemoveZeroOrNullPipe, ChangeStatusPipe,
            AchievementStatusPipe, PercentCheckPipe, FilterPipe, ArraySortPipe, DaysFromDatePipe, LimitTextPipe, EmailScheduler, Format_Percentage,
            AutoFocusDirective
        ],
        imports: [
            BrowserModule, HttpClientModule, ReactiveFormsModule, FormsModule, Routing, NgSelectModule
        ],
        providers: [
            AuthGuard, UserService, MenuService, SalesOrderService, SalesReportService, SalesAnalysisService,
            SalesService, MISService, SalesDashboardService, SalesSearchService, AttendanceService,
            MasterService, HRMSService, ProductionPlanningService, DepotService, ProductService, BrandService, SalesMarketService,
            FourPService
            // {provide: LocationStrategy, useClass: PathLocationStrategy}
        ],
        bootstrap: [AppComponent]
    })
], AppModule);
export { AppModule };
//# sourceMappingURL=app.module.js.map