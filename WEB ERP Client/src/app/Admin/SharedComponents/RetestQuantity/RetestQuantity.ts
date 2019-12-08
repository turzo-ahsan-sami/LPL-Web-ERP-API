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
	selector: 'RetestQuantity',
	templateUrl: 'RetestQuantity.html'
})
export class RetestQuantity implements OnInit {

    @Input() MaterialCode: string = "";

    user: any;
    
    materialRetestQuantity: any[] = [];

    constructor(private authGuard: AuthGuard, private userService: UserService, private inventoryService: InventoryService, private materialService: MaterialService, private supplierService: SupplierService) { }


	ngOnInit() {
		
		AlertMessage.init();

		this.user = this.userService.getLoggedUser(); 
        this.authGuard.hasUserThisMenuPrivilege(this.user);

        this.getRetestQuantityDetails();
    }


    getRetestQuantityDetails(){
        if(Library.isNullOrEmpty(this.MaterialCode)) return;

        this.materialService.getMaterialRetestQuantityDetails(this.MaterialCode)
        .subscribe(
            data => this.setRetestQuantityDetails(data),
            error => AlertMessage.setErrorMessage(error)
        )
    }

    
    setRetestQuantityDetails(data){
        this.materialRetestQuantity = data;
    }


    closePanel(){
		AlertMessage.ClosePanelCode = "RetQty"; 
	}

	// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}
}

