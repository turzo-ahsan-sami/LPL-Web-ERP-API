import { Component, OnInit, DoCheck, Input } from '@angular/core';

import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
import { Common } from "../../../library/common";
import { AuthorizedUser } from "../../../library/AuthorizedUser";
import { CompanyConstants } from '../../../classes/CompanyConstants.class';

//Service
import { UserService } from '../../../services/user.service';
import { ComparativeStudyService } from "../../../services/comparativeStudy.service";

//Guard
import { AuthGuard } from '../../../authGuard.guard';

import { CommonDataEntryClass } from "../../../classes/CommonDataEntry.class";

declare var $: any;
declare var moment: any;


@Component({
	selector: 'PODetails',
	templateUrl: 'PODetails.html'
})


export class PODetails implements OnInit, DoCheck {

	
	@Input() POCode: string = '';

	@Input() DisplayContentOnly: boolean = false;

	user: any;

	selectedTabCode: string = "PO";

	selectedPurchasedOrderItem: any = null;
	POSupplierDetails: any;
	PurchasedOrderDetails: any[] = [];

	TotalAmount: number = 0;
	TotalVAT: number = 0;
	TotalDiscount: number = 0;
	POAmount: number = 0;
	InWords: string = "";

	PrintDate: string = moment().format('dddd, DD MMM YYYY');

	IsSCMManager: boolean = false; // check later

	commonDataEntry: CommonDataEntryClass = {
		ID : 0,
		Code : "",
		Data: [],
		EmployeeCode : "",
		Remarks:"",
		TypeID : 0
	}
	
	// Cancel PO
	IsCancelPO: boolean = false;
	// Verify PO
	IsVerifyPO: boolean = false;
	
	billID: string = "";

	companyConstants = new CompanyConstants();

	userPermission: any;
	

	constructor(private authGuard: AuthGuard, private userService: UserService, private comparativeStudy: ComparativeStudyService) 
	{
		this.user = this.userService.getLoggedUser();
		this.authGuard.hasUserThisComponentPrivilege(this.user, 'inventory/purchase/order');
	}
	

	ngOnInit() {

		AlertMessage.init();
		
		// this.user = this.userService.getLoggedUser();
		// this.authGuard.hasUserThisMenuPrivilege(this.user);

		this.IsSCMManager = AuthorizedUser.isItLogin(this.user) || AuthorizedUser.isCommercialManager(this.user);

		this.getPurchasedOrderDetails();
	}

	ngDoCheck(){
		this.userPermission = Config.getPermission();
		if(this.userPermission.HasFullAccess){
            this.userPermission  = {
                HasView       : this.userPermission.HasFullAccess,
                HasInsert     : this.userPermission.HasFullAccess,
                HasUpdate     : this.userPermission.HasFullAccess,
                HasDelete     : this.userPermission.HasFullAccess,
                HasPrint      : this.userPermission.HasFullAccess,
                HasFullAccess : this.userPermission.HasFullAccess
            }
        }
	}
	

	// PO
	
	getPurchasedOrderDetails(){
		AlertMessage.clear();
		this.selectedTabCode = "PO";
		
		this.comparativeStudy.getPurchasedOrderReport(this.POCode)
		.subscribe(
			data => this.setPurchasedOrderDetails(data),
			error => AlertMessage.setErrorMessage(error)
		)
	}


	setPurchasedOrderDetails(data){

		if(Library.isNullOrEmpty(data['PO'])) { AlertMessage.Warning="No Purchase Order details to show"; return; }

		this.selectedPurchasedOrderItem = data['PO'];
		this.POSupplierDetails = data['supplier'];
		this.PurchasedOrderDetails = data['PODetails'];

		this.calculate();
	}


	calculate(){

		for(let item of this.PurchasedOrderDetails){
			item['Amount'] = Library.valueDouble(item['Qty']) * Library.valueDouble(item['Rate']);
		}

		this.TotalAmount = Common.calculateTotal(this.PurchasedOrderDetails, 'Amount');
		this.TotalVAT = Common.calculateTotal(this.PurchasedOrderDetails, 'Vat');
		this.TotalDiscount = Common.calculateTotal(this.PurchasedOrderDetails, 'Discount');	

		this.POAmount = Library.valueDouble(this.TotalAmount) + Library.valueDouble(this.TotalVAT) - Library.valueDouble(this.TotalDiscount);
		this.InWords = Common.PriceInWords(this.POAmount);
	}

