import { Injectable } from '@angular/core';
import 'rxjs/add/operator/map';
import { MasterService } from './masterService';

@Injectable()
export class InventoryService {

	constructor(private masterService: MasterService) { }

	paymentType() { return this.masterService.get("/inventory/account/bill/payment/type/list"); }

	getBanks() { return this.masterService.get("inventory/bank/list"); }

	accountBillDetailsPayment(BillID, PaymentDate, PaymentTypeId, PaymentStatusId, CheckNo, BankID, BankBranchName, PaymentBy, PaymentAmount, Remarks) {
		return this.masterService.post("/inventory/account/bill/payment/save",{
			BillID: BillID,
			PaymentDate: PaymentDate,
			PaymentTypeId: PaymentTypeId,
			PaymentStatusId: PaymentStatusId,
			CheckNo: CheckNo,
			BankID: BankID,
			BankBranchName: BankBranchName,
			PaymentBy: PaymentBy,
			PaymentAmount: PaymentAmount,
			Remarks: Remarks });
	}

	getBillsPaidDetails(billID) { return this.masterService.get("/inventory/bill/payment/details/" + billID); }

	// Quotation Invitation
	getRequisitionPending(SourceType: string="local", DateFrom: string, ShowAll: number) { return this.masterService.get("inventory/requisition/pending/" + SourceType + "/" + DateFrom + "/" + ShowAll); }


	getQuotationList(SourceType: string = "0", ReceivedStatus: number) { return this.masterService.get("inventory/quotation/pending/" + SourceType + "/" + ReceivedStatus); }

	getRequisitionDetails(RequisitionCode: string) { return this.masterService.get("inventory/requisition/details/" + RequisitionCode); }

	getRequisitionMaterialList(RequisitionCodes: string) { return this.masterService.get("inventory/requisition/material/list/" + RequisitionCodes); }

	getMaterialSupplierList(MaterialCode: string) {  return this.masterService.get("inventory/material/supplier/list/" + MaterialCode); }

	getSupplierEmailFormat(EmployeeCode: string, RequisitionCode: string, MaterialCode: string) { return this.masterService.get("inventory/material/supplier/email/format/" + EmployeeCode + "/" + RequisitionCode + "/" + MaterialCode); }

	sendQuotationInvitationEmail(EmployeeCode: string, RequisitionCode: string, SelectedSuppliers: string, LastReceiveDate: string) {
		return this.masterService.post("inventory/quotation/invitation/send/email",{
			EmployeeID: EmployeeCode,
			RequisitionCodes: RequisitionCode,
			SelectedSuppliers: SelectedSuppliers,
			LastReceiveDate: LastReceiveDate});
	}

	getQuotationInvitationSentDetails(RequisitionCode: string) { return this.masterService.get("inventory/quotation/invitation/sent/details/" + RequisitionCode); }

	getProductionTransferStatement(FromDate: string, ToDate: string) { return this.masterService.get("inventory/production/transfer/statement/" + FromDate + "/" + ToDate); }


	//	Material Free Stock
	getMaterialCategories(Material: string) { return this.masterService.get("inventory/material/" + Material); }

	getMaterialFreeStock() { return this.masterService.get("inventory/material/free/stock"); }

	getMaterialStockDetails() {	return this.masterService.get("inventory/material/stock/details"); }

	getMaterialProductList(MaterialCode: string) { return this.masterService.get("material/product/list/" + MaterialCode); }

	/// Quotation Receive 
	saveQuotationDetails(QuotationID: number, Data, Remarks, QuotationReceivedOn, EmployeeID) {
		return this.masterService.post("/inventory/quotation/receive/save",{
			QuotationInvitationID: QuotationID,
			Data: Data,
			EmployeeID: EmployeeID,
			QuotationReceivedOn: QuotationReceivedOn,
			Remarks: Remarks});
	}

	// Advance Payment
	getBillGroupList() { return this.masterService.get("inventory/bill/group/list"); }

	getPurchaseOrderList(billgroupname: string) { return this.masterService.get("inventory/purchase/order/list/for/advance/requisition/" + billgroupname); }

	getAdvancedPendingHistory(billgroupname: string, status: number) { return this.masterService.get("inventory/bill/advance/requisition/" + billgroupname + "/" + status.toString()); }

	getSupplierDetails(billgroupname: string, supplierid: string) { return this.masterService.get("inventory/supplier/payment/advance/history/" + billgroupname + "/" + supplierid); }

	saveAdvancePayment(POID, BillGroupTypeID, SupplierID, POAmount, AdvancePercent, AdvancePaymentAmount, Remarks, EmployeeID, IsUrgent) {
		return this.masterService.post("inventory/bill/payment/advance/save",{
			POID: POID,
			BillGroupTypeID: BillGroupTypeID,
			SupplierID: SupplierID,
			POAmount: POAmount,
			AdvancePercent: AdvancePercent,
			AdvancePaymentAmount: AdvancePaymentAmount,
			Remarks: Remarks,
			EmployeeID: EmployeeID,
			IsUrgent: IsUrgent});
	}

	// Advance Requisition Approval
	getAdvanceRequisitionList(billgroupname, status) { return this.masterService.get("inventory/advance/requisition/approval/" + billgroupname + "/" + status); }

