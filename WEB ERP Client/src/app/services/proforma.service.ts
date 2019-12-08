import { Injectable } from '@angular/core';
import 'rxjs/add/operator/map';
import { MasterService } from './masterService';


@Injectable()
export class ProformaService{


	constructor(private masterService: MasterService) { }


	getProformaInvitations(Receivestatus: number){ return this.masterService.get("inventory/proforma/invoice/invitations/" + Receivestatus); }
	

	saveProformaInvoiceInvitation(CSID: number, MaterialCode: string, RequisitionCode: string, EmployeeID: string){
		return this.masterService.post("inventory/proforma/invoice/invite",{
			CSID : CSID,
			MaterialCode: MaterialCode,
			RequisitionCode: RequisitionCode,
			EmployeeID: EmployeeID});
	}

	
	saveProformaInvoiceEntry(ProformaInvoice: any, Data: string, EmployeeID: string){	
		return this.masterService.post("inventory/proforma/invoice/receive",{
			PICode : ProformaInvoice.PICode,
			CSID : ProformaInvoice.CSID,
			RequisitionCode : ProformaInvoice.RequisitionCode,
			MaterialCode : ProformaInvoice.MaterialCode,
			PINumber : ProformaInvoice.PINumber,
			ReviseNumber : ProformaInvoice.ReviseNumber,
			RevisedDate : ProformaInvoice.RevisedDate,
			OriginOfGoods : ProformaInvoice.OriginOfGoods,
			PackingInfo : ProformaInvoice.PackingInfo,
			TransShipment : ProformaInvoice.TransShipment,
			PartShipment : ProformaInvoice.PartShipment,
			ShelfLife : ProformaInvoice.ShelfLife,
			DocumentsForExporter : ProformaInvoice.DocumentsForExporter,
			Payment : ProformaInvoice.Payment,
			Delivery : ProformaInvoice.Delivery,
			Data: Data,
			EmployeeID: EmployeeID});
	}

	updateProformaBlockList(BlocklistCode: string, ApprovedReferenceNumber: string, ApprovedOn: string, EmployeeID: string){	
		return this.masterService.post("inventory/proforma/block/list/update",{
			BlocklistCode : BlocklistCode,
			ApprovedReferenceNumber : ApprovedReferenceNumber,
			ApprovedOn : ApprovedOn,
			EmployeeID: EmployeeID});
	}

	getProformaBlockList(BlocklistCode: string, ApproveStatus: number){ return this.masterService.get("inventory/proforma/block/list/" + BlocklistCode + "/" + ApproveStatus); }
	
	getProformaBlockListReport(BlocklistCode: string){ return this.masterService.get("inventory/proforma/block/list/report/" + BlocklistCode); }
	
	deleteProformaBlockList(BlocklistCode: string){ return this.masterService.delete("inventory/proforma/block/list/delete/" + BlocklistCode); }

	saveProformaBlockList(BlockListEntry: any, EmployeeID: string){
		return this.masterService.post("inventory/proforma/block/list/save", {
			ReferenceCode : BlockListEntry.ReferenceCode,
			SubmissionDate : BlockListEntry.SubmissionDate,
			FinancialYearStart: BlockListEntry.FinancialYearStart,
			FinancialYearEnd : BlockListEntry.FinancialYearEnd,
			ProductExecutiveID : BlockListEntry.ProductExecutiveID,
			EmployeeID : EmployeeID});
	}


	SaveProformaMaterials(Data: string, CreatedByID : string){
		return this.masterService.post("inventory/proforma/block/details/save", {
			Data: Data,
			CreatedByID : CreatedByID });
	}

	getProformaInvoiceCreditTermList(){ return this.masterService.get("inventory/proforma/invoice/credit/term/list"); }
		
	getBlockListLedger(MaterialCode: string){ return this.masterService.get("inventory/block/list/ledger/" + MaterialCode); }
	
	getBankOfSupplierList(){ return this.masterService.get("inventory/proforma/bankofsupplier/list"); }

	saveBankOfSupplier(BankOfSeller: any){
		return this.masterService.post("inventory/proforma/bankofsupplier/save", {
			ShortName : BankOfSeller.ShortName,
			SwiftCode : BankOfSeller.SwiftCode,
			Branch : BankOfSeller.Branch,
			BankName : BankOfSeller.BankName,
			Address : BankOfSeller.Address,
			Country : BankOfSeller.Country,
			Email : BankOfSeller.Email,
			WebSite : BankOfSeller.WebSite,
			Remarks : BankOfSeller.Remarks,
			CreatedByID : BankOfSeller.CreatedByID
		});
	}


	getBlockListMaterialStatus(dateFrom: string){ return this.masterService.get("block/list/material/status/" + dateFrom); }

	getBlockListMaterialStatusDetails(MaterialCode: string, dateFrom: string){ return this.masterService.get("block/list/material/status/details/" + MaterialCode + '/' + dateFrom); }

}