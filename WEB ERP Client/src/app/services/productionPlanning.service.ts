import { Injectable } from '@angular/core';
import { MasterService } from './masterService'
import 'rxjs/add/operator/map';


@Injectable()
export class ProductionPlanningService {


	constructor(private masterService: MasterService) { }


	getProductionPlanning() {

		return this.masterService.get("/production/planning/products");
	}


	getProductForecastQuantity(yearno: number, monthno: number) {

		return this.masterService.get("/forecast/product/list/" + yearno + "/" + monthno);
	}


	getFourMonthForecastProduct() {

		return this.masterService.get("inventory/four/month/forecast/product/list");
	}


	getSixMonthForecastProduct() {

		return this.masterService.get("inventory/six/month/forecast/product/list");
	}


	getProductSampleDetails(ProductID: number, yearno: number, monthno: number) {

		return this.masterService.get("forecast/product/details/" + ProductID + "/" + yearno + "/" + monthno);
	}


	getProductFreeStocks(productid: string) {

		return this.masterService.get("/product/free/stocks/" + productid);
	}


	saveProductForecast(data: string, yearno: number, monthno: number, createdby: number) {

		return this.masterService.post("/product/forecast/create/" + yearno + "/" + monthno + "/" + createdby, 
		{
			data: data
		});
	}


	updateProductSampleQuantity(monthno: number, UpdateValues: string, UserID: number) {

		return this.masterService.post("/product/forecast/update",
		{
			MonthNo: monthno,
			Data: UpdateValues,
			UserID: UserID
		});
	}


	getProductMaterial(productid: string) {

		return this.masterService.get("product/material/details/" + productid);
	}


	getMaterialProductList(MaterialCode: string) {

		return this.masterService.get("material/product/list/" + MaterialCode);
	}


	getRequisitionDetails(MaterialCode: string) {

		return this.masterService.get("material/requisition/details/" + MaterialCode);
	}


	getQuarantineDetails(ProductID: string, MaterialCode: string) {

		return this.masterService.get("material/quarantine/details/" + ProductID + "/" + MaterialCode);
	}


	getBookingDetails(ProductID: string, MaterialCode: string) {

		return this.masterService.get("material/booking/details/" + ProductID + "/" + MaterialCode);
	}



	saveMasterPlanningSchedule(Data: string, createdby: number, YearNo: string, MonthNo: number) {

		return this.masterService.post("/production/planning/create", 
		{
			UserID: createdby,
			Data: Data,
			YearNo: YearNo,
			MonthNo: MonthNo
		});
	}


	getProductionPlanningSchedule() {

		return this.masterService.get("inventory/production/schedule/list");
	}


	getBatchProgressDetails(ProductID: string, ReleaseStatus: number) {

		return this.masterService.get("product/batch/progress/details/" + ProductID + "/" + ReleaseStatus);
	}


	getProductionPlanningScheduleDetails(MPSID: string) {
		return this.masterService.get("inventory/production/schedule/details/" + MPSID);
	}


	getProductMaterialReport(ProductID: string, DetailsID: string) {
		return this.masterService.get("product/material/report/" + ProductID + "/" + DetailsID);
	}


	getProductMaterialAvailableReport(MPSCode: string) {
		return this.masterService.get("product/material/available/report/" + MPSCode);
	}


	getMaterialFreeStock() {		
		return this.masterService.get("inventory/material/free/stock");
	}


	getMaterialPurchaseHistory(MaterialCode: string) {		
		return this.masterService.get("inventory/material/purchase/history/" + MaterialCode);
	}


	getProductMaterialStock(MaterialCode: string) {		
		return this.masterService.get("inventory/material/free/stock/" + MaterialCode);
	}


	getFreeStockGrnDetails(Code: string) {		
		return this.masterService.get("inventory/material/free/stock/grn/details/" + Code);
	}


	savePPICSchedule(PPICData: string, ProductID: number, EmployeeID: string) {		
		return this.masterService.post("inventory/ppic/product/schedule/save",{
			Data: PPICData,
			ProductID: ProductID,
			CreatedByID: EmployeeID
		});
	}


	getPPICBatchScheduleList(ProductID: string) {		
		return this.masterService.get("inventory/ppic/product/batch/schedule/list/" + ProductID);
	}


	getProductBatchSchedule() {	
		return this.masterService.get("inventory/ppic/product/batch/schedule/report");
	}