	// Cancel PO

	openCancelPOPanel(){
		AlertMessage.clear();
		this.IsCancelPO = true;
		this.IsVerifyPO = false;
		this.commonDataEntry = {
			ID : 0,
			Code : this.POCode,
			Data: [],
			EmployeeCode : this.user.employeeid,
			Remarks:"", TypeID : 0
		}
		setTimeout("scrollAt('', 0)",500);
	}


	cancelPO(){
		AlertMessage.clear();

		if(Library.isNullOrEmpty(this.commonDataEntry.Remarks)) { AlertMessage.setCustomErrorMessage('Please provide reason to cancel.'); return;}		
		
		this.comparativeStudy.cancelPurchaseOrder(this.commonDataEntry.Code, this.commonDataEntry.EmployeeCode, this.commonDataEntry.Remarks)
		.subscribe(
			response => this.setCancelSucces(),
			error => AlertMessage.setErrorMessage(error)
		)		
	}

	
	setCancelSucces(){
		AlertMessage.setSuccessMessage('Successfully Canceled');
		setTimeout(() => {
			AlertMessage.clear();	
			this.commonDataEntry = {
				ID : 0,
				Code : "",
				Data: [],
				EmployeeCode : "",
				Remarks:"", TypeID : 0
			}			
			this.setReferenceModule('', this.POCode);			
		}, 1000);
	}
	
	// Verify PO

	openVerifyPOPanel(){
		AlertMessage.clear();
		this.IsCancelPO = false;
		this.IsVerifyPO = true;
		this.commonDataEntry = {
			ID : 0,
			Code : this.POCode,
			Data: [],
			EmployeeCode : this.user.employeeid,
			Remarks:"", TypeID : 0
		}
		setTimeout("scrollAt('', 0)",500);
	}


	verifyPO(){
		AlertMessage.clear();

		if(Library.isNullOrEmpty(this.commonDataEntry.Remarks)) { AlertMessage.setCustomErrorMessage('Please provide verification remarks.'); return;}		
		
		this.comparativeStudy.verifyPurchaseOrder(this.commonDataEntry.Code, this.commonDataEntry.EmployeeCode, this.commonDataEntry.Remarks)
		.subscribe(
			response => this.setVerifySucces(),
			error => AlertMessage.setErrorMessage(error)
		)		
	}

	
	setVerifySucces(){
		AlertMessage.setSuccessMessage('Successfully Verified');
		setTimeout(() => {
			AlertMessage.clear();	
			this.commonDataEntry = {
				ID : 0,
				Code : "",
				Data: [],
				EmployeeCode : "",
				Remarks:"", TypeID : 0
			}			
			this.setReferenceModule('', this.POCode);			
		}, 1000);
	}


	// Unlock PO 
	UnlockPO(){
		this.comparativeStudy.unlockPurchaseOrder(this.POCode, this.user.employeeid)
		.subscribe(
			response => this.setUnlockSucces(),
			error => AlertMessage.setErrorMessage(error)
		)
	}

	setUnlockSucces(){
		AlertMessage.setSuccessMessage('Successfully unlocked');
		setTimeout(() => {
			AlertMessage.clear();				
			this.setReferenceModule('', this.POCode);
		}, 1000);
	}




	// GRN

	getGRNDetails(){
		AlertMessage.clear();
		this.selectedTabCode = "GRN";

		this.comparativeStudy.getPOGRNDetails(this.POCode)
		.subscribe(
			data => this.setGRNDetails(data),
			error => AlertMessage.setErrorMessage(error)
		)
	}


	setGRNDetails(data){

	}










	// BILL

	getBillDetails(){
		AlertMessage.clear();
		this.selectedTabCode = "Bill";

		this.billID = this.selectedPurchasedOrderItem.BillID;
	}


	








	// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}

	closePanel(){
		AlertMessage.ClosePanelCode = "PO"; 
	}


}