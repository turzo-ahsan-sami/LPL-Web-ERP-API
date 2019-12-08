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
    selector: 'GRNReport',
    templateUrl: 'GRNReport.html'
})
export class GRNReport implements OnInit {

    @Input() POCode: string = "";
    @Input() DisplayContentOnly: boolean = false;

    user: any;

    GRNDetails: any[] = [];

    constructor(private authGuard: AuthGuard, private userService: UserService, private inventoryService: InventoryService, private materialService: MaterialService, private supplierService: SupplierService) { }


    ngOnInit() {

        AlertMessage.init();

        this.user = this.userService.getLoggedUser();
        this.authGuard.hasUserThisMenuPrivilege(this.user);
    }


    

    closePanel() {
        AlertMessage.ClosePanelCode = "GRN";
    }

    // Shared Component
    setReferenceModule(ModuleName: string = '', RefCode: string) {
        Common.setReferenceModule(ModuleName, RefCode);
    }
}

