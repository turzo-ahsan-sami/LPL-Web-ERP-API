import { Component,OnInit} from '@angular/core';
import { FormGroup, FormBuilder,} from '@angular/forms';

import { Library } from "../../../library/library";
import { Common } from "../../../library/common";
import { AlertMessage } from "../../../library/AlertMessage";
import { Config } from "../../../config";

//Service
import { UserService } from '../../../services/user.service';
import { InventoryService } from "../../../services/inventory.service";
import { ChallanService } from "../../../services/challan.service";


//Guard
import { AuthGuard } from '../../../authGuard.guard';


declare var $ :any;

@Component({
	templateUrl: 'challanApproval.html'
})
export class ChallanApproval implements OnInit {
	
	user: any;

	status: number = 0;

	selectedLocation: string = "";
	locations: any[] = [];

	challansRequested: any[];
	challansPending: any[];
	challansApprovedToday: any[];
	challansApproved: any[];
	tempchallansApproved: any[];
	AllChallans: any[];
	tempAllChallans: any[];

	totalChallans: number[] = [0,0,0,0,0];

	productDetails: any[];
	issueDetails: any;
	issueId: string;
	from: string;
	to: string;

	SelectedChallan: any = null;

	depotIssueForm: FormGroup;

	isRequestedChallans: boolean = false;
	SelectedChallanDetails: any[] = [];
	challanRequestReason: string = "";
	challanApprovalRemarks: string = "";
	

	isChildInitialized: boolean = false;

	constructor(private fb: FormBuilder, private authGuard: AuthGuard, private inventoryService: InventoryService, private userService: UserService, private challanService: ChallanService) 
	{ 

		this.initiateForm();
	}

	initiateForm(){

		this.depotIssueForm = this.fb.group({
			'remarks': [null],
		});
	}

	ngOnInit(){
		
		AlertMessage.init();

		this.user = this.userService.getLoggedUser(); 
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		this.selectedLocation = 'ALL';

		this.clear();
		this.getLocations();
		this.loadChallans(0);
	}

	initializeDatepicker(e: boolean){
		
		this.isChildInitialized = e;

		if(this.isChildInitialized) this.loadChallans(0);
	}

	clear(){
		this.challansRequested = [];
		this.challansPending = [];
		this.challansApprovedToday = [];
		this.challansApproved = [];
		this.AllChallans = [];
	}

	getLocations(){
		this.userService.getLocationList()
		.subscribe(
			data => this.locations = (data),
			error => AlertMessage.setErrorMessage(error)
		);
	}

	loadChallans(status: number) {

		this.status = status;

		if (status == 0) {
			this.challanService.getRequestedChallan('0')
				.subscribe(
					data => this.setChallans(data),
					error => AlertMessage.Error = error
				);
		}
		else if (status == 1) {
			this.challanService.getPendingChallan('0')
				.subscribe(
					data => this.setChallans(data),
					error => AlertMessage.Error = error
				);
		}
		else if (status == 2) {
			this.challanService.getChallanApproved("0")
				.subscribe(
					data => this.setChallans(data),
					error => AlertMessage.Error = error
				);
		}
		else if (status == 3) {
			this.challanService.getChallanApproved("0")
				.subscribe(
					data => this.setChallans(data),
					error => AlertMessage.Error = error
				);
		}
		else if (status == 4) {
			this.challanService.getAllChallans("0")
				.subscribe(
					data => this.setChallans(data),
					error => AlertMessage.Error = error
				);
		}

	}

	
	setChallans(data) {
		

		if (this.status == 0) {
			this.challansRequested = data;
			
			if(data.length>0) setTimeout("setTitleBlink('" + data.length + " Challan(s) requested')",10);

			this.totalChallans[0] = this.challansRequested.length;
		}
		else if (this.status == 1) {
			this.challansPending = data;
			this.totalChallans[1] = this.challansPending.length;
		}
		else if (this.status == 2) {
			let temp = data;
			var date = Library.getTodayDate();
			date = Library.convertToMySqlDate(date);

			for (var x = 0; x < temp.length; x++) {
				var res = temp[x]['ApprovedOn'].split("T");
				temp[x]['ApprovalDate'] = res[0];
			}

			this.challansApprovedToday = temp.filter(r => r.ApprovalDate == date);
			this.totalChallans[2] = this.challansApprovedToday.length;
		}
		else if (this.status == 3) {
			this.tempchallansApproved = this.challansApproved = data;
			this.totalChallans[3] = this.challansApproved.length;
		}
		else if (this.status == 4) {
			this.tempAllChallans = this.AllChallans = data;
			this.totalChallans[4] = this.AllChallans.length;
		}		
		
	}

	



	filterChallans(){

		if(this.selectedLocation == 'ALL'){
			this.challansApproved = this.tempchallansApproved;
			this.AllChallans = this.tempAllChallans;
		}
		else if(this.status == 3){
			this.challansApproved = this.tempchallansApproved;
			this.challansApproved = Library.setDataFilter(this.challansApproved, 'IssueTo', this.selectedLocation);
		}
		else if(this.status == 4){
			this.AllChallans = this.tempAllChallans;
			this.AllChallans = Library.setDataFilter(this.AllChallans, 'LocationID', this.selectedLocation);
		}
	}



	getChallanDetails(Challan: any){
		this.SelectedChallan = null;
		setTimeout(() => {
			this.SelectedChallan = Challan;
		}, 500);
	}




	IsNewData(ApprovedOn: string){
		return Library.isNewData(ApprovedOn);
	}

	sortChallansRequested(filedName:string){
		this.challansRequested = Library.sortArray(this.challansRequested, filedName);	
	}
	
	sortPendingChallans(filedName:string){
		this.challansPending = Library.sortArray(this.challansPending, filedName);	
	}
	
	sortChallansApprovedToday(filedName:string){
		this.challansApprovedToday = Library.sortArray(this.challansApprovedToday, filedName);	
	}
	
	sortApprovedChallans(filedName:string){
		this.challansApproved = Library.sortArray(this.challansApproved, filedName);	
	}
	
	sortAllChallans(filedName:string){
		this.AllChallans = Library.sortArray(this.AllChallans, filedName);	
	}





	// Shared Component
	// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}

	


}