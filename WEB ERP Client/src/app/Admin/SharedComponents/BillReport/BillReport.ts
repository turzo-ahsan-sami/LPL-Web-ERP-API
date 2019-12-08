import { Component, OnInit, Input } from '@angular/core';

import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
import { Common } from "../../../library/common";
import { AuthorizedUser } from "../../../library/AuthorizedUser";
import { CommonDataEntryClass } from "../../../classes/CommonDataEntry.class";


//Service
import { UserService } from '../../../services/user.service';
import { SharedComponentServiceService } from "../../../services/sharedComponentService.service";
import { InventoryService } from "../../../services/inventory.service";
import { BillService } from "../../../services/bill.service";
import { MaterialService } from "../../../services/material.service";

//Guard
import { AuthGuard } from '../../../authGuard.guard';


declare var $: any;
declare var moment: any;


@Component({
	selector: 'BillReport',
	templateUrl: 'BillReport.html'
})
export class BillReport implements OnInit {

	@Input() DisplayContentOnly: boolean = false;

	@Input() BillCode: string = '';

	selectedTabCode: string = 'Bill';

	user: any;

	Bill: any = null;
	BillDetails: any[] = [];
	Supplier: any = null;

	billcalculation: any = {
		'totalBillAmount' : 0,
		'totalVATAmount' : 0,
		'totalDiscount' : 0,
		'Total' : 0,
		'GrandTotal' : 0,
		'NetTotal' : 0,
	}

	// userPermission: any;

	
	// Request for correction
	isAccountsManager: boolean = false;
	isRequestForCorrection: boolean = false;

	requestForCorrectionEntry: CommonDataEntryClass = {
		ID : 0,
		Code : "",
		Data: [],
		EmployeeCode : "",
		Remarks:"", TypeID : 0
	}



	selectedJournalVoucherCode: string ="";
	selectedPOCode: string ="";

	constructor( private authGuard: AuthGuard, private userService: UserService, private sharedService: SharedComponentServiceService, private inventoryService: InventoryService, private materialService: MaterialService, private billService: BillService ) { }


	ngOnInit() {

		AlertMessage.init();
		

		this.user = this.userService.getLoggedUser(); 
		this.authGuard.hasUserThisMenuPrivilege(this.user);
		// this.userPermission = Config.getPermission();

		this.isAccountsManager = AuthorizedUser.isAccountsManager(this.user) || AuthorizedUser.isItLogin(this.user);

		this.loadBillDetails();
	}

	loadBillDetails(){
		AlertMessage.clear();
		this.selectedTabCode = 'Bill';

		this.BillDetails = [];

		if(Library.isNullOrEmpty(this.BillCode)) return;

		this.billService.getBillReport(this.BillCode)
		.subscribe(
			data => this.setBillDetails(data),
			error => AlertMessage.setErrorMessage(error)
		)
	}


	setBillDetails(data){
		this.Bill = data['Bill'];
		this.BillDetails = data['BillDetails'];
		this.Supplier = data['Supplier'];

		this.calculateBillTotal();
	}


	calculateBillTotal(){

		this.billcalculation = {
			'totalBillAmount' : 0,
			'totalVATAmount' : 0,
			'totalDiscount' : 0,
			'Total' : 0,
			'GrandTotal' : 0,
			'NetTotal' : 0,
		}

		for(let item of this.BillDetails){
			this.billcalculation.totalBillAmount += Library.valueDouble(item['BillAmount']);
			this.billcalculation.totalVATAmount += Library.valueDouble(item['VatAmt']);
			this.billcalculation.totalDiscount += Library.valueDouble(0);
		}

		this.billcalculation.Total = Library.valueDouble(this.billcalculation.totalBillAmount) + Library.valueDouble(this.billcalculation.totalVATAmount) - Library.valueDouble(this.billcalculation.totalDiscount);


		this.billcalculation.GrandTotal = Library.valueDouble(this.billcalculation.Total) + Library.valueDouble(this.Bill.CarryingCharge) + Library.valueDouble(this.Bill.LoadingCharge) + Library.valueDouble(this.Bill.OtherCharge);
	
		
		this.billcalculation.NetTotal = Library.valueDouble(this.billcalculation.GrandTotal) - Library.valueDouble(this.Bill.AdvancePaid);
	
	}

	closePanel(){
		AlertMessage.ClosePanelCode = "BR"; 
	}




	// REQUEST for correction
	loadRequestForCorrectionPanel(){
		AlertMessage.clear();	

		this.isRequestForCorrection = true;
		this.requestForCorrectionEntry = {
			ID : 0,
			Code: "",
			Data: [],
			EmployeeCode : "",
			Remarks:"", TypeID : 0
		}

		this.requestForCorrectionEntry.Code = this.BillCode;
		this.requestForCorrectionEntry.EmployeeCode = this.user.employeeid;

		setTimeout("scrollAt('', 0)",500);
	}

	RequestForCorrection(){
		if(Library.isNullOrEmpty(this.requestForCorrectionEntry.Remarks)) { AlertMessage.Warning = "Please provide reason"; return; }		
		
		this.billService.requestForCorrectionBill(this.requestForCorrectionEntry.Code, this.requestForCorrectionEntry.EmployeeCode, this.requestForCorrectionEntry.Remarks)
		.subscribe(
			response => this.setRequestForCorrectionSuccess(),
			error => AlertMessage.setErrorMessage(error)
		)		
	}

	setRequestForCorrectionSuccess(){
		AlertMessage.setSuccessMessage("Request Successful.");

		this.isRequestForCorrection = false;
		setTimeout(() => {
			AlertMessage.clear();
			this.requestForCorrectionEntry = {
				ID : 0,
				Code: "",
				Data : [],
				EmployeeCode : "",
				Remarks:"", TypeID : 0
			}
			
			this.closePanel();

		}, 1000);
	}




	loadPOReport(){
		this.selectedTabCode = 'PO';
		this.selectedPOCode = this.BillDetails[0].POID;
	}

	loadJournalVoucher(){
		this.selectedTabCode = 'JV';
		this.selectedJournalVoucherCode = this.Bill.VoucherCode;
	}



}