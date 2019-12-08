import { Injectable } from '@angular/core';
import 'rxjs/add/operator/map';
import { MasterService } from './masterService';


@Injectable()
export class LCService{

	constructor(private masterService: MasterService) { }
	
	// LC Report
	getLCReport(LCCode: string){ return this.masterService.get("inventory/lc/report/" + LCCode); }

	// PRE LC
	getProformaInvoiceReceivedMaterials(PICode: string){ return this.masterService.get("inventory/proforma/invoice/received/materials/" + PICode); }

	// Save Pre LC
	savePreLetterOfCredit(PreLC: any, Data: string, EmployeeID: string){	
		return this.masterService.post("inventory/letter/of/credit/save",{			
			LCDate: PreLC.LCDate,
			CurrencyConversionRate: PreLC.CurrencyConversionRate,
			BankID: PreLC.BankID,
			AdvisoryBankID: PreLC.AdvisoryBankID,
			PreLCDate: PreLC.PreLCDate,
			InsuranceDate: PreLC.InsuranceDate,
			InsuranceNumber: PreLC.InsuranceNumber,
			InsuranceValue: PreLC.InsuranceValue,
			Margin: PreLC.Margin,
			LCType: PreLC.LCType,
			CreditFacility: PreLC.CreditFacility,
			IRCNumber: PreLC.IRCNumber,
			LCAFormNo: PreLC.LCAFormNo,
			InsuranceCoverNote: PreLC.InsuranceCoverNote,
			Remarks: PreLC.Remarks,
			Data: Data,
			EmployeeID: EmployeeID});
	}
	
	// POST LC
	getLetterOfCreditList(LCCode: string, BankApprovalStatus: number){ return this.masterService.get("inventory/letter/of/credit/list/" + LCCode + "/" + BankApprovalStatus); };

	savePostLetterOfCredit(PostLC: any, Data: string, EmployeeID: string){	
		return this.masterService.post("inventory/post/letter/of/credit/save",{			
			LCID : PostLC.LCID,
			LCCode : PostLC.LCCode,
			LCNumber : PostLC.LCNumber,
			LastShipmentDate : PostLC.LastShipmentDate,
			ExpireDate : PostLC.ExpireDate,

			LCDate: PostLC.LCDate,
			CurrencyConversionRate: PostLC.CurrencyConversionRate,
			BankID: PostLC.BankID,
			AdvisoryBankID: PostLC.AdvisoryBankID,
			PreLCDate: PostLC.PreLCDate,
			InsuranceDate: PostLC.InsuranceDate,
			InsuranceNumber: PostLC.InsuranceNumber,
			InsuranceValue: PostLC.InsuranceValue,
			Margin: PostLC.Margin,
			LCType: PostLC.LCType,
			CreditFacility: PostLC.CreditFacility,
			IRCNumber: PostLC.IRCNumber,
			LCAFormNo: PostLC.LCAFormNo,
			InsuranceCoverNote: PostLC.InsuranceCoverNote,
			Remarks: PostLC.Remarks,
			Data: Data,
			EmployeeID: EmployeeID});
	}

	
	getLetterOfCredit(LCCode: string){ return this.masterService.get("inventory/letter/of/credit/" + LCCode); };

}
