import { Component, OnInit} from '@angular/core';

import { Common } from "../../../library/common";
import { Library } from "../../../library/library";
import { AlertMessage } from "../../../library/AlertMessage";


//Service
import { UserService } from '../../../services/user.service';
import { MaterialService } from '../../../services/material.service';


//Guard
import { AuthGuard } from '../../../authGuard.guard';


declare var $: any;
declare var moment: any;

@Component({
	templateUrl: 'MaterialPurchaseTimeline.html'
})

export class MaterialPurchaseTimeline implements OnInit {

	user: any;

	materialPurchaseHistory: any[] = [];
	filterMaterialPurchaseHistory: any[] = [];
	selectedMaterial: any = null;

	searchText: string = "";

	purchaseLocation: string = "";
	purchaseStep: string = "";

	// Shared Components
	ProfileSupplier: any = null;
	subReportName: string = "";
	ProfileMaterial: any = null;

	latestGRN: any[] = [];
	latestPO: any[] = [];
	latestLC: any[] = [];

	constructor(private authGuard: AuthGuard, private userService: UserService, private materialService: MaterialService) { }


	ngOnInit() {

		AlertMessage.init();
		
		this.user = this.userService.getLoggedUser();
		this.authGuard.hasUserThisMenuPrivilege(this.user);

		//this.getMaterialPurchaseTimeline();
		this.getMaterialLatestEvents();

	}



	getMaterialPurchaseTimeline(){

		AlertMessage.clear();

		this.materialPurchaseHistory = [];

		this.materialService.getMaterialPurchaseTimeline()
		.subscribe(
			data => this.setMaterialPurchaseTimeline(data),
			error => AlertMessage.setErrorMessage(error)
		)
	}

	setMaterialPurchaseTimeline(data){

		this.materialPurchaseHistory = (data);
		this.filterMaterialPurchaseHistory = (data);	
	}



	getMaterialLatestEvents(){

		AlertMessage.clear();

		this.materialPurchaseHistory = [];

		this.materialService.getMaterialLatestEvents()
		.subscribe(
			data => this.setLatestEvent(data),
			error => AlertMessage.setErrorMessage(error)
		)

	}


	setLatestEvent(data){
		this.latestPO = data['PurchaseOrder'];
		this.latestLC = data['LetterOfCredit'];
		this.latestGRN = data['GRN'];
	}


	setPurchaseLocation(purchaseLocation: string){				
		this.purchaseLocation = purchaseLocation;
	}


	setPurchaseStep(purchaseStep: string){
		this.purchaseLocation = '';		
		this.purchaseStep = purchaseStep;
		this.setFilter();
	}

	setSearchByMaterial(searchtext: string) {		
		this.searchText = searchtext;		
		this.setFilter();
	}


	setFilter(){

		this.materialPurchaseHistory = JSON.parse(JSON.stringify(this.filterMaterialPurchaseHistory));

		if (this.searchText != '') {			
			this.materialPurchaseHistory = Common.SearchFilter(this.materialPurchaseHistory, this.searchText);
		}

		if(this.purchaseStep != '') {
			if(this.purchaseStep == 'GRN') this.materialPurchaseHistory = this.materialPurchaseHistory.filter(r => r.GRN != null);
			else if(this.purchaseStep == 'GRNApproval') this.materialPurchaseHistory = this.materialPurchaseHistory.filter(r => r.GRNApproval != null);
			else if(this.purchaseStep == 'QCCheckIn') this.materialPurchaseHistory = this.materialPurchaseHistory.filter(r => r.QCCheckIn != null);
			else if(this.purchaseStep == 'QCCheckOut') this.materialPurchaseHistory = this.materialPurchaseHistory.filter(r => r.QCCheckOut != null);
		}
	
	}



	

	// sort
	sortMaterialPurchaseHistory(fieldName: string){
		this.materialPurchaseHistory = Library.sortArray(this.materialPurchaseHistory, fieldName);
	}


	// Shared Component
	setReferenceModule(ModuleName: string = '', RefCode: string) {
		Common.setReferenceModule(ModuleName, RefCode);
	}

	// NEW DATA
	IsNewData(Date: string){
		return Library.isNewData(Date);
	}

}	