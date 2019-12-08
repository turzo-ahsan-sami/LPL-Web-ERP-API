import { ModuleWithProviders } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

// Components
import { UserDetails } from "../Admin/User/userDetails/userDetails";
import { Menu } from "../Admin/IT/menu/menu";
import { Document } from "../Admin/IT/document/document";
import { NoPageFound } from "../404/NoPageFound/NoPageFound";
import { AccessDenied } from "../404/AccessDenied/AccessDenied";




import { EmployeesMenuIntro } from "../Admin/HRMS/employeesMenuIntro/employeesMenuIntro";

// ACCOUNTS
import { AccountBillReceive } from "../Admin/Accounts/AccountBillReceive/AccountBillReceive";
import { BillReview } from "../Admin/Accounts/BillReview/BillReview";
import { AdvanceRequisitionApproval } from "../Admin/Accounts/AdvanceRequisitionApproval/AdvanceRequisitionApproval";
import { DailyDepotCashbook } from "../Admin/Accounts/DailyDepotCashbook/DailyDepotCashbook";



//HRMS
import { ManualAttendanceEntry } from "../Admin/HRMS/manualAttendanceEntry/manualAttendanceEntry";
import { UserPrivilege } from "../Admin/IT/userPrivilege/userPrivilege";
import { Workstation } from "../Admin/IT/workstation/workstation";
import { RegionWiseSales } from "../Admin/Sales/regionWiseSales/regionWiseSales";
import { BrandWiseSalesAnalysis } from "../Admin/Sales/brandWiseSalesAnalysis/brandWiseSalesAnalysis";
import { Test } from "../Admin/IT/test/test";
import { ProductMarketMonitoring } from "../Admin/Sales/productMarketMonitoring/productMarketMonitoring";
import { Addressbook } from "../Admin/HRMS/addressbook/addressbook";
import { OrganizationalChart } from "../Admin/HRMS/OrganizationalChart/OrganizationalChart";
import { EmployeeSignatures } from "../Admin/HRMS/EmployeeSignatures/EmployeeSignatures";
import { DepotSalesLocationMapping } from "../Admin/HRMS/DepotSalesLocationMapping/DepotSalesLocationMapping";
import { AttendanceReport } from "../Admin/HRMS/AttendanceReport/AttendanceReport";
import { LeaveApplication } from "../Admin/HRMS/LeaveApplication/LeaveApplication";





