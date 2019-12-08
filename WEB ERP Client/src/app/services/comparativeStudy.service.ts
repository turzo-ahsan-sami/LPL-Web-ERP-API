import { Injectable } from '@angular/core';
import 'rxjs/add/operator/map';
import { MasterService } from './masterService';



@Injectable()
export class ComparativeStudyService{

	

	constructor(private masterService: MasterService) { }



	// Quotation Invitation

	sendQuotationInvitationEmail(EmployeeCode: string, RequisitionCode: string, SelectedSuppliers: string, LastReceiveDate : string) {			
		return this.masterService.post("inventory/send/quotation/invitation/email",{
			EmployeeID: EmployeeCode,
			RequisitionCodes: RequisitionCode,
			SelectedSuppliers: SelectedSuppliers,
			LastReceiveDate : LastReceiveDate});
	}


	getQuotationMaterialList(QuotationID: number) {
		return this.masterService.get("inventory/quotation/material/list/" + QuotationID);
	}
	
	deleteQuotation(QuotationID: number) {
		return this.masterService.delete("inventory/quotation/delete/" + QuotationID);
	}


	// Comparative Study 

	getQuotationMaterialsForCS(quotationids: string) {
		return this.masterService.get("inventory/quotation/materials/for/cs/" + quotationids);
	}

	getQuotationForCSDetails(quotationids: string) {
		return this.masterService.get("inventory/quotation/details/for/cs/" + quotationids);
	}

	getQuotationMaterialSupplier(RequisitionCode: string, MaterialCode: string) {
		return this.masterService.get("inventory/quotation/material/supplier/" + RequisitionCode + "/" + MaterialCode);
	}

	getComparativeStudyList(ApprovedStatus: number) {
		return this.masterService.get("inventory/comparative/study/list/" + ApprovedStatus);
	}




	// save CS Details

	// Save Comparative Study  Details

	saveCSDetails(Data: string, EmployeeID: string, Remarks: String) {
		return this.masterService.post("inventory/comparative/study/save",{Data: Data,
			EmployeeID: EmployeeID,
			Remarks: Remarks});
	}


	// Comparative Study - Delete Pending CS

	deletePendingCS(selectedCS: any) {
		return this.masterService.delete("inventory/comparative/study/delete/" + selectedCS.ID);
	}


	deleteMaterialCS(selectedCSID: string, selectedMaterialCS: any) {
		return this.masterService.delete("inventory/comparative/study/material/delete/" + selectedCSID + "/" + selectedMaterialCS.MaterialCode);
	}

	loadMaterialCSDetails(selectedCS: any) {
		return this.masterService.get("inventory/comparative/study/material/details/" + selectedCS.CSCode);
	}

	updateCSDetails(Data: string, EmployeeID : string, CSID: String) {
		return this.masterService.put("inventory/comparative/study/update",{Data: Data,
			EmployeeID: EmployeeID ,
			CSID: CSID});
	}

	getComparativeStudyMaterialSupplier(CSID: string, MaterialCode: string){
		return this.masterService.get("inventory/comparative/study/material/supplier/" + CSID + "/" + MaterialCode);
	}

	getComparativeStudyMaterialSupplier2(CSCode: string, MaterialCode: string){
		return this.masterService.get("inventory/comparative/study/material/supplier/2/" + CSCode + "/" + MaterialCode);
	}

	deleteSelectedSuppliersFromCS(CSID: string, MaterialCode: string, SupplierCode: string){
		return this.masterService.delete("inventory/comparative/study/material/supplier/delete/" + CSID + "/" + MaterialCode + "/" + SupplierCode);
	}

	approvePendingCS(EmployeeID : string, CSID: string, Remarks: string){
		return this.masterService.post("inventory/comparative/study/review/save/",{EmployeeID : EmployeeID,
				CSID : CSID,
				Remarks : Remarks});
	}


	// CS Accounts Approval

	getAccountsCSlist(ApproveStatus: number){
		return this.masterService.get("inventory/comparative/study/accounts/list/" + ApproveStatus);
	}

	getMarketingGMCSlist(ApproveStatus: number){
		return this.masterService.get("inventory/comparative/study/marketing/list/" + ApproveStatus);
	}

	getManagementCSlist(ApproveStatus: number){
		return this.masterService.get("inventory/comparative/study/management/list/" + ApproveStatus);
	}


