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
// Layouts
import { PublicLayout } from "./layouts/public.layout";
import { AdminLayout } from "./layouts/admin.layout";
// Components
import { SharedComponentInvoker } from "./Admin/SharedComponents/SharedComponentInvoker/SharedComponentInvoker";
// public
import { Login } from "./public/login/login";
import { VendorQuotationEntry } from "./public/VendorQuotationEntry/VendorQuotationEntry";
import { NavbarPublic } from "./public/navbar/navbar";
import { Sidebar } from "./Admin/Sidebar/sidebar";
import { Navbar } from "./Admin/Navbar/navbar";
// IT
import { DatabaseServerMonitor } from "./Admin/IT/DatabaseServerMonitor/DatabaseServerMonitor";
import { UserNotification } from "./Admin/IT/UserNotification/UserNotification";
import { EmailScheduler } from "./Admin/IT/emailScheduler/emailScheduler";
import { Test } from "./Admin/IT/test/test";
import { TestSub } from "./Admin/IT/testSub/testSub";
import { SubReport } from "./Admin/IT/subReport/subReport";
import { EmployeeInformation } from "./Admin/IT/employeeInformation/employeeInformation";
import { Document } from "./Admin/IT/document/document";
import { Workstation } from "./Admin/IT/workstation/workstation";
import { UserPrivilege } from "./Admin/IT/userPrivilege/userPrivilege";
import { Menu } from "./Admin/IT/menu/menu";
import { UserDetails } from "./Admin/User/userDetails/userDetails";
import { MISAgent } from "./Admin/IT/MISAgent/MISAgent";
import { DatabaseBackupMonitor } from "./Admin/IT/DatabaseBackupMonitor/DatabaseBackupMonitor";
import { ERPHelper } from "./Admin/IT/ERPHelper/erphelper";
// CONTROLS
import { DateRangeControl } from "./Admin/Controls/DateRangeControl/DateRangeControl";
import { PrintHeader } from "./Admin/Controls/PrintHeader/PrintHeader";
import { InlineMessage } from "./Admin/Controls/InlineMessage/InlineMessage";
import { DataFormat } from "./Admin/Controls/DataFormat/DataFormat";
// 404
import { NoPageFound } from "./404/NoPageFound/NoPageFound";
import { NoDataFound } from "./404/NoDataFound/NoDataFound";
import { Canceled } from "./404/Canceled/Canceled";
import { Alert } from "./404/Alert/Alert";
import { AccessDenied } from "./404/AccessDenied/AccessDenied";
// Dashboard
import { Dashboard } from "./Admin/Dashboard/dashboard";
import { DashboardIT } from "./Admin/Dashboard/dashboardIT/dashboardIT";
import { DashboardHR } from "./Admin/Dashboard/DashboardHR/DashboardHR";
import { DashboardAccount } from "./Admin/Dashboard/DashboardAccount/DashboardAccount";
import { DashboardAdmin } from "./Admin/Dashboard/DashboardAdmin/DashboardAdmin";
import { DashboardSales } from "./Admin/Dashboard/DashboardSales/DashboardSales";
import { DashboardDistribution } from "./Admin/Dashboard/DashboardDistribution/DashboardDistribution";
import { DashboardCommercial } from "./Admin/Dashboard/DashboardCommercial/DashboardCommercial";
import { DashboardPMD } from "./Admin/Dashboard/DashboardPMD/DashboardPMD";
import { DashboardPPIC } from "./Admin/Dashboard/DashboardPPIC/DashboardPPIC";
import { GeneralReport } from "./Admin/Dashboard/GeneralReport/GeneralReport";
// ACCOUNTS
import { AccountBillReceive } from "./Admin/Accounts/AccountBillReceive/AccountBillReceive";
import { AdvanceRequisitionApproval } from "./Admin/Accounts/AdvanceRequisitionApproval/AdvanceRequisitionApproval";
import { BillReview } from "./Admin/Accounts/BillReview/BillReview";
import { BillSubmit } from "./Admin/Inventory/BillSubmit/BillSubmit";
import { CollectionDepositRemittance } from "./Admin/Sales/collectionDepositRemittance/collectionDepositRemittance";
import { RemittanceConfirmation } from "./Admin/Sales/remittanceConfirmation/remittanceConfirmation";
import { DailyDepotCashbook } from "./Admin/Accounts/DailyDepotCashbook/DailyDepotCashbook";
import { AccountReceiptsPayment } from "./Admin/Accounts/DailyDepotCashbook/AccountReceiptsPayment/AccountReceiptsPayment";
// Inventory
import { ProductForecastReport } from "./Admin/Inventory/ProductForecastReport/ProductForecastReport";
import { ProductionTransferStatement } from "./Admin/Inventory/ProductionTransferStatement/ProductionTransferStatement";
import { MaterialFreeStockDetails } from "./Admin/Inventory/MaterialFreeStock/MaterialFreeStockDetails/MaterialFreeStockDetails";
import { AdvanceRequisition } from "./Admin/Inventory/AdvanceRequisition/AdvanceRequisition";
import { ProductBatchSchedule } from "./Admin/Inventory/ProductBatchSchedule/ProductBatchSchedule";
import { RequisitionPOSummary } from "./Admin/Inventory/RequisitionPOSummary/RequisitionPOSummary";
import { MaterialShortageReport } from "./Admin/Inventory/MaterialShortageReport/MaterialShortageReport";
import { SampleStockSummary } from "./Admin/Inventory/SampleStockSummary/SampleStockSummary";
import { ProductionSchedule } from "./Admin/Inventory/ProductionSchedule/ProductionSchedule";
import { MaterialAnalysisAndRequisition } from "./Admin/Inventory/MaterialAnalysisAndRequisition/MaterialAnalysisAndRequisition";
import { ProductBatchStockVerification } from "./Admin/Inventory/ProductBatchStockVerification/ProductBatchStockVerification";
import { ChallanApprovalRequest } from "./Admin/Inventory/ChallanApprovalRequest/ChallanApprovalRequest";
import { IntermediateMaterialConversion } from "./Admin/Inventory/IntermediateMaterialConversion/IntermediateMaterialConversion";
import { PurchaseOrder } from "./Admin/Inventory/PurchaseOrder/PurchaseOrder";
import { MaterialPurchaseTimeline } from "./Admin/Inventory/MaterialPurchaseTimeline/MaterialPurchaseTimeline";
import { VendorDesignSubmit } from "./Admin/Inventory/VendorDesignSubmit/VendorDesignSubmit";
import { RequisitionFollowUp } from "./Admin/Inventory/RequisitionFollowUp/RequisitionFollowUp";
import { ProductSampleInformation } from "./Admin/Inventory/ProductSampleInformation/ProductSampleInformation";
import { MaterialFreeStock } from "./Admin/Inventory/MaterialFreeStock/MaterialFreeStock";
import { ProductMaterialReport } from "./Admin/Inventory/MasterProductionSchedule/ProductMaterialReport/ProductMaterialReport";
import { MasterProductionSchedule } from "./Admin/Inventory/MasterProductionSchedule/MasterProductionSchedule";
import { MaterialProduct } from "./Admin/Inventory/productionPlanning/materialProduct/materialProduct";
import { ProductMaterial } from "./Admin/Inventory/productionPlanning/productMaterial/productMaterial";
import { ProductionPlanning } from "./Admin/Inventory/productionPlanning/productionPlanning";
import { ChallanApproval } from "./Admin/Inventory/challanApproval/challanApproval";
import { QuotationInvitation } from "./Admin/Inventory/QuotationInvitation/QuotationInvitation";
import { QuotationInvitationImport } from "./Admin/Inventory/QuotationInvitation/QuotationInvitationImport/QuotationInvitationImport";
import { QuotationInvitationLocal } from "./Admin/Inventory/QuotationInvitation/QuotationInvitationLocal/QuotationInvitationLocal";
import { QuotationReceive } from "./Admin/Inventory/QuotationReceive/QuotationReceive";
import { QuotationReceiveLocal } from "./Admin/Inventory/QuotationReceive/QuotationReceiveLocal/QuotationReceiveLocal";
import { QuotationReceiveImport } from "./Admin/Inventory/QuotationReceive/QuotationReceiveImport/QuotationReceiveImport";
import { ComparativeStudy } from "./Admin/Inventory/ComparativeStudy/ComparativeStudy";
import { ComparativeStudyApproval } from "./Admin/Inventory/ComparativeStudyApproval/ComparativeStudyApproval";
import { ComparativeStudyLocal } from "./Admin/Inventory/ComparativeStudy/ComparativeStudyLocal/ComparativeStudyLocal";
import { ComparativeStudyImport } from "./Admin/Inventory/ComparativeStudy/ComparativeStudyImport/ComparativeStudyImport";
import { ComparativeStudyApprovalLocal } from "./Admin/Inventory/ComparativeStudyApproval/ComparativeStudyApprovalLocal/ComparativeStudyApprovalLocal";
import { ComparativeStudyApprovalImport } from "./Admin/Inventory/ComparativeStudyApproval/ComparativeStudyApprovalImport/ComparativeStudyApprovalImport";
import { ProformaBlockList } from "./Admin/Inventory/ProformaBlockList/ProformaBlockList";
import { LetterOfCredit } from "./Admin/Inventory/LetterOfCredit/LetterOfCredit";
import { MaterialStockAnalysis } from "./Admin/Inventory/MaterialStockAnalysis/MaterialStockAnalysis";
import { MaterialWorksheet } from "./Admin/Inventory/MaterialWorksheet/MaterialWorksheet";
import { MaterialProcurementStatus } from "./Admin/Inventory/MaterialProcurementStatus/MaterialProcurementStatus";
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
import { SalesEmployeeExamProfile } from "./Admin/Sales/SalesEmployeeExamProfile/SalesEmployeeExamProfile";
import { ConferenceProposalForm } from "./Admin/Sales/ConferenceProposalForm/ConferenceProposalForm";
// Distribution
import { DailyDepotSalesClosing } from "./Admin/Distribution/dailyDepotSalesClosing/dailyDepotSalesClosing";
import { DepotWiseMonthlySalesReport } from "./Admin/Distribution/DepotWiseMonthlySalesReport/DepotWiseMonthlySalesReport";
import { NationalStockDepotDetails } from "./Admin/Distribution/NationalStockDepotDetails/NationalStockDepotDetails";
// HRMS
import { DepotSalesLocationMapping } from "./Admin/HRMS/DepotSalesLocationMapping/DepotSalesLocationMapping";
import { AttendanceReport } from "./Admin/HRMS/AttendanceReport/AttendanceReport";
import { LeaveApplication } from "./Admin/HRMS/LeaveApplication/LeaveApplication";
import { EmployeesMenuIntro } from "./Admin/HRMS/employeesMenuIntro/employeesMenuIntro";
import { SubLocationView } from "./Admin/HRMS/OrganizationalChart/SubLocationView/SubLocationView";
import { EmployeeSignatures } from "./Admin/HRMS/EmployeeSignatures/EmployeeSignatures";
import { OrganizationalChart } from "./Admin/HRMS/OrganizationalChart/OrganizationalChart";
import { Addressbook } from "./Admin/HRMS/addressbook/addressbook";
import { MyAttendanceReport } from "./Admin/HRMS/MyAttendanceReport/MyAttendanceReport";
import { ManualAttendanceEntry } from "./Admin/HRMS/manualAttendanceEntry/manualAttendanceEntry";
// Shared Component
import { ComponentBookingDetails } from "./Admin/SharedComponents/componentBookingDetails/componentBookingDetails";
// import { ComponentRequisitionDetails } from "./Admin/SharedComponents/componentRequisitionDetails/componentRequisitionDetails";
import { ComponentQuarantineDetails } from "./Admin/SharedComponents/componentQuarantineDetails/componentQuarantineDetails";
import { ComponentFreeStockDetails } from "./Admin/SharedComponents/componentFreeStockDetails/componentFreeStockDetails";
import { MaterialProfile } from "./Admin/SharedComponents/MaterialProfile/MaterialProfile";
import { SupplierProfile } from "./Admin/SharedComponents/SupplierProfile/SupplierProfile";
import { InternalApproval } from "./Admin/SharedComponents/InternalApproval/InternalApproval";
import { ApproveChallan } from "./Admin/SharedComponents/ApproveChallan/ApproveChallan";
import { DynamicRightPanel } from "./Admin/SharedComponents/DynamicRightPanel/DynamicRightPanel";
import { EmployeeProfileCard } from "./Admin/SharedComponents/EmployeeProfileCard/EmployeeProfileCard";
import { DailySalesStatus } from "./Admin/SharedComponents/DailySalesStatus/DailySalesStatus";
import { CSReport } from "./Admin/SharedComponents/CSReport/CSReport";
import { RequisitionDetails } from "./Admin/SharedComponents/RequisitionDetails/RequisitionDetails";
import { PODetails } from "./Admin/SharedComponents/PODetails/PODetails";
import { QuotationDetails } from "./Admin/SharedComponents/QuotationDetails/QuotationDetails";
import { RequisitionReport } from "./Admin/SharedComponents/RequisitionReport/RequisitionReport";
import { BillReport } from "./Admin/SharedComponents/BillReport/BillReport";
import { LCReport } from "./Admin/SharedComponents/LCReport/LCReport";
import { ProformaInvoice } from "./Admin/SharedComponents/ProformaInvoice/ProformaInvoice";
import { JournalVoucher } from './Admin/SharedComponents/JournalVoucher/JournalVoucher';
import { RetestQuantity } from './Admin/SharedComponents/RetestQuantity/RetestQuantity';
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
import { AmountInWords } from "./pipes/AmountInWords.pipe";
import { NumberToRoman } from "./pipes/NumberToRoman.pipe.";
// Services
import { SalesSearchService } from "./services/salesSearch.service";
import { SalesDashboardService } from "./services/SalesDashboard.service";
import { ProductService } from "./services/product.service";
import { ProductionPlanningService } from "./services/productionPlanning.service";
import { DashboardService } from "./services/dashboard.service";
import { SalesAnalysisService } from "./services/salesAnalysis.service";
import { InventoryService } from "./services/inventory.service";
import { SalesReportService } from "./services/salesReport.service";
import { WorkstationService } from "./services/workstation.service";
import { AttendanceService } from "./services/attendance.service";
import { SalesOrderService } from "./services/salesOrder.service";
import { MenuService } from "./services/menu.service";
import { UserService } from "./services/user.service";
import { SalesService } from "./services/Sales.service";
import { MISService } from "./services/mis.service";
import { ComparativeStudyService } from "./services/comparativeStudy.service";
import { SharedComponentServiceService } from "./services/sharedComponentService.service";
import { BrandService } from "./services/brand.service";
import { ChallanService } from "./services/challan.service";
import { MaterialService } from "./services/material.service";
import { SupplierService } from "./services/supplier.service";
import { BillService } from "./services/bill.service";
import { MasterService } from "./services/masterService";
import { PublicService } from "./services/public.service";
import { SupplyChainService } from "./services/supplychain.service";
import { LCService } from "./services/lc.service";
import { RequisitionService } from "./services/requisition.service";
import { QuotationService } from "./services/quotation.service";
import { HRMSService } from "./services/hrms.service";
import { EmployeeService } from "./services/employee.service";
import { DepotService } from "./services/depot.service";
import { ProformaService } from "./services/proforma.service";
import { AccountsService } from "./services/accounts.service";
let AppModule = class AppModule {
};
AppModule = __decorate([
    NgModule({
        declarations: [
            // Layout
            Document, AppComponent, AdminLayout, PublicLayout, Login, Navbar, Dashboard, Sidebar, Menu, Workstation,
            NavbarPublic, UserNotification,
            // 404
            NoPageFound, Alert, AccessDenied, NoDataFound, Canceled,
            // Controls
            DateRangeControl, PrintHeader, InlineMessage,
            // IT
            UserDetails, UserPrivilege, Test, TestSub, EmployeeInformation, DatabaseServerMonitor, GeneralReport, SubReport, SubLocationView,
            DynamicRightPanel, EmployeeProfileCard, MISAgent, DatabaseBackupMonitor, ERPHelper,
            // Dashboard
            DashboardIT, DashboardDistribution, DashboardCommercial, DashboardHR, DashboardIT, DashboardAdmin, DashboardPMD, DashboardPPIC, DashboardSales, DashboardAccount,
            // HRMS
            ManualAttendanceEntry, Addressbook, EmployeeSignatures, MyAttendanceReport, OrganizationalChart, DepotSalesLocationMapping, AttendanceReport,
            EmployeesMenuIntro, LeaveApplication, SalesEmployeeExamProfile,
            // Sales
            RegionWiseSales, BrandWiseSalesAnalysis, EmployeeAchievementWiseSalesAnalysis, BrandWiseSales, BrandWiseSalesDetails, ProductEmployeeWiseSales,
            ChemistCreditSummary, SalesCustomReport, DailySalesAnalysis, DailySalesAnalysisDetails, EmployeeWiseSales, AllProductSalesComparison,
            TopBrandWiseZonalPerformance, ProductWiseSalesTarget, ProductSalesAnalysis, ProductWiseMonthlySalesQuantity, ProductWiseMonthlySalesValue,
            ProductWiseWeeklySalesValue, BrandWiseSalesComparison, AchievementWiseMPOSales, DailySalesStatus, MPOPerformanceEvaluation, ConferenceProposalForm,
            // Distribution
            ChallanApproval, ChallanApprovalRequest, ApproveChallan, DailyDepotSalesClosing, DepotTransitStatus, DepotTransitTerritoryStatus,
            DepotTransitAllocationDetails, SalesDueReport, DepotWiseMonthlySalesReport, NationalStockDepotDetails,
            // Inventory
            ProductSampleInformation, ProductMarketMonitoring, ProductionPlanning, ProductMaterial, MaterialProduct, MasterProductionSchedule, ProductMaterialReport,
            MaterialFreeStock, ProductSalesDetails, ProductWiseWeeklySalesQuantity, MonthlySalesComparison, MonthlySalesComparisonSubReport, RequisitionPOSummary,
            SampleStockSummary, MaterialAnalysisAndRequisition, ProductForecastReport, VendorQuotationEntry,
            ProductionTransferStatement, MaterialFreeStockDetails, ComparativeStudy, AdvanceRequisition, ComparativeStudyApproval, ProductBatchSchedule,
            MaterialShortageReport, ProductBatchStockVerification, RequisitionFollowUp, ProductionSchedule, VendorDesignSubmit, IntermediateMaterialConversion,
            InternalApproval, PurchaseOrder, MaterialPurchaseTimeline, ComparativeStudyApprovalLocal, ComparativeStudyApprovalImport,
            QuotationInvitation, QuotationInvitationLocal, QuotationInvitationImport,
            QuotationReceive, QuotationReceiveLocal, QuotationReceiveImport,
            ComparativeStudyLocal, ComparativeStudyImport, MaterialProcurementStatus,
            ProformaBlockList, LetterOfCredit, MaterialStockAnalysis, MaterialWorksheet,
            // Accounts
            RemittanceConfirmation, CollectionDepositRemittance, AccountBillReceive, AdvanceRequisitionApproval, BillSubmit, BillReview, DailyDepotCashbook, AccountReceiptsPayment,
            // Shared Components
            MaterialProfile, SupplierProfile, ComponentBookingDetails, RetestQuantity,
            // ComponentRequisitionDetails, 
            ComponentQuarantineDetails, ComponentFreeStockDetails,
            CSReport, SharedComponentInvoker, RequisitionDetails, PODetails, QuotationDetails, RequisitionReport, BillReport, LCReport, ProformaInvoice, JournalVoucher,
            // Pipes
            TableHtmlPipe, Leox_CurrencyPipe, LeoxTimePipe, ShortNamePipe, RemoveZeroPipe, ValueInShort, RemoveZeroOrNullPipe, ChangeStatusPipe, AmountInWords,
            AchievementStatusPipe, PercentCheckPipe, FilterPipe, ArraySortPipe, DaysFromDatePipe, LimitTextPipe, EmailScheduler, Format_Percentage, NumberToRoman, DataFormat
        ],
        imports: [
            BrowserModule, HttpClientModule, ReactiveFormsModule, FormsModule, Routing
        ],
        providers: [
            // {provide: LocationStrategy, useClass: PathLocationStrategy},
            AuthGuard, UserService, MenuService, SalesOrderService, AttendanceService, WorkstationService, SalesReportService, InventoryService, SalesAnalysisService,
            DashboardService, ProductionPlanningService, ComparativeStudyService, SalesService, ProductService, MISService, SalesDashboardService, SalesSearchService,
            SharedComponentServiceService, BrandService, ChallanService, MaterialService, SupplierService, BillService, MasterService, PublicService,
            SupplyChainService, LCService, RequisitionService, QuotationService, HRMSService, EmployeeService, DepotService, ProformaService, AccountsService
        ],
        bootstrap: [AppComponent]
    })
], AppModule);
export { AppModule };
//# sourceMappingURL=app.module.js.map