// Inventory
import { ChallanApproval } from "../Admin/Inventory/challanApproval/challanApproval";
import { ProductionPlanning } from "../Admin/Inventory/productionPlanning/productionPlanning";
import { MasterProductionSchedule } from "../Admin/Inventory/MasterProductionSchedule/MasterProductionSchedule";
import { MaterialFreeStock } from "../Admin/Inventory/MaterialFreeStock/MaterialFreeStock";
import { ProductSampleInformation } from "../Admin/Inventory/ProductSampleInformation/ProductSampleInformation";
import { QuotationInvitation } from "../Admin/Inventory/QuotationInvitation/QuotationInvitation";
import { QuotationReceive } from "../Admin/Inventory/QuotationReceive/QuotationReceive";
import { ProductForecastReport } from "../Admin/Inventory/ProductForecastReport/ProductForecastReport";
import { ProductionTransferStatement } from "../Admin/Inventory/ProductionTransferStatement/ProductionTransferStatement";
import { ComparativeStudy } from "../Admin/Inventory/ComparativeStudy/ComparativeStudy";
import { ComparativeStudyApproval } from "../Admin/Inventory/ComparativeStudyApproval/ComparativeStudyApproval";
import { AdvanceRequisition } from "../Admin/Inventory/AdvanceRequisition/AdvanceRequisition";
import { ProductBatchSchedule } from "../Admin/Inventory/ProductBatchSchedule/ProductBatchSchedule";
import { MaterialShortageReport } from "../Admin/Inventory/MaterialShortageReport/MaterialShortageReport";
import { SampleStockSummary } from "../Admin/Inventory/SampleStockSummary/SampleStockSummary";
// import { ProductMaterialMonthlyShortage } from "../Admin/Inventory/ProductMaterialMonthlyShortage/ProductMaterialMonthlyShortage";
import { ProductionSchedule } from "../Admin/Inventory/ProductionSchedule/ProductionSchedule";
import { MaterialAnalysisAndRequisition } from "../Admin/Inventory/MaterialAnalysisAndRequisition/MaterialAnalysisAndRequisition";
import { ProductBatchStockVerification } from "../Admin/Inventory/ProductBatchStockVerification/ProductBatchStockVerification";
import { IntermediateMaterialConversion } from "../Admin/Inventory/IntermediateMaterialConversion/IntermediateMaterialConversion";
import { PurchaseOrder } from "../Admin/Inventory/PurchaseOrder/PurchaseOrder";
import { VendorDesignSubmit } from "../Admin/Inventory/VendorDesignSubmit/VendorDesignSubmit";
import { RequisitionFollowUp } from "../Admin/Inventory/RequisitionFollowUp/RequisitionFollowUp";
import { BillSubmit } from "../Admin/Inventory/BillSubmit/BillSubmit";
import { ProformaBlockList } from "../Admin/Inventory/ProformaBlockList/ProformaBlockList";
import { LetterOfCredit } from "../Admin/Inventory/LetterOfCredit/LetterOfCredit";
import { MaterialStockAnalysis } from "../Admin/Inventory/MaterialStockAnalysis/MaterialStockAnalysis";
import { MaterialWorksheet } from "../Admin/Inventory/MaterialWorksheet/MaterialWorksheet";
import { MaterialProcurementStatus } from '../Admin/Inventory/MaterialProcurementStatus/MaterialProcurementStatus';
import { BlockListMaterialStatus } from '../Admin/Inventory/BlockListMaterialStatus/BlockListMaterialStatus';

	



// SALES
import { BrandWiseSales } from "../Admin/Sales/brandWiseSales/brandWiseSales";
import { EmployeeInformation } from "../Admin/IT/employeeInformation/employeeInformation";
import { EmployeeAchievementWiseSalesAnalysis } from "../Admin/Sales/employeeAchievementWiseSalesAnalysis/employeeAchievementWiseSalesAnalysis";
import { DailyDepotSalesClosing } from "../Admin/Distribution/dailyDepotSalesClosing/dailyDepotSalesClosing";
import { RemittanceConfirmation } from "../Admin/Sales/remittanceConfirmation/remittanceConfirmation";
import { DepotTransitStatus } from "../Admin/Sales/depotTransitStatus/depotTransitStatus";

