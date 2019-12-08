import { Injectable } from '@angular/core';
import 'rxjs/add/operator/map';
import { MasterService } from './masterService';

@Injectable()
export class BillService{


	constructor(private masterService: MasterService) { } 


	/////////////////////////// Account Bill Receive //////////////////////////////////


	getBillSuppliers(IsPendingBill: number = 0) {		
		return this.masterService.get("inventory/account/bill/supplier/" + IsPendingBill);
	}


	getPendingBillList(SupplierCode: string) {		
		return this.masterService.get("/inventory/account/bill/pending/" + SupplierCode);
	}

	
	getReceivedBillList(SupplierCode: string, datefrom: string, dateto: string) {		
		return this.masterService.get("/inventory/account/bill/received/" + SupplierCode + "/" + datefrom + "/" + dateto);
	}


	getSettledBillList(SupplierCode: string, datefrom: string, dateto: string) {		
		return this.masterService.get("inventory/account/bill/settled/"  + SupplierCode + "/" + datefrom + "/" + dateto);
	}


	getAccountBillDetails(billid: string, billgroup: number) {		
		return this.masterService.get("inventory/account/bill/details/" + billid + "/" + billgroup);
	}


	receiveAccountBill(BillId: string, AccountsReceiveBy: string, AccountsRemarks: string) {		
		return this.masterService.post("/inventory/account/bill/receive", {
			BillId: BillId,
			AccountsReceiveBy: AccountsReceiveBy,
			AccountsRemarks: AccountsRemarks});
	}


	settleAccountBill(BillId: string, EmployeeID: string, Remarks: string) {		
		return this.masterService.post("/inventory/account/bill/settle", {
			BillId: BillId,
			EmployeeID: EmployeeID,
			Remarks: Remarks});
	}


	getReceivedBills(SupplierCode: string, datefrom: string, dateto: string) {		
		return this.masterService.get("inventory/account/bill/received/" + SupplierCode + "/" + datefrom + "/" + dateto);
	}


	getReceivedBillDetails(billid: string, billgroup: number) {		
		return this.masterService.get("inventory/account/bill/details/" + billid + "/" + billgroup);
	}


	saveInventoryBillReview( BillCode: string, BillAmount: number, AdvancePaid: number, TDS: number, AdvanceVAT: number, OthersAddition: number, OthersDeduction: number, TotalPayable: number, Remarks: string, ChallanBillNo: string,ChallanBillDate: string, EmployeeID: string){
		return this.masterService.post("inventory/bill/review/save",{
			BillCode : BillCode,
			BillAmount : BillAmount,
			AdvancePaid : AdvancePaid,
			TDS : TDS,
			AdvanceVAT : AdvanceVAT,
			OthersAddition : OthersAddition,
			OthersDeduction : OthersDeduction,
			TotalPayable : TotalPayable,
			Remarks : Remarks,
			ChallanBillNo : ChallanBillNo,
			ChallanBillDate : ChallanBillDate,
			EmployeeID : EmployeeID});
	}


	getApprovedBills(IsManagementApproved: number) {		
		return this.masterService.get("inventory/bill/review/" + IsManagementApproved);
	}


	getBillDetailsForReview(billid: string, billgroup: number) {		
		return this.masterService.get("inventory/account/bill/details/for/review/" + billid + "/" + billgroup);
	}
	
	rollBackBillVerify(Code: string, EmployeeCode: string){ return this.masterService.put("accounts/bill/review/verify/rollback",  {Code: Code, EmployeeCode: EmployeeCode})}

	verifyAccountPendingBills(BillID: string, EmployeeCode: string, IsSCMVerify: number){		
		return this.masterService.post("inventory/bill/review/verify",{
			BillID : BillID,				
			EmployeeCode : EmployeeCode,
			IsSCMVerify : IsSCMVerify});
	}


	approveAccountPendingBills(BillIDs: string, EmployeeCode: string){
		return this.masterService.post("inventory/bill/approval",{
			BillIDs : BillIDs,				
			EmployeeCode : EmployeeCode});
	}


	getReviewedBillDetails(billid: string) {		
		return this.masterService.get("inventory/bill/review/print/" + billid);
	}
	

	rollbackAccountBills(BillID: string){		
		return this.masterService.delete("inventory/bill/review/rollback/" + BillID);
	}


	getInventoryBillAmountDetails(billid: string){
		return this.masterService.get("inventory/bill/amount/details/" + billid);
	}


	saveAccountBill(BillDate: string, SubmittedBy: string, BillGroup: string, SupplierID: string, SupplierBillNo: string, SupplierBillDate: string, BillDescription: string, Remarks: string, CarryingCharge: number, LoadingCharge: number, OtherCharge: number, AdvancePaid: number, Discount: number, Data: string){
		return this.masterService.post("accounts/bill/save",{		
			BillDate : BillDate, 
			SubmittedBy : SubmittedBy, 
			BillGroup : BillGroup, 
			SupplierID : SupplierID, 
			SupplierBillNo : SupplierBillNo, 
			SupplierBillDate : SupplierBillDate, 
			BillDescription : BillDescription, 
			Remarks : Remarks, 
			CarryingCharge : CarryingCharge, 
			LoadingCharge : LoadingCharge, 
			OtherCharge : OtherCharge, 
			AdvancePaid : AdvancePaid, 
			Discount : Discount,
			Data : Data});
	}


	getBillReport(BillCode: string){
		return this.masterService.get("inventory/bill/report/" + BillCode);
	}

	
	getCurrencyList(){
		return this.masterService.get("inventory/account/currency/list");
	}


	// Journal Voucher
	getJournalVoucherReport(vouchercode: string){ return this.masterService.get("accounts/journal/voucher/report/" + vouchercode); }

	createJournalVoucher(ID: string, EmployeeCode: string){
		return this.masterService.post("accounts/journal/voucher/create", {ID: ID, EmployeeCode: EmployeeCode});
	}

	// REQUEST FOR CORRECTION

	requestForCorrectionBill(Code: string, EmployeeCode: string, Remarks: string){
		return this.masterService.post("inventory/account/bill/send/for/correction",{
			Code : Code,
			EmployeeCode : EmployeeCode,
			Remarks : Remarks,
		});
	}


	getBillsByUser(SupplierCode: string, EmployeeCode: string){ return this.masterService.get("accounts/bill/by/user/" + EmployeeCode + "/" + SupplierCode); }
}