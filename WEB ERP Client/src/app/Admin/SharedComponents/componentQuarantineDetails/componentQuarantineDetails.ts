import { Component, OnInit, Input } from '@angular/core';

import { Config } from "../../../config";
import { Library } from "../../../library/library";
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";


//Service
import { UserService } from '../../../services/user.service';
import { SharedComponentServiceService } from "../../../services/sharedComponentService.service";

//Guard
import { AuthGuard } from '../../../authGuard.guard';


declare var $: any;
declare var moment: any;


@Component({
	selector: 'QuarantineDetails',
	templateUrl: 'componentQuarantineDetails.html'
})
export class ComponentQuarantineDetails implements OnInit {

	@Input() MaterialCode: string;

	user: any;

	QuarantineQuantityDetails: any;

	MaterialName: string = '';
	FreeStock: number = 0;
	
	Product: any;

	totalReceiveQty : number = 0;
	totalPassedQty : number = 0;
	
	constructor(
		private authGuard: AuthGuard, private userService: UserService, private sharedService: SharedComponentServiceService
	) { }

	ngOnInit() {

		setTimeout("showLoader()", 100);
	
		this.user = this.userService.getLoggedUser(); 
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		this.QuarantineQuantityDetails = [];
		this.MaterialName = '';

		this.totalReceiveQty = 0;
		this.totalPassedQty = 0;
						
		this.getQuarantineQtyDetails();
		
				
		setTimeout("initJS()",100);
		
	}




	getQuarantineQtyDetails(){
		
		this.QuarantineQuantityDetails = [];
				
		this.sharedService.getQuarantineDetails("0", this.MaterialCode)
		.subscribe(
			data => this.setQuarantineQtyDetails(data),
			error => AlertMessage.Error = error
		);
	}


	setQuarantineQtyDetails(data){

		this.MaterialName = data[0]['MaterialName'];
		
		this.QuarantineQuantityDetails = (data);

		for (var x = 0; x < this.QuarantineQuantityDetails.length; x++) {
			this.totalReceiveQty += this.QuarantineQuantityDetails[x]['ReceiveQty'];
			this.totalPassedQty += this.QuarantineQuantityDetails[x]['PassedQty'];
		}
		

		setTimeout("initJS()",100);
		setTimeout("hideLoader()", 500);
	}




	
	/// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}

	closePanel(){
		AlertMessage.ClosePanelCode = "QD"; 
	}

}