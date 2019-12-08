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
	selector: 'BookingDetails',
	templateUrl: 'componentBookingDetails.html'
})
export class ComponentBookingDetails implements OnInit {
	
	@Input() MaterialCode: string;

	user: any;

	BookingQuantityDetails: any;

	MaterialName: string = '';
	
	Product: any;

	totalStdQty : number = 0;
	totalIssueQty : number = 0;
	totalBookingQty : number = 0;
	
	constructor(
		private authGuard: AuthGuard, private userService: UserService, private sharedService: SharedComponentServiceService
	) { }

	ngOnInit() {
	
		setTimeout("showLoader()", 100);

		this.user = this.userService.getLoggedUser(); 
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		this.BookingQuantityDetails = [];
		this.MaterialName = '';
	
		this.getBookingQtyDetails();

				
		setTimeout("initJS()",100);
		
	}




	getBookingQtyDetails(){

		this.BookingQuantityDetails = [];

		this.totalStdQty = 0;
		this.totalIssueQty = 0;
		this.totalBookingQty = 0;
				
		this.sharedService.getBookingDetails("0", this.MaterialCode)
		.subscribe(
			data => this.setBookingQtyDetails(data),
			error => AlertMessage.Error = error
		);	

		
	}


	setBookingQtyDetails(data){

		this.MaterialName = data[0]['MaterialName'];

		this.BookingQuantityDetails = (data);
		
		for(var x=0; x<this.BookingQuantityDetails.length; x++)
		{
			this.totalStdQty += this.BookingQuantityDetails[x]['StdQty'];
			this.totalIssueQty += this.BookingQuantityDetails[x]['IssueQty'];
			this.totalBookingQty += this.BookingQuantityDetails[x]['BookingQty'];
		}
		
		

		setTimeout("initJS()",100);
		setTimeout("hideLoader()", 500);
	}



	/// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}

	closePanel(){
		AlertMessage.ClosePanelCode = "BD"; 
	}
}