import { CollectionDepositRemittance } from "../Admin/Sales/collectionDepositRemittance/collectionDepositRemittance";
import { SalesDueReport } from "../Admin/Sales/salesDueReport/salesDueReport";
import { ProductEmployeeWiseSales } from "../Admin/Sales/ProductEmployeeWiseSales/ProductEmployeeWiseSales";
import { ChemistCreditSummary } from "../Admin/Sales/ChemistCreditSummary/ChemistCreditSummary";
import { DailySalesAnalysis } from "../Admin/Sales/DailySalesAnalysis/DailySalesAnalysis";
import { EmployeeWiseSales } from "../Admin/Sales/EmployeeWiseSales/EmployeeWiseSales";
import { AllProductSalesComparison } from "../Admin/Sales/AllProductSalesComparison/AllProductSalesComparison";
import { MonthlySalesComparison } from "../Admin/Sales/MonthlySalesComparison/MonthlySalesComparison";
import { ProductWiseWeeklySalesQuantity } from "../Admin/Sales/ProductWiseWeeklySalesQuantity/ProductWiseWeeklySalesQuantity";
import { ProductWiseMonthlySalesQuantity } from "../Admin/Sales/ProductWiseMonthlySalesQuantity/ProductWiseMonthlySalesQuantity";
import { ProductWiseMonthlySalesValue } from "../Admin/Sales/ProductWiseMonthlySalesValue/ProductWiseMonthlySalesValue";
import { ProductWiseWeeklySalesValue } from "../Admin/Sales/ProductWiseWeeklySalesValue/ProductWiseWeeklySalesValue";
import { TopBrandWiseZonalPerformance } from "../Admin/Sales/TopBrandWiseZonalPerformance/TopBrandWiseZonalPerformance";
import { SalesCustomReport } from "../Admin/Sales/SalesCustomReport/SalesCustomReport";
import { ProductWiseSalesTarget } from "../Admin/Sales/ProductWiseSalesTarget/ProductWiseSalesTarget";
import { BrandWiseSalesComparison } from "../Admin/Sales/BrandWiseSalesComparison/BrandWiseSalesComparison";
import { AchievementWiseMPOSales } from "../Admin/Sales/AchievementWiseMPOSales/AchievementWiseMPOSales";
import { ChallanApprovalRequest } from "../Admin/Inventory/ChallanApprovalRequest/ChallanApprovalRequest";
import { MaterialPurchaseTimeline } from "../Admin/Inventory/MaterialPurchaseTimeline/MaterialPurchaseTimeline";
import { MPOPerformanceEvaluation } from "../Admin/Sales/MPOPerformanceEvaluation/MPOPerformanceEvaluation";
import { ProductSalesAnalysis } from "../Admin/Sales/ProductSalesAnalysis/ProductSalesAnalysis";
import { SalesEmployeeExamProfile } from "../Admin/Sales/SalesEmployeeExamProfile/SalesEmployeeExamProfile";
import { ConferenceProposalForm } from "../Admin/Sales/ConferenceProposalForm/ConferenceProposalForm";


// Distribution
import { DepotWiseMonthlySalesReport } from "../Admin/Distribution/DepotWiseMonthlySalesReport/DepotWiseMonthlySalesReport";
import { NationalStockDepotDetails } from "../Admin/Distribution/NationalStockDepotDetails/NationalStockDepotDetails";

	

// DASHBOARD
import { Dashboard } from "../Admin/Dashboard/dashboard";
import { DashboardSales } from "../Admin/Dashboard/DashboardSales/DashboardSales";
import { DashboardIT } from "../Admin/Dashboard/dashboardIT/dashboardIT";
import { DashboardAdmin } from "../Admin/Dashboard/DashboardAdmin/DashboardAdmin";
import { DashboardDistribution } from "../Admin/Dashboard/DashboardDistribution/DashboardDistribution";
import { DashboardCommercial } from "../Admin/Dashboard/DashboardCommercial/DashboardCommercial";
import { DashboardHR } from "../Admin/Dashboard/DashboardHR/DashboardHR";
import { DashboardAccount } from "../Admin/Dashboard/DashboardAccount/DashboardAccount";
import { DashboardPMD } from "../Admin/Dashboard/DashboardPMD/DashboardPMD";
import { DashboardPPIC } from "../Admin/Dashboard/DashboardPPIC/DashboardPPIC";
import { GeneralReport } from "../Admin/Dashboard/GeneralReport/GeneralReport";

	
// IT
import { DatabaseServerMonitor } from "../Admin/IT/DatabaseServerMonitor/DatabaseServerMonitor";
import { UserNotification } from "../Admin/IT/UserNotification/UserNotification";
import { EmailScheduler } from "../Admin/IT/emailScheduler/emailScheduler";
import { MISAgent } from "../Admin/IT/MISAgent/MISAgent";
import { DatabaseBackupMonitor } from "../Admin/IT/DatabaseBackupMonitor/DatabaseBackupMonitor";
import { ERPHelper } from '../Admin/IT/ERPHelper/erphelper';



