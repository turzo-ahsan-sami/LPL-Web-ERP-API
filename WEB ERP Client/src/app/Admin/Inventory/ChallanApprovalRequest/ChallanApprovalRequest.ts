import { Component,OnInit} from '@angular/core';

import { Library } from "../../../library/library";
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";


//Service
import { UserService } from '../../../services/user.service';
import { InventoryService } from "../../../services/inventory.service";
import { ChallanService } from "../../../services/challan.service";

//Guard
import { AuthGuard } from '../../../authGuard.guard';

declare var $ :any;
declare var moment :any;

@Component({
	templateUrl: 'ChallanApprovalRequest.html'
})
export class ChallanApprovalRequest implements OnInit {

	user: any;
	isDMO: boolean = false;
	locationCode: string = '0';

	challansPending: any[] = [];
	challansRequested: any[] = [];
	challansApproved: any[] = [];

	tab: string = "Pending";

	isRequestedChallans: boolean = false;
	selectedChallan: any;
	selectedChallanDetails: any[] = [];
	challanRequestReason: string = "";

	constructor(private authGuard: AuthGuard, private inventoryService: InventoryService, private userService: UserService, private challanService: ChallanService) 
	{ 

	}

	ngOnInit() {

		AlertMessage.init();

		this.user = this.userService.getLoggedUser(); 
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		this.locationCode = this.user.locationcode;
		if(this.locationCode == 'HO') this.locationCode = '0';

		this.challansPending = [];
		this.challansRequested = [];
		this.challansApproved = [];

		

		this.loadPendingChallanAutoAfter10Minutes();

		setTimeout("initJS()",100);
	}



	loadPendingChallans(){
		
		this.tab = "Pending";
		this.challansPending = [];

		this.challanService.getPendingChallan(this.locationCode)
		.subscribe(
			data => this.challansPending = data,
			error => AlertMessage.setErrorMessage(error)
		);
	}

	

	openChallanDetails(item){

		this.challanRequestReason = "";
		this.selectedChallanDetails = [];
		this.isRequestedChallans = true;

		this.selectedChallan = item;

		this.challanService.getChallanDetails(this.selectedChallan.ChallanID)
		.subscribe(
			data => this.selectedChallanDetails = data,
			error => AlertMessage.setErrorMessage(error)
		);
	}


	requestChallans(){
		
		if(this.challanRequestReason == "") {
			AlertMessage.Warning = "Remarks is required";
		}
		else{
			this.challanService.requestChallans(this.selectedChallan.ChallanID, this.challanRequestReason, this.user['employeeid'])
			.subscribe(
				response => this.setSaveSuccess(),
				error => AlertMessage.setErrorMessage(error)
			);
		}
	}

	setSaveSuccess(){
		AlertMessage.setSuccessMessage();
		setTimeout(() => {				
			AlertMessage.clear();
			this.isRequestedChallans = false;
			this.loadPendingChallans();
		}, 1000);		
	}




	loadRequestedChallans(){		
		this.tab = "Requested";
		this.challansRequested = [];

		this.challanService.getRequestedChallan(this.locationCode)
		.subscribe(
			data => this.challansRequested = data,
			error => AlertMessage.setErrorMessage(error)
		);
	}


	loadApprovedChallans(){
		
		this.tab = "Approved";
		this.challansApproved = [];

		this.challanService.getChallanApproved(this.locationCode)
		.subscribe(
			data => this.challansApproved = data,
			error => AlertMessage.setErrorMessage(error)
		);
	}





	IsNewData(ApprovedOn: string){
		return Library.isNewData(ApprovedOn);
	}

	sortChallansPending(filedName:string){
		this.challansPending = Library.sortArray(this.challansPending, filedName);	
	}
	
	sortChallansRequested(filedName:string){
		this.challansRequested = Library.sortArray(this.challansRequested, filedName);	
	}
	
	sortChallansApproved(filedName:string){
		this.challansApproved = Library.sortArray(this.challansApproved, filedName);	
	}

	loadPendingChallanAutoAfter10Minutes()
	{
		this.loadPendingChallans();

		setTimeout(() => {
			this.loadPendingChallanAutoAfter10Minutes();
		}, 600000);
	}







	// Shared Component
	// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}







}




