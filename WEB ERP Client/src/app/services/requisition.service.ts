import { Injectable } from '@angular/core';
import 'rxjs/add/operator/map';
import { MasterService } from './masterService';
import { Library } from '../library/library';


@Injectable()
export class RequisitionService{


	constructor(private masterService: MasterService) { }


	loadInventoryRequisitionsbySearch(searchtext: string){ return this.masterService.get("inventory/requisitions/by/search/" +  btoa(searchtext));}
	
	getRequisitionQuantitySummary(){ return this.masterService.get("inventory/requisition/quantity/summary");}

	getPPICRequisitionPending() { return this.masterService.get("inventory/PPIC/requisition/pending");}
	
	getRequisitionCanceled() { return this.masterService.get("inventory/requisition/canceled");}

	getRequisitionImportMaterialList(RequisitionCodes: string) { return this.masterService.get("inventory/requisition/import/material/list/" + RequisitionCodes);}


	updateRequisition(RequisitionID: string, Remarks: string, Data: string, EmployeeCode: string){
		return this.masterService.put("inventory/requisition/update",
		{
			RequisitionID  : RequisitionID  ,
			Data : Data ,
			EmployeeCode : EmployeeCode,
			Remarks : Remarks  
		});
	}


	cancelRequisition(RequisitionCode : string, ReasonToCancel : string, EmployeeCode : string){
		return this.masterService.put("inventory/requisition/cancel/",
		{
			RequisitionCode : RequisitionCode ,
			ReasonToCancel : ReasonToCancel ,
			EmployeeCode : EmployeeCode 
		});
	}
	

	RollBackRequisition(Code : string, TypeID: number, Remarks : string, EmployeeCode : string){
		return this.masterService.post("inventory/requisition/rollback/",
		{
			Code : Code,
			TypeID : TypeID,
			Remarks : Remarks ,
			EmployeeCode : EmployeeCode 
		});
	}

}