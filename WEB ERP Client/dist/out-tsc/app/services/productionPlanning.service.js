var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable } from '@angular/core';
import { MasterService } from './masterService';
import 'rxjs/add/operator/map';
let ProductionPlanningService = class ProductionPlanningService {
    constructor(masterService) {
        this.masterService = masterService;
    }
    getProductionPlanning() {
        return this.masterService.get("/production/planning/products");
    }
    getProductForecastQuantity(yearno, monthno) {
        return this.masterService.get("/forecast/product/list/" + yearno + "/" + monthno);
    }
    getFourMonthForecastProduct() {
        return this.masterService.get("inventory/four/month/forecast/product/list");
    }
    getSixMonthForecastProduct() {
        return this.masterService.get("inventory/six/month/forecast/product/list");
    }
    getProductSampleDetails(ProductID, yearno, monthno) {
        return this.masterService.get("forecast/product/details/" + ProductID + "/" + yearno + "/" + monthno);
    }
    getProductFreeStocks(productid) {
        return this.masterService.get("/product/free/stocks/" + productid);
    }
    saveProductForecast(data, yearno, monthno, createdby) {
        return this.masterService.post("/product/forecast/create/" + yearno + "/" + monthno + "/" + createdby, {
            data: data
        });
    }
    updateProductSampleQuantity(monthno, UpdateValues, UserID) {
        return this.masterService.post("/product/forecast/update", {
            MonthNo: monthno,
            Data: UpdateValues,
            UserID: UserID
        });
    }
    getProductMaterial(productid) {
        return this.masterService.get("product/material/details/" + productid);
    }
    getMaterialProductList(MaterialCode) {
        return this.masterService.get("material/product/list/" + MaterialCode);
    }
    getRequisitionDetails(MaterialCode) {
        return this.masterService.get("material/requisition/details/" + MaterialCode);
    }
    getQuarantineDetails(ProductID, MaterialCode) {
        return this.masterService.get("material/quarantine/details/" + ProductID + "/" + MaterialCode);
    }
    getBookingDetails(ProductID, MaterialCode) {
        return this.masterService.get("material/booking/details/" + ProductID + "/" + MaterialCode);
    }
    saveMasterPlanningSchedule(Data, createdby, YearNo, MonthNo) {
        return this.masterService.post("/production/planning/create", {
            UserID: createdby,
            Data: Data,
            YearNo: YearNo,
            MonthNo: MonthNo
        });
    }
    getProductionPlanningSchedule() {
        return this.masterService.get("inventory/production/schedule/list");
    }
    getBatchProgressDetails(ProductID, ReleaseStatus) {
        return this.masterService.get("product/batch/progress/details/" + ProductID + "/" + ReleaseStatus);
    }
    getProductionPlanningScheduleDetails(MPSID) {
        return this.masterService.get("inventory/production/schedule/details/" + MPSID);
    }
    getProductMaterialReport(ProductID, DetailsID) {
        return this.masterService.get("product/material/report/" + ProductID + "/" + DetailsID);
    }
    getProductMaterialAvailableReport(MPSCode) {
        return this.masterService.get("product/material/available/report/" + MPSCode);
    }
    getMaterialFreeStock() {
        return this.masterService.get("inventory/material/free/stock");
    }
    getMaterialPurchaseHistory(MaterialCode) {
        return this.masterService.get("inventory/material/purchase/history/" + MaterialCode);
    }
    getProductMaterialStock(MaterialCode) {
        return this.masterService.get("inventory/material/free/stock/" + MaterialCode);
    }
    getFreeStockGrnDetails(Code) {
        return this.masterService.get("inventory/material/free/stock/grn/details/" + Code);
    }
    savePPICSchedule(PPICData, ProductID, EmployeeID) {
        return this.masterService.post("inventory/ppic/product/schedule/save", {
            Data: PPICData,
            ProductID: ProductID,
            CreatedByID: EmployeeID
        });
    }
    getPPICBatchScheduleList(ProductID) {
        return this.masterService.get("inventory/ppic/product/batch/schdedule/list/" + ProductID);
    }
    getProductBatchSchedule() {
        return this.masterService.get("inventory/ppic/product/batch/schdedule/report");
    }
    getPPICBatchScheduleMonthlyQuantity() {
        return this.masterService.get("inventory/ppic/product/batch/monthly/schdedule/quantity/");
    }
    getInProgressBatchDetails(ProductId, MaterialCode) {
        return this.masterService.get("product/material/inprogress/batch/details/" + ProductId + "/" + MaterialCode);
    }
    saveShortageReport(Data, EmployeeID) {
        return this.masterService.post("inventory/ppic/material/shortage/save", {
            Data: Data,
            CreatedByID: EmployeeID
        });
    }
    getMaterialShortageDetails(materialCode) {
        return this.masterService.get("inventory/ppic/material/shortage/product/list/" + materialCode);
    }
    getProductMaterialMonthlyShortageReport(YearNo, MonthNo) {
        return this.masterService.get("PPIC/product/material/monthly/shortage/" + YearNo + "/" + MonthNo);
    }
    getProductMonthlyShortageReport() {
        return this.masterService.get("PPIC/product/monthly/shortage/report");
    }
    getProductMonthlyShortageDetails(ProductID) {
        return this.masterService.get("PPIC/product/material/shortage/details/" + ProductID);
    }
    getProductionScheduleDetails(scheduleID) {
        return this.masterService.get("inventory/ppic/production/schedule/details/" + scheduleID);
    }
    getProductionScheduleList() {
        return this.masterService.get("inventory/ppic/production/schedule/list");
    }
    saveProductScheduleTotalBatch(ScheduleID, Data, CreatedBy) {
        return this.masterService.post("inventory/production/schedule/details/save", {
            ScheduleID: ScheduleID,
            Data: Data,
            CreatedBy: CreatedBy
        });
    }
    saveProductionScheduleList(ScheduleStartDate, ScheduleEndDate, MPSID, Remarks, CreatedBy) {
        return this.masterService.post("inventory/production/schedule/new", {
            ScheduleStartDate: ScheduleStartDate,
            ScheduleEndDate: ScheduleEndDate,
            MPSID: MPSID,
            Remarks: Remarks,
            CreatedBy: CreatedBy
        });
    }
    getProductWiseScheduleDetails(productID) {
        return this.masterService.get("inventory/ppic/production/schedule/material/qualify/status/" + productID);
    }
    getProductStockVerification() {
        return this.masterService.get("inventory/material/stock/verify");
    }
    getBatchCreatedDetails(ScheduleCode, ProductCode) {
        return this.masterService.get("inventory/ppic/product/schedule/batch/details/" + ProductCode + "/" + ScheduleCode);
    }
    getIntermediateMaterialDetails(MaterialCode) {
        return this.masterService.get("inventory/material/intermediate/details/" + MaterialCode);
    }
    updateProductForecast(ProductID, Data, EmployeeCode) {
        return this.masterService.post("inventory/product/forecast/update", {
            ProductID: ProductID,
            Data: Data,
            EmployeeCode: EmployeeCode,
        });
    }
    updateProductionSchedule(ProductionSchedule, EmployeeCode) {
        console.log(ProductionSchedule);
        return this.masterService.put("inventory/production/schedule/update", {
            ID: ProductionSchedule.ID,
            MPSID: ProductionSchedule.MPSID,
            CreatedOn: ProductionSchedule.CreatedOn,
            ScheduleCode: ProductionSchedule.ScheduleCode,
            ScheduleNo: ProductionSchedule.ScheduleNo,
            MonthNo: ProductionSchedule.MonthNo,
            YearNo: ProductionSchedule.YearNo,
            ScheduleStartDate: ProductionSchedule.ScheduleStartDate,
            ScheduleEndDate: ProductionSchedule.ScheduleEndDate,
            Remarks: ProductionSchedule.Remarks,
            CreatedBy: EmployeeCode,
        });
    }
    saveAddedProducts(ScheduleID, Data, EmployeeID) {
        return this.masterService.post("inventory/production/schedule/product/add", {
            ScheduleID: ScheduleID,
            Data: Data,
            EmployeeID: EmployeeID,
        });
    }
};
ProductionPlanningService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [MasterService])
], ProductionPlanningService);
export { ProductionPlanningService };
//# sourceMappingURL=productionPlanning.service.js.map