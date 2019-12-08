import { Injectable } from '@angular/core';
import { MasterService } from './masterService';
import 'rxjs/add/operator/map';

@Injectable()
export class SupplierService{

	constructor(private masterService: MasterService) { }

	getSupplierProfile(SupplierCode: string) { return this.masterService.get("inventory/supplier/profile/" + SupplierCode); }

	getSupplierDetails(SupplierCode: string) { return this.masterService.get("inventory/supplier/details/" + SupplierCode); }

	saveSupplierTDS( SupplierCode: string, BillGroupName: string, TDSPercent: number){
		return this.masterService.post("inventory/supplier/tds/save",{
			SupplierCode : SupplierCode,
			BillGroupName : BillGroupName,
			TDSPercent : TDSPercent});
	}
	
	getVendorDesignSubmitList(submitstatus: number) { return this.masterService.get("inventory/supplier/design/submit/material/" + submitstatus.toString()); }

	submitVendorDesigns( RequisitionCode : string, SupplierCode : string, MaterialCode : string, Remarks : string, Message: string, SendEmail: number, CreatedByID : string){
		return this.masterService.post("inventory/supplier/design/submit",{
			RequisitionCode : RequisitionCode,
			SupplierCode : SupplierCode,
			MaterialCode : MaterialCode,
			Remarks : Remarks,
			Message : Message,
			SendEmail : SendEmail,
			CreatedByID : CreatedByID});
	}

	getIndentorList(){ return this.masterService.get("inventory/supplier/indentor/list"); }

	getPurchaseOrderSuppliers(SourceType: string = '0'){ return this.masterService.get("inventory/purchase/order/supplier/list/" + SourceType); } // SourceType ? 'local' : 'import

	getBillSuppliers(IsPendingBill: number = 0) { return this.masterService.get("inventory/account/bill/supplier/" + IsPendingBill); } //  IsPendingBill ? 0 : 1

	updateSupplierContact(SupplierID: string, ContactPerson: string, Fax: string, Phone: string, Address: string, Email: string){
		return this.masterService.post("inventory/supplier/update",{
			SupplierID : SupplierID,
			ContactPerson : ContactPerson,
			Fax : Fax,
			Phone : Phone,
			Email : Email,
			Address : Address});
	}
}