	approveCSfromAccounts(Data: any, EmployeeID: string, Remarks: string) {
		return this.masterService.post("inventory/comparative/study/account/approve",{Data: Data,
				EmployeeID : EmployeeID,
				Remarks : Remarks});
	}

	approveCSfromMarketingGM(Data: any, EmployeeID: string, Remarks: string) {
		return this.masterService.post("inventory/comparative/study/marketing/approve",{Data: Data,
				EmployeeID : EmployeeID,
				Remarks : Remarks});
	}

	approveCSfromManagement(Data: any, EmployeeID: string, Remarks: string) {
		return this.masterService.post("inventory/comparative/study/management/approve",{Data: Data,
				EmployeeID : EmployeeID,
				Remarks : Remarks});
	}


	getInternalApprovalList(DateFrom: string, DateTo : string){
		return this.masterService.get("inventory/comparative/study/internal/approval/list/" + DateFrom + "/" + DateTo);
	}

	
	getInternalApprovalReport(InternalApprovalID: number){
		return this.masterService.get("inventory/comparative/study/internal/approval/report/" + InternalApprovalID);
	}

	// Scheduled Emails List

	getScheduledEmails(){
		return this.masterService.get("maintenance/email/schedule/list");
	}

	getmaterialsForNewInternalApproval(){
		return this.masterService.get("inventory/comparative/study/new/internal/approval/material/list");
	}

	CSRollBackReview(CSID: string, Department: string){
		return this.masterService.delete("inventory/comparative/study/rollback/review/" + CSID + "/" + Department);
	}

	// Purchase Order

	getPurchaseOrder(){
		return this.masterService.get("inventory/Internal/Approval/Materials/ForPurchaseOrder");
	}


	// inventory terms and conditions

	getInventoryTermsConditions(){
		return this.masterService.get('inventory/terms/conditions');
	}

	// Create New Purchase Order

	createNewPurchaseOrder(SupplierCode: string, Data: string, Subject: string, DeliveryDate: string, ModeOfPayment: string, CountryOfOrigin: string, VatPercent: number, DiscountPercent: number, TermsConditions: string, Remarks: string, CreatedBy: string){
		return this.masterService.post("inventory/purchase/order/save",{
			SupplierCode: SupplierCode,
			Data: Data,
			Subject: Subject,
			DeliveryDate : DeliveryDate, 
			ModeOfPayment : ModeOfPayment, 
			CountryOfOrigin : CountryOfOrigin,
			VatPercent: VatPercent,
			DiscountPercent : DiscountPercent,
			TermsConditions : TermsConditions,
			Remarks: Remarks,
			CreatedBy: CreatedBy
		});
	}


	createNewPurchaseOrderImport(Subject: string, IndentorCode: string, SupplierCode: string, ManufacturerCode: string, DeliveryDate: string, ModeOfPayment: string, TermsConditions: string, CountryofOrigin: string, VATPercent: number, DiscountPercent: number, CreatedBy: string, Data: string){
		return this.masterService.post("inventory/purchase/order/import/save",{
			Subject : Subject,
			IndentorCode : IndentorCode,
			SupplierCode : SupplierCode,
			ManufacturerCode : ManufacturerCode,
			DeliveryDate : DeliveryDate,
			ModeOfPayment : ModeOfPayment,
			TermsConditions : TermsConditions,
			CountryofOrigin : CountryofOrigin,
			VATPercent : VATPercent,
			DiscountPercent : DiscountPercent,
			CreatedBy : CreatedBy,
			Data : Data
		});
	}



	getPurchasedOrderList(datefrom: string, dateto: string){
		return this.masterService.get('inventory/purchase/order/list/' + datefrom + "/" + dateto);
	}

	getPurchasedOrderDetails(POID: number){
		return this.masterService.get('inventory/purchase/order/details/' + POID);
	}

	deletePurchaseOrder(POID: number) {
		return this.masterService.delete("inventory/purchase/order/delete/" + POID);
	}

	rollBackReceivedQuotation(QuotationID: number) {
		return this.masterService.delete("inventory/quotation/receive/delete/" + QuotationID);
	}

	getPurchaseOrderSuppliersForClose(IsPOClosed: number = 0){
		return this.masterService.get("inventory/purchase/order/suppliers/forclose/" + IsPOClosed);
	}
	
