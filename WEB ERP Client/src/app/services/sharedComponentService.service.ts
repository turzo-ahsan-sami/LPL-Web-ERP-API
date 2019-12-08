import { Injectable } from '@angular/core';
import 'rxjs/add/operator/map';
import { MasterService } from './masterService';

@Injectable()
export class SharedComponentServiceService{
	
	constructor(private masterService: MasterService) { }

	getFreeStockDetails(MaterialCode: string) { return this.masterService.get("inventory/material/current/free/stock/details/" + MaterialCode); }

	getRequisitionDetails(MaterialCode: string) { return this.masterService.get("material/requisition/details/" + MaterialCode); }
	
	getMaterialRequisitionQuantityStatus(MaterialCode: string) { return this.masterService.get("inventory/material/requisition/status/report/" + MaterialCode); }

	getQuarantineDetails(ProductID: string, MaterialCode: string) { return this.masterService.get("material/quarantine/details/" + ProductID + "/" + MaterialCode); }

	getBookingDetails(ProductID: string, MaterialCode: string) { return this.masterService.get("material/booking/details/" + ProductID + "/" + MaterialCode); }
	
	getCSDetails(CSCode: string){ return this.masterService.get("inventory/comparative/study/material/details/" + CSCode); }

	getCSReport(CSCode: string){ return this.masterService.get("inventory/comparative/study/report/" + CSCode); }

}