	getPPICBatchScheduleMonthlyQuantity() {		
		return this.masterService.get("inventory/ppic/product/batch/monthly/schedule/quantity/");
	}


	getInProgressBatchDetails(ProductId: string, MaterialCode: string) {		
		return this.masterService.get("product/material/inprogress/batch/details/" + ProductId + "/" + MaterialCode);
	}


	saveShortageReport(Data: string, EmployeeID: string) {		
		return this.masterService.post("inventory/ppic/material/shortage/save",{
			Data: Data,
			CreatedByID: EmployeeID
		});
	}


	getMaterialShortageDetails(materialCode) {		
		return this.masterService.get("inventory/ppic/material/shortage/product/list/" + materialCode);
	}


	getProductMaterialMonthlyShortageReport(YearNo: string, MonthNo: string) {
		return this.masterService.get("PPIC/product/material/monthly/shortage/" + YearNo + "/" + MonthNo);
	}


	getProductMonthlyShortageReport() {
		return this.masterService.get("PPIC/product/monthly/shortage/report");
	}


	getProductMonthlyShortageDetails(ProductID: number) {
		return this.masterService.get("PPIC/product/material/shortage/details/" + ProductID);
	}



	getProductionScheduleDetails(scheduleID: string) {		
		return this.masterService.get("inventory/ppic/production/schedule/details/" + scheduleID);
	}

	getProductionScheduleList() {

		return this.masterService.get("inventory/ppic/production/schedule/list");
	}


	saveProductScheduleTotalBatch(ScheduleID: string, Data: string, CreatedBy: string) {
		return this.masterService.post("inventory/production/schedule/details/save",{
			ScheduleID: ScheduleID,
			Data: Data,
			CreatedBy: CreatedBy
		});
	}


	saveProductionScheduleList(ScheduleStartDate: string, ScheduleEndDate: string, MPSID: string, Remarks: string, CreatedBy: string) {
		return this.masterService.post("inventory/production/schedule/new",{
			ScheduleStartDate: ScheduleStartDate,
			ScheduleEndDate: ScheduleEndDate,
			MPSID: MPSID,
			Remarks: Remarks,
			CreatedBy: CreatedBy
		});
	}


	getProductWiseScheduleDetails(productID: string) {		
		return this.masterService.get("inventory/ppic/production/schedule/material/qualify/status/" + productID);
	}


	getProductStockVerification() {		
		return this.masterService.get("inventory/material/stock/verify");
	}
	

	getBatchCreatedDetails(ScheduleCode: string, ProductCode: string) {		
		return this.masterService.get("inventory/ppic/product/schedule/batch/details/" + ProductCode + "/" + ScheduleCode);
	}


	getIntermediateMaterialDetails(MaterialCode: string) {		
		return this.masterService.get("inventory/material/intermediate/details/" + MaterialCode);
	}


	updateProductForecast(ProductID: string, Data: string, EmployeeCode: string) {			
		return this.masterService.post("inventory/product/forecast/update",{
			ProductID: ProductID,
			Data: Data,
			EmployeeCode: EmployeeCode,
		});
	}
	
	updateProductionSchedule(ProductionSchedule: any, EmployeeCode: string) {	
		console.log(ProductionSchedule);		
		return this.masterService.put("inventory/production/schedule/update",{
			ID : ProductionSchedule.ID,
			MPSID : ProductionSchedule.MPSID,
			CreatedOn : ProductionSchedule.CreatedOn,
			ScheduleCode : ProductionSchedule.ScheduleCode,
			ScheduleNo : ProductionSchedule.ScheduleNo,
			MonthNo : ProductionSchedule.MonthNo,
			YearNo : ProductionSchedule.YearNo,
			ScheduleStartDate : ProductionSchedule.ScheduleStartDate,
			ScheduleEndDate : ProductionSchedule.ScheduleEndDate,
			Remarks : ProductionSchedule.Remarks,
			CreatedBy : EmployeeCode,
			// CreatedBy : ProductionSchedule.CreatedBy,
			// EmployeeCode: EmployeeCode
		});
	}

	saveAddedProducts(ScheduleID: string, Data: string, EmployeeID: string) {			
		return this.masterService.post("inventory/production/schedule/product/add",{
			ScheduleID: ScheduleID,
			Data: Data,
			EmployeeID: EmployeeID,
		});
	}
}