	getPurchaseOrderForCloseList(SupplierCode: string, IsPOClosed: number = 0){
		return this.masterService.get("inventory/purchase/orders/forclose/" + SupplierCode + "/" + IsPOClosed);
	}

	getPurchaseOrdersForBillSubmit(SupplierCode: string){
		return this.masterService.get("inventory/purchase/orders/for/bill/submit/" + SupplierCode);
	}

	closePurchaseOrder(POID: string, POClosedBy: string) {
		return this.masterService.post("inventory/purchase/order/close",{POID: POID, POClosedBy: POClosedBy});
	}

	loadClosingPurchasedOrdersItemDetails(POID: string){
		return this.masterService.get("inventory/purchase/orders/grn/details/" + POID);
	}

	getPurchaseOrderByRequisitionCode(RequisitionCode: string, MaterialCode: string){
		return this.masterService.get("inventory/purchase/order/" + RequisitionCode + "/" + MaterialCode);
	}

	getPurchaseOrderMaterials(POID: string){
		return this.masterService.get("inventory/purchase/order/material/" + POID);
	}

	getPurchasedOrderReport(POCode: string){
		return this.masterService.get('inventory/purchase/order/report/' + POCode);
	}
	
	
	getPOGRNDetails(POCode: string){
		return this.masterService.get('' + POCode);
	}

	// get quotation details by code
	getQuotationMaterialListByCode(QuotationCode: string) {
		return this.masterService.get("inventory/quotation/material/list/by/code/" + QuotationCode);
	}

	getQuotationDetailsByCode(QuotationCode: string, ReceiveStatus: number) {
		
		return this.masterService.get("inventory/quotation/receive/details/by/code/" + QuotationCode + "/" + ReceiveStatus);
	}


	

	// IMPORT


	getQuotationImportMaterialsForCS(quotationids: string) {
		return this.masterService.get("inventory/quotation/import/materials/for/cs/" + quotationids);
	}

	getQuotationImportDetailsForCS(RequisitionCode: string, MaterialCode: string){
		return this.masterService.get("inventory/quotation/import/material/supplier/"+ RequisitionCode + "/" + MaterialCode);
	}

	createComparativeStudyImport(Data: string, EmployeeID: string, Remarks: String) {
		return this.masterService.post("comparative/study/import/save",{Data: Data,
			EmployeeID: EmployeeID,
			Remarks: Remarks});
	}

	getComparativeStudyImportReport(CSCode: string) {
		return this.masterService.get("inventory/comparative/study/import/report/" + CSCode);
	}


	getInternalApprovalMaterialsLocal(DateFrom: string, DateTo : string){
		return this.masterService.get("inventory/comparative/study/internal/approval/materials/" + DateFrom + "/" + DateTo);
	}

	getInternalApprovalMaterialsImport(DateFrom: string, DateTo : string){
		return this.masterService.get("inventory/comparative/study/import/internal/approval/materials/" + DateFrom + "/" + DateTo);
	}


	getComparativeStudyImport(ReviewStatus: number) {
		return this.masterService.get("inventory/comparative/study/import/" + ReviewStatus);
	}


	getCSImportWaitingforApproval(DepartmentCode: string){
		return this.masterService.get("inventory/comparative/study/import/" + DepartmentCode);
	}
	
	getCSLocalWaitingforApproval(DepartmentCode: string){
		return this.masterService.get("inventory/comparative/study/local/" + DepartmentCode);
	}



	getInternalApprovalIndentor(){
		return this.masterService.get("inventory/internal/approval/import/indentor");
	}

	getInternalApprovalIndentorMaterials(InentorCode: string){
		return this.masterService.get("inventory/internal/approval/import/indentor/materials/" + InentorCode);
	}


	


	saveReviewedCSImport(CSID: number, EmployeeID: string, Remarks: string){
		return this.masterService.post("inventory/comparative/study/import/review/save",{
			CSID : CSID,
			EmployeeID: EmployeeID,
			Remarks: Remarks});	
	}
	
	saveAccountApprovedCSImport(Data: string, EmployeeID: string){
		return this.masterService.post("inventory/comparative/study/import/account/approve",{
			Data : Data,
			EmployeeID: EmployeeID});	
	}
	
	saveMarketingVerifiedCSImport(Data: string, EmployeeID: string){
		return this.masterService.post("inventory/comparative/study/import/marketing/verify",{
			Data : Data,
			EmployeeID: EmployeeID});	
	}
	
