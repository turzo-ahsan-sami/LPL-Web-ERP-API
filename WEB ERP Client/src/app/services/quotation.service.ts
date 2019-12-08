import { Injectable } from '@angular/core';
import 'rxjs/add/operator/map';
import { MasterService } from './masterService';



@Injectable()
export class QuotationService {



	constructor(private masterService: MasterService) { }

	// Local

	getRequisitionPPICPending(SourceType: string="local") { return this.masterService.get("inventory/requisition/ppic/pending/" + SourceType); }


	getRequisitionPending(SourceType: string = "local", DateFrom: string, ShowAll: number) {
		return this.masterService.get("inventory/requisition/pending/" + SourceType + "/" + DateFrom + "/" + ShowAll);
	}

	getQuotationList(SourceType: string = "0", ReceivedStatus: number) {		
		return this.masterService.get("inventory/quotation/pending/" + SourceType + "/" + ReceivedStatus);
	}

	getRequisitionMaterialList(RequisitionCodes: string) {

		return this.masterService.get("inventory/requisition/material/list/" + RequisitionCodes);
	}

	getQuotationDetails(RequisitionID: string, ReceiveStatus: number) {

		return this.masterService.get("inventory/quotation/receive/details/" + RequisitionID + "/" + ReceiveStatus);
	}


	sendQuotationInvitationEmail(EmployeeCode: string, RequisitionCode: string, SelectedSuppliers: string, LastReceiveDate: string, Remarks: string) {
		return this.masterService.post("inventory/send/quotation/invitation/email",
			{
				EmployeeID: EmployeeCode,
				RequisitionCodes: RequisitionCode,
				SelectedSuppliers: SelectedSuppliers,
				LastReceiveDate: LastReceiveDate,
				Remarks: Remarks
			}
		);
	}

	sendQuotationInvitationEmailImport(EmployeeCode: string, RequisitionCode: string, SelectedSuppliers: string, LastReceiveDate: string, TermsAndCondition: string, MandatoryCheckList: string, FOB: boolean, CPT: boolean, Remarks: string) {
		return this.masterService.post("inventory/send/quotation/invitation/email/import",
			{
				EmployeeID : EmployeeCode,
				RequisitionCodes : RequisitionCode,
				SelectedSuppliers : SelectedSuppliers,
				LastReceiveDate : LastReceiveDate,
				TermsAndCondition : TermsAndCondition,
				MandatoryCheckList : MandatoryCheckList,
				FOB: FOB,
				CPT: CPT,
				Remarks: Remarks
			}
		);
	}


	getQuotationMaterialList(QuotationID: number) {
		return this.masterService.get("inventory/quotation/material/list/" + QuotationID);
	}

	deleteQuotation(QuotationID: number) {
		return this.masterService.delete("inventory/quotation/delete/" + QuotationID);
	}



	getQuotationMaterialListByCode(QuotationCode: string) { return this.masterService.get("inventory/quotation/material/list/by/code/" + QuotationCode); }

	getQuotationDetailsByCode(QuotationCode: string, ReceiveStatus: number) { return this.masterService.get("inventory/quotation/receive/details/by/code/" + QuotationCode + "/" + ReceiveStatus); }
	

	saveQuotationLocalReceive(QuotationID: number, Data: string, Remarks: string, QuotationReceivedOn: string, EmployeeID: string, IsReceiveComplete: boolean) {
		return this.masterService.post("/inventory/quotation/receive/save",{
			QuotationInvitationID: QuotationID,
			Data: Data,
			EmployeeID: EmployeeID,
			QuotationReceivedOn: QuotationReceivedOn,
			Remarks: Remarks,
			IsReceiveComplete: IsReceiveComplete
		});
	}


	// Import

	getQuotationImportMaterialList(QuotationCode: string){
		return this.masterService.get("inventory/quotation/import/material/list/by/code/" + QuotationCode);
	}

	getQuotationImportReceiveDetails(QuotationCode: string, MaterialCode: string, ReceiveStatus: number){
		return this.masterService.get("inventory/quotation/import/receive/details/" + QuotationCode + "/" + MaterialCode + "/" + ReceiveStatus);
	}
	
	saveQuotationImportReceive(QuotationID: number, Data: string, Remarks: string, EmployeeID: string, IsReceiveComplete: boolean) {
		return this.masterService.post("inventory/quotation/import/receive/save",
		{
			QuotationInvitationID: QuotationID,
			Data: Data,
			EmployeeID: EmployeeID,
			Remarks: Remarks,
			IsReceiveComplete: IsReceiveComplete
		});
	}

	getRequisitionStatus(FromDate: string, Todate: string, SourceType: string = "0"){ return this.masterService.get("inventory/requisition/status/" + FromDate + "/" + Todate + "/" + SourceType); }


	// Cancel Quotation

	cancelQuotationLocal(Code : string, EmployeeCode: string, Remarks: string){
		return this.masterService.post("inventory/quotation/local/cancel",{
			Code : Code,
			EmployeeCode : EmployeeCode,
			Remarks : Remarks,
		});
	}
	
	cancelQuotationImport(Code : string, EmployeeCode: string, Remarks: string){
		return this.masterService.post("inventory/quotation/import/cancel",{
			Code : Code,
			EmployeeCode : EmployeeCode,
			Remarks : Remarks,
		});
	}
	

}
// End of Service Class