export const AdminRoutes : Routes =[

	{path: 'dashboard',   component: Dashboard},
	{path: 'it/dashboard',   component: DashboardIT},
	{path: 'user/details',   component: UserDetails},
	{path: 'notfound', component: NoPageFound},   
	{path: 'accessdenied', component: AccessDenied},   


	//IT
	{path: 'it/menu',   component: Menu},
	{path: 'it/user/privilege',   component: UserPrivilege},
	{path: 'it/workstation',   component: Workstation},
	{path: 'it/document',   component: Document},
	{path: 'it/test',   component: Test},
	{path: 'it/employee/info',   component: EmployeeInformation},
	{path: 'it/database/server/monitor',   component: DatabaseServerMonitor},
	{path: 'it/notification',   component: UserNotification},
	{path: 'email/scheduler',   component: EmailScheduler},
	{path: 'it/mis/agent',   component: MISAgent},
	{path: 'it/database/backup/monitor',   component: DatabaseBackupMonitor},
	{path: 'it/erp/helper',   component: ERPHelper},


	// DASHBOARD
	{path: 'sales/dashboard',   component: DashboardSales},
	{path: 'hrms/employee/menu/intro',   component: EmployeesMenuIntro},
	{path: 'dashboard',   component: Dashboard},
	{path: 'it/dashboard',   component: DashboardIT},
	{path: 'Admin/dashboard',   component: DashboardAdmin},
	{path: 'distribution/dashboard',   component: DashboardDistribution},
	{path: 'commercial/dashboard',   component: DashboardCommercial},
	{path: 'hr/dashboard',   component: DashboardHR},
	{path: 'accounts/dashboard',   component: DashboardAccount},
	{path: 'pmd/dashboard',   component: DashboardPMD},
	{path: 'ppic/dashboard',   component: DashboardPPIC},
	{path: 'general/report',   component: GeneralReport},

	
	// Accounts
	{path: 'accounts/bill/receive',   component: AccountBillReceive},
	{path: 'accounts/bill/review',   component: BillReview},
	{path: 'accounts/advance/requisition/approval',   component: AdvanceRequisitionApproval},


	// HRMS
	{path: 'hrms/attendance/entry',   component: ManualAttendanceEntry},
	{path: 'hrms/addressbook',   component: Addressbook},
	{path: 'hrms/organizational/chart',   component: OrganizationalChart},
	{path: 'hrms/employee/signatures',   component: EmployeeSignatures},
	{path: 'depot/sales/location/mapping',   component: DepotSalesLocationMapping},
	{path: 'hrms/attendance/report',   component: AttendanceReport},
	{path: 'hrms/operation/leave/application',   component: LeaveApplication},
	{path: 'sales/employee/exam/profile', component: SalesEmployeeExamProfile},

	
	// Inventory
	{path: 'inventory/challan/approval',   component: ChallanApproval},
	{path: 'inventory/production/planning',   component: ProductionPlanning},
	{path: 'inventory/production/schedule',   component: MasterProductionSchedule},
	{path: 'inventory/material/free/stock',   component: MaterialFreeStock},
	{path: 'inventory/product/sample/information',   component: ProductSampleInformation},
	{path: 'inventory/quotation/invitation',   component: QuotationInvitation},
	{path: 'inventory/quotation/receive',   component: QuotationReceive},
	{path: 'inventory/product/forecast',   component: ProductForecastReport}, 
	{path: 'inventory/production/transfer/statement',   component: ProductionTransferStatement},
	{path: 'inventory/comparative/study',   component: ComparativeStudy},
	{path: 'inventory/comparative/study/approval',   component: ComparativeStudyApproval},
	{path: 'inventory/advance/requisition',   component: AdvanceRequisition},
	{path: 'inventory/product/batch/schedule',   component: ProductBatchSchedule},

	{path: 'inventory/material/shortage/report',   component: MaterialShortageReport},
	{path: 'inventory/sample/stock/summary',   component: SampleStockSummary},
	{path: 'inventory/material/analysis/requisition',   component: MaterialAnalysisAndRequisition},
	{path: 'inventory/operation/production/schedule', component: ProductionSchedule},
	{path: 'inventory/product/batch/stock/verification', component: ProductBatchStockVerification},
	{path: 'inventory/challan/approval/request',   component: ChallanApprovalRequest},
	{path: 'it/IntermediateMaterialConversion',   component: IntermediateMaterialConversion},
	{path: 'inventory/purchase/order',   component: PurchaseOrder},
	{path: 'inventory/material/purchase/timeline',   component: MaterialPurchaseTimeline},
	{path: 'inventory/vendor/design/submit',   component: VendorDesignSubmit},
	{path: 'inventory/requisition/follow/up',   component: RequisitionFollowUp},
	{path: 'inventory/bill/submit',   component: BillSubmit},
	{path: 'inventory/proforma/block/list',   component: ProformaBlockList},
	{path: 'inventory/letter/of/credit',   component: LetterOfCredit},
	{path: 'inventory/material/stock/analysis',   component: MaterialStockAnalysis},
	{path: 'inventory/material/worksheet',   component: MaterialWorksheet},
	{path: 'material/procurement/status',   component: MaterialProcurementStatus},
	{path: 'inventory/block/list/material/status',   component: BlockListMaterialStatus},


	// SALES
	{path: 'sales/achievement/wise/mpo/report',   component: AchievementWiseMPOSales},
	{path: 'sales/brand/wise',   component: BrandWiseSalesAnalysis},
	{path: 'sales/brand/wise/2',   component: BrandWiseSales},
	{path: 'sales/product/monitoring',   component: ProductMarketMonitoring},
	{path: 'sales/employee/wise',   component: EmployeeWiseSales},
	{path: 'sales/employee/achievement/wise',   component: EmployeeAchievementWiseSalesAnalysis},
	{path: 'sales/remittance/confirmation',   component: RemittanceConfirmation},
	{path: 'sales/depot/transit/status',   component: DepotTransitStatus},
	{path: 'sales/deposit/remittance/collection',   component: CollectionDepositRemittance},
	{path: 'sales/product/employee',   component: ProductEmployeeWiseSales},	
	{path: 'sales/due/report',   component: SalesDueReport},
	{path: 'sales/chemist/credit/summary',   component: ChemistCreditSummary},
	{path: 'sales/daily/analysis',   component: DailySalesAnalysis},
	{path: 'sales/product/comparison',   component: AllProductSalesComparison},
	{path: 'sales/monthly/comparison',   component: MonthlySalesComparison},

	{path: 'sales/product/wise/monthly/quantity',   component: ProductWiseMonthlySalesQuantity},
	{path: 'sales/product/wise/monthly/value',   component: ProductWiseMonthlySalesValue},
	{path: 'sales/product/wise/weekly/quantity',   component: ProductWiseWeeklySalesQuantity},
	{path: 'sales/product/wise/weekly/value',   component: ProductWiseWeeklySalesValue},
	{path: 'sales/top/brand/wise/zonal/performance',   component: TopBrandWiseZonalPerformance},
	{path: 'sales/custom/report',   component: SalesCustomReport},
	{path: 'sales/product/wise/target',   component: ProductWiseSalesTarget},
	{path: 'sales/brand/wise/comparison', component: BrandWiseSalesComparison},
	{path: 'sales/mpo/performance/evaluation', component: MPOPerformanceEvaluation},
	{path: 'sales/product/analysis', component: ProductSalesAnalysis},

	{path: 'sales/conference/proposal/form', component: ConferenceProposalForm},
	
	// Distribution
	{path: 'sales/depot/sales/closing',   component: DailyDepotSalesClosing},
	{path: 'depot/sales/monthly', component: DepotWiseMonthlySalesReport},
	{path: 'sales/national/stock/depot/details', component: NationalStockDepotDetails},
	{path: 'depot/daily/cashbook', component: DailyDepotCashbook},
	
	
	// REGION
	{path: 'region/sales',   component: RegionWiseSales},


];