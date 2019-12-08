import { Component, OnInit, Input } from '@angular/core';

import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
import { Common } from "../../../library/common";
import { AuthorizedUser } from "../../../library/AuthorizedUser";

//Service
import { UserService } from '../../../services/user.service';
import { MaterialService } from "../../../services/material.service";
import { BillService } from "../../../services/bill.service";

//Guard
import { AuthGuard } from '../../../authGuard.guard';

declare var $: any;
declare var moment: any;


@Component({
	selector: 'JournalVoucher',
	templateUrl: 'JournalVoucher.html'
})

export class JournalVoucher implements OnInit {

	@Input() VoucherID: string = "";

	@Input() DisplayContentOnly: boolean = false;

	user: any;

	// Journal Voucher

	selectedBillforJV: any = null;
	JournalVoucherDetails: any[] = [];
	isJVDetails: boolean = false;
	IsCreateJournalVoucher: boolean = false;

	constructor(private authGuard: AuthGuard, private userService: UserService, private billService: BillService) { }


	ngOnInit() {
		
		setTimeout("showLoader()",100);

		this.user = this.userService.getLoggedUser(); 
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		this.loadJournalVoucher(this.VoucherID);
				
		setTimeout("initJS()",100);
	}


	loadJournalVoucher(voucherCode){
		AlertMessage.clear();
		this.JournalVoucherDetails = [];
		this.isJVDetails = false;
		this.IsCreateJournalVoucher = false;
	
		if(Library.isNullOrEmpty(voucherCode)) { AlertMessage.Warning="Voucher has not been created"; return; }
		this.billService.getJournalVoucherReport(voucherCode)
		.subscribe(
			data => this.setJournalVoucher(data),
			error => AlertMessage.setErrorMessage(error)
		)
	}

	setJournalVoucher(data){
		AlertMessage.clear();
		this.JournalVoucherDetails = data;
		this.isJVDetails = true;
		setTimeout("calculateTableTotal('tblVoucherDetails')",100);
		setTimeout("calculateTableTotal('tblGRNTransaction')",100);
		setTimeout("calculateTableTotal('tblBILLTransaction')",100);
		setTimeout("calculateTableTotal('tblVATTransaction')",100);

		if(Library.getLength(this.JournalVoucherDetails['BillTransaction']) == 0) return;
		this.JournalVoucherDetails['VoucherMaster']['Amount'] = 0;
		this.JournalVoucherDetails['BillTransaction'].forEach(item => {
			this.JournalVoucherDetails['VoucherMaster']['Amount'] += Library.valueInt(item['Credit']);
		});
	}

	
	closePanel(){
		AlertMessage.ClosePanelCode = "JV"; 
	}

	// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}

}