	approveAdvanceRequisition(POID, ApprovedBy, ApprovalRemarks) {
		return this.masterService.post("inventory/bill/advance/requisition/approve",{
			POID: POID,
			ApprovedBy: ApprovedBy,
			ApprovalRemarks: ApprovalRemarks});
	}

	getRequisitionItemForCSList() { return this.masterService.get("inventory/quotation/requisition/cs/item"); }

	// Comparative Study
	getRequisitionItemForCS() { return this.masterService.get("inventory/quotation/requisition/cs/item"); }

	getRequisitionItemDetailsForCS(requisitionids: string) { return this.masterService.get("inventory/quotation/requisition/cs/item/details/" + requisitionids); }

	getSupplierPurchaseHistory(supplierid: string) { return this.masterService.get("inventory/material/purchase/supplier/history/" + supplierid); }


	savePurchaseOrder(RequisitionID, Data, Remarks, EmployeeID) {	
		return this.masterService.post("inventory/comparative/study/save",{
			RequisitionID: RequisitionID,
			Data: Data,
			Remarks: Remarks,
			EmployeeID: EmployeeID });
	}


	getCSItemsForReview(reviewedstatus: number, AccountsApproveStatus: number, ManagementApproveStatus: number) { return this.masterService.get("inventory/comparative/study/list/" + reviewedstatus + "/" + AccountsApproveStatus + "/" + ManagementApproveStatus); }

	getPendingCSItemDetails(cscode) { return this.masterService.get("inventory/comparative/study/details/" + cscode); }

	getReviewedCSItemDetails(cscode) { return this.masterService.get("inventory/comparative/study/details/" + cscode); }

	getAccountsPendingCSItemDetails(cscode) { return this.masterService.get("inventory/comparative/study/details/" + cscode); }

	getAccountsApprovedCSItemDetails(cscode) { return this.masterService.get("inventory/comparative/study/details/" + cscode); }

	getComparativeStudyList(ApproveStatus: number) { return this.masterService.get("inventory/comparative/study/list/" + ApproveStatus); }

	getCSForAccounts(ApproveStatus: number) { return this.masterService.get("inventory/comparative/study/accounts/list/" + ApproveStatus); }

	getCSForManagement(ApproveStatus: number) { return this.masterService.get("inventory/comparative/study/management/list/" + ApproveStatus); }

	getManagingDirectorApprovedCSItemDetails(cscode) { return this.masterService.get("inventory/comparative/study/details/" + cscode); }

	approveAccountsPendingCSItemDetails(CSCode, Remarks, EmployeeID) {
		return this.masterService.post("inventory/comparative/study/account/approve/",{
			CSCode: CSCode,
			Remarks: Remarks,
			EmployeeID: EmployeeID});
	}

	approveManagingDirectorCSItemDetails(CSCode, Remarks, EmployeeID) {
		return this.masterService.post("inventory/comparative/study/management/approve", {
			CSCode: CSCode,
			Remarks: Remarks,
			EmployeeID: EmployeeID });
	}


	getMaterialShortage() { return this.masterService.get("inventory/ppic/material/shortage/report"); }

	getQuotationDetails(RequisitionID: string, ReceiveStatus: number) {	return this.masterService.get("inventory/quotation/receive/details/" + RequisitionID + "/" + ReceiveStatus); }

	getSampleStockSummary() { return this.masterService.get("product/sample/stock/summary"); }

	getDosageFormList() { return this.masterService.get("inventory/dosage/form/list"); }

	// Update PPIC Requisition
	savePPICRequistion(RequisitionDate: string, MaterialTypeCode: string,  Data: string, EmployeeCode: string, Remarks: string) {
		return this.masterService.post("inventory/PPIC/requisition/save", {
			RequisitionDate: RequisitionDate,
			MaterialTypeCode : MaterialTypeCode,
			Data: Data,
			EmployeeCode: EmployeeCode,
			Remarks: Remarks });
	}

	// delete requisition
	deleteRequisition(RequisitionID: string, DeletedBy: string) { return this.masterService.delete("inventory/PPIC/requisition/delete/" + RequisitionID + "/" + DeletedBy); }	

	loadSupplierPendingBills(DateFrom: string, DateTo: string){ return this.masterService.get("inventory/supplier/pending/bills/summery/details/" + DateFrom + "/" + DateTo); }

	UpdateRequisitionList(Data: any, EmployeeID: string){
		return this.masterService.post("", {
			Data: Data,
			EmployeeID: EmployeeID });
	}
	

	// Requisition Follow Up
	getRequisitionFollowupList(){ return this.masterService.get("inventory/requisition/followup/list"); }

	SaveRequisitionFollowup(Data: string, EmployeeName: string){
		return this.masterService.post("inventory/requisition/followup/save", {
			Data: Data,
			EmployeeName: EmployeeName });
	}

	UpdateRequisitionFollowup(Data: string, EmployeeName: string){
		return this.masterService.put("inventory/requisition/followup/update", {
			Data: Data,
			EmployeeName: EmployeeName});
	}
	

	// Material Worksheet
	getInventoryMaterialWorksheet(){ return this.masterService.get("inventory/material/worksheet"); }

	getMaterialWorksheetProduct(MaterialCode: string) { return this.masterService.get("inventory/material/worksheet/product/" + MaterialCode); }
}
