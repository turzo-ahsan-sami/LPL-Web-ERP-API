import { Injectable } from '@angular/core';
import 'rxjs/add/operator/map';
import { MasterService } from './masterService';


@Injectable()
export class MaterialService{

	
	constructor(private masterService: MasterService) { }

	
	getMaterialProfile(MaterialCode: string){	return this.masterService.get("inventory/material/profile/" + MaterialCode);}

	
	getMaterialPurchaseHistory(MaterialCode: string){return this.masterService.get("inventory/material/purchase/history/" + MaterialCode);}


	getMaterialList(MaterialCode: string){	return this.masterService.get("inventory/material/list/" + MaterialCode); }

	
	getIntermediateMaterialConversionList(){return this.masterService.get("inventory/intermediate/material/conversion");}


	getMaterialPurchaseTimeline(){	return this.masterService.get("inventory/material/purchase/timeline");}


	saveNewMaterialConversion(ProductionLocation: string, MaterialFrom: string, MaterialTo: string) {		
		return this.masterService.post("inventory/intermediate/material/conversion/save", {
			ProductionLocationID : ProductionLocation,
			MaterialFrom: MaterialFrom,
			MaterialTo: MaterialTo
		});
	}

	deleteConvertedMaterials(MaterialConversionID: string) { return this.masterService.delete("inventory/intermediate/material/delete/" + MaterialConversionID);}
	
	getMaterialTypes() { return this.masterService.get("inventory/material/types");}

	getMaterialCategories() {return this.masterService.get("inventory/material/categories");}

	updateInventoryMaterial(MaterialCode: string, MOQ: number, MSL: number, MaterialGrade: string, Source: string, ShortSpec: string, Updatedby: string) {		
		return this.masterService.put("inventory/material/update/",{
			MaterialCode : MaterialCode,
			MOQ : MOQ,
			MSL : MSL,
			MaterialGrade : MaterialGrade,
			Source : Source,
			ShortSpec : ShortSpec,
			Updatedby : Updatedby});
	}

	getRequisitionReport(RequisitionCode: string){ return this.masterService.get("inventory/requisition/report/" + RequisitionCode); }

	getMaterialLatestEvents(){ return this.masterService.get("inventory/material/latest/events"); }

	getMaterialShortProfile(MaterialCode: string){ return this.masterService.get("inventory/material/short/profile/" + MaterialCode); }

	getProductMaterialStockAnalysis(){ return this.masterService.get("inventory/material/stock/analysis"); }

	getMaterialRequisitionQuantityStatus(MaterialCode: string) { return this.masterService.get("inventory/material/requisition/status/report/" + MaterialCode); }

	getMaterialRetestQuantityDetails(MaterialCode: string) { return this.masterService.get("inventory/material/retest/quantity/details/" + MaterialCode); }

}