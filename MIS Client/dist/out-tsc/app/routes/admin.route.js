// Components
import { UserDetails } from "../Admin/User/userDetails/userDetails";
import { Menu } from "../Admin/IT/menu/menu";
import { NoPageFound } from "../404/NoPageFound/NoPageFound";
import { AccessDenied } from "../404/AccessDenied/AccessDenied";
// SALES
import { BrandWiseSales } from "../Admin/Sales/brandWiseSales/brandWiseSales";
import { EmployeeInformation } from "../Admin/IT/employeeInformation/employeeInformation";
import { EmployeeAchievementWiseSalesAnalysis } from "../Admin/Sales/employeeAchievementWiseSalesAnalysis/employeeAchievementWiseSalesAnalysis";
import { DepotTransitStatus } from "../Admin/Sales/depotTransitStatus/depotTransitStatus";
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
import { MPOPerformanceEvaluation } from "../Admin/Sales/MPOPerformanceEvaluation/MPOPerformanceEvaluation";
import { ProductSalesAnalysis } from "../Admin/Sales/ProductSalesAnalysis/ProductSalesAnalysis";
import { RegionWiseSales } from "../Admin/Sales/regionWiseSales/regionWiseSales";
import { BrandWiseSalesAnalysis } from "../Admin/Sales/brandWiseSalesAnalysis/brandWiseSalesAnalysis";
import { ProductMarketMonitoring } from "../Admin/Sales/productMarketMonitoring/productMarketMonitoring";
import { NationalStockDepotDetails } from "../Admin/Sales/NationalStockDepotDetails/NationalStockDepotDetails";
import { ConferenceProposalForm } from "../Admin/Sales/ConferenceProposalForm/ConferenceProposalForm";
import { DoctorTerritoryMapping } from "../Admin/Sales/DoctorTerritoryMapping/DoctorTerritoryMapping";
import { TerritoryMarketMapping } from "../Admin/Sales/TerritoryMarketMapping/TerritoryMarketMapping";
import { FourPPrescriptionAnalysis } from "../Admin/Sales/FourPPrescriptionAnalysis/FourPPrescriptionAnalysis";
import { GenericWiseShare } from '../Admin/Sales/FourPPrescriptionAnalysis/GenericWiseShare/GenericWiseShare';
import { GenericCompanyShare } from '../Admin/Sales/FourPPrescriptionAnalysis/GenericCompanyShare/GenericCompanyShare';
import { DoctorWiseShare } from '../Admin/Sales/FourPPrescriptionAnalysis/DoctorWiseShare/DoctorWiseShare';
// Distribution
import { DepotWiseMonthlySalesReport } from "../Admin/Distribution/DepotWiseMonthlySalesReport/DepotWiseMonthlySalesReport";
import { DailyDepotCashbook } from "../Admin/Distribution/DailyDepotCashbook/DailyDepotCashbook";
import { DailyDepotSalesClosing } from "../Admin/Distribution/dailyDepotSalesClosing/dailyDepotSalesClosing";
// DASHBOARD
import { Dashboard } from "../Admin/Dashboard/dashboard";
import { DashboardSales } from "../Admin/Dashboard/DashboardSales/DashboardSales";
import { DashboardIT } from "../Admin/Dashboard/dashboardIT/dashboardIT";
// IT
import { DatabaseServerMonitor } from "../Admin/IT/DatabaseServerMonitor/DatabaseServerMonitor";
import { UserNotification } from "../Admin/IT/UserNotification/UserNotification";
import { EmailScheduler } from "../Admin/IT/emailScheduler/emailScheduler";
import { MISAgent } from "../Admin/IT/MISAgent/MISAgent";
import { DatabaseBackupMonitor } from "../Admin/IT/DatabaseBackupMonitor/DatabaseBackupMonitor";
import { UserPrivilege } from "../Admin/IT/userPrivilege/userPrivilege";
//HRMS
import { ManualAttendanceEntry } from "../Admin/HRMS/manualAttendanceEntry/manualAttendanceEntry";
import { Addressbook } from "../Admin/HRMS/addressbook/addressbook";
import { OrganizationalChart } from "../Admin/HRMS/OrganizationalChart/OrganizationalChart";
import { EmployeeSignatures } from "../Admin/HRMS/EmployeeSignatures/EmployeeSignatures";
export const AdminRoutes = [
    { path: 'dashboard', component: Dashboard, pathMatch: 'full' },
    { path: 'user/details', component: UserDetails, pathMatch: 'full' },
    { path: 'notfound', component: NoPageFound, pathMatch: 'full' },
    { path: 'accessdenied', component: AccessDenied, pathMatch: 'full' },
    //IT
    { path: 'it/menu', component: Menu, pathMatch: 'full' },
    { path: 'it/employee/info', component: EmployeeInformation, pathMatch: 'full' },
    { path: 'it/database/server/monitor', component: DatabaseServerMonitor, pathMatch: 'full' },
    { path: 'it/notification', component: UserNotification, pathMatch: 'full' },
    { path: 'email/scheduler', component: EmailScheduler, pathMatch: 'full' },
    { path: 'it/mis/agent', component: MISAgent, pathMatch: 'full' },
    { path: 'it/database/backup/monitor', component: DatabaseBackupMonitor, pathMatch: 'full' },
    { path: 'it/user/privilege', component: UserPrivilege, pathMatch: 'full' },
    // DASHBOARD
    { path: 'sales/dashboard', component: DashboardSales, pathMatch: 'full' },
    { path: 'dashboard', component: Dashboard, pathMatch: 'full' },
    { path: 'it/dashboard', component: DashboardIT, pathMatch: 'full' },
    // SALES
    { path: 'sales/achievement/wise/mpo/report', component: AchievementWiseMPOSales, pathMatch: 'full' },
    { path: 'sales/brand/wise/2', component: BrandWiseSales, pathMatch: 'full' },
    { path: 'sales/employee/wise', component: EmployeeWiseSales, pathMatch: 'full' },
    { path: 'sales/brand/wise/comparison', component: BrandWiseSalesComparison, pathMatch: 'full' },
    { path: 'sales/employee/achievement/wise', component: EmployeeAchievementWiseSalesAnalysis, pathMatch: 'full' },
    { path: 'sales/depot/transit/status', component: DepotTransitStatus, pathMatch: 'full' },
    { path: 'sales/product/employee', component: ProductEmployeeWiseSales, pathMatch: 'full' },
    { path: 'sales/due/report', component: SalesDueReport, pathMatch: 'full' },
    { path: 'sales/chemist/credit/summary', component: ChemistCreditSummary, pathMatch: 'full' },
    { path: 'sales/daily/analysis', component: DailySalesAnalysis, pathMatch: 'full' },
    { path: 'sales/product/comparison', component: AllProductSalesComparison, pathMatch: 'full' },
    { path: 'sales/monthly/comparison', component: MonthlySalesComparison, pathMatch: 'full' },
    { path: 'sales/product/wise/monthly/quantity', component: ProductWiseMonthlySalesQuantity, pathMatch: 'full' },
    { path: 'sales/product/wise/monthly/value', component: ProductWiseMonthlySalesValue, pathMatch: 'full' },
    { path: 'sales/product/wise/weekly/quantity', component: ProductWiseWeeklySalesQuantity, pathMatch: 'full' },
    { path: 'sales/product/wise/weekly/value', component: ProductWiseWeeklySalesValue, pathMatch: 'full' },
    { path: 'sales/top/brand/wise/zonal/performance', component: TopBrandWiseZonalPerformance, pathMatch: 'full' },
    { path: 'sales/custom/report', component: SalesCustomReport, pathMatch: 'full' },
    { path: 'sales/product/wise/target', component: ProductWiseSalesTarget, pathMatch: 'full' },
    { path: 'sales/mpo/performance/evaluation', component: MPOPerformanceEvaluation, pathMatch: 'full' },
    { path: 'sales/product/analysis', component: ProductSalesAnalysis, pathMatch: 'full' },
    { path: 'region/sales', component: RegionWiseSales, pathMatch: 'full' },
    { path: 'sales/brand/wise', component: BrandWiseSalesAnalysis, pathMatch: 'full' },
    { path: 'sales/product/monitoring', component: ProductMarketMonitoring, pathMatch: 'full' },
    { path: 'sales/doctor/territory/map', component: DoctorTerritoryMapping, pathMatch: 'full' },
    { path: 'sales/territory/market/map', component: TerritoryMarketMapping, pathMatch: 'full' },
    { path: 'sales/conference/proposal/form', component: ConferenceProposalForm },
    // FOUR P
    { path: 'sales/fourp/prescription/analysis', component: FourPPrescriptionAnalysis, pathMatch: 'full' },
    { path: 'sales/generic/wise/share', component: GenericWiseShare, pathMatch: 'full' },
    { path: 'sales/generic/company/share', component: GenericCompanyShare, pathMatch: 'full' },
    { path: 'sales/doctor/wise/share', component: DoctorWiseShare, pathMatch: 'full' },
    // Distribution
    { path: 'sales/depot/sales/closing', component: DailyDepotSalesClosing, pathMatch: 'full' },
    { path: 'depot/sales/monthly', component: DepotWiseMonthlySalesReport, pathMatch: 'full' },
    { path: 'sales/national/stock/depot/details', component: NationalStockDepotDetails, pathMatch: 'full' },
    { path: 'depot/daily/cashbook', component: DailyDepotCashbook, pathMatch: 'full' },
    // HRMS
    { path: 'hrms/attendance/entry', component: ManualAttendanceEntry, pathMatch: 'full' },
    { path: 'hrms/addressbook', component: Addressbook, pathMatch: 'full' },
    { path: 'hrms/organizational/chart', component: OrganizationalChart, pathMatch: 'full' },
    { path: 'hrms/employee/signatures', component: EmployeeSignatures, pathMatch: 'full' },
];
//# sourceMappingURL=admin.route.js.map