	saveManagementApprovalCSImport(Data: string, EmployeeID: string){
		return this.masterService.post("inventory/comparative/study/import/management/approve",{
			Data : Data,
			EmployeeID: EmployeeID});	
	}

	saveReviewCSDetailsImport(Data: string, Remarks: string, EmployeeID: string) {		
		return this.masterService.post("comparative/study/import/review/save",{
			Data: Data,
			Remarks: Remarks,
			EmployeeID: EmployeeID
		});
	}
	
	saveReviewCSDetailsLocal(CSID: number, Data: string, Remarks: string, EmployeeID: string) {		
		return this.masterService.post("inventory/comparative/study/review/save/",{
			CSID : CSID,
			Data: Data,
			Remarks: Remarks,
			EmployeeID: EmployeeID
		});
	}


	// REQUEST FOR CORRECTION

	requestForCorrectionLocal(Data: string, EmployeeCode: string, Remarks: string){
		return this.masterService.post("inventory/comparative/study/request/for/correction/local",{
			Data : Data,
			EmployeeCode : EmployeeCode,
			Remarks : Remarks,
		});
	}

	requestForCorrectionImport(Data: string, EmployeeCode: string, Remarks: string){
		return this.masterService.post("inventory/comparative/study/request/for/correction/import",{
			Data : Data,
			EmployeeCode : EmployeeCode,
			Remarks : Remarks,
		});
	}

	// CANCEL CS
	cancelComparativeStudyLocal(ID: number, EmployeeCode: string, Remarks: string){
		return this.masterService.post("inventory/comparative/study/local/cancel",{
			ID : ID,
			EmployeeCode : EmployeeCode,
			Remarks : Remarks,
		});
	}
	
	cancelComparativeStudyImport(ID : number, EmployeeCode: string, Remarks: string){
		return this.masterService.post("inventory/comparative/study/import/cancel",{
			ID : ID,
			EmployeeCode : EmployeeCode,
			Remarks : Remarks,
		});
	}

	// rollback to cs review
	rollbackToCSReview(ID : number, EmployeeCode: string){
		return this.masterService.post("comparative/study/import/rollback",{
			ID : ID,
			EmployeeCode : EmployeeCode
		});
	}

	cancelPurchaseOrder(Code : string, EmployeeCode: string, Remarks: string){
		return this.masterService.post("inventory/purchase/order/cancel",{
			Code : Code,
			EmployeeCode : EmployeeCode,
			Remarks : Remarks,
		});
	}
	
	verifyPurchaseOrder(Code : string, EmployeeCode: string, Remarks: string){
		return this.masterService.post("inventory/purchase/order/verify",{
			Code : Code,
			EmployeeCode : EmployeeCode,
			Remarks : Remarks,
		});
	}
	
	unlockPurchaseOrder(Code : string, EmployeeCode: string){
		return this.masterService.post("inventory/purchase/order/unlock",{
			Code : Code,
			EmployeeCode : EmployeeCode
		});
	}
	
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
	
	cancelLC(Code : string, EmployeeCode: string, Remarks: string){
		return this.masterService.post("",{
			Code : Code,
			EmployeeCode : EmployeeCode,
			Remarks : Remarks,
		});
	}
	
	closeLC(Code : string, EmployeeCode: string, Remarks: string){
		return this.masterService.post("",{
			Code : Code,
			EmployeeCode : EmployeeCode,
			Remarks : Remarks,
		});
	}

	unlockLC(Code : string, EmployeeCode: string){
		return this.masterService.post("inventory/letter/of/credit/unlock",{
			Code : Code,
			EmployeeCode : EmployeeCode
		});
	}
	
	
	forceClosePurchaseOrder(Code : string, EmployeeCode: string, Remarks: string){
		return this.masterService.post("inventory/purchase/order/force/close",{
			Code : Code,
			EmployeeCode : EmployeeCode,
			Remarks : Remarks
		});
	}


	getClosedPurchasedOrders(supplierid: string, fromdate: string, todate: string) { return this.masterService.get("inventory/purchase/orders/closed/" + supplierid + "/" + fromdate + "/" + todate); }
	
	
	getPurchaseOrderForVerification() { return this.masterService.get("inventory/purchase/orders/for/verification"); }


}
// End of Service Class