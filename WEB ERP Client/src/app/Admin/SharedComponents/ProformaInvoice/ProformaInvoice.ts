import { Component, OnInit, Input } from '@angular/core';

import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";
import { Common } from "../../../library/common";
import { AuthorizedUser } from "../../../library/AuthorizedUser";

//Service
import { UserService } from '../../../services/user.service';
import { InventoryService } from "../../../services/inventory.service";
import { MaterialService } from "../../../services/material.service";
import { SupplierService } from "../../../services/supplier.service";

//Guard
import { AuthGuard } from '../../../authGuard.guard';

declare var $: any;
declare var moment: any;


@Component({
	selector: 'ProformaInvoice',
	templateUrl: 'ProformaInvoice.html'
})

export class ProformaInvoice implements OnInit {

	@Input() PICode: string = "";

	user: any;

	SelectedPI: any = null;

	constructor(private authGuard: AuthGuard, private userService: UserService, private inventoryService: InventoryService, private materialService: MaterialService, private supplierService: SupplierService) { }


	ngOnInit() {
		
		setTimeout("showLoader()",100);

		this.user = this.userService.getLoggedUser(); 
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		console.log(this.PICode);
				
		setTimeout("initJS()",100);
	}


	
	closePanel(){
		AlertMessage.ClosePanelCode = "PI"; 
	